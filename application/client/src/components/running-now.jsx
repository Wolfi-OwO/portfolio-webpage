import { useEffect, useState } from 'react';
import { defineMessages, useIntl } from 'react-intl';

// What is running right now, read from the same /api/status the status page uses. It is the
// proof for the headline, so it shows measured numbers (30-day uptime, mean response time)
// and nothing is invented: when the request fails the block is left out entirely.
const STATUS_URL = 'https://status.woofi-developments.at';
const LABEL = defineMessages({
    Burrow: { id: 'now.burrow', defaultMessage: 'private file drive' },
    Metrion: { id: 'now.metrion', defaultMessage: 'infrastructure metrics' },
    'Network Visualizer': { id: 'now.netviz', defaultMessage: 'network simulator' },
    Nutrilens: { id: 'now.nutrilens', defaultMessage: 'nutrition tracking' },
    Portfolio: { id: 'now.portfolio', defaultMessage: 'this site' },
    'ML Visualizer': { id: 'now.ml', defaultMessage: 'machine learning lessons' },
    Kontor: { id: 'now.kontor', defaultMessage: 'back office for one person' },
});
const TEXT = defineMessages({
    title: { id: 'now.title', defaultMessage: 'running now' },
    columns: { id: 'now.columns', defaultMessage: '30-day uptime · last response' },
    aria: { id: 'now.aria', defaultMessage: 'Services running right now' },
    checked: { id: 'now.checked', defaultMessage: 'checked {time}' },
    live: { id: 'now.live', defaultMessage: 'live' },
    operational: { id: 'now.operational', defaultMessage: 'all operational' },
    page: { id: 'now.page', defaultMessage: 'status page' },
});
// Anything else (pending, unknown) stays the neutral grey dot.
// Never checked is not the same as down; anything else that is not fine must still show red.
const DOT = { operational: 'ok', idle: 'ok', pending: '' };
const ORDER = [
    'Portfolio',
    'Burrow',
    'Metrion',
    'Network Visualizer',
    'Nutrilens',
    'ML Visualizer',
    'Kontor',
];

function meanLatency(group) {
    const v = group.monitors.map((m) => m.latencyMs).filter((n) => Number.isFinite(n));
    return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
}

export default function RunningNow() {
    const intl = useIntl();
    const t = (m, v) => intl.formatMessage(m, v);
    const [data, setData] = useState(null);

    useEffect(() => {
        let alive = true;
        fetch('/api/status')
            .then((r) => (r.ok ? r.json() : Promise.reject()))
            .then((d) => alive && setData(d))
            .catch(() => {});
        return () => {
            alive = false;
        };
    }, []);

    // Phones and tablets get one line that leads to the status page in place of the whole panel.
    const link = (
        <a className="now-link" href={STATUS_URL}>
            <span
                className={`now-dot ${data?.status ? (data.status === 'operational' ? 'ok' : 'bad') : ''}`}
                aria-hidden="true"
            />
            <span>{t(TEXT.page)}</span>
            {data?.status && (
                <span className="now-state">
                    {data.status === 'operational' ? t(TEXT.operational) : data.status}
                </span>
            )}
        </a>
    );

    // The slot keeps its height before the data arrives, so the content below does not jump.
    if (!data?.groups?.length)
        return (
            <>
                {link}
                <div className="now-slot" aria-hidden="true" />
            </>
        );

    // Only these seven apps are shown. A new monitor added later (a staging host, a test app) must not
    // appear on the home page by itself; adding a product here is a deliberate decision.
    const rows = data.groups
        .filter((g) => ORDER.includes(g.name))
        .sort((a, b) => ORDER.indexOf(a.name) - ORDER.indexOf(b.name));
    const newest = rows
        .flatMap((g) => g.monitors.map((m) => Date.parse(m.lastCheckedAt)))
        .filter(Number.isFinite)
        .sort((a, b) => b - a)[0];
    const checked = newest
        ? new Date(newest).toLocaleTimeString(intl.locale, { hour: '2-digit', minute: '2-digit' })
        : null;

    return (
        <>
            {link}
            <aside className="now" aria-label={t(TEXT.aria)}>
                <div className="now-h">
                    <span>{t(TEXT.title)}</span>
                    <span>{t(TEXT.columns)}</span>
                </div>
                <ul>
                    {rows.map((g, i) => (
                        <li key={g.name} style={{ '--i': i }}>
                            <span
                                className={`now-dot ${DOT[g.status ?? 'pending'] ?? 'bad'}`}
                                role="img"
                                aria-label={g.status}
                            />
                            <b>{g.name}</b>
                            <span className="now-d">{LABEL[g.name] ? t(LABEL[g.name]) : ''}</span>
                            <span className="now-n">
                                {g.uptime?.d30 != null ? `${g.uptime.d30}%` : ''}
                                {meanLatency(g) != null ? ` · ${meanLatency(g)} ms` : ''}
                            </span>
                        </li>
                    ))}
                </ul>
                <div className="now-f">
                    <span>
                        {checked ? t(TEXT.checked, { time: checked }) : t(TEXT.live)} ·{' '}
                        {data.status === 'operational' ? t(TEXT.operational) : data.status}
                    </span>
                    <a href={STATUS_URL}>{t(TEXT.page)}</a>
                </div>
            </aside>
        </>
    );
}
