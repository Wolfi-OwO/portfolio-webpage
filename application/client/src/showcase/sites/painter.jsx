import { useState } from 'react';
import '@fontsource-variable/epilogue/wght.css';
import { Link } from '../../i18n/router-links.jsx';
import { useLocale } from '../../i18n/LocaleContext.jsx';
import { Credits, ExampleForm, Photo, SiteHeader, useEuro, useT } from '../kit.jsx';
import { SHADES, inkOn } from './painter-colours.js';
import { Facade, RoomLine, Unfolded } from './painter-drawings.jsx';
import './painter.css';

const BASE = '/showcase/painter';
const KEY = 'showcase-painter-shade';

// The wall keeps its colour while the visitor walks through the three pages.
function savedShade() {
    try {
        return SHADES.find((s) => s.id === sessionStorage.getItem(KEY)) ?? SHADES[0];
    } catch {
        return SHADES[0];
    }
}

function Mark() {
    return (
        <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
            <rect x="2" y="3" width="22" height="10" rx="2" fill="currentColor" />
            <path d="M24 8h4v8H14v4" fill="none" stroke="currentColor" strokeWidth="2.4" />
            <rect x="11.5" y="19" width="5" height="9" rx="1.5" fill="currentColor" />
        </svg>
    );
}

function Swatches({ shade, onPick }) {
    const t = useT();
    return (
        <div className="pa-swatches" role="group" aria-label={t('Wall colour', 'Wandfarbe')}>
            {SHADES.map((s) => (
                <button
                    key={s.id}
                    type="button"
                    aria-pressed={s.id === shade.id}
                    onClick={() => onPick(s)}
                >
                    <i style={{ background: s.hex }} />
                    <span>{t(s.en, s.de)}</span>
                </button>
            ))}
        </div>
    );
}

function Home({ shade, onPick }) {
    const t = useT();
    const euro = useEuro();
    const name = t(shade.en, shade.de);
    const mix = (tint, share) => `color-mix(in oklab, ${shade.hex} ${share}%, ${tint})`;
    return (
        <>
            <section className="pa-hero">
                <div className="sx-wrap">
                    <h1>
                        {t(
                            'Try the colour before we paint it',
                            'Probieren Sie die Farbe, bevor wir streichen',
                        )}
                    </h1>
                    <div className="pa-hero-side">
                        <p>
                            {t(
                                'This page is your wall. Pick one of our eight lime paints.',
                                'Diese Seite ist Ihre Wand. Wählen Sie eine von acht Kalkfarben.',
                            )}
                        </p>
                        <Link className="sx-btn sx-btn-main" to={`${BASE}/quote`}>
                            {t('Work out my room', 'Mein Zimmer berechnen')}
                        </Link>
                    </div>
                    <Swatches shade={shade} onPick={onPick} />
                </div>
                <RoomLine />
            </section>

            <section className="pa-light">
                <div className="sx-wrap">
                    <h2>
                        {t(`${name} changes with the light`, `${name} ändert sich mit dem Licht`)}
                    </h2>
                    <p>
                        {t(
                            'We paint a test square of one metre and leave it for a day. Then you decide.',
                            'Wir streichen ein Probefeld von einem Meter und lassen es einen Tag stehen. Dann entscheiden Sie.',
                        )}
                    </p>
                </div>
                <ul>
                    {[
                        [t('North window, morning', 'Nordfenster, Vormittag'), mix('#5d7182', 78)],
                        [t('South window, noon', 'Südfenster, Mittag'), mix('#fffdf2', 62)],
                        [t('West window, evening', 'Westfenster, Abend'), mix('#ee9a4d', 70)],
                        [t('Lamp at night', 'Lampe in der Nacht'), mix('#4a3018', 56)],
                    ].map(([when, colour], i) => (
                        <li key={i} style={{ background: colour }}>
                            <span>{when}</span>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="pa-front sx-wrap">
                <Photo
                    id="paint-lane"
                    alt={t(
                        'Old lane with ochre house fronts',
                        'Alte Gasse mit ockerfarbenen Fassaden',
                    )}
                    sizes="(max-width: 760px) 100vw, 45vw"
                />
                <div>
                    <h2>
                        {t(
                            'Old fronts need paint that breathes',
                            'Alte Fassaden brauchen Farbe, die atmet',
                        )}
                    </h2>
                    <p>
                        {t(
                            'Under a plastic coat, damp stays in the wall and the plaster comes off in sheets. On old houses we use lime or silicate paint, which lets it out.',
                            'Unter einer Kunststoffschicht bleibt die Feuchte in der Mauer und der Putz löst sich in Platten. Auf alten Häusern nehmen wir Kalk- oder Silikatfarbe, die sie hinauslässt.',
                        )}
                    </p>
                    <Link className="sx-btn" to={`${BASE}/colours`}>
                        {t('Colour a house front', 'Eine Fassade einfärben')}
                    </Link>
                </div>
            </section>

            <section className="pa-paper">
                <div className="sx-wrap">
                    <h2>{t('Which paint goes where', 'Welche Farbe wofür passt')}</h2>
                    <div className="pa-table">
                        <table>
                            <thead>
                                <tr>
                                    <th scope="col">{t('Paint', 'Farbe')}</th>
                                    <th scope="col">{t('Good for', 'Gut für')}</th>
                                    <th scope="col">{t('Looks', 'Sieht aus')}</th>
                                    <th scope="col">
                                        {t('Two coats, per m²', 'Zwei Anstriche, pro m²')}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    [
                                        t('Emulsion', 'Dispersion'),
                                        t(
                                            'living rooms, halls, rented flats',
                                            'Wohnräume, Gänge, Mietwohnungen',
                                        ),
                                        t('even and matt', 'gleichmäßig und matt'),
                                        11.5,
                                    ],
                                    [
                                        t('Lime', 'Kalk'),
                                        t(
                                            'bedrooms, cellars, bathrooms',
                                            'Schlafzimmer, Keller, Bäder',
                                        ),
                                        t('soft, slightly cloudy', 'weich, leicht wolkig'),
                                        19,
                                    ],
                                    [
                                        t('Silicate', 'Silikat'),
                                        t('house fronts, old plaster', 'Fassaden, alten Putz'),
                                        t('dry, like stone', 'trocken, wie Stein'),
                                        24.5,
                                    ],
                                ].map(([paint, use, look, price]) => (
                                    <tr key={paint}>
                                        <th scope="row">{paint}</th>
                                        <td>{use}</td>
                                        <td>{look}</td>
                                        <td>{euro(price, 2)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <section className="sx-wrap pa-days">
                <h2>{t('A room takes two days', 'Ein Zimmer dauert zwei Tage')}</h2>
                {[
                    [
                        t('Monday', 'Montag'),
                        [
                            [
                                '7:30',
                                t(
                                    'Furniture to the middle, floor covered',
                                    'Möbel in die Mitte, Boden abgedeckt',
                                ),
                            ],
                            [
                                '9:00',
                                t(
                                    'Holes filled, edges taped',
                                    'Löcher gespachtelt, Kanten abgeklebt',
                                ),
                            ],
                            ['13:00', t('Ceiling and first coat', 'Decke und erster Anstrich')],
                        ],
                    ],
                    [
                        t('Tuesday', 'Dienstag'),
                        [
                            ['7:30', t('Second coat', 'Zweiter Anstrich')],
                            [
                                '11:00',
                                t(
                                    'Tape off, touch up by daylight',
                                    'Klebeband ab, bei Tageslicht nachbessern',
                                ),
                            ],
                            [
                                '14:00',
                                t('Furniture back, floor wiped', 'Möbel zurück, Boden gewischt'),
                            ],
                        ],
                    ],
                ].map(([day, steps]) => (
                    <div key={day}>
                        <h3>{day}</h3>
                        <ul>
                            {steps.map(([time, step]) => (
                                <li key={time}>
                                    <span>{time}</span>
                                    {step}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </section>

            <section className="pa-tools">
                <div>
                    <h2>
                        {t(
                            'Rollers for the wall, brushes for the edge',
                            'Rolle für die Wand, Pinsel für die Kante',
                        )}
                    </h2>
                    <p>
                        {t(
                            'You notice good painting where two colours meet. We cut those lines by hand, along door frames, beams and old stucco.',
                            'Gute Malerarbeit sieht man dort, wo zwei Farben sich treffen. Diese Linien ziehen wir mit der Hand, an Türstöcken, Balken und altem Stuck.',
                        )}
                    </p>
                </div>
                <Photo
                    id="paint-brushes"
                    alt={t('Used brushes standing in a jar', 'Benutzte Pinsel in einem Glas')}
                    sizes="(max-width: 760px) 100vw, 50vw"
                    pos="50% 30%"
                />
            </section>

            <section className="sx-wrap pa-end">
                <h2>{t(`Your room in ${name.toLowerCase()}?`, `Ihr Zimmer in ${name}?`)}</h2>
                <p>
                    {t(
                        'Enter length, width and height. You see the price before you give us your name.',
                        'Geben Sie Länge, Breite und Höhe ein. Sie sehen den Preis, bevor Sie uns Ihren Namen sagen.',
                    )}
                </p>
                <Link className="sx-btn sx-btn-main" to={`${BASE}/quote`}>
                    {t('Work out my room', 'Mein Zimmer berechnen')}
                </Link>
            </section>
        </>
    );
}

const PAIRS = [
    {
        id: 'lane',
        en: 'Old town',
        de: 'Altstadt',
        wall: '#dba33c',
        trim: '#f4f1e2',
        door: '#2c5a49',
    },
    {
        id: 'farm',
        en: 'Farmhouse',
        de: 'Bauernhaus',
        wall: '#eef0ea',
        trim: '#c9ced0',
        door: '#9c3f2d',
    },
    {
        id: 'lake',
        en: 'Lake villa',
        de: 'Seevilla',
        wall: '#9dbdd3',
        trim: '#f6f7f3',
        door: '#1d3f63',
    },
    {
        id: 'garden',
        en: 'Garden city',
        de: 'Gartenstadt',
        wall: '#a9bf9a',
        trim: '#f3f2e4',
        door: '#6b3a2a',
    },
    {
        id: 'rose',
        en: 'Merchant’s house',
        de: 'Bürgerhaus',
        wall: '#d99a8c',
        trim: '#f5ece2',
        door: '#34424d',
    },
];
const TONES = {
    wall: ['#dba33c', '#eef0ea', '#9dbdd3', '#a9bf9a', '#d99a8c', '#ecd684', '#bcabd6'],
    trim: ['#f6f7f3', '#f3ecd9', '#c9ced0', '#6f7f86', '#5c4336'],
    door: ['#2c5a49', '#9c3f2d', '#1d3f63', '#6b3a2a', '#34424d', '#dba33c'],
};

function Colours() {
    const t = useT();
    const [house, setHouse] = useState(PAIRS[0]);
    const parts = { wall: t('Wall', 'Wand'), trim: t('Trim', 'Rahmen'), door: t('Door', 'Tür') };
    return (
        <section className="pa-house">
            <Facade
                {...house}
                label={t('House front in the chosen colours', 'Fassade in den gewählten Farben')}
            />
            <div className="pa-panel">
                <h1>{t('Paint this house', 'Streichen Sie dieses Haus')}</h1>
                <div
                    className="pa-pairs"
                    role="group"
                    aria-label={t('Ready-made sets', 'Fertige Kombinationen')}
                >
                    {PAIRS.map((p) => (
                        <button
                            key={p.id}
                            type="button"
                            aria-pressed={house.id === p.id}
                            onClick={() => setHouse(p)}
                        >
                            <svg width="42" height="28" viewBox="0 0 42 28" aria-hidden="true">
                                <path d="M0 0h42v28H0z" fill={p.wall} />
                                <path d="M24 0h10v28H24z" fill={p.trim} />
                                <path d="M34 0h8v28h-8z" fill={p.door} />
                            </svg>
                            {t(p.en, p.de)}
                        </button>
                    ))}
                </div>
                {Object.entries(parts).map(([part, label]) => (
                    <fieldset key={part}>
                        <legend>{label}</legend>
                        {TONES[part].map((hex, i) => (
                            <label key={hex} style={{ background: hex }}>
                                <input
                                    type="radio"
                                    name={part}
                                    checked={house[part] === hex}
                                    onChange={() => setHouse({ ...house, id: null, [part]: hex })}
                                    aria-label={`${label} ${i + 1}`}
                                />
                            </label>
                        ))}
                    </fieldset>
                ))}
                <p>
                    {t(
                        'A front of 140 m² with scaffolding costs about €6,900. In old town centres the town has a say in the colour, and we handle that talk.',
                        'Eine Fassade mit 140 m² samt Gerüst kostet etwa € 6.900. In alten Ortskernen redet die Gemeinde bei der Farbe mit, das Gespräch übernehmen wir.',
                    )}
                </p>
                <Link className="sx-btn sx-btn-main" to={`${BASE}/quote`}>
                    {t('Ask for a visit', 'Besichtigung anfragen')}
                </Link>
            </div>
        </section>
    );
}

const RATES = { emulsion: 11.5, lime: 19 };

function Quote({ shade, onPick }) {
    const t = useT();
    const euro = useEuro();
    const { locale } = useLocale();
    const [room, setRoom] = useState({ length: 5, width: 4, height: 2.6, windows: 2 });
    const [paint, setPaint] = useState('lime');
    const [ceiling, setCeiling] = useState(true);
    const walls = 2 * (room.length + room.width) * room.height - room.windows * 1.6;
    const area = walls + (ceiling ? room.length * room.width : 0);
    const price = Math.round((area * RATES[paint] + 90) / 10) * 10;
    const n = (value, digits = 0) =>
        new Intl.NumberFormat(locale === 'de' ? 'de-AT' : 'en-GB', {
            minimumFractionDigits: digits,
            maximumFractionDigits: digits,
        }).format(value);
    const sliders = [
        ['length', t('Length', 'Länge'), 2, 9, 0.1],
        ['width', t('Width', 'Breite'), 2, 7, 0.1],
        ['height', t('Height', 'Höhe'), 2.2, 3.6, 0.1],
        ['windows', t('Windows', 'Fenster'), 0, 5, 1],
    ];
    const name = t(shade.en, shade.de);
    return (
        <>
            <section className="sx-wrap pa-calc">
                <h1>{t('How big is the room?', 'Wie groß ist das Zimmer?')}</h1>
                <Unfolded
                    {...room}
                    wall={shade.hex}
                    label={t('The four walls folded out', 'Die vier Wände aufgeklappt')}
                    metres={(value) => n(value, 1)}
                />
                <div className="pa-calc-grid">
                    <div className="pa-sliders">
                        {sliders.map(([key, label, min, max, step]) => (
                            <label key={key}>
                                <span>{label}</span>
                                <output>
                                    {key === 'windows' ? room[key] : `${n(room[key], 1)} m`}
                                </output>
                                <input
                                    type="range"
                                    min={min}
                                    max={max}
                                    step={step}
                                    value={room[key]}
                                    onChange={(e) =>
                                        setRoom({ ...room, [key]: Number(e.target.value) })
                                    }
                                />
                            </label>
                        ))}
                    </div>
                    <div className="pa-choice">
                        <div role="group" aria-label={t('Paint', 'Farbe')}>
                            <button
                                type="button"
                                aria-pressed={paint === 'lime'}
                                onClick={() => setPaint('lime')}
                            >
                                {t('Lime', 'Kalk')}
                            </button>
                            <button
                                type="button"
                                aria-pressed={paint === 'emulsion'}
                                onClick={() => setPaint('emulsion')}
                            >
                                {t('Emulsion', 'Dispersion')}
                            </button>
                        </div>
                        <label>
                            <input
                                type="checkbox"
                                checked={ceiling}
                                onChange={(e) => setCeiling(e.target.checked)}
                            />
                            {t('Ceiling too', 'Auch die Decke')}
                        </label>
                    </div>
                    <div className="pa-sum" aria-live="polite">
                        <strong>{euro(price)}</strong>
                        <p>
                            {t(
                                `with VAT and paint, for ${n(area)} m², ${n(Math.ceil((area * 2) / 7))}\u00a0litres and ${Math.max(2, Math.ceil(area / 45))} days`,
                                `mit USt. und Farbe, für ${n(area)} m², ${n(Math.ceil((area * 2) / 7))}\u00a0Liter und ${Math.max(2, Math.ceil(area / 45))} Tage`,
                            )}
                        </p>
                    </div>
                </div>
                <Swatches shade={shade} onPick={onPick} />
            </section>
            <section className="pa-paper pa-ask">
                <div className="sx-wrap">
                    <div>
                        <h2>
                            {t(
                                'We measure again before you sign',
                                'Wir messen nach, bevor Sie unterschreiben',
                            )}
                        </h2>
                        <p>
                            {t(
                                `We come by with ${name.toLowerCase()} in a tin and paint the test square. The visit costs nothing.`,
                                `Wir kommen mit einer Dose ${name} und streichen das Probefeld. Der Besuch kostet nichts.`,
                            )}
                        </p>
                    </div>
                    <ExampleForm
                        submit={t('Ask for a visit', 'Besichtigung anfragen')}
                        fields={[
                            {
                                name: 'name',
                                label: t('Your name', 'Ihr Name'),
                                autoComplete: 'name',
                                missing: t(
                                    'Please tell us your name.',
                                    'Bitte sagen Sie uns Ihren Namen.',
                                ),
                            },
                            {
                                name: 'phone',
                                label: t('Phone', 'Telefon'),
                                type: 'tel',
                                autoComplete: 'tel',
                                missing: t(
                                    'We call to agree on a day.',
                                    'Wir rufen an, um einen Tag zu vereinbaren.',
                                ),
                            },
                            {
                                name: 'note',
                                label: t('Anything we should know', 'Was sollen wir wissen?'),
                                type: 'textarea',
                                rows: 3,
                                optional: true,
                            },
                        ]}
                    />
                </div>
            </section>
        </>
    );
}

const PAGES = { '': Home, colours: Colours, quote: Quote };

export default function Painter({ page }) {
    const t = useT();
    const [shade, setShade] = useState(savedShade);
    const [before, setBefore] = useState(null);
    const Page = PAGES[page];
    // The house stands outdoors, so its page has a sky and not a wall.
    const wall = page === 'colours' ? '#d3e0e8' : shade.hex;
    const pick = (next) => {
        if (next.id === shade.id) return;
        setBefore(shade.hex);
        setShade(next);
        try {
            sessionStorage.setItem(KEY, next.id);
        } catch {
            // Private windows may refuse storage. The wall then only lasts for this page.
        }
    };
    return (
        <div className="pa" style={{ '--wall': wall, '--ink': inkOn(wall) }}>
            <div className="pa-paint" style={{ background: before ?? wall }} aria-hidden="true">
                {before &&
                    [0, 1, 2, 3, 4, 5].map((i) => (
                        <i key={`${shade.id}-${i}`} style={{ '--i': i, background: wall }} />
                    ))}
            </div>
            <div className="sx-wrap">
                <SiteHeader
                    slug="painter"
                    name="Malerei Kalkreuther"
                    mark={<Mark />}
                    links={[
                        ['', t('Rooms', 'Räume')],
                        ['colours', t('House fronts', 'Fassaden')],
                    ]}
                    cta={['quote', t('Work out a price', 'Preis berechnen')]}
                />
            </div>
            <main id="main">
                <Page shade={shade} onPick={pick} />
            </main>
            <footer className="sx-foot pa-foot">
                <div className="sx-wrap">
                    <p>
                        {t(
                            'Malerei Kalkreuther, painters for rooms and old houses',
                            'Malerei Kalkreuther, Maler für Räume und alte Häuser',
                        )}
                    </p>
                    {page === '' && <Credits ids={['paint-lane', 'paint-brushes']} />}
                </div>
            </footer>
        </div>
    );
}
