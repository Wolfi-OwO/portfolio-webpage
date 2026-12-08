// Ramps concurrency against one URL and prints latency percentiles, throughput and errors per step.
// Stops climbing when more than 25% of a step fails, so a test never turns into an outage.
// Usage: node stress.mjs <url> [steps=10,30,60] [seconds=12]
const [url, stepsArg = '10,30,60', secondsArg = '12'] = process.argv.slice(2);
const steps = stepsArg.split(',').map(Number);
const seconds = Number(secondsArg);

const pct = (sorted, p) =>
    sorted.length ? sorted[Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length))] : 0;

async function step(concurrency) {
    const lat = [];
    let ok = 0,
        bad = 0,
        notModified = 0;
    const end = Date.now() + seconds * 1000;
    async function worker() {
        while (Date.now() < end) {
            const t = performance.now();
            try {
                const r = await fetch(url, { headers: { 'accept-encoding': 'gzip' } });
                await r.arrayBuffer();
                if (r.status === 200 || r.status === 304) {
                    ok++;
                    if (r.status === 304) notModified++;
                    lat.push(performance.now() - t);
                } else bad++;
            } catch {
                bad++;
            }
        }
    }
    await Promise.all(Array.from({ length: concurrency }, worker));
    lat.sort((a, b) => a - b);
    return {
        concurrency,
        rps: Math.round(ok / seconds),
        p50: Math.round(pct(lat, 50)),
        p95: Math.round(pct(lat, 95)),
        p99: Math.round(pct(lat, 99)),
        ok,
        bad,
        errPct: Math.round((bad / Math.max(1, ok + bad)) * 100),
    };
}

console.log(url);
for (const c of steps) {
    const r = await step(c);
    console.log(
        `  c=${String(r.concurrency).padStart(3)}  ${String(r.rps).padStart(5)} req/s  p50 ${String(r.p50).padStart(5)} ms  p95 ${String(r.p95).padStart(5)} ms  p99 ${String(r.p99).padStart(5)} ms  errors ${r.errPct}% (${r.bad}/${r.ok + r.bad})`,
    );
    if (r.errPct > 25) {
        console.log('  stopped: too many errors');
        break;
    }
}
