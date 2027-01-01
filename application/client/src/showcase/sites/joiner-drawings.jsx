import { useId, useRef } from 'react';
import { LENGTH, PIECES, WOODS } from './joiner-data.js';

const SCALE = 2.1;
const FLOOR = 372;

// A small fixed sequence instead of Math.random: the grain must not jump on every render.
const noise = (i) => {
    const x = Math.sin(i * 127.1) * 43758.5453;
    return x - Math.floor(x);
};

/** Wood grain as a few long, slightly bent lines inside a box. */
export function Grain({ x, y, w, h, color, seed = 1, lines = 9, upright = false }) {
    // Doors and tall panels carry the grain from floor to top, as a joiner would cut them.
    if (upright) {
        return (
            <g transform={`translate(${x + w} ${y}) rotate(90)`}>
                <Grain x={0} y={0} w={h} h={w} color={color} seed={seed} lines={lines} />
            </g>
        );
    }
    return (
        <g stroke={color} fill="none" strokeWidth="0.9" opacity="0.42">
            {Array.from({ length: lines }, (_, i) => {
                const yy = y + ((i + 0.5) / lines) * h;
                const bend = (noise(seed * 31 + i) - 0.5) * (h / lines) * 2.4;
                const from = x + noise(seed * 17 + i) * w * 0.25;
                const to = x + w - noise(seed * 7 + i) * w * 0.25;
                return (
                    <path
                        key={i}
                        d={`M${from} ${yy}C${from + (to - from) * 0.3} ${yy + bend} ${from + (to - from) * 0.6} ${yy - bend} ${to} ${yy + bend * 0.3}`}
                    />
                );
            })}
        </g>
    );
}

function Dimension({ x1, y1, x2, y2, label, dx = 0, dy = 0 }) {
    const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 4;
    const tick = (x, y) =>
        `M${x - 6 * Math.cos(a)} ${y - 6 * Math.sin(a)}L${x + 6 * Math.cos(a)} ${y + 6 * Math.sin(a)}`;
    return (
        <g>
            <path
                d={`M${x1} ${y1}L${x2} ${y2}${tick(x1, y1)}${tick(x2, y2)}`}
                stroke="var(--ink)"
                strokeWidth="1.3"
                fill="none"
            />
            <text
                x={(x1 + x2) / 2 + dx}
                y={(y1 + y2) / 2 + dy}
                textAnchor="middle"
                className="jo-dim"
            >
                {label}
            </text>
        </g>
    );
}

function Leg({ x, y, w, c }) {
    return (
        <>
            <path d={`M${x + w} ${y}l8 -6V${FLOOR - 6}l-8 6z`} fill={c.side} />
            <rect x={x} y={y} width={w} height={FLOOR - y} fill={c.front} />
        </>
    );
}

/** The table, true to scale. The right end can be dragged; the range input next to it does the same by keyboard. */
export function TableDrawing({ table, onLength, label }) {
    const svg = useRef(null);
    const grab = useRef(null);
    const clip = useId();
    const { length, wood, drawer } = table;
    const c = WOODS[wood];
    const L = length * SCALE;
    const depth = { x: 84, y: 58 };
    const x0 = (760 - L - depth.x) / 2;
    const top = FLOOR - 75 * SCALE;
    const slab = 10;
    const leg = 17;

    const toUnits = (e) => {
        const box = svg.current.getBoundingClientRect();
        return ((e.clientX - box.left) / box.width) * 760;
    };
    const onMove = (e) => {
        if (!grab.current) return;
        // The table is centred, so its end moves half as far as it grows.
        const next = grab.current.length + ((toUnits(e) - grab.current.x) * 2) / SCALE;
        onLength(Math.round(Math.min(LENGTH.max, Math.max(LENGTH.min, next)) / 5) * 5);
    };
    const stop = () => {
        grab.current = null;
    };

    const topFace = `M${x0} ${top}l${depth.x} ${-depth.y}h${L}l${-depth.x} ${depth.y}z`;
    const hx = x0 + L + depth.x / 2;
    const hy = top - depth.y / 2;
    return (
        <svg ref={svg} className="jo-table" viewBox="0 0 760 440" role="img" aria-label={label}>
            <rect className="jo-floor" x="-3000" y={FLOOR - 30} width="6760" height="3000" />
            <g className="jo-wood">
                <path
                    d={`M${x0 + 20} ${FLOOR + 2}l${depth.x - 14} -46h${L - 30}l${-depth.x + 14} 46z`}
                    fill="var(--ink)"
                    opacity="0.1"
                />
                <rect
                    x={x0 + depth.x - 4}
                    y={top - 10}
                    width={leg - 4}
                    height={FLOOR - top - 34}
                    fill={c.side}
                />
                <rect
                    x={x0 + L + depth.x - 40}
                    y={top - 10}
                    width={leg - 4}
                    height={FLOOR - top - 34}
                    fill={c.side}
                />
                <rect x={x0 + 24} y={top + slab} width={L - 48} height="25" fill={c.side} />
                <Leg x={x0 + 16} y={top + slab} w={leg} c={c} />
                <Leg x={x0 + L - 16 - leg} y={top + slab} w={leg} c={c} />
                <g className="jo-drawer" style={{ opacity: drawer ? 1 : 0 }}>
                    <rect
                        x={x0 + L / 2 - 62}
                        y={top + slab + 2}
                        width="124"
                        height="21"
                        rx="1"
                        fill={c.front}
                    />
                    <rect
                        x={x0 + L / 2 - 14}
                        y={top + slab + 9}
                        width="28"
                        height="5"
                        rx="2.5"
                        fill={c.grain}
                    />
                </g>
                <path d={topFace} fill={c.top} />
                <path
                    d={`M${x0} ${top}h${L}v${slab}h${-L}zM${x0 + L} ${top}l${depth.x} ${-depth.y}v${slab}l${-depth.x} ${depth.y}z`}
                    fill={c.front}
                />
                <clipPath id={clip}>
                    <path d={topFace} />
                </clipPath>
                <g clipPath={`url(#${clip})`}>
                    {[0, 1, 2, 3].map((b) => (
                        <g key={b}>
                            <Grain
                                x={x0 - 10}
                                y={top - ((b + 1) * depth.y) / 4}
                                w={L + depth.x + 20}
                                h={depth.y / 4}
                                color={c.grain}
                                seed={b + 2}
                                lines={4}
                            />
                            <path
                                d={`M${x0 + (b * depth.x) / 4} ${top - (b * depth.y) / 4}h${L}`}
                                stroke={c.grain}
                                strokeWidth="1"
                                opacity="0.55"
                            />
                        </g>
                    ))}
                </g>
            </g>
            <Dimension
                x1={x0}
                y1={FLOOR + 30}
                x2={x0 + L}
                y2={FLOOR + 30}
                label={`${length} cm`}
                dy={26}
            />
            <Dimension x1={x0 - 26} y1={top} x2={x0 - 26} y2={FLOOR} label="75" dx={-22} dy={6} />
            <Dimension
                x1={x0 - 8}
                y1={top - 14}
                x2={x0 + depth.x - 8}
                y2={top - depth.y - 14}
                label="90"
                dx={-18}
                dy={-8}
            />
            <g
                className="jo-grip"
                aria-hidden="true"
                transform={`translate(${hx} ${hy})`}
                onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    grab.current = { x: toUnits(e), length };
                }}
                onPointerMove={onMove}
                onPointerUp={stop}
                onPointerCancel={stop}
            >
                <circle r="34" fill="transparent" />
                <circle r="19" fill="var(--accent)" />
                <path
                    d="M-4 -6l-6 6 6 6M4 -6l6 6 -6 6"
                    stroke="var(--on-accent)"
                    strokeWidth="2.4"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
        </svg>
    );
}

export function PieceFront({ kind, wood = 'larch' }) {
    const { w, h } = PIECES[kind];
    const c = WOODS[wood];
    const board = (x, y, bw, bh, seed, fill = c.top) => (
        <g key={`${x}-${y}`}>
            <rect x={x} y={y} width={bw} height={bh} fill={fill} />
            <Grain
                x={x}
                y={y}
                w={bw}
                h={bh}
                color={c.grain}
                seed={seed}
                lines={Math.max(2, Math.round((bh > 100 ? bw : bh) / 9))}
                upright={bh > 100}
            />
        </g>
    );
    const line = (d) => <path d={d} stroke={c.grain} strokeWidth="1" fill="none" />;
    if (kind === 'wardrobe')
        return (
            <g>
                {board(0, -h, w, h - 6, 3)}
                <rect x="4" y="-6" width={w - 8} height="6" fill={c.side} />
                {line(`M60 ${-h + 4}V-8M120 ${-h + 4}V-8M4 -58H${w - 4}`)}
                {[52, 112, 128].map((x) => (
                    <rect key={x} x={x} y="-122" width="3" height="22" rx="1.5" fill={c.grain} />
                ))}
            </g>
        );
    if (kind === 'sideboard')
        return (
            <g>
                <path d={`M10 0v-16h6v16zM${w - 16} 0v-16h6v16z`} fill={c.side} />
                {board(0, -h, w, h - 16, 5)}
                {line(`M63 ${-h + 4}V-18M127 ${-h + 4}V-18M66 -60H124M66 -39H124`)}
                {[57, 130].map((x) => (
                    <rect key={x} x={x} y="-54" width="3" height="16" rx="1.5" fill={c.grain} />
                ))}
            </g>
        );
    if (kind === 'hall')
        return (
            <g>
                {board(0, -h, w, 150, 8)}
                <path d={`M6 0V-40h6V0zM${w - 12} 0V-40h6V0z`} fill={c.side} />
                {board(-4, -46, w + 8, 6, 9, c.front)}
                {[16, 37, 58, 79].map((x) => (
                    <rect key={x} x={x - 2} y="-150" width="4" height="12" rx="2" fill={c.grain} />
                ))}
            </g>
        );
    const leg = kind === 'stool' ? 4 : 8;
    const inset = kind === 'stool' ? 3 : 9;
    return (
        <g>
            <path
                d={`M${inset} 0V${-h}h${leg}V0zM${w - inset - leg} 0V${-h}h${leg}V0z`}
                fill={c.front}
            />
            {kind !== 'stool' && (
                <rect
                    x={inset}
                    y={-h + 4}
                    width={w - inset * 2}
                    height={kind === 'table' ? 11 : 7}
                    fill={c.side}
                />
            )}
            {board(0, -h, w, 5, 11)}
        </g>
    );
}

export function PieceSheet({ kind, wood, label }) {
    const { w, h, d } = PIECES[kind];
    const gap = 60;
    const width = w + gap + d;
    const pad = 44;
    const closed = kind === 'wardrobe' || kind === 'sideboard';
    const leg = d > 60 ? 8 : 4;
    const c = WOODS[wood];
    return (
        <svg
            className="jo-sheet"
            viewBox={`${-pad} ${-h - 20} ${width + pad * 2} ${h + 72}`}
            role="img"
            aria-label={label}
        >
            <g className="jo-wood">
                <PieceFront kind={kind} wood={wood} />
                <g transform={`translate(${w + gap} 0)`}>
                    {closed ? (
                        <rect x="0" y={-h} width={d} height={h} fill={c.side} />
                    ) : (
                        <path
                            d={`M3 0V${-h}h${leg}V0zM${d - 3 - leg} 0V${-h}h${leg}V0zM3 ${-h + 5}H${d - 3}v6H3z`}
                            fill={c.side}
                        />
                    )}
                    <rect x="0" y={-h} width={d} height="5" fill={c.front} />
                </g>
            </g>
            <path d={`M${-pad} 0H${width + pad}`} stroke="var(--ink)" strokeWidth="1.2" />
            <Dimension x1={0} y1={18} x2={w} y2={18} label={`${w}`} dy={22} />
            <Dimension x1={w + gap} y1={18} x2={width} y2={18} label={`${d}`} dy={22} />
            <Dimension x1={-14} y1={-h} x2={-14} y2={0} label={`${h}`} dx={-17} dy={5} />
        </svg>
    );
}

/** One wall seen from the front: kitchen run, bench with table, door and the foot of a stair. */
export function RoomDrawing({ label }) {
    const o = WOODS.oak;
    const l = WOODS.larch;
    const a = WOODS.ash;
    const fronts = [20, 110, 200, 290, 380];
    return (
        <svg className="jo-room" viewBox="0 0 1160 330" role="img" aria-label={label}>
            <rect x="0" y="300" width="1160" height="30" className="jo-floor" />
            <g>
                {[20, 110, 380].map((x) => (
                    <g key={x}>
                        <rect x={x} y="40" width="88" height="88" fill={o.top} />
                        <Grain
                            x={x}
                            y={40}
                            w={88}
                            h={88}
                            color={o.grain}
                            seed={x}
                            lines={8}
                            upright
                        />
                        <rect x={x + 38} y="118" width="12" height="4" fill={o.side} />
                    </g>
                ))}
                <path d="M212 40h154l-26 62h-102z" fill={o.front} />
                <rect x="14" y="184" width="460" height="9" fill={o.side} />
                {fronts.map((x, i) => (
                    <g key={x}>
                        <rect x={x} y="195" width="88" height="93" fill={o.top} />
                        <Grain x={x} y={195} w={88} h={93} color={o.grain} seed={i + 9} lines={8} />
                        {i % 2 === 1 && (
                            <path d={`M${x} 226h88M${x} 257h88`} stroke={o.side} strokeWidth="2" />
                        )}
                        <rect x={x + 34} y="203" width="20" height="4" fill={o.side} />
                    </g>
                ))}
                <rect x="26" y="288" width="436" height="12" fill={o.side} />
            </g>
            <g>
                <rect x="532" y="214" width="204" height="9" fill={l.top} />
                <rect x="546" y="223" width="176" height="12" fill={l.side} />
                <path d="M546 223h11v77h-11zM711 223h11v77h-11z" fill={l.front} />
                <rect x="566" y="256" width="136" height="7" fill={l.top} />
                <path d="M578 263h8v37h-8zM682 263h8v37h-8z" fill={l.front} />
            </g>
            <g>
                <rect x="792" y="62" width="122" height="238" fill={a.side} />
                <rect x="803" y="73" width="100" height="227" fill={a.top} />
                <Grain x={803} y={73} w={100} h={227} color={a.grain} seed={5} lines={10} upright />
                <path
                    d="M818 90h70v84h-70zM818 192h70v92h-70z"
                    fill="none"
                    stroke={a.side}
                    strokeWidth="2.5"
                />
                <rect x="890" y="182" width="8" height="18" rx="2" fill={o.side} />
            </g>
            <g>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                    <g key={i}>
                        <rect
                            x={952 + i * 36}
                            y={266 - i * 34}
                            width={208 - i * 36}
                            height={34}
                            fill={i % 2 ? a.top : a.front}
                        />
                        <rect
                            x={946 + i * 36}
                            y={264 - i * 34}
                            width={214 - i * 36}
                            height="7"
                            fill={l.front}
                        />
                    </g>
                ))}
            </g>
        </svg>
    );
}
