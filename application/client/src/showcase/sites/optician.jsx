import { useRef, useState } from 'react';
import { Link } from '../../i18n/router-links.jsx';
import '@fontsource-variable/bricolage-grotesque';
import { ExampleForm, SiteHeader, useT } from '../kit.jsx';
import lens from './optician-lens.json';
import './optician.css';

const STEP = 0.04; // one arrow key press, as a share of the way across
const clamp = (v) => Math.min(1, Math.max(0, v));

// A lens opening as a CSS polygon that travels with the glasses.
const hole = (points) =>
    `polygon(${points
        .map(
            ([x, y]) =>
                `calc(var(--fx) * (100% - var(--gw)) + ${x} * var(--gw)) calc(var(--fy) * (100% - var(--gh)) + ${y} * var(--gh))`,
        )
        .join(',')})`;
const HOLES = [hole(lens.left), hole(lens.right)];

const STEPS = [
    [
        ['We talk first', 'Zuerst reden wir'],
        [
            'What do you do all day, and where does seeing get tiring?',
            'Was machst du den ganzen Tag, und wo wird das Sehen mühsam?',
        ],
    ],
    [
        ['We measure', 'Dann messen wir'],
        [
            'Both eyes one by one, then together, far and near.',
            'Beide Augen einzeln, dann zusammen, in die Ferne und in die Nähe.',
        ],
    ],
    [
        ['You try it', 'Du probierst es aus'],
        [
            'We walk to the window with the trial lenses, so you look at real things.',
            'Mit den Messgläsern geht es zum Fenster, damit du echte Dinge ansiehst.',
        ],
    ],
    [
        ['You get the numbers', 'Du bekommst die Werte'],
        [
            'On paper, yours to keep, wherever you buy your glasses.',
            'Auf Papier und zum Mitnehmen, egal wo du deine Brille kaufst.',
        ],
    ],
];

const PRICES = [
    [
        ['Eye test on its own', 'Sehtest allein'],
        ['€29', '€ 29'],
    ],
    [
        ['New lenses in your old frame', 'Neue Gläser in die alte Fassung'],
        ['from €89', 'ab € 89'],
    ],
    [
        ['One distance, frame and lenses', 'Einstärken, Fassung und Gläser'],
        ['from €149', 'ab € 149'],
    ],
    [
        ['Varifocals, frame and lenses', 'Gleitsicht, Fassung und Gläser'],
        ['from €389', 'ab € 389'],
    ],
];

const SHAPES = [
    ['panto', ['Panto', 'Panto'], ['Flat on top, round below.', 'Oben gerade, unten rund.']],
    [
        'round',
        ['Round', 'Rund'],
        ['A true circle, small and light.', 'Ein echter Kreis, klein und leicht.'],
    ],
    ['square', ['Square', 'Eckig'], ['Wide, low and straight.', 'Breit, flach und gerade.']],
];

const COLOURS = [
    ['tortoise', ['Tortoiseshell', 'Schildpatt'], '#8a4a12'],
    ['black', ['Black', 'Schwarz'], '#141416'],
    ['honey', ['Honey', 'Honig'], '#c98a2b'],
    ['green', ['Fir green', 'Tannengrün'], '#1f4d3c'],
];

// One colour switch for all three shapes, so they can be compared side by side.
function Frames() {
    const t = useT();
    const [colour, setColour] = useState(COLOURS[0][0]);
    return (
        <section className="op-frames sx-wrap" aria-labelledby="op-frames-h">
            <h2 id="op-frames-h">{t('Frames in the shop', 'Fassungen im Laden')}</h2>
            <fieldset>
                <legend>{t('Colour of the acetate', 'Farbe des Acetats')}</legend>
                {COLOURS.map(([id, name, hex]) => (
                    <label key={id}>
                        <input
                            type="radio"
                            name="colour"
                            value={id}
                            checked={colour === id}
                            onChange={() => setColour(id)}
                        />
                        <span style={{ background: hex }} />
                        {t(...name)}
                    </label>
                ))}
            </fieldset>
            <ul>
                {SHAPES.map(([id, name, text]) => (
                    <li key={id}>
                        {/* All finishes are stacked, so a switch crossfades instead of loading first. */}
                        <div className="op-stack">
                            {COLOURS.map(([finish]) => (
                                <img
                                    key={finish}
                                    className={finish === colour ? 'is-on' : undefined}
                                    src={`/showcase/frame-${id}-${finish}.webp`}
                                    alt=""
                                    width="900"
                                    height="369"
                                    loading="lazy"
                                />
                            ))}
                        </div>
                        <h3>{t(...name)}</h3>
                        <p>{t(...text)}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}

// Printed twice: once out of focus, once sharp and cut to the two lenses.
function Chart({ sharp }) {
    const t = useT();
    const Head = sharp ? 'h1' : 'p';
    return (
        <div className="op-chart">
            <Head className="op-big">{t('See it sharp again', 'Wieder scharf sehen')}</Head>
            <p className="op-l2">
                {t('An eye test takes 30 minutes', 'Ein Sehtest dauert 30 Minuten')}
            </p>
            <p className="op-l3">
                {t(
                    'Tuesday to Friday 9 to 18, Saturday 9 to 13',
                    'Dienstag bis Freitag 9 bis 18, Samstag 9 bis 13 Uhr',
                )}
            </p>
            <p className="op-l4">
                {t(
                    'Free when you buy your glasses here, €29 otherwise',
                    'Gratis beim Brillenkauf, sonst € 29',
                )}
            </p>
        </div>
    );
}

function Reader() {
    const t = useT();
    const [pos, setPos] = useState([0.5, 0.18]);
    const [all, setAll] = useState(false);
    const stage = useRef(null);
    const grab = useRef(null);

    const down = (e) => {
        const box = e.currentTarget.getBoundingClientRect();
        grab.current = [e.clientX - box.left, e.clientY - box.top];
        e.currentTarget.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
        if (!grab.current) return;
        const area = stage.current.getBoundingClientRect();
        const { offsetWidth: w, offsetHeight: h } = e.currentTarget;
        setPos([
            clamp((e.clientX - area.left - grab.current[0]) / (area.width - w || 1)),
            clamp((e.clientY - area.top - grab.current[1]) / (area.height - h || 1)),
        ]);
    };
    const up = () => (grab.current = null);
    const key = (e) => {
        const dir = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
        if (!dir[e.key]) return;
        e.preventDefault();
        setPos(([x, y]) => [clamp(x + dir[e.key][0] * STEP), clamp(y + dir[e.key][1] * STEP * 2)]);
    };

    return (
        <section className={all ? 'op-hero is-sharp' : 'op-hero'}>
            <div className="op-stage" ref={stage} style={{ '--fx': pos[0], '--fy': pos[1] }}>
                <div className="op-blur" aria-hidden="true">
                    <Chart />
                </div>
                <div className="op-sharp" style={{ clipPath: HOLES[0] }}>
                    <Chart sharp />
                </div>
                <div className="op-sharp" style={{ clipPath: HOLES[1] }} aria-hidden="true">
                    <Chart />
                </div>
                <button
                    type="button"
                    className="op-glasses"
                    aria-label={t(
                        'Glasses. Drag them or move them with the arrow keys.',
                        'Brille. Zum Verschieben ziehen oder Pfeiltasten verwenden.',
                    )}
                    onPointerDown={down}
                    onPointerMove={move}
                    onPointerUp={up}
                    onPointerCancel={up}
                    onKeyDown={key}
                >
                    <img
                        src="/showcase/glasses.webp"
                        alt=""
                        width="1800"
                        height="738"
                        draggable="false"
                    />
                </button>
            </div>
            <div className="op-actions">
                <p>{t('Drag the glasses over the text.', 'Zieh die Brille über den Text.')}</p>
                <button
                    type="button"
                    className="sx-btn"
                    aria-pressed={all}
                    onClick={() => setAll(!all)}
                >
                    {t('Show it all sharp', 'Alles scharf zeigen')}
                </button>
                <Link className="sx-btn sx-btn-main" to="/showcase/optician/eyetest">
                    {t('Book an eye test', 'Sehtest buchen')}
                </Link>
            </div>
        </section>
    );
}

function Glasses() {
    const t = useT();
    return (
        <>
            <Reader />
            <section className="op-steps sx-wrap" aria-labelledby="op-steps-h">
                <h2 id="op-steps-h">{t('What happens at the eye test', 'So läuft der Sehtest')}</h2>
                <ol>
                    {STEPS.map(([title, text]) => (
                        <li key={title[0]}>
                            <h3>{t(...title)}</h3>
                            <p>{t(...text)}</p>
                        </li>
                    ))}
                </ol>
            </section>
            <Frames />
            <section className="op-prices sx-wrap" aria-labelledby="op-prices-h">
                <h2 id="op-prices-h">{t('Prices', 'Preise')}</h2>
                <dl>
                    {PRICES.map(([name, price]) => (
                        <div key={name[0]}>
                            <dt>{t(...name)}</dt>
                            <dd>{t(...price)}</dd>
                        </div>
                    ))}
                </dl>
            </section>
        </>
    );
}

function EyeTest() {
    const t = useT();
    return (
        <section className="op-test sx-wrap">
            <div>
                <h1>{t('Book an eye test', 'Sehtest buchen')}</h1>
                <p>
                    {t(
                        'Bring your old glasses. If you wear contact lenses, take them out a day before.',
                        'Bring deine alte Brille mit. Kontaktlinsen bitte einen Tag vorher herausnehmen.',
                    )}
                </p>
                <img src="/showcase/glasses.webp" alt="" width="1800" height="738" />
            </div>
            <ExampleForm
                submit={t('Ask for this time', 'Termin anfragen')}
                fields={[
                    {
                        name: 'name',
                        label: t('Your name', 'Dein Name'),
                        autoComplete: 'name',
                        missing: t('Please tell us your name.', 'Bitte sag uns deinen Namen.'),
                    },
                    {
                        name: 'email',
                        label: t('Email', 'E-Mail'),
                        type: 'email',
                        autoComplete: 'email',
                        missing: t(
                            'We need your email to confirm.',
                            'Für die Bestätigung brauchen wir deine E-Mail.',
                        ),
                    },
                    {
                        name: 'time',
                        label: t(
                            'Which day and time suits you',
                            'Welcher Tag und welche Zeit passt',
                        ),
                        missing: t('When would you like to come?', 'Wann möchtest du kommen?'),
                    },
                ]}
            />
        </section>
    );
}

const Mark = () => (
    <svg viewBox="0 0 32 16" width="34" height="17" aria-hidden="true" fill="none">
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="24" cy="8" r="6" stroke="currentColor" strokeWidth="2.5" />
        <path d="M13 6.5q3-2.5 6 0" stroke="currentColor" strokeWidth="2" />
    </svg>
);

export default function Optician({ page }) {
    const t = useT();
    const Page = page === 'eyetest' ? EyeTest : Glasses;
    return (
        <div className="op">
            <SiteHeader
                slug="optician"
                name="Optik Tannwieser"
                mark={<Mark />}
                links={[['', t('Glasses', 'Brillen')]]}
                cta={['eyetest', t('Book a test', 'Sehtest')]}
            />
            <main id="main">
                <Page />
            </main>
            <footer className="sx-foot op-foot">
                <div className="sx-wrap">
                    <p>
                        {t(
                            'Optik Tannwieser is an invented business. The glasses are 3D renders made for this example.',
                            'Optik Tannwieser ist erfunden. Die Brillen sind 3D-Renderings für dieses Beispiel.',
                        )}
                    </p>
                    <p>
                        <Link to="/showcase">{t('All examples', 'Alle Beispiele')}</Link>
                    </p>
                </div>
            </footer>
        </div>
    );
}
