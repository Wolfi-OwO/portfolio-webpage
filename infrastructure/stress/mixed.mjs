// Mixed load: virtual users spread over all apps at the same time, each repeating a short browsing flow with
// think time. Prints per-app latency and errors for every step. Stops when more than 5% of a step fails.
// Usage: node mixed.mjs [steps=50,100,200,300] [seconds=50]
const steps = (process.argv[2] ?? '50,100,200,300').split(',').map(Number);
const seconds = Number(process.argv[3] ?? 50);

const H = (host) => `https://${host}.woofi-developments.at`;
const FLOWS = {
    // [weight, flow]; a flow is a list of paths fetched in order with think time between iterations
    netviz: { weight: 25, base: H('netviz'), paths: ['/', '/api/live'], assets: true },
    nutrilens: { weight: 25, base: H('nutrilens'), paths: ['/', '/readyz'], assets: true },
    portfolio: {
        weight: 20,
        base: 'https://www.woofi-developments.at',
        paths: ['/', '/api/projects', '/de'],
        assets: true,
    },
    burrow: { weight: 20, base: H('burrow'), paths: ['/', '/readyz'], assets: true },
    // Metrion allows 300 requests a minute per address, so only a few users: this one measures the limit, not the server.
    metrion: { weight: 0, base: H('metrion'), paths: ['/', '/version'], assets: false, fixed: 8 },
};
const names = Object.keys(FLOWS);
const stats = Object.fromEntries(names.map((n) => [n, { lat: [], ok: 0, bad: 0, limited: 0 }]));
const reset = () =>
    names.forEach((n) => Object.assign(stats[n], { lat: [], ok: 0, bad: 0, limited: 0 }));
const pct = (a, p) => (a.length ? a[Math.min(a.length - 1, Math.floor((p / 100) * a.length))] : 0);
const think = () => 1000 + Math.random() * 3000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function hit(name, url) {
    const s = stats[name];
    const t = performance.now();
    try {
        const r = await fetch(url, { headers: { 'accept-encoding': 'gzip' } });
        const body = await r.text();
        if (r.status === 429) s.limited++;
        else if (r.status >= 200 && r.status < 400) {
            s.ok++;
            s.lat.push(performance.now() - t);
        } else s.bad++;
        return body;
    } catch {
        s.bad++;
        return '';
    }
}

async function vu(name, until) {
    const f = FLOWS[name];
    let first = true;
    while (Date.now() < until) {
        for (const p of f.paths) {
            const html = await hit(name, f.base + p);
            // A first visit also downloads the main script and stylesheet; later visits find them cached.
            if (first && p === '/' && f.assets) {
                const assets = [...html.matchAll(/(?:src|href)="(\/assets\/[^"]+\.(?:js|css))"/g)]
                    .map((m) => m[1])
                    .slice(0, 2);
                await Promise.all(assets.map((a) => hit(name, f.base + a)));
            }
        }
        first = false;
        await sleep(think());
    }
}

function pickCounts(total) {
    const weighted = names.filter((n) => FLOWS[n].weight > 0);
    const sum = weighted.reduce((a, n) => a + FLOWS[n].weight, 0);
    const counts = {};
    for (const n of names)
        counts[n] = FLOWS[n].fixed ?? Math.round((total * FLOWS[n].weight) / sum);
    return counts;
}

for (const total of steps) {
    reset();
    const counts = pickCounts(total);
    const until = Date.now() + seconds * 1000;
    const workers = names.flatMap((n) => Array.from({ length: counts[n] }, () => vu(n, until)));
    await Promise.all(workers);
    let ok = 0,
        bad = 0;
    console.log(
        `STEP ${total} virtual users (${names.map((n) => `${n} ${counts[n]}`).join(', ')})`,
    );
    for (const n of names) {
        const s = stats[n];
        s.lat.sort((a, b) => a - b);
        ok += s.ok;
        bad += s.bad;
        console.log(
            `  ${n.padEnd(10)} ${String(Math.round(s.ok / seconds)).padStart(4)} req/s  p50 ${String(Math.round(pct(s.lat, 50))).padStart(5)} ms  p95 ${String(Math.round(pct(s.lat, 95))).padStart(5)} ms  p99 ${String(Math.round(pct(s.lat, 99))).padStart(5)} ms  errors ${s.bad}${s.limited ? `  rate-limited ${s.limited}` : ''}`,
        );
    }
    const errPct = Math.round((bad / Math.max(1, ok + bad)) * 100);
    console.log(`  total ${Math.round(ok / seconds)} req/s, errors ${errPct}%`);
    if (errPct > 5) {
        console.log('  stopped: more than 5% errors');
        break;
    }
}
