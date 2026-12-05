import { FormattedMessage } from 'react-intl';
import { SEVERITY, fmtDate, fmtDateTime, fmtDuration, formatMaxDecimals } from './status-shared.js';

import { summarizeHistory } from './status-format.js';

// Metrion entries are new to this page and share no history with the "—"
// convention Mongo's pending monitors already trained users on, so a null
// value here spells out "no data" instead of reusing a dash that could be
// misread as a stale value rather than an absent one. Mongo-sourced null
// uptime keeps the existing dash — unchanged, per scope.
export function UptimeValue({ pct, source }) {
    if (pct != null) return `${formatMaxDecimals(pct)}%`;
    if (source === 'metrion') {
        return <FormattedMessage id="status.uptime.noData" defaultMessage="no data" />;
    }
    return '—';
}

// One day's bar with a hover/focus popover: date, severity, and downtime that
// day. Focusable so keyboard users can inspect individual days the same way a
// mouse hover does; the tooltip shows on focus as well as hover.
export function DayBar({ day, index = 0, total = 90, subDaily = false }) {
    const info = SEVERITY[day.severity] ?? SEVERITY['no-data'];
    const label = day.downMs > 0 ? `${info.label}, ${fmtDuration(day.downMs)} down` : info.label;
    // A range request can come back hourly/minute-granular (server auto-picks
    // bucket width to stay under 2000 buckets) — the date-only label reads as
    // a bug when several consecutive bars share one calendar day, so
    // sub-daily buckets get a time on the tooltip too.
    const dateLabel = subDaily ? fmtDateTime(day.day) : fmtDate(day.day);

    // A centred w-60 popover overhangs the container on the first and last few
    // bars; pin those to the bar's edge so the tooltip stays on-screen.
    const anchor =
        index < 4 ? 'left-0' : index >= total - 4 ? 'right-0' : 'left-1/2 -translate-x-1/2';

    return (
        <div
            role="img"
            tabIndex={0}
            aria-label={`${dateLabel}: ${label}`}
            className="group/bar relative flex-1 rounded-[2px] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
            <div className="h-7 rounded-[2px] transition-colors" style={{ background: info.bar }} />

            <div
                className={`pointer-events-none absolute bottom-full z-20 mb-2 w-60 max-w-[80vw] opacity-0 transition-opacity duration-150 group-hover/bar:opacity-100 group-focus/bar:opacity-100 ${anchor}`}
            >
                <div className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-3 shadow-lg">
                    <p className="text-xs font-semibold text-[var(--text)]">{dateLabel}</p>

                    <div className="mt-2 flex items-center gap-2 rounded-md border border-[var(--line)] px-2.5 py-1.5">
                        <info.Icon className="h-4 w-4 shrink-0" style={{ color: info.bar }} />
                        <span className="text-xs font-medium text-[var(--text)]">{info.label}</span>
                        {day.downMs > 0 && (
                            <span className="ml-auto shrink-0 font-mono text-2xs text-[var(--muted)]">
                                {fmtDuration(day.downMs)}
                            </span>
                        )}
                    </div>
                </div>

                <div className="absolute left-1/2 top-full h-2.5 w-2.5 -translate-x-1/2 -translate-y-1.5 rotate-45 border-b border-r border-[var(--line)] bg-[var(--surface)]" />
            </div>
        </div>
    );
}

export function UptimeBar({ history, subDaily = false }) {
    // The summary lives in an sr-only caption so screen readers get the gist in
    // one stop instead of being forced through every day's bar; the focusable
    // bars below carry the per-day detail.
    return (
        <figure className="m-0">
            <figcaption className="sr-only">{summarizeHistory(history, subDaily)}</figcaption>
            <div className="flex h-7 items-stretch gap-[2px]">
                {history.map((day, index) => (
                    <DayBar
                        key={index}
                        day={day}
                        index={index}
                        total={history.length}
                        subDaily={subDaily}
                    />
                ))}
            </div>
        </figure>
    );
}

export function UptimeLegend({ subDaily = false }) {
    const items = [
        ['operational', SEVERITY.operational.bar],
        ['minor ≥0.5%', SEVERITY.minor.bar],
        ['major ≥5%', SEVERITY.major.bar],
        ['critical ≥20%', SEVERITY.critical.bar],
        ['no data', SEVERITY['no-data'].bar],
    ];
    return (
        <div
            className="hidden flex-wrap items-center justify-end gap-x-3 gap-y-1 font-mono text-2xs text-[var(--muted)] sm:flex"
            title={`Share of ${subDaily ? 'a bucket' : 'a day'} the service was down; matches the server's severityFor bands`}
        >
            {items.map(([label, bar]) => (
                <span key={label} className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-sm" style={{ background: bar }} /> {label}
                </span>
            ))}
        </div>
    );
}

export function StatTile({ label, value, Icon, hint }) {
    return (
        <div className="rounded-lg border border-[var(--line)] bg-[var(--surface)] p-4">
            <div className="flex items-center gap-1.5 text-[var(--muted)]">
                <Icon className="h-4 w-4" />
                <p className="text-xs font-medium">{label}</p>
            </div>
            <p className="mt-2 font-mono text-2xl font-semibold text-[var(--text)]">{value}</p>
            {hint && <p className="mt-1 font-mono text-xs text-[var(--muted)]">{hint}</p>}
        </div>
    );
}
