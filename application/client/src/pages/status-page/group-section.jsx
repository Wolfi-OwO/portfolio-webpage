import { StatusDot } from './status-shared-client.jsx';
import { BADGE, BADGE_HINT } from './status-shared.js';

import { fmtUptime, uptimeColor } from './status-format.js';
import { MonitorRow } from './monitor-row.jsx';

// A named group of monitors — summarized (averaged) uptime and worst-of status,
// with each member nested underneath.
export function GroupSection({
    group,
    admin,
    onEdit,
    onDelete,
    rangeActive = false,
    subDaily = false,
}) {
    const badge = BADGE[group.status] ?? BADGE.pending;

    return (
        <div className="border-b border-[var(--line)] py-5 last:border-0">
            <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                    <StatusDot status={group.status} />
                    <p className="truncate text-sm font-semibold text-[var(--text)]">
                        {group.name}
                    </p>
                    <span className="shrink-0 whitespace-nowrap rounded-full border border-[var(--line)] px-2 py-0.5 font-mono text-2xs font-medium text-[var(--muted)]">
                        {group.monitors.length} service{group.monitors.length === 1 ? '' : 's'}
                    </span>
                </div>

                <span
                    className="flex shrink-0 items-center gap-1.5 text-xs font-medium"
                    style={{ color: badge.color }}
                    title={BADGE_HINT[group.status]}
                >
                    <badge.Icon className="h-4 w-4" /> {badge.label}
                </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-2xs">
                <span style={{ color: uptimeColor(group.uptime.d30) }}>
                    {fmtUptime(group.uptime.d30)} · 30d avg
                </span>
                <span style={{ color: uptimeColor(group.uptime.d7) }}>
                    {fmtUptime(group.uptime.d7)} · 7d avg
                </span>
                <span style={{ color: uptimeColor(group.uptime.h24) }}>
                    {fmtUptime(group.uptime.h24)} · 24h avg
                </span>
            </div>

            <div className="ml-2 mt-3 space-y-1 border-l border-[var(--line)] pl-4">
                {group.monitors.map((monitor) => (
                    <MonitorRow
                        key={monitor._id}
                        monitor={monitor}
                        admin={admin}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        rangeActive={rangeActive}
                        subDaily={subDaily}
                        nested
                    />
                ))}
            </div>
        </div>
    );
}
