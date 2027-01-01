import { useId } from 'react';
import { metalBy } from './goldsmith-work.js';

export function GoldMark() {
    return (
        <svg
            width="28"
            height="32"
            viewBox="0 0 28 32"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
        >
            <circle cx="14" cy="20" r="9.6" />
            <path d="M9 8l2.5-5h5L19 8l-5 4z" strokeLinejoin="round" />
        </svg>
    );
}

const P = (cx, cy, r, deg) => {
    const a = (deg * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
};
const arc = (cx, cy, r, from, to) =>
    `M${P(cx, cy, r, from)}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${P(cx, cy, r, to)}`;

/** A wire bent to a circle, seen from the front, with one light and one dark edge. */
function Hoop({ cx, cy, r, t, m, from = 0, to = 359.9, cap = 'butt' }) {
    const mid = from + (to - from) / 2;
    return (
        <g fill="none" strokeLinecap={cap}>
            <path d={arc(cx, cy, r, from, to)} stroke={m.base} strokeWidth={t} />
            <path
                d={arc(cx, cy, r + t * 0.3, Math.max(from, mid - 170), mid - 20)}
                stroke={m.dark}
                strokeWidth={t * 0.22}
                strokeLinecap="round"
            />
            <path
                d={arc(cx, cy, r + t * 0.12, Math.max(from, 190), Math.min(to, 262))}
                stroke={m.light}
                strokeWidth={t * 0.3}
                strokeLinecap="round"
            />
        </g>
    );
}

const DENTS = [
    [-6, -5, 2.6],
    [0, -7, 2.8],
    [6, -4, 2.7],
    [-8, 1, 2.4],
    [-2, -1, 3],
    [4, 2, 2.8],
    [8.4, 2, 2],
    [-5, 6, 2.8],
    [1, 6.6, 2.6],
    [6, 7, 2],
];

const DRAW = {
    signet: (m) => (
        <>
            <Hoop cx={12} cy={16.5} r={9.6} t={1.9} m={m} />
            <path
                d="M3.6 9.5C4.4 4.6 7 1.6 8.2 1.4h7.6c1.2.2 3.8 3.2 4.6 8.1-2.4-1.5-5.2-2.1-8.4-2.1s-6 .6-8.4 2.1z"
                fill={m.base}
            />
            <path d="M7.9 1.4h8.2l1.3 2.2H6.6z" fill={m.light} />
            <path
                d="M4.2 8.6c2.2-1.4 4.8-2 7.8-2s5.6.6 7.8 2"
                fill="none"
                stroke={m.dark}
                strokeWidth=".45"
            />
        </>
    ),
    pendant: (m) => (
        <>
            <path
                d="M1 0c2 8 6.500 13 12 15.500C18.500 13 23 8 25 0"
                fill="none"
                stroke={m.dark}
                strokeWidth=".9"
                strokeDasharray="1.3 .5"
            />
            <circle cx="13" cy="16.500" r="1.900" fill="none" stroke={m.base} strokeWidth="1" />
            <circle cx="13" cy="31" r="12.5" fill={m.base} />
            {DENTS.map(([x, y, r], i) => (
                <g key={i}>
                    <circle cx={13 + x} cy={31 + y} r={r} fill={m.light} />
                    <circle cx={13 + x + 0.5} cy={31 + y + 0.6} r={r * 0.86} fill={m.base} />
                </g>
            ))}
            <circle cx="13" cy="31" r="12.200" fill="none" stroke={m.dark} strokeWidth=".5" />
        </>
    ),
    garnet: (m) => (
        <>
            <Hoop cx={10.5} cy={15.6} r={9.3} t={1.5} m={m} />
            <path d="M6.300 5.200h8.400l-1.700 3.200H8z" fill={m.dark} />
            <path d="M5.900 3.500h9.200v2H5.900z" fill={m.base} />
            <path
                d="M6.600 3.500C7 1.700 8.600.6 10.500.6s3.500 1.100 3.900 2.900z"
                fill="#8e2039"
            />
            <path
                d="M8 2.600c.5-.8 1.300-1.200 2.200-1.300"
                stroke="#e08da0"
                strokeWidth=".5"
                fill="none"
                strokeLinecap="round"
            />
        </>
    ),
    hoops: (m) => (
        <>
            <Hoop cx={11.5} cy={11.5} r={9.8} t={2} m={m} from={-60} to={250} cap="round" />
            <Hoop cx={36.5} cy={11.5} r={9.8} t={2} m={m} from={-70} to={240} cap="round" />
        </>
    ),
    bangle: (m) => (
        <g transform="scale(1 .88)">
            <Hoop cx={33} cy={33} r={30} t={4.2} m={m} from={-78} to={258} cap="round" />
        </g>
    ),
    studs: (m) =>
        [4, 16].map((x) => (
            <g key={x}>
                <circle cx={x} cy="4" r="3" fill={m.base} />
                <circle cx={x} cy="4" r="2.750" fill="none" stroke={m.dark} strokeWidth=".35" />
                <path
                    d={arc(x, 4, 1.7, 190, 280)}
                    stroke={m.light}
                    strokeWidth=".7"
                    fill="none"
                    strokeLinecap="round"
                />
            </g>
        )),
};

/** One millimetre of the piece is `mm` CSS pixels wide, so the same drawing serves both sizes. */
export function Piece({ piece, mm, label }) {
    return (
        <svg
            className="go-piece"
            width={piece.w * mm}
            height={piece.h * mm}
            viewBox={`0 0 ${piece.w} ${piece.h}`}
            role={label ? 'img' : undefined}
            aria-label={label || undefined}
            aria-hidden={label ? undefined : true}
        >
            {DRAW[piece.id](metalBy(piece.metal))}
        </svg>
    );
}

/** A band lying at an angle: you see the outside at the front and the inside at the back. */
export function Band({ metal, width, curved, x = 0, y = 0, r = 10.7 }) {
    const id = useId();
    const ry = r * 0.42;
    const ri = r - 1.7;
    const riy = ri * 0.42;
    const h = width * 0.9;
    const bulge = curved ? 0.75 : 0;
    const side = `M${-r} 0A${r} ${ry} 0 0 0 ${r} 0Q${r + bulge} ${h / 2} ${r} ${h}A${r} ${ry} 0 0 1 ${-r} ${h}Q${-r - bulge} ${h / 2} ${-r} 0z`;
    return (
        <g transform={`translate(${x} ${y})`}>
            <clipPath id={`${id}i`}>
                <ellipse rx={ri} ry={riy} />
            </clipPath>
            <clipPath id={`${id}s`}>
                <path d={side} />
            </clipPath>
            <path d={side} fill={metal.base} />
            <g clipPath={`url(#${id}s)`}>
                <path
                    d={`M${-r - 1} -2h${r * 0.42}v${h + ry + 6}h-${r * 0.42}z`}
                    fill={metal.dark}
                    opacity=".55"
                />
                <path
                    d={`M${-r * 0.42} -2h${r * 0.34}v${h + ry + 6}h-${r * 0.34}z`}
                    fill={metal.light}
                />
                <path
                    d={`M${r * 0.72} -2h${r * 0.5}v${h + ry + 6}h-${r * 0.5}z`}
                    fill={metal.dark}
                    opacity=".4"
                />
            </g>
            <ellipse rx={r} ry={ry} fill={metal.light} />
            <g clipPath={`url(#${id}i)`}>
                <ellipse rx={ri} ry={riy} fill={metal.dark} />
                <path
                    d={`M${r * 0.1} ${-ry}h${r * 0.4}v${ry * 2}h-${r * 0.4}z`}
                    fill={metal.base}
                />
                <ellipse cy={h} rx={ri} ry={riy} fill="var(--under)" />
            </g>
        </g>
    );
}
