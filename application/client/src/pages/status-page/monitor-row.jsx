import { FormattedMessage } from 'react-intl';
import {
    ArrowTopRightOnSquareIcon,
    CircleStackIcon,
    ClockIcon,
    PencilSquareIcon,
    TrashIcon,
} from '@heroicons/react/24/outline';
import { StatusDot } from './status-shared-client.jsx';
import { BADGE, BADGE_HINT } from './status-shared.js';

import { displayStatus, fmtRelative, fmtUptime, uptimeColor } from './status-format.js';
import { UptimeBar, UptimeValue } from './uptime-bar.jsx';
import { IncidentList } from './incident-list.jsx';

// The subtitle line under a monitor name. Container-app monitors read
// "Azure Container App", plus the URL if one exists, plus a scale-to-zero note.
export function MonitorMeta({ monitor }) {
    const linkCls =
        'inline-flex min-w-0 max-w-full items-center gap-1 font-mono text-xs text-[var(--muted)] transition hover:text-[var(--accent)]';

    if (monitor.containerApp) {
        const scaled = monitor.runningStatus === 'ScaledToZero';
        return (
            <p className="truncate font-mono text-xs text-[var(--muted)]">
                Azure Container App
                {monitor.url && (
                    <>
                        {' · '}
                        <a
                            href={monitor.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline-offset-2 hover:text-[var(--accent)] hover:underline"
                        >
                            {monitor.url.replace(/^https?:\/\//, '')}
                        </a>
                    </>
                )}
                {scaled && ' · Idle — scaled to zero, wakes automatically on the next request'}
            </p>
        );
    }

    if (monitor.url) {
        return (
            <a
                href={monitor.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group ${linkCls}`}
            >
                <span className="truncate underline-offset-2 group-hover:underline">
                    {monitor.url.replace(/^https?:\/\//, '')}
                </span>
                <ArrowTopRightOnSquareIcon className="h-3 w-3 shrink-0 opacity-0 transition group-hover:opacity-100" />
            </a>
        );
    }

    // Metrion entries have neither a URL nor a Container App to describe, so
    // this slot — otherwise empty — carries the quiet source marker instead:
    // the same text-only treatment "Azure Container App" already uses above,
    // not a new badge component invented for one purpose.
    if (monitor.source === 'metrion') {
        return (
            <p className="flex items-center gap-1 truncate font-mono text-xs text-[var(--muted)]">
                <CircleStackIcon className="h-3 w-3 shrink-0" />
                <FormattedMessage id="status.source.metrion" defaultMessage="via Metrion" />
            </p>
        );
    }

    return null;
}

export function MonitorRow({
    monitor,
    admin,
    onEdit,
    onDelete,
    nested = false,
    rangeActive = false,
    subDaily = false,
}) {
    const status = displayStatus(monitor);
    const badge = BADGE[status] ?? BADGE.pending;
    const rowTitle =
        monitor.status === 'down'
            ? monitor.lastError || 'Down — no further error details available'
            : undefined;

    return (
        <div
            className={`border-b border-[var(--line)] ${nested ? 'py-3' : 'py-5'} last:border-0`}
            title={rowTitle}
        >
            <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                    <StatusDot status={status} />

                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[var(--text)]">
                            {monitor.name}
                        </p>
                        <MonitorMeta monitor={monitor} />
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                    {monitor.latencyMs != null && (
                        <span className="font-mono text-xs text-[var(--muted)]">
                            {monitor.latencyMs}ms
                        </span>
                    )}

                    <span
                        className="flex items-center gap-1.5 text-xs font-medium"
                        style={{ color: badge.color }}
                        title={BADGE_HINT[status]}
                    >
                        <badge.Icon className="h-4 w-4" /> {badge.label}
                    </span>

                    {admin && (
                        <>
                            <button
                                type="button"
                                onClick={() => onEdit(monitor)}
                                aria-label={`Edit ${monitor.name}`}
                                title="Edit"
                                className="cursor-pointer rounded-md p-1.5 text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                            >
                                <PencilSquareIcon className="h-4 w-4" />
                            </button>
                            <button
                                type="button"
                                onClick={() => onDelete(monitor)}
                                aria-label={`Remove ${monitor.name}`}
                                title="Remove"
                                className="cursor-pointer rounded-md p-1.5 text-[var(--muted)] transition hover:text-[var(--down)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                            >
                                <TrashIcon className="h-4 w-4" />
                            </button>
                        </>
                    )}
                </div>
            </div>

            <UptimeBar history={monitor.history} subDaily={subDaily} />

            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-2xs">
                <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    {rangeActive && monitor.uptime.range != null && (
                        <span style={{ color: uptimeColor(monitor.uptime.range) }}>
                            {fmtUptime(monitor.uptime.range)} ·{' '}
                            <FormattedMessage
                                id="status.range.periodLabel"
                                defaultMessage="period"
                            />
                        </span>
                    )}
                    <span style={{ color: uptimeColor(monitor.uptime.d30) }}>
                        <UptimeValue pct={monitor.uptime.d30} source={monitor.source} /> · 30d
                    </span>
                    <span style={{ color: uptimeColor(monitor.uptime.d7) }}>
                        <UptimeValue pct={monitor.uptime.d7} source={monitor.source} /> · 7d
                    </span>
                    <span style={{ color: uptimeColor(monitor.uptime.h24) }}>
                        <UptimeValue pct={monitor.uptime.h24} source={monitor.source} /> · 24h
                    </span>
                </span>
                <span className="flex items-center gap-1.5 text-[var(--muted)]">
                    <ClockIcon className="h-3.5 w-3.5" />
                    {monitor.status === 'pending'
                        ? 'Checking…'
                        : `checked ${fmtRelative(monitor.lastCheckedAt)}`}
                </span>
            </div>

            {/* Range-window latency (p50/p95), distinct from the live latencyMs
                pill above — only present when a range request actually reached
                Metrion's /uptime/range for this monitor (metrion-adapter.js). */}
            {rangeActive && monitor.latency?.p50 != null && (
                <p className="mt-1 font-mono text-2xs text-[var(--muted)]">
                    {monitor.latency.p95 != null ? (
                        <FormattedMessage
                            id="status.range.periodLatencyBoth"
                            defaultMessage="{p50}ms p50 · {p95}ms p95 for this period"
                            values={{ p50: monitor.latency.p50, p95: monitor.latency.p95 }}
                        />
                    ) : (
                        <FormattedMessage
                            id="status.range.periodLatencyP50"
                            defaultMessage="{p50}ms p50 for this period"
                            values={{ p50: monitor.latency.p50 }}
                        />
                    )}
                </p>
            )}

            {rangeActive && (
                <IncidentList
                    incidents={monitor.incidents}
                    totalIncidents={monitor.totalIncidents}
                />
            )}

            {monitor.status === 'down' && monitor.lastError && (
                <p
                    title={monitor.lastError}
                    className="mt-2 truncate rounded-md px-3 py-2 font-mono text-2xs"
                    style={{
                        background: 'color-mix(in srgb, var(--down) 10%, transparent)',
                        color: 'var(--down)',
                    }}
                >
                    {monitor.lastError}
                </p>
            )}

            {/* Where a Mongo-sourced row would show its red error line, a
                down Metrion entry has none to show — Metrion's numeric-only
                envelope carries no statusCode/error/runningStatus (ADR 0007
                §3). Left blank that reads as a rendering bug; this names the
                absence instead, in the page's existing quiet-note register
                rather than the alarming red used for an actual error. */}
            {monitor.source === 'metrion' && monitor.status === 'down' && (
                <p className="mt-2 rounded-md border border-dashed border-[var(--line)] px-3 py-2 font-mono text-2xs text-[var(--muted)]">
                    <FormattedMessage
                        id="status.metrion.noDetail"
                        defaultMessage="Metrion reports uptime only — no incident detail is available for this service."
                    />
                </p>
            )}
        </div>
    );
}

export function MonitorSkeleton() {
    return (
        <div className="animate-pulse border-b border-[var(--line)] py-5 last:border-0">
            <div className="mb-3 flex items-center justify-between gap-3">
                <div className="h-4 w-40 rounded bg-[var(--surface-2)]" />
                <div className="h-4 w-14 rounded bg-[var(--surface-2)]" />
            </div>
            <div className="h-7 rounded bg-[var(--surface-2)]" />
        </div>
    );
}
