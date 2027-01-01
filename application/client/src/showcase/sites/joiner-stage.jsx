import { useEffect, useRef, useState } from 'react';
import { DRAWER, ENDS, SIZES, STEP, TABLE } from './joiner-data.js';

// A new picture replaces the old one only once it is decoded, so a change never shows an empty room.
function useDecoded(src) {
    const [shown, setShown] = useState(src);
    useEffect(() => {
        let alive = true;
        const img = new Image();
        img.src = src;
        img.decode()
            .catch(() => {})
            .then(() => alive && setShown(src));
        return () => {
            alive = false;
        };
    }, [src]);
    return shown;
}

const rect = ([x0, y0, x1, y1]) => ({
    left: `${x0 * 100}%`,
    top: `${y0 * 100}%`,
    width: `${(x1 - x0) * 100}%`,
    height: `${(y1 - y0) * 100}%`,
});

/** The room with the chosen table standing in it. Dragging its right end changes the length. */
export function Stage({ table, onLength, label }) {
    const box = useRef(null);
    const grab = useRef(false);
    const top = useDecoded(`/showcase/join-table-${table.wood}-${table.length}.webp`);
    const drawer = useDecoded(`/showcase/join-drawer-${table.wood}.webp`);

    const drag = (event) => {
        if (!grab.current) return;
        const { left, width } = box.current.getBoundingClientRect();
        // The grip sits in a cropped frame on small screens, so the position is read from the picture itself.
        const x = (event.clientX - left) / width;
        const near = Object.keys(ENDS).reduce((best, length) =>
            Math.abs(ENDS[length][0] - x) < Math.abs(ENDS[best][0] - x) ? length : best,
        );
        if (Number(near) !== table.length) onLength(Number(near));
    };
    const stop = () => {
        grab.current = false;
    };
    const [x, y] = ENDS[table.length];

    return (
        <div className="jo-stage">
            <div className="jo-scene" ref={box} role="img" aria-label={label}>
                <img src="/showcase/join-room.webp" alt="" width={SIZES[0]} height={SIZES[1]} />
                <img
                    key={top}
                    className="jo-layer jo-layer-table"
                    src={top}
                    alt=""
                    style={rect(TABLE)}
                />
                {table.drawer && (
                    <img
                        key={drawer}
                        className="jo-layer"
                        src={drawer}
                        alt=""
                        style={rect(DRAWER)}
                    />
                )}
                {/* Pointer shortcut only: the length slider is the control for keyboard and screen reader. */}
                <span
                    className="jo-grip"
                    aria-hidden="true"
                    style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
                    onPointerDown={(e) => {
                        grab.current = true;
                        e.currentTarget.setPointerCapture(e.pointerId);
                    }}
                    onPointerMove={drag}
                    onPointerUp={stop}
                    onPointerCancel={stop}
                >
                    <i />
                    <span>{table.length} cm</span>
                </span>
            </div>
        </div>
    );
}

// Rendered at one scale for all pieces: the picture is the piece plus this margin in centimetres.
export function Shot({ kind, wood, size, alt = '', eager = false }) {
    const [w, h] = size;
    return (
        <img
            className="jo-shot"
            src={`/showcase/join-piece-${kind}-${wood}.webp`}
            alt={alt}
            width={(w + 24) * 5}
            height={(h + 20) * 5}
            loading={eager ? 'eager' : 'lazy'}
            style={{ width: `calc(${w + 24} * var(--cm))` }}
        />
    );
}

export { STEP };
