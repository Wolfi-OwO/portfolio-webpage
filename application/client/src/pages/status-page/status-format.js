import { fmtDate, formatMaxDecimals } from './status-shared.js';

export const POLL_MS = 15000;
export const DAY_MS = 24 * 60 * 60 * 1000;

// How many incidents to render inline before folding the rest into "+N more".
export const INCIDENT_DISPLAY_CAP = 5;

export function round1(n) {
    return Math.round(n * 10) / 10;
}

// Accepts either a pre-parsed ms number (StaleNote's Date.parse(staleSince))
// or an ISO string (both the Metrion path's lastSampleAt and the Mongo
// path's JSON-serialised Date `lastCheckedAt` reach here as strings) — a bare
// string minus a number is NaN, which is where "checked NaNd ago" came from.
export function fmtRelative(at) {
    const ms = typeof at === 'string' ? Date.parse(at) : at;
    if (at == null || Number.isNaN(ms)) return 'never';
    const seconds = Math.round((Date.now() - ms) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.round(hours / 24)}d ago`;
}

export function fmtRangeSpan(range) {
    return `${fmtDate(Date.parse(`${range.from}T00:00:00.000Z`))} – ${fmtDate(Date.parse(`${range.to}T00:00:00.000Z`))}`;
}

export function summarizeHistory(history, subDaily = false) {
    const known = history.filter((day) => day.severity !== 'no-data');
    if (!known.length) return 'No uptime data yet';
    const badDays = known.filter((day) => day.severity !== 'operational').length;
    const unit = subDaily ? 'periods' : 'days';
    return `${known.length - badDays} of ${known.length} ${unit} fully operational`;
}

// A window with no checks in it has a null uptime — unknown, which reads muted
// and prints as a dash rather than a confident "0%".
export function uptimeColor(pct) {
    if (pct == null) return 'var(--muted)';
    if (pct >= 99.9) return 'var(--live)';
    if (pct >= 99) return '#c98a1a';
    return 'var(--down)';
}

export function fmtUptime(pct) {
    return pct == null ? '—' : `${formatMaxDecimals(pct)}%`;
}

// A monitor's status word, in systems terms: a healthy scale-to-zero app reads
// "idle", not "down".
export function displayStatus(monitor) {
    if (monitor.status === 'operational' && monitor.runningStatus === 'ScaledToZero') return 'idle';
    return monitor.status;
}

export function median(values) {
    const sorted = [...values].sort((a, b) => a - b);
    const mid = sorted.length >> 1;
    return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}
