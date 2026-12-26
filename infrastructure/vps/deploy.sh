#!/usr/bin/env bash
set -euo pipefail

# One deploy at a time on this VPS. Two stacks pulling images at once collide in containerd
# ("rename ... ingest ... no such file or directory"), so a second deploy waits here, up to 20 minutes, instead of failing.
exec 7>/run/lock/vps-deploy.lock
flock -w 1200 7 || { echo "another deploy held the VPS lock for 20 minutes" >&2; exit 1; }

# Invoked as an SSH forced command (see authorized_keys) - mirrors
# /opt/netviz/deploy.sh and /opt/preussen/deploy.sh: the CI key can only
# ever run this one script, never an arbitrary command, even though the
# `deploy` account itself has passwordless sudo. The image tag arrives as
# SSH_ORIGINAL_COMMAND because the forced command overrides whatever the
# client asked to run.
TAG="${SSH_ORIGINAL_COMMAND:-}"
if [ -z "$TAG" ]; then
  echo "Usage: ssh -i <deploy key> deploy@host '<image-tag>'" >&2
  exit 1
fi
# Defense in depth: the workflow already builds this from a real release tag
# before it ever reaches here, but this script is reachable by anything
# holding the CI key, and this value goes straight into a sed expression
# below - reject anything that isn't a plain tag.
if ! [[ "$TAG" =~ ^[A-Za-z0-9._-]+$ ]]; then
  echo "Refusing tag '$TAG' - unexpected characters." >&2
  exit 1
fi

cd /opt/portfolio

# ── Blue-green: the old slot keeps serving 100% of traffic until the new one
# answers /readyz with 200 — see docker-compose.prod.yaml's `x-web` comment
# for the full mechanism. `active_slot` is the one source of truth for which
# slot Caddy currently points at; it is written only after a successful
# cutover below, never speculatively.
ACTIVE_SLOT_FILE=active_slot
if [ ! -f "$ACTIVE_SLOT_FILE" ]; then
  echo "No ${ACTIVE_SLOT_FILE} — the one-time blue/green bootstrap (see docs/MIGRATION_CONTABO.md) must run by hand before this script can flip anything." >&2
  exit 1
fi
CURRENT=$(cat "$ACTIVE_SLOT_FILE")
case "$CURRENT" in
  blue) TARGET=green ;;
  green) TARGET=blue ;;
  *)
    echo "Corrupt ${ACTIVE_SLOT_FILE}: '${CURRENT}' (expected blue or green)." >&2
    exit 1
    ;;
esac

sed -i "s/^IMAGE_TAG=.*/IMAGE_TAG=${TAG}/" .env

# `jobs` stays untouched here on purpose: it runs behind `profiles: [jobs]`
# in docker-compose.prod.yaml because no `portfolio-jobs` image has ever
# been pushed to ACR (the Function App still deploys separately via
# deploy-monitor-checker.yml). Naming the target slot explicitly below
# (rather than a profile-less `up -d`) keeps that true even if this script
# is ever changed.
#
# No `docker login` needed: the registry credential on this box already
# lives in ~/.docker/config.json from the first manual deploy (captured
# once, out of band - see docs/MIGRATION_CONTABO.md), so `pull` just works.
echo "Active slot is ${CURRENT}. Starting web-${TARGET} on tag ${TAG} alongside it (not replacing it)..."
docker compose -f docker-compose.prod.yaml pull "web-${TARGET}"
docker compose -f docker-compose.prod.yaml up -d "web-${TARGET}"

# ── Wait for /readyz, not /api/live: readiness means "DB-connected, able to
# serve" (application/src/utils/health-checks.js) — the thing that must gate a
# traffic switch. Neither slot publishes a host port (Caddy is the only
# public process on this VPS), so the probe runs inside the container's own
# network namespace via `docker exec`, using Node 26's global `fetch` — no
# curl/wget dependency to add to a slim image.
#
# A single 200 is not trusted on its own: measured directly during this
# rollout (2026-09-05, ~21:56–21:58 — the incident this whole comment block
# documents) a target container with a WRONG database password still
# answered /readyz with 200 on one probe — mongoose's readyState briefly
# reports "connected" (1) the instant the underlying MongoDB driver's
# TCP/topology handshake succeeds, before the separate SCRAM auth step
# rejects it and readyState drops back to "disconnected". deploy.sh cut
# traffic over on that single flicker, the container then crash-looped on
# the real auth failure, and woofi-developments.at/www/status served 502
# for about two minutes before this was caught and reverted by hand — the
# exact outage this whole mechanism exists to prevent. REQUIRED_CONSECUTIVE
# below requires three 200s in a row, 4s apart (at least 8s of continuous
# readiness) — long enough that a sub-second driver-internal flicker cannot
# pass, without meaningfully slowing down a deploy that is actually
# healthy.
REQUIRED_CONSECUTIVE=3
CID=$(docker compose -f docker-compose.prod.yaml ps -q "web-${TARGET}")
READY=0
CONSECUTIVE=0
for i in $(seq 1 30); do
  if docker exec "$CID" node -e '
    fetch("http://127.0.0.1:8080/readyz")
      .then((r) => process.exit(r.ok ? 0 : 1))
      .catch(() => process.exit(1));
  ' >/dev/null 2>&1; then
    CONSECUTIVE=$((CONSECUTIVE + 1))
    echo "[$i/30] web-${TARGET} readyz ok (${CONSECUTIVE}/${REQUIRED_CONSECUTIVE} consecutive)"
    if [ "$CONSECUTIVE" -ge "$REQUIRED_CONSECUTIVE" ]; then
      READY=1
      break
    fi
  else
    CONSECUTIVE=0
    echo "[$i/30] web-${TARGET} not ready yet"
  fi
  sleep 4
done

if [ "$READY" -ne 1 ]; then
  echo "web-${TARGET} never answered /readyz on tag ${TAG} within 2 minutes — web-${CURRENT} stays live and keeps 100% of traffic. Cleaning up web-${TARGET}:" >&2
  docker compose -f docker-compose.prod.yaml logs --tail 50 "web-${TARGET}" >&2
  docker compose -f docker-compose.prod.yaml stop "web-${TARGET}"
  docker compose -f docker-compose.prod.yaml rm -f "web-${TARGET}"
  echo "web-${TARGET} removed. web-${CURRENT} was never touched. Deploy failed." >&2
  exit 1
fi

echo "web-${TARGET} is ready on tag ${TAG}. Flipping Caddy's upstream from web-${CURRENT} to web-${TARGET}..."
CADDYFILE=/opt/portfolio/Caddyfile
if ! grep -qE "reverse_proxy web-(blue|green):8080" "$CADDYFILE"; then
  echo "Caddyfile has no web-blue/green upstream line to flip — aborting before touching anything." >&2
  docker compose -f docker-compose.prod.yaml stop "web-${TARGET}"
  docker compose -f docker-compose.prod.yaml rm -f "web-${TARGET}"
  exit 1
fi
# `>` (truncate-write into the existing inode), never `sed -i` (temp file +
# rename, i.e. a NEW inode): this file is bind-mounted into the caddy
# container as a single file, and Linux binds that mount to the inode
# present at mount time, not the path. `sed -i` orphans the running
# container's view of this file onto the old, now-unlinked inode forever —
# see /opt/caddy-reload.sh's own comment for the full incident this was
# first discovered in (silent 502s on netviz during that rollout).
NEW_CADDYFILE=$(sed -E -e "s/reverse_proxy web-(blue|green):8080/reverse_proxy web-${TARGET}:8080/" -e "s/^( +name )web-(blue|green)\$/\\1web-${TARGET}/" "$CADDYFILE")
printf '%s\n' "$NEW_CADDYFILE" > "$CADDYFILE"

if ! /opt/caddy-reload.sh; then
  echo "Caddy rejected the new config — reverting the upstream line, web-${CURRENT} stays live." >&2
  REVERTED_CADDYFILE=$(sed -E -e "s/reverse_proxy web-(blue|green):8080/reverse_proxy web-${CURRENT}:8080/" -e "s/^( +name )web-(blue|green)\$/\\1web-${CURRENT}/" "$CADDYFILE")
  printf '%s\n' "$REVERTED_CADDYFILE" > "$CADDYFILE"
  docker compose -f docker-compose.prod.yaml stop "web-${TARGET}"
  docker compose -f docker-compose.prod.yaml rm -f "web-${TARGET}"
  exit 1
fi

echo "$TARGET" > "$ACTIVE_SLOT_FILE"
echo "Cutover done, web-${TARGET} now serves all traffic. Removing old slot web-${CURRENT}..."
docker compose -f docker-compose.prod.yaml stop "web-${CURRENT}"
docker compose -f docker-compose.prod.yaml rm -f "web-${CURRENT}"

echo "Deploy of tag ${TAG} complete. Active slot: ${TARGET}."
