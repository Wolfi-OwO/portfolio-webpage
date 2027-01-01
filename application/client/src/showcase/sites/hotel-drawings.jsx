import { KINDS } from './hotel-stay.js';

export function PeakMark() {
    return (
        <svg width="34" height="30" viewBox="0 0 34 30" aria-hidden="true">
            <path
                d="M3 21L12 5l5 8 4-5 10 13"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
            />
            <path d="M3 25.5h28" stroke="currentColor" strokeWidth="2" />
        </svg>
    );
}

const M = 46; // one metre

function Plan({ kind }) {
    const w = kind.w * M;
    const d = kind.d * M;
    const bed = (kind.bed / 100) * M;
    const bath = kind.id === 'corner' ? 2.4 * M : 1.9 * M;
    const line = { fill: 'none', stroke: 'var(--ink)', strokeWidth: 1.6 };
    return (
        <>
            <path
                d={`M0 0h${w}v${d}h-${w}z`}
                fill="var(--floor)"
                stroke="var(--ink)"
                strokeWidth="7"
            />
            {/* bathroom */}
            <path
                d={`M0 ${d - 1.8 * M}h${bath}v${1.8 * M}`}
                fill="none"
                stroke="var(--ink)"
                strokeWidth="4"
            />
            <rect x="9" y={d - 1.8 * M + 9} width={0.8 * M} height={0.8 * M} {...line} />
            <circle cx={9 + 0.4 * M} cy={d - 1.4 * M + 9} r="3" {...line} />
            <ellipse cx={bath - 22} cy={d - 24} rx="11" ry="14" {...line} />
            {/* window side */}
            <path d={`M${w * 0.18} 0h${w * 0.64}`} stroke="var(--glass)" strokeWidth="7" />
            {kind.id !== 'gable' && (
                <path d={`M${w * 0.1} -4v-${1.1 * M}h${w * 0.8}v${1.1 * M}`} {...line} />
            )}
            {kind.id === 'corner' && (
                <path d={`M${w} ${d * 0.14}v${d * 0.4}`} stroke="var(--glass)" strokeWidth="7" />
            )}
            {/* bed */}
            <rect
                x="8"
                y={d * 0.2}
                width={2 * M}
                height={bed}
                rx="3"
                fill="var(--bed)"
                stroke="var(--ink)"
                strokeWidth="1.6"
            />
            <rect x="13" y={d * 0.2 + 6} width={0.45 * M} height={bed / 2 - 9} rx="3" {...line} />
            <rect
                x="13"
                y={d * 0.2 + bed / 2 + 3}
                width={0.45 * M}
                height={bed / 2 - 9}
                rx="3"
                {...line}
            />
            <path d={`M${8 + 0.75 * M} ${d * 0.2}v${bed}`} {...line} />
            {/* chair or sofa by the window */}
            {kind.id === 'corner' ? (
                <path
                    d={`M${w - 2.3 * M} ${d * 0.66}h${1.9 * M}v${0.85 * M}h-${1.9 * M}zM${w - 2.3 * M} ${d * 0.66 + 0.6 * M}h${1.9 * M}`}
                    fill="var(--bed)"
                    stroke="var(--ink)"
                    strokeWidth="1.6"
                />
            ) : (
                <rect
                    x={w - 0.95 * M}
                    y={0.35 * M}
                    width={0.7 * M}
                    height={0.7 * M}
                    rx="6"
                    fill="var(--bed)"
                    stroke="var(--ink)"
                    strokeWidth="1.6"
                />
            )}
            {/* door */}
            <path d={`M${w - 1.15 * M} ${d}h${0.9 * M}`} stroke="var(--floor)" strokeWidth="8" />
            <path
                d={`M${w - 1.15 * M} ${d}v-${0.9 * M}a${0.9 * M} ${0.9 * M} 0 0 1 ${0.9 * M} ${0.9 * M}`}
                {...line}
                strokeWidth="1.2"
            />
        </>
    );
}

/** One plan, always drawn to the same scale, so switching rooms shows the real difference. */
export function RoomPlan({ kind, label }) {
    const big = KINDS[2];
    const W = big.w * M + 60;
    const H = big.d * M + 1.1 * M + 60;
    return (
        <svg
            className="ho-plan"
            viewBox={`-30 ${-1.1 * M - 12} ${W} ${H + 12}`}
            role="img"
            aria-label={label}
        >
            <g key={kind.id} className="ho-plan-in">
                <Plan kind={kind} />
            </g>
            <path
                d={`M0 ${big.d * M + 26}h${M}m-${M} -5v10m${M} -10v10`}
                stroke="var(--ink)"
                strokeWidth="1.6"
                fill="none"
            />
            <text x={M + 10} y={big.d * M + 31}>
                1 m
            </text>
        </svg>
    );
}
