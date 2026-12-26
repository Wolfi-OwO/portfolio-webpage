# Scaling and load testing the VPS

The VPS has 8 GB of RAM and 4 vCPUs. The container limits already add up to about 12 GB, mostly the two model
containers of Burrow (3 GB and 2.25 GB), so the headroom is shared and the scaler checks the host before it adds
anything.

## Measured 2026-12-08 (memory limit, memory used while idle)

| Container         | Limit            | Used    |
| ----------------- | ---------------- | ------- |
| burrow            | 512 MB           | 53 MB   |
| burrow-db         | 512 MB           | 41 MB   |
| burrow-llm        | 3072 MB          | 2291 MB |
| burrow-vision     | 2304 MB          | 1141 MB |
| metrion-db        | 512 MB           | 188 MB  |
| metrion-ingest    | 256 MB           | 54 MB   |
| metrion-viewer    | 384 MB           | 35 MB   |
| netviz            | 256 MB (was 128) | 98 MB   |
| nutrilens         | 256 MB (was 128) | 49 MB   |
| nutrilens-db      | 512 MB           | 37 MB   |
| nutrilens-ai      | 2048 MB          | 62 MB   |
| portfolio web     | 768 MB (was 512) | 264 MB  |
| portfolio azurite | 256 MB           | 91 MB   |
| caddy             | 128 MB           | 53 MB   |

Under load the app containers run out of CPU long before memory: NutriLens reached 75% CPU at 22% memory, because
each app container is capped at 0.3 to 0.5 of a core. So the scaler looks at the higher of the two.

## Scale-out

`autoscaler/autoscale.py` runs every 15 s (systemd timer). Load of a container is its memory or CPU use, whichever is
higher, as a share of its own limit. At 60% or more for two checks in a row it adds a replica (maximum 3, portfolio 2,
only while the host keeps 800 MB free beyond the replica's limit). When the load projected onto one replica fewer stays
under 50% for eight checks it removes one. Caddy finds the replicas by DNS (`dynamic a` in the Caddyfile, refreshed every
5 s, `least_conn`, failed dials retried for 3 s). The blue/green `deploy.sh` of each app flips the `reverse_proxy` line
and the `name` line below it together.

Scaled: netviz, nutrilens, portfolio web (blue/green slots), burrow (up to 2) and the metrion viewer (up to 2).
Not scaled on purpose: the databases and the two model containers of Burrow, and Metrion's ingest service.

Burrow was rewritten to allow it. What used to live in one process now lives in PostgreSQL: the background jobs run
on one leader replica (an advisory lock, another replica takes over when it goes away), live events travel between
replicas with LISTEN/NOTIFY, the assistant queue is a set of lock slots counted over all replicas, and the per-account
guards (one import, export, duplicate cleanup) and the progress of "Sort now" are in the database too. Rate limits stay
per replica, so the effective limit is the configured one times the number of replicas.

Burrow, 60 connections, one replica then two: 142 to 289 req/s, p50 306 to 188 ms, p95 1196 to 476 ms.

Result of the first run (NutriLens, 60 connections for 60 s): load 123%, a second replica after 30 s, throughput 29 to
97 requests per second, median latency 1373 to 407 ms.

## Stress test

```sh
node stress/stress.mjs https://example.org/path 10,30,60 12   # concurrency steps, seconds per step
stress/watch.sh 'netviz' 46                                     # peak memory/CPU of matching containers
```

It stops climbing when more than 25% of a step fails. Metrion rate-limits one address to 300 requests a minute and
answers 429 beyond that; that is the limit working, not a failure.

## Mixed load test and what it found (2026-12-08, VPS 6 vCPU / 12 GB)

`stress/mixed.mjs` sends a realistic mix of page loads with think time to all five apps at the same time
(`node mixed.mjs 100,200,300,400,500 45`), `stress/sample.sh` prints host CPU, free memory and replica counts every
5 s on the server. Result at 500 virtual users: 0 errors, 351 req/s, host CPU 55-85 %, p50 120-160 ms, p95 1.3-3.3 s.

What broke on the way, in order, and the fix that is now in the compose files:

- Caddy, the single door for every app, was the bottleneck twice. At 128 MB / 0.25 cpu it was starved at 50 users; at
  512 MB the kernel OOM-killed it at 300 users and every connection dropped. It now has 2 GB and no `cpus` cap
  (a cap of 1.5 gave `GOMAXPROCS=1`).
- After a reboot both blue/green slots start again; the inactive one must be stopped or the scaler refuses to act.
- Monitoring data must not depend on Caddy: the on-host collectors post to the ingest service on `127.0.0.1:8090`.
- Metrion thresholds are absolute numbers tied to container limits, change a limit and change them too.
- The load comes from one address, so Metrion's 300 requests per minute limit was only exercised with 8 users.

Run it against production only with someone watching: it can take the sites down.
