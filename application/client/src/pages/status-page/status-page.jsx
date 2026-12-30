import { useCallback, useEffect, useState } from 'react';
import { FormattedMessage, useIntl } from 'react-intl';
import {
    ArrowLeftIcon,
    ArrowPathIcon,
    CheckCircleIcon,
    CircleStackIcon,
    ClockIcon,
    ExclamationTriangleIcon,
    PlusIcon,
    ServerIcon,
} from '@heroicons/react/24/outline';
import { authHeaders, isAdmin } from '../../utils/auth.js';
import { usePageMeta } from '../../hooks/usePageMeta.js';
import { RangeSelector } from './status-shared-client.jsx';
import { useRangeState, toApiRange } from './status-shared.js';

import { DAY_MS, POLL_MS, fmtRangeSpan, median, round1 } from './status-format.js';
import { StatTile, UptimeLegend } from './uptime-bar.jsx';
import { OverallBanner, StaleNote } from './overall-banner.jsx';
import { MonitorRow, MonitorSkeleton } from './monitor-row.jsx';
import { MonitorForm } from './monitor-form.jsx';
import { GroupSection } from './group-section.jsx';
export default function StatusPage() {
    usePageMeta(
        'Service status',
        'Live uptime for NetViz, Burrow, Metrion, Kontor, nutrilens and the Woofi Developments website.',
    );
    const intl = useIntl();

    const [report, setReport] = useState(null);
    const [loadError, setLoadError] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
    const [admin] = useState(() => isAdmin());
    const [editingMonitor, setEditingMonitor] = useState(null);

    // Task 16: the picker's selected range, `null` for the default "current"
    // view. Everything about the picker itself (URL sync, back/forward,
    // custom-date validation) lives in useRangeState, shared with
    // IncidentsPage — see status-shared.js.
    const {
        rangeParam,
        activePreset,
        rangeError,
        setRangeError,
        customOpen,
        draftFrom,
        draftTo,
        setDraftFrom,
        setDraftTo,
        fromError,
        toError,
        handlePreset,
        handleToggleCustom,
        handleFromBlur,
        handleToBlur,
        handleApplyCustom,
    } = useRangeState();

    const load = useCallback(() => {
        const url = new URL('/api/status', window.location.origin);
        if (rangeParam) {
            const apiRange = toApiRange(rangeParam);
            url.searchParams.set('from', apiRange.from);
            url.searchParams.set('to', apiRange.to);
        }

        // A request that never answers must not leave the page waiting: after 20 s it counts as a failed poll,
        // the last report stays on screen and the next poll tries again.
        const signal = AbortSignal.timeout(20_000);
        return fetch(url, admin ? { headers: authHeaders(), signal } : { signal })
            .then((response) => {
                if (response.ok) return response.json();
                // A bad range (from>to, a hand-edited URL, a link stale enough
                // to predate the server's own floor) is a validation problem
                // with the picker's input, not a service-down fetch crash —
                // it gets its own message next to the picker instead of the
                // generic "couldn't load" banner below.
                if (response.status === 400 && rangeParam) {
                    throw new Error('range');
                }
                return null;
            })
            .then((data) => {
                if (data) {
                    setReport(data);
                    setLoadError(false);
                    setRangeError('');
                } else if (data !== undefined) {
                    // A non-ok response is a failed load, not "no data".
                    setLoadError(true);
                }
            })
            .catch((err) => {
                if (err?.message === 'range') {
                    setRangeError(
                        intl.formatMessage({
                            id: 'status.range.error.invalid',
                            defaultMessage:
                                'This date range could not be loaded — pick a different one.',
                        }),
                    );
                    return;
                }
                // A failed poll keeps the last known report on screen; the error
                // state below only renders when there is nothing to fall back on,
                // so this stays silent for a stale-but-there report.
                setLoadError(true);
            });
    }, [admin, rangeParam, intl, setRangeError]);

    useEffect(() => {
        let active = true;
        load();
        const interval = setInterval(() => {
            if (active) load();
        }, POLL_MS);
        return () => {
            active = false;
            clearInterval(interval);
        };
    }, [load]);

    async function handleRefresh() {
        setRefreshing(true);
        await load();
        setRefreshing(false);
    }

    async function handleCreate({ name, url, group, metrionKey }) {
        const response = await fetch('/api/monitors', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', ...authHeaders() },
            body: JSON.stringify({ name, url, group, metrionKey }),
        });
        if (!response.ok) {
            const payload = await response.json().catch(() => ({}));
            throw new Error(payload.message || 'Failed to add monitor.');
        }
        await load();
    }

    async function handleUpdate(monitor, { name, url, group, metrionKey }) {
        const response = await fetch(`/api/monitors/${monitor._id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', ...authHeaders() },
            body: JSON.stringify({ name, url, group, metrionKey }),
        });
        if (!response.ok) {
            const payload = await response.json().catch(() => ({}));
            throw new Error(payload.message || 'Failed to update monitor.');
        }
        setEditingMonitor(null);
        await load();
    }

    async function handleDelete(monitor) {
        const confirmed = window.confirm(`Remove "${monitor.name}" from monitoring?`);
        if (!confirmed) return;

        const response = await fetch(`/api/monitors/${monitor._id}`, {
            method: 'DELETE',
            headers: { ...authHeaders() },
        });
        if (!response.ok && response.status !== 204) {
            window.alert('Failed to remove monitor.');
            return;
        }
        setEditingMonitor((current) => (current?._id === monitor._id ? null : current));
        await load();
    }

    const groups = report?.groups ?? [];
    const ungrouped = report?.ungrouped ?? [];
    const monitors = [...groups.flatMap((g) => g.monitors), ...ungrouped];
    const existingGroups = groups.map((g) => g.name);
    // Only claim two data sources when Metrion actually contributed an entry —
    // with METRION_STATUS_URL unset, mergeWithMetrion returns Mongo entries
    // only, and naming a source that isn't present would be its own gap.
    const hasMetrion = monitors.some((m) => m.source === 'metrion');

    const upCount = monitors.filter(
        (m) => m.status === 'operational' || m.status === 'idle',
    ).length;
    const known30d = monitors.map((m) => m.uptime.d30).filter((pct) => pct != null);
    const avgUptime = known30d.length
        ? round1(known30d.reduce((sum, pct) => sum + pct, 0) / known30d.length)
        : null;
    // Median of the per-monitor 24 h p50s, not a mean: one slow outlier used to
    // drag the old mean of latest samples from ~400 ms to ~970 ms. p95 shows the
    // worst monitor's p95, so it is labelled as such. Monitors without `latency`
    // (Metrion-sourced, or an API that predates the field) sit out.
    const latencyStats = monitors.map((m) => m.latency).filter((l) => l?.p50 != null);
    const p50 = latencyStats.length ? Math.round(median(latencyStats.map((l) => l.p50))) : null;
    const worstP95 = latencyStats.some((l) => l.p95 != null)
        ? Math.round(Math.max(...latencyStats.map((l) => l.p95).filter((v) => v != null)))
        : null;

    // A picked range only actually changes what's rendered when the source
    // supports it — `rangeUnsupported` means the server quietly served the
    // default report instead, and monitors carry no `.uptime.range`/`.latency`
    // /`.incidents` in that case, so period-specific UI stays off.
    const rangeActive = Boolean(rangeParam) && !report?.rangeUnsupported;
    // Bucket width from the server's own `range` metadata (buckets are evenly
    // spaced across [from, to)) — under a day means the history bars are
    // hourly/minute-granular and need a time on their labels, not just a date.
    const subDaily =
        rangeActive && report?.range?.bucketCount > 0
            ? (Date.parse(report.range.to) - Date.parse(report.range.from)) /
                  report.range.bucketCount <
              DAY_MS
            : false;

    const periodUptimeValues = monitors.map((m) => m.uptime?.range).filter((pct) => pct != null);
    const periodAvgUptime = periodUptimeValues.length
        ? round1(periodUptimeValues.reduce((sum, pct) => sum + pct, 0) / periodUptimeValues.length)
        : null;

    return (
        <main className="min-h-screen overflow-x-clip bg-[var(--bg)] text-[var(--text)] transition-colors duration-300">
            <div className="mx-auto max-w-4xl px-6 py-12 lg:py-16">
                <div className="mb-6 flex items-center gap-3">
                    <h1 className="text-3xl font-semibold tracking-tight text-[var(--text)]">
                        Status
                    </h1>

                    <div className="flex-1" />

                    <a
                        href="/incidents"
                        className="rounded-md px-2.5 py-1.5 text-xs font-semibold text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                        <FormattedMessage
                            id="status.incidents.navLink"
                            defaultMessage="Incidents"
                        />
                    </a>

                    <button
                        type="button"
                        onClick={handleRefresh}
                        aria-label="Refresh"
                        title="Refresh"
                        className="cursor-pointer rounded-md p-2 text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                        <ArrowPathIcon className={`h-5 w-5 ${refreshing ? 'animate-spin' : ''}`} />
                    </button>
                </div>

                <RangeSelector
                    activePreset={activePreset}
                    onPreset={handlePreset}
                    customOpen={customOpen}
                    onToggleCustom={handleToggleCustom}
                    draftFrom={draftFrom}
                    draftTo={draftTo}
                    onDraftFromChange={setDraftFrom}
                    onDraftToChange={setDraftTo}
                    onFromBlur={handleFromBlur}
                    onToBlur={handleToBlur}
                    onApplyCustom={handleApplyCustom}
                    fromError={fromError}
                    toError={toError}
                />

                {rangeError && (
                    <p
                        className="mb-6 flex items-center gap-2 rounded-md border px-4 py-2 font-mono text-xs"
                        style={{
                            borderColor: `color-mix(in srgb, var(--down) 35%, var(--line))`,
                            background: `color-mix(in srgb, var(--down) 8%, var(--surface))`,
                            color: 'var(--down)',
                        }}
                    >
                        <ExclamationTriangleIcon className="h-4 w-4 shrink-0" />
                        {rangeError}
                    </p>
                )}

                {report?.rangeUnsupported && (
                    <p className="mb-6 flex items-center gap-2 rounded-md border border-dashed border-[var(--line)] px-3 py-2 font-mono text-2xs text-[var(--muted)]">
                        <CircleStackIcon className="h-3.5 w-3.5 shrink-0" />
                        <FormattedMessage
                            id="status.range.unsupported"
                            defaultMessage="Date ranges need the Metrion source, showing the default view instead."
                        />
                    </p>
                )}

                {report?.stale && <StaleNote staleSince={report.staleSince} />}

                <OverallBanner
                    report={report}
                    upCount={upCount}
                    total={monitors.length}
                    error={loadError}
                    onRetry={handleRefresh}
                />

                {report && monitors.length > 0 && (
                    <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <StatTile
                            label="Services up"
                            value={`${upCount}/${monitors.length}`}
                            Icon={ServerIcon}
                        />
                        <StatTile
                            label={
                                rangeActive
                                    ? intl.formatMessage({
                                          id: 'status.range.avgUptimeLabel',
                                          defaultMessage: 'Avg uptime · period',
                                      })
                                    : 'Avg uptime · 30d'
                            }
                            value={
                                rangeActive
                                    ? periodAvgUptime != null
                                        ? `${periodAvgUptime}%`
                                        : '—'
                                    : avgUptime != null
                                      ? `${avgUptime}%`
                                      : '—'
                            }
                            hint={rangeActive ? fmtRangeSpan(rangeParam) : undefined}
                            Icon={CheckCircleIcon}
                        />
                        <StatTile
                            label={
                                rangeActive
                                    ? intl.formatMessage({
                                          id: 'status.range.latencyLabel',
                                          defaultMessage: 'Latency · p50 (period)',
                                      })
                                    : 'Latency · p50'
                            }
                            value={p50 != null ? `${p50}ms` : '—'}
                            hint={
                                p50 == null
                                    ? rangeActive
                                        ? undefined
                                        : 'collecting…'
                                    : worstP95 != null
                                      ? `worst p95 ${worstP95}ms`
                                      : undefined
                            }
                            Icon={ClockIcon}
                        />
                    </div>
                )}

                {admin &&
                    (editingMonitor ? (
                        <MonitorForm
                            key={editingMonitor._id}
                            editing={editingMonitor}
                            existingGroups={existingGroups}
                            onSubmit={(values) => handleUpdate(editingMonitor, values)}
                            onCancel={() => setEditingMonitor(null)}
                        />
                    ) : (
                        <MonitorForm
                            key="new"
                            existingGroups={existingGroups}
                            onSubmit={handleCreate}
                        />
                    ))}

                <div className="mt-2">
                    <div className="mb-2 flex items-center justify-between gap-3">
                        <h2 className="text-lg font-semibold text-[var(--text)]">
                            Monitored services
                        </h2>
                        <UptimeLegend subDaily={subDaily} />
                    </div>

                    <div>
                        {groups.map((group) => (
                            <GroupSection
                                key={group.name}
                                group={group}
                                admin={admin}
                                onEdit={setEditingMonitor}
                                onDelete={handleDelete}
                                rangeActive={rangeActive}
                                subDaily={subDaily}
                            />
                        ))}

                        {ungrouped.map((monitor) => (
                            <MonitorRow
                                key={monitor._id}
                                monitor={monitor}
                                admin={admin}
                                onEdit={setEditingMonitor}
                                onDelete={handleDelete}
                                rangeActive={rangeActive}
                                subDaily={subDaily}
                            />
                        ))}

                        {report && monitors.length === 0 && (
                            <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-[var(--line)] px-6 py-16 text-center">
                                <ServerIcon className="h-8 w-8 text-[var(--muted)]" />
                                <p className="text-sm font-medium text-[var(--text)]">
                                    No monitored services yet
                                </p>
                                <p className="max-w-sm text-xs text-[var(--muted)]">
                                    Live status and 90-day uptime history will appear here once the
                                    first service is being watched.
                                </p>
                                {admin && (
                                    <a
                                        href="#monitor-form"
                                        className="mt-2 inline-flex items-center gap-2 rounded-md bg-[var(--text)] px-4 py-2 text-sm font-semibold text-[var(--bg)] transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                                    >
                                        <PlusIcon className="h-4 w-4" /> Add your first monitor
                                    </a>
                                )}
                            </div>
                        )}

                        {!report && !loadError && (
                            <>
                                <MonitorSkeleton />
                                <MonitorSkeleton />
                                <MonitorSkeleton />
                            </>
                        )}
                    </div>
                </div>

                {hasMetrion && (
                    <p className="mt-4 font-mono text-2xs text-[var(--muted)]">
                        <FormattedMessage
                            id="status.footer.sources"
                            defaultMessage="Status data combines this site's own checks with uptime pulled from Metrion."
                        />
                    </p>
                )}

                <a
                    href={`${location.protocol}//${location.host.replace(/^status\./, '')}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-xs text-[var(--muted)] transition hover:text-[var(--accent)]"
                >
                    <ArrowLeftIcon className="h-3.5 w-3.5" /> Back to Woofi Developments
                </a>
            </div>
        </main>
    );
}
