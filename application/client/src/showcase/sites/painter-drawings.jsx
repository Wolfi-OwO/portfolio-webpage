/** Furniture that stands against the page. The wall behind it is the page background itself. */
export function RoomLine() {
    return (
        <svg className="pa-room" viewBox="0 0 1200 330" aria-hidden="true">
            <path d="M-2400 282h6000v16h-6000z" fill="#f4f5f0" />
            <path d="M-2400 298h6000v60h-6000z" fill="#7d5a3e" />
            <path d="M-2400 298h6000v5h-6000z" fill="#5f432d" />
            <g>
                <path d="M96 168h330v112H96z" fill="#6b4a33" />
                <path d="M104 176h154v96H104zM264 176h154v96H264z" fill="#855f43" />
                <path d="M112 280h12v18h-12zM398 280h12v18h-12z" fill="#4b3323" />
                <path d="M246 214h6v18h-6zM270 214h6v18h-6z" fill="#e7d9b4" />
                <path d="M150 168v-34q0-10 10-12v-16h20v16q10 2 10 12v34z" fill="#f4f5f0" />
                <path
                    d="M170 108q-34-26-30-66 30 14 32 52 2-52 30-78 12 52-26 92z"
                    fill="#3e6b45"
                />
                <path d="M330 168l10-52h34l10 52z" fill="#c8453a" />
                <path d="M320 116l14-54h46l14 54z" fill="#f6e3a8" />
            </g>
            <g>
                <path d="M782 150q0-34 34-34h146q34 0 34 34v72H782z" fill="#c8453a" />
                <path
                    d="M752 188q0-20 20-20t20 20v34h194v-34q0-20 20-20t20 20v84H752z"
                    fill="#a9352c"
                />
                <path d="M792 206h194v30H792z" fill="#d8665a" />
                <path d="M772 272h12l-6 26h-8zM994 272h12l2 26h-8z" fill="#4b3323" />
            </g>
            <g>
                <path d="M1094 86h8v206h-8z" fill="#2b2f33" />
                <path d="M1066 290h64v8h-64z" fill="#2b2f33" />
                <path d="M1062 92l18-64h36l18 64z" fill="#f6e3a8" />
            </g>
            <path d="M560 40h120v152H560z" fill="#f4f5f0" />
            <path d="M574 54h92v124h-92z" fill="#d6e2e6" />
            <path d="M574 138l30-34 22 22 18-16 22 26v42h-92z" fill="#3e6b45" />
            <circle cx="640" cy="82" r="11" fill="#e6b13f" />
        </svg>
    );
}

/** A house front whose wall, trim and door take the chosen colours. */
export function Facade({ wall, trim, door, label }) {
    const window = (x, y, h = 118) => (
        <g key={`${x}-${y}`}>
            <path d={`M${x - 12} ${y - 12}h104v${h + 24}h-104z`} className="pa-tone" fill={trim} />
            <path d={`M${x} ${y}h80v${h}h-80z`} fill="#4b606c" />
            <path d={`M${x} ${y}h80v${h * 0.45}l-80 ${h * 0.35}z`} fill="#6d8592" />
            <path
                d={`M${x + 37} ${y}h6v${h}h-6zM${x} ${y + h * 0.36}h80v5h-80z`}
                className="pa-tone"
                fill={trim}
            />
            <path d={`M${x - 18} ${y + h + 10}h116v10h-116z`} className="pa-tone" fill={trim} />
            <path d={`M${x - 18} ${y + h + 20}h116v5h-116z`} fill="#1e2a33" opacity="0.18" />
        </g>
    );
    return (
        <svg className="pa-facade" viewBox="0 0 760 640" role="img" aria-label={label}>
            <path d="M-2400 590h6000v50h-6000z" fill="#8fa58a" />
            <path d="M80 210h600v386H80z" className="pa-tone" fill={wall} />
            <path d="M80 210h600v26H80z" fill="#1e2a33" opacity="0.16" />
            <path d="M80 540h600v56H80z" fill="#8b9094" />
            <path d="M136 40h488l96 172H40z" fill="#6a4a40" />
            <path d="M40 212h680v14H40z" className="pa-tone" fill={trim} />
            <path d="M500 20h54v90h-54z" fill="#8b5b4c" />
            <path d="M492 12h70v14h-70z" fill="#6f4639" />
            <path d="M310 150v-52l70-44 70 44v52z" className="pa-tone" fill={wall} />
            <path d="M296 104l84-58 84 58-8 10-76-50-76 50z" className="pa-tone" fill={trim} />
            <path d="M352 100h56v44h-56z" fill="#4b606c" />
            <path d="M377 100h6v44h-6z" className="pa-tone" fill={trim} />
            {[140, 340, 540].map((x) => window(x, 262, 96))}
            {[140, 540].map((x) => window(x, 412, 100))}
            <path d="M322 398h116v198H322z" className="pa-tone" fill={trim} />
            <path d="M336 412h88v184h-88z" className="pa-tone" fill={door} />
            <path d="M348 426h64v54h-64zM348 494h64v78h-64z" fill="#1e2a33" opacity="0.16" />
            <circle cx="414" cy="506" r="5" fill="#e7d9b4" />
            <path d="M306 590h148v12H306z" fill="#b4b9bb" />
        </svg>
    );
}

/** The four walls of a room, folded out flat and drawn to one scale. */
export function Unfolded({ length, width, height, windows, wall, label, metres }) {
    const k = 40;
    const walls = [length, width, length, width];
    const total = walls.reduce((a, b) => a + b, 0) * k + 30;
    const h = height * k;
    let left = windows;
    let x = 0;
    return (
        <svg
            className="pa-unfold"
            viewBox={`-4 -4 ${total + 8} ${h + 34}`}
            role="img"
            aria-label={label}
        >
            {walls.map((w, i) => {
                const at = x;
                x += w * k + 10;
                const here = Math.min(left, i % 2 === 0 ? 2 : 1);
                left -= here;
                const size = w * k;
                return (
                    <g key={i}>
                        <rect
                            x={at}
                            y="0"
                            width={size}
                            height={h}
                            fill={wall}
                            stroke="var(--ink)"
                            strokeWidth="1.5"
                        />
                        {Array.from({ length: here }, (_, n) => (
                            <rect
                                key={n}
                                x={at + (size / (here + 1)) * (n + 1) - 22}
                                y={h * 0.26}
                                width="44"
                                height={h * 0.4}
                                fill="#f4f8fa"
                                stroke="var(--ink)"
                                strokeWidth="1.5"
                            />
                        ))}
                        <text x={at + size / 2} y={h + 24} textAnchor="middle">
                            {metres(w)}&nbsp;m
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}
