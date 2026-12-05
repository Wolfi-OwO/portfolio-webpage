import { useState } from 'react';
import { FormattedMessage } from 'react-intl';
import { fmtDateTime, fmtDuration } from './status-shared.js';

import { INCIDENT_DISPLAY_CAP } from './status-format.js';

// Range-mode only: a compact list of down periods for the selected window.
// `incidents` may itself already be server-truncated; `totalIncidents` is the
// true count regardless, so the "+N more" figure is always honest even when
// this component's own INCIDENT_DISPLAY_CAP is smaller than what the server sent.
export function IncidentList({ incidents, totalIncidents }) {
    const [expanded, setExpanded] = useState(false);

    if (!incidents?.length) return null;

    const shown = expanded ? incidents : incidents.slice(0, INCIDENT_DISPLAY_CAP);
    const knownTotal = totalIncidents ?? incidents.length;
    // Based on `incidents.length` (what's actually loaded), not `knownTotal`
    // (Metrion's real count) — expanding can only ever reveal what's already
    // loaded, so the collapsed "+N more" label must promise exactly that,
    // never a count the click can't deliver.
    const hiddenCount = Math.max(incidents.length - shown.length, 0);
    // Metrion caps the incidents it hands back at 100 per application, so
    // `totalIncidents` (the real count) can exceed `incidents.length` (what
    // actually loaded) even once expanded — measured live: 263 over 30d for
    // ml-visualizer, only 100 loaded. Expanding can't fetch the rest, so once
    // there's nothing further this button could honestly promise, it's
    // replaced by a plain ceiling line instead of staying a dead affordance.
    const moreThanLoaded = expanded && knownTotal > incidents.length;
    // Whether there's anything for the button to toggle at all — independent
    // of `expanded`, so the control stays present as "show fewer" even once
    // hiddenCount hits 0 (everything loaded is now shown).
    const canToggle = incidents.length > INCIDENT_DISPLAY_CAP;

    return (
        <div className="mt-2 rounded-md border border-[var(--line)] px-3 py-2">
            <p className="font-mono text-2xs font-semibold uppercase tracking-[0.14em] text-[var(--muted)]">
                <FormattedMessage
                    id="status.incidents.heading"
                    defaultMessage="Incidents in this period"
                />
            </p>
            <ul className="mt-1.5 space-y-1">
                {shown.map((inc, index) => (
                    <li
                        key={index}
                        className="flex flex-wrap items-baseline gap-x-2 font-mono text-2xs text-[var(--text)]"
                    >
                        <span>{fmtDateTime(Date.parse(inc.startedAt))}</span>
                        <span className="text-[var(--muted)]">→</span>
                        <span style={!inc.endedAt ? { color: 'var(--down)' } : undefined}>
                            {inc.endedAt ? (
                                fmtDateTime(Date.parse(inc.endedAt))
                            ) : (
                                <FormattedMessage
                                    id="status.incidents.ongoing"
                                    defaultMessage="ongoing"
                                />
                            )}
                        </span>
                        <span className="text-[var(--muted)]">
                            · {fmtDuration(inc.durationSeconds * 1000)}
                        </span>
                    </li>
                ))}
            </ul>
            {moreThanLoaded ? (
                <p className="mt-1.5 font-mono text-2xs text-[var(--muted)]">
                    <FormattedMessage
                        id="status.incidents.loadedOfTotal"
                        defaultMessage="showing {loaded} of {total}"
                        values={{ loaded: incidents.length, total: knownTotal }}
                    />{' '}
                    ·{' '}
                    <a
                        href="/incidents"
                        className="underline-offset-2 hover:text-[var(--text)] hover:underline"
                    >
                        <FormattedMessage
                            id="status.incidents.viewAll"
                            defaultMessage="view the full incident history"
                        />
                    </a>
                </p>
            ) : (
                canToggle && (
                    <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setExpanded((e) => !e)}
                        className="mt-1.5 cursor-pointer font-mono text-2xs text-[var(--muted)] transition hover:text-[var(--text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                        {expanded ? (
                            <FormattedMessage
                                id="status.incidents.collapse"
                                defaultMessage="show fewer"
                            />
                        ) : (
                            <FormattedMessage
                                id="status.incidents.more"
                                defaultMessage="+{count} more"
                                values={{ count: hiddenCount }}
                            />
                        )}
                    </button>
                )
            )}
        </div>
    );
}
