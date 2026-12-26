# ═══════════════════════════════════════════════════════════════════════════
# BUILD/RUNTIME STAGE — single-stage build for the Express backend
# ═══════════════════════════════════════════════════════════════════════════
FROM node:26-alpine AS backend
WORKDIR /app

# Upgrade base packages to get latest security fixes
RUN apk upgrade --no-cache

# Install dependencies first (better layer caching — deps only reinstall when a
# manifest changes, not on every source edit).
#
# The three packages are one npm workspace, so there is a single lockfile at the
# root and `npm ci` has to run from there. `--workspace` narrows the install to
# the server: the client's build-time deps and the jobs' Azure SDK have no
# business in the runtime image.
COPY package.json package-lock.json ./
COPY application/package.json ./application/
# npm is not needed once the dependencies are installed, and the copy bundled in the base image carries unpatched dependencies.
RUN npm ci --omit=dev --workspace @portfolio/server \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack

# The server source and the client bundle built by an earlier CI step, at the same
# relative places as in the repository: src/server.js walks up to ../client/dist.
COPY application/src ./application/src
COPY application/client/dist ./application/client/dist

# ═══════════════════════════════════════════════════════════════════════════
# OCI IMAGE METADATA — build args with defaults, overridable via --build-arg
# ═══════════════════════════════════════════════════════════════════════════

# Image version (e.g. from a git tag/release)
ARG APP_VERSION=0.0.0-dev
# Short git commit hash, identifies the exact source state
ARG VCS_REF=unknown
# Timestamp of the image build (ISO 8601, passed in by CI)
ARG BUILD_DATE
# Human-readable display name of the app
ARG APP_TITLE="Portfolio Webpage"
# Short description of what the app does
ARG APP_DESCRIPTION="Personal developer portfolio built with React, Express and MongoDB"
# Publisher/organization
ARG APP_VENDOR="Woofi-Developments"
# Author(s) of the application
ARG APP_AUTHORS="Woofi-Developments"
# Project/documentation URL
ARG APP_URL="https://github.com/Wolfi-OwO/portfolio-webpage"
# Source code repository URL
ARG APP_SOURCE="https://github.com/Wolfi-OwO/portfolio-webpage"
# License of the application (SPDX identifier)
ARG APP_LICENSES="MIT"

# LABELs write the above ARGs into the image as standard OCI metadata
# (readable e.g. via `docker inspect` or registries/dashboards)
LABEL org.opencontainers.image.title="${APP_TITLE}" \
    org.opencontainers.image.description="${APP_DESCRIPTION}" \
    org.opencontainers.image.vendor="${APP_VENDOR}" \
    org.opencontainers.image.authors="${APP_AUTHORS}" \
    org.opencontainers.image.url="${APP_URL}" \
    org.opencontainers.image.source="${APP_SOURCE}" \
    org.opencontainers.image.licenses="${APP_LICENSES}" \
    org.opencontainers.image.version="${APP_VERSION}" \
    org.opencontainers.image.revision="${VCS_REF}" \
    org.opencontainers.image.created="${BUILD_DATE}"

# ═══════════════════════════════════════════════════════════════════════════
# RUNTIME ENV — mirror build metadata into env vars so /api/info can surface
# it in the footer (LABELs are not readable by the running process)
# ═══════════════════════════════════════════════════════════════════════════
ENV APP_VERSION=${APP_VERSION}
ENV APP_BUILD_DATE=${BUILD_DATE}
ENV APP_REVISION=${VCS_REF}
ENV APP_REPOSITORY_URL=${APP_SOURCE}
ENV APP_TITLE=${APP_TITLE}
ENV APP_DESCRIPTION=${APP_DESCRIPTION}
ENV APP_VENDOR=${APP_VENDOR}
ENV APP_AUTHORS=${APP_AUTHORS}
ENV APP_LICENSES=${APP_LICENSES}

# ═══════════════════════════════════════════════════════════════════════════
# RUNTIME CONFIG
# ═══════════════════════════════════════════════════════════════════════════

# Set production mode
ENV NODE_ENV=production
ENV PORT=8080
ENV BINDADDRESS=0.0.0.0

# Set user to node -> no admin user needed
USER node

# Expose port
EXPOSE 8080

# Healthcheck — periodically verifies the app is responsive
# (hits the liveness route set up by utils/health-checks.js; wget is present
# in node:22-alpine by default, curl is not)
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \
  CMD wget --no-verbose --tries=1 --spider "http://127.0.0.1:${PORT}/api/live" || exit 1

# Graceful shutdown signal
STOPSIGNAL SIGINT

# Start Express
CMD ["node", "application/src/server.js"]