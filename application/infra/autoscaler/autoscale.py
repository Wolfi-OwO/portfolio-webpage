#!/usr/bin/env python3
"""Scales the stateless app containers on this VPS between 1 and `max` replicas.

Load of a container = the higher of its memory use and its CPU use, each as a share of the container's own limit
(measured 2026-12-08: the apps hit their CPU cap long before their memory, so memory alone would never trigger).
Load of an app = the mean over its replicas. At or above UP_AT for two checks in a row: one more replica.
A projected load below DOWN_AT for eight checks in a row: one fewer. Caddy finds the replicas by DNS (dynamic upstreams).
Burrow is deliberately not in the list: its scheduler, assistant queue and live events live inside one process.
"""
import json, os, subprocess, sys, time

UP_AT, DOWN_AT = 60.0, 50.0
UP_CHECKS, DOWN_CHECKS = 2, 8
UP_COOLDOWN, DOWN_COOLDOWN = 90, 300
HOST_RESERVE_MB = 800
STATE = "/var/lib/autoscaler/state.json"
DRY = "--dry-run" in sys.argv

APPS = [
    {"name": "netviz", "dir": "/opt/netviz", "compose": "docker-compose.prod.yml", "project": "netviz", "prefix": "netviz", "max": 4},
    {"name": "nutrilens", "dir": "/opt/nutrilens", "compose": "docker-compose.prod.yml", "project": "nutrilens", "prefix": "nutrilens", "min": 2, "max": 4},
    # One copy only: unfinished uploads and zip unpacking live on the replica that serves them. Removing a replica
    # under load on 2026-12-25 lost a 546 MB upload. Raise "max" again once Burrow hands that work over.
    {"name": "burrow", "dir": "/opt/burrow", "compose": "docker-compose.prod.yml", "project": "burrow", "prefix": "burrow", "max": 1, "slots": False},
    # The viewer is addressed as `viewer` on edge-net (its compose service name), which resolves to every replica.
    {"name": "metrion-viewer", "dir": "/opt/metrion", "compose": "docker-compose.prod.yml", "project": "metrion", "prefix": "viewer", "max": 2, "slots": False},
    {"name": "portfolio-web", "dir": "/opt/portfolio", "compose": "docker-compose.prod.yaml", "project": "portfolio", "prefix": "web", "max": 3},
]


def sh(*cmd):
    return subprocess.run(cmd, capture_output=True, text=True, timeout=120).stdout


def mem_available_mb():
    for line in open("/proc/meminfo"):
        if line.startswith("MemAvailable"):
            return int(line.split()[1]) // 1024
    return 0


def containers(project, service):
    out = sh("docker", "ps", "--filter", f"label=com.docker.compose.project={project}",
             "--filter", f"label=com.docker.compose.service={service}", "--format", "{{.Names}}")
    return [n for n in out.split() if n]


def load_of(names, stats):
    mems, cpus, limit_mb = [], [], 0
    for n in names:
        if n not in stats:
            continue
        mem_pct, cpu_pct = stats[n]
        info = json.loads(sh("docker", "inspect", n))[0]["HostConfig"]
        limit_mb = info["Memory"] // 1048576
        cores = info["NanoCpus"] / 1e9 if info["NanoCpus"] else 1.0
        mems.append(mem_pct)
        cpus.append(cpu_pct / (cores * 100) * 100)
    if not mems:
        return 0.0, 0.0, 0.0, limit_mb
    mem, cpu = sum(mems) / len(mems), sum(cpus) / len(cpus)
    return max(mem, cpu), mem, cpu, limit_mb


def main():
    state = json.load(open(STATE)) if os.path.exists(STATE) else {}
    raw = sh("docker", "stats", "--no-stream", "--format", "{{.Name}}|{{.MemPerc}}|{{.CPUPerc}}")
    stats = {}
    for line in raw.splitlines():
        p = line.split("|")
        if len(p) == 3:
            stats[p[0]] = (float(p[1].strip("%") or 0), float(p[2].strip("%") or 0))
    now = time.time()
    for app in APPS:
        if app.get("slots", True):
            slot = open(os.path.join(app["dir"], "active_slot")).read().strip()
            other = "blue" if slot == "green" else "green"
            service = f"{app['prefix']}-{slot}"
        else:
            other, service = None, app["prefix"]
        # A deploy is running while both slots are up: leave the stack alone until it has flipped.
        if other and containers(app["project"], f"{app['prefix']}-{other}"):
            print(f"{app['name']}: both slots running (deploy), skipped")
            continue
        names = containers(app["project"], service)
        n = len(names)
        load, mem, cpu, limit_mb = load_of(names, stats)
        s = state.setdefault(app["name"], {"up": 0, "down": 0, "last_change": 0})
        s["up"] = s["up"] + 1 if load >= UP_AT else 0
        # Only CPU divides over fewer replicas; a replica's own memory stays where it is.
        projected = max(mem, cpu * n / (n - 1)) if n > 1 else 100.0
        floor = app.get("min", 1)
        s["down"] = s["down"] + 1 if (n > floor and projected < DOWN_AT) else 0
        target = n
        since = now - s["last_change"]
        # Below the floor (a deploy starts one copy) no load is needed to add the next one.
        if 0 < n < floor or (s["up"] >= UP_CHECKS and n < app["max"] and since >= UP_COOLDOWN):
            if mem_available_mb() >= limit_mb + HOST_RESERVE_MB:
                target = n + 1
            else:
                print(f"{app['name']}: wants {n + 1} replicas but the host has {mem_available_mb()} MB available, not scaling")
        elif s["down"] >= DOWN_CHECKS and n > floor and since >= DOWN_COOLDOWN:
            target = n - 1
        print(f"{app['name']}: service={service} replicas={n} load={load:.0f}% up={s['up']} down={s['down']} -> {target}")
        if target != n and not DRY:
            out = subprocess.run(["docker", "compose", "-f", app["compose"], "up", "-d", "--no-recreate",
                                  "--scale", f"{service}={target}", service], cwd=app["dir"],
                                 capture_output=True, text=True, timeout=300)
            print(f"{app['name']}: scaled {n} -> {target} (exit {out.returncode})")
            s["last_change"], s["up"], s["down"] = now, 0, 0
    os.makedirs(os.path.dirname(STATE), exist_ok=True)
    json.dump(state, open(STATE, "w"))


main()
