import { ROOMS } from './electrician-data.js';

const DARK = '#3b5074';
const DEEP = '#2a3d5e';
const LINE = '#8fa3c0';

const LAMPS = {
    bedroom: [310, 150, 34],
    bath: [586, 150, 14],
    kitchen: [268, 328, 42],
    living: [548, 328, 40],
    garage: [820, 338, 10],
    cellar: [292, 506, 16],
};

const FURNITURE = {
    bedroom: (
        <>
            <path d="M176 246h10v72h-10zM186 278h158v26H186zM336 274h9v44h-9z" />
            <path d="M190 262h42v16h-42z" fill={LINE} />
            <path d="M378 206h48v112h-48z" />
        </>
    ),
    bath: (
        <>
            <path d="M470 268h108v34q0 8-10 8h-88q-10 0-10-8z" fill={LINE} />
            <path d="M600 262h48v10h-48zM616 272h16v46h-16z" />
            <circle cx="624" cy="218" r="20" fill={LINE} />
        </>
    ),
    kitchen: (
        <>
            <path d="M164 440h132v56H164zM160 432h140v8H160zM312 388h46v108h-46z" />
            <path d="M190 412h34v20h-34z" fill={LINE} />
        </>
    ),
    living: (
        <>
            <path d="M400 440h16v56h-16zM404 456h140v34H404zM534 440h16v56h-16z" />
            <path d="M600 414h50v32h-50z" fill={LINE} />
            <path d="M592 470h64v26h-64z" />
        </>
    ),
    garage: (
        <>
            <path
                d="M716 446q2-12 16-14l28-4 24-26q6-6 16-6h50q10 0 16 7l22 26 28 6q10 3 10 13v24H716z"
                fill={LINE}
            />
            <circle cx="762" cy="474" r="20" />
            <circle cx="884" cy="474" r="20" />
            <path d="M932 396h16v28h-16z" fill={LINE} />
            <path d="M940 424q2 30-14 26" fill="none" stroke={LINE} strokeWidth="4" />
        </>
    ),
    cellar: (
        <>
            <path d="M176 548h54v62h-54z" fill={LINE} />
            <path
                d="M182 560h42M182 576h42M182 592h42"
                stroke={DARK}
                strokeWidth="5"
                strokeDasharray="6 3"
            />
            <path d="M326 550h50v74h-50z" />
        </>
    ),
};

/** The house, cut open. `lit` lists the rooms with the light on. */
export function House({ lit, label }) {
    return (
        <svg className="el-svg" viewBox="0 0 1000 640" role="img" aria-label={label}>
            <path d="M0 496h1000v144H0z" fill="#c3cfdc" />
            <path d="M405 18L108 150h594z" fill={DEEP} />
            <path d="M560 48h40v66l-40-18z" fill={DEEP} />
            <path d="M140 140h530v366H140zM140 496h270v138H140z" fill={DEEP} />
            <path d="M676 326h296v12H676zM960 326h12v170h-12z" fill={DEEP} />
            {Object.entries(ROOMS).map(([key, r]) => {
                const [lx, ly, drop] = LAMPS[key];
                return (
                    <g key={key} className="el-lit" data-on={lit.includes(key)}>
                        <rect x={r.x} y={r.y} width={r.w} height={r.h} fill={DARK} />
                        <rect
                            className="el-glow"
                            x={r.x}
                            y={r.y}
                            width={r.w}
                            height={r.h}
                            fill="#f9dc72"
                        />
                        <path
                            className="el-glow"
                            d={`M${lx - 12} ${ly + drop + 10}L${Math.max(r.x, lx - 110)} ${r.y + r.h}H${Math.min(r.x + r.w, lx + 110)}L${lx + 12} ${ly + drop + 10}z`}
                            fill="#fdeeb0"
                        />
                        <g fill={DEEP}>{FURNITURE[key]}</g>
                        <path d={`M${lx} ${ly}v${drop}`} stroke={DEEP} strokeWidth="3" />
                        <path d={`M${lx - 17} ${ly + drop + 12}q3-16 17-16t17 16z`} fill={DEEP} />
                        <rect
                            x={r.x + r.w - 21}
                            y={r.y + r.h - 82}
                            width="13"
                            height="19"
                            rx="2"
                            fill="#f3f6f9"
                        />
                        <path
                            className="el-rocker"
                            d={`M${r.x + r.w - 18} ${r.y + r.h - 79}h7v7h-7z`}
                            fill="#7387a5"
                        />
                    </g>
                );
            })}
        </svg>
    );
}

/** Fuse box with one wide residual-current switch and eight breakers. `state`: small | wide | up. */
export function FuseBox({ state, label }) {
    const breaker = (x, w, down) => (
        <g key={x}>
            <rect x={x} y="58" width={w} height="118" rx="3" fill="#f7f9fb" />
            <rect x={x + w / 2 - 9} y="86" width="18" height="62" rx="2" fill="#cdd8e4" />
            <rect
                className="el-lever"
                data-down={down}
                x={x + w / 2 - 9}
                y="86"
                width="18"
                height="30"
                rx="2"
                fill={down ? '#b3372f' : '#1f2f4a'}
            />
        </g>
    );
    return (
        <svg className="el-svg" viewBox="0 0 560 240" role="img" aria-label={label}>
            <rect width="560" height="240" rx="10" fill="#b9c7d7" />
            <rect x="18" y="18" width="524" height="204" rx="5" fill="#93a7bf" />
            <rect x="18" y="108" width="524" height="16" fill="#7a90ab" />
            {breaker(36, 88, state === 'wide')}
            {Array.from({ length: 8 }, (_, i) =>
                breaker(136 + i * 49, 44, state === 'small' && i === 4),
            )}
        </svg>
    );
}

/** The van, seen from the side. */
export function Van() {
    return (
        <svg className="el-svg" viewBox="0 0 620 270" aria-hidden="true">
            <path
                d="M20 40q0-16 16-16h352q12 0 20 8l78 78 92 22q22 6 22 28v62H20z"
                fill="#f6cf4f"
            />
            <path d="M400 46l66 66H376V46z" fill="#c9dbea" />
            <path d="M20 150h580v14H20z" fill="#1f2f4a" />
            <path d="M362 40v176M190 40v110" stroke="#c99f1c" strokeWidth="3" />
            <rect x="374" y="126" width="26" height="7" rx="3" fill="#1f2f4a" />
            <path d="M70 12h230v12H70z" fill="#8fa3c0" />
            <circle cx="126" cy="222" r="42" fill="#1f2f4a" />
            <circle cx="126" cy="222" r="19" fill="#c3cfdc" />
            <circle cx="486" cy="222" r="42" fill="#1f2f4a" />
            <circle cx="486" cy="222" r="19" fill="#c3cfdc" />
        </svg>
    );
}
