import { FormattedMessage } from 'react-intl';
import { ArrowPathIcon, ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { StatusDot } from './status-shared-client.jsx';
import { BADGE } from './status-shared.js';

import { fmtRelative } from './status-format.js';

export function OverallBanner({ report, upCount, total, error, onRetry }) {
    if (!report && error) {
        return (
            <div
                className="mb-6 flex flex-wrap items-center gap-4 rounded-lg border p-5"
                style={{
                    borderColor: `color-mix(in srgb, var(--down) 35%, var(--line))`,
                    background: `color-mix(in srgb, var(--down) 8%, var(--surface))`,
                }}
            >
                <span className="h-3 w-3 shrink-0 rounded-full bg-[var(--down)]" />
                <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-[var(--text)]">
                        Couldn&apos;t load the status report
                    </p>
                    <p className="font-mono text-xs text-[var(--muted)]">
                        The status service didn&apos;t respond. Retrying automatically.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={onRetry}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                    <ArrowPathIcon className="h-4 w-4" /> Try again
                </button>
            </div>
        );
    }

    if (!report) {
        return (
            <div className="mb-6 flex animate-pulse items-center gap-4 rounded-lg border border-[var(--line)] bg-[var(--surface)] p-5">
                <span className="h-3 w-3 shrink-0 rounded-full bg-[var(--line)]" />
                <p className="font-mono text-sm text-[var(--muted)]">
                    Connecting to status service…
                </p>
            </div>
        );
    }

    const allOperational = report.status === 'operational' || report.status === 'idle';
    const label = allOperational
        ? 'All systems operational'
        : report.status === 'degraded'
          ? 'Degraded performance'
          : report.status === 'pending'
            ? 'Awaiting first checks'
            : upCount === 0 && total > 0
              ? 'Major outage'
              : 'Partial outage';
    const tint = allOperational
        ? 'var(--live)'
        : report.status === 'degraded'
          ? BADGE.degraded.color
          : report.status === 'pending'
            ? 'var(--muted)'
            : 'var(--down)';

    return (
        <div className="mb-6">
            <div
                className="flex items-center gap-4 rounded-lg border p-5"
                style={{
                    borderColor: `color-mix(in srgb, ${tint} 35%, var(--line))`,
                    background: `color-mix(in srgb, ${tint} 8%, var(--surface))`,
                }}
            >
                <StatusDot status={report.status} size="lg" />
                <div className="min-w-0 flex-1">
                    <p className="text-base font-semibold text-[var(--text)]">{label}</p>
                    <p className="font-mono text-xs text-[var(--muted)]">
                        checks every {Math.round(report.checkIntervalMs / 1000)}s
                    </p>
                </div>
            </div>

            {/* A background poll failed, but the last known report is still shown
                above rather than blanked — this note says so instead of leaving the
                user to wonder whether what they're looking at is current. */}
            {error && (
                <div className="mt-2 flex flex-wrap items-center gap-3 rounded-md border border-[var(--line)] bg-[var(--surface)] px-4 py-2 font-mono text-xs text-[var(--muted)]">
                    <ExclamationTriangleIcon
                        className="h-4 w-4 shrink-0"
                        style={{ color: 'var(--down)' }}
                    />
                    <span>Last update failed — showing the most recently known status.</span>
                    <button
                        type="button"
                        onClick={onRetry}
                        className="ml-auto inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-[var(--line)] px-2.5 py-1 font-semibold text-[var(--text)] transition hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                        <ArrowPathIcon className="h-3.5 w-3.5" /> Retry
                    </button>
                </div>
            )}
        </div>
    );
}

// Task 15's stale/staleSince flag, surfaced. Distinct from OverallBanner's own
// error note above: that one fires when a background POLL just failed and the
// prior report is shown as a fallback; this one fires when the REPORT ITSELF
// (however it got here — including a fresh, successful poll) is Metrion's
// last-known-good snapshot because the live feed hasn't answered recently.
// Muted tone, not the alarming red of an outage — the data may well still be
// "operational", just not confirmed as of right now.
export function StaleNote({ staleSince }) {
    return (
        <div className="mb-6 flex flex-wrap items-center gap-3 rounded-md border border-[var(--line)] bg-[var(--surface)] px-4 py-2 font-mono text-xs text-[var(--muted)]">
            <ExclamationTriangleIcon className="h-4 w-4 shrink-0" />
            <span>
                <FormattedMessage
                    id="status.stale.note"
                    defaultMessage="Showing the last known data — the live feed hasn't answered since {since}."
                    values={{
                        since: staleSince ? fmtRelative(Date.parse(staleSince)) : 'a while ago',
                    }}
                />
            </span>
        </div>
    );
}
