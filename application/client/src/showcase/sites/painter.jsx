import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import '@fontsource-variable/epilogue/wght.css';
import { Link, NavLink } from '../../i18n/router-links.jsx';
import { useLocale } from '../../i18n/LocaleContext.jsx';
import { Credits, ExampleForm, useEuro, useT } from '../kit.jsx';
import { COLOURS, PAINTS, contrast, roomPrice, wallArea } from './painter-colours.js';
import './painter.css';

const BASE = '/showcase/painter';
const KEY = 'showcase-painter-colour';
const ROOM = { l: 5, w: 4, h: 2.6, paint: 'emulsion' };
const SHOTS = '/showcase/painter-room';
// The same width as in painter.css, where the phone gets its own view of the room.
const TALL = '(max-width: 860px) and (orientation: portrait)';
const DARK = '#120e0a';
const CHALK = '#fbf7ef';

const find = (id) => COLOURS.find((c) => c.id === id);

// The chosen colour stays while the visitor walks through the three pages.
function savedColour() {
    try {
        return find(sessionStorage.getItem(KEY)) ?? COLOURS[0];
    } catch {
        return COLOURS[0];
    }
}

/** One paint sets the whole site: the wall, the page behind it and what sits on both. */
function palette(hex) {
    const dark = contrast(hex, CHALK) > contrast(hex, DARK);
    return {
        '--pa-paint': hex,
        '--pa-on': dark ? CHALK : DARK,
        // A dark paint can carry text on the pale page. A light one cannot.
        '--accent': dark ? hex : DARK,
        '--on-accent': dark ? CHALK : hex,
    };
}

function Nav() {
    const t = useT();
    return (
        <header className="pa-nav">
            <Link className="pa-brand" to={BASE} translate="no">
                Kalkreuther
            </Link>
            <nav aria-label={t('Painter', 'Maler')}>
                <NavLink to={`${BASE}/colours`}>{t('Colours', 'Farben')}</NavLink>
                <NavLink to={`${BASE}/quote`}>{t('Get a price', 'Preis holen')}</NavLink>
            </nav>
        </header>
    );
}

/**
 * A rendered room with a white wall. The paint is multiplied over the wall only: a second render
 * of the same view marks the wall, so chair, plant and floor keep their own colours.
 */
function Room() {
    return (
        <div className="pa-room" aria-hidden="true">
            <picture>
                <source media={TALL} srcSet={`${SHOTS}-tall.webp`} />
                <img
                    src={`${SHOTS}-2560.webp`}
                    srcSet={`${SHOTS}-1280.webp 1280w, ${SHOTS}-2560.webp 2560w`}
                    sizes="100vw"
                    alt=""
                    fetchPriority="high"
                />
            </picture>
            <div className="pa-tint" />
        </div>
    );
}

function Chips({ colour, onPick }) {
    const t = useT();
    return (
        <div className="pa-chips" role="group" aria-label={t('Wall colour', 'Wandfarbe')}>
            {COLOURS.map((c) => (
                <button
                    key={c.id}
                    type="button"
                    aria-pressed={c.id === colour.id}
                    aria-label={t(...c.name)}
                    title={t(...c.name)}
                    onClick={() => onPick(c)}
                    style={{ background: c.hex }}
                />
            ))}
        </div>
    );
}

function Hero({ colour, onPick }) {
    const t = useT();
    const euro = useEuro();
    return (
        <section className="pa-hero" aria-labelledby="pa-h1">
            <div className="pa-stage">
                <Room />
                <Nav />
                <div className="pa-say">
                    <h1 id="pa-h1">
                        {t(
                            'Try the colour on our wall first',
                            'Die Farbe erst an unserer Wand testen',
                        )}
                    </h1>
                    <p>
                        {t(
                            'We paint homes with paint we mix ourselves. Pick a colour and this wall takes it on.',
                            'Wir streichen Wohnungen mit selbst gemischter Farbe. Wählen Sie einen Ton, und diese Wand nimmt ihn an.',
                        )}
                    </p>
                    <Link className="pa-btn pa-btn-on" to={`${BASE}/quote`}>
                        {t('Get a price', 'Preis holen')}
                    </Link>
                </div>
            </div>
            <div className="pa-dock">
                <Chips colour={colour} onPick={onPick} />
                <p className="pa-dock-name" aria-live="polite">
                    <strong>{t(...colour.name)}</strong>
                    <span>{colour.mix.map(([en, de]) => t(en, de)).join(', ')}</span>
                </p>
                <p className="pa-dock-price">
                    <strong>{euro(roomPrice(ROOM))}</strong>
                    <span>{t('room of 4 × 5 m, painted', 'Zimmer 4 × 5 m, gestrichen')}</span>
                </p>
            </div>
        </section>
    );
}

function Bucket({ colour }) {
    const t = useT();
    const most = Math.max(...colour.mix.map(([, , g]) => g));
    return (
        <section className="pa-bucket" aria-labelledby="pa-bucket">
            <div>
                <h2 id="pa-bucket">{t('What goes in the bucket', 'Was in den Eimer kommt')}</h2>
                <p>
                    {t(
                        'We write down every mix. If you need the colour again in five years, it is the same one.',
                        'Wir notieren jede Mischung. Brauchen Sie den Ton in fünf Jahren wieder, ist es derselbe.',
                    )}
                </p>
            </div>
            <dl className="pa-mix">
                {colour.mix.map(([en, de, grams]) => (
                    <div key={en}>
                        <dt>{t(en, de)}</dt>
                        <dd>{grams} g</dd>
                        <span aria-hidden="true" style={{ transform: `scaleX(${grams / most})` }} />
                    </div>
                ))}
                <p>{t('in 10 litres of white base', 'auf 10 Liter weiße Grundfarbe')}</p>
            </dl>
        </section>
    );
}

function useMetre() {
    const { locale } = useLocale();
    return (n) =>
        `${n.toLocaleString(locale === 'de' ? 'de-AT' : 'en-GB', { maximumFractionDigits: 1 })} m`;
}

function RoomSliders({ room, setRoom }) {
    const t = useT();
    const metre = useMetre();
    const rows = [
        ['l', t('Length', 'Länge'), 2, 10, 0.5],
        ['w', t('Width', 'Breite'), 2, 8, 0.5],
        ['h', t('Height', 'Höhe'), 2.2, 4, 0.1],
    ];
    return (
        <div className="pa-sliders">
            {rows.map(([key, label, min, max, step]) => (
                <label key={key}>
                    <span>{label}</span>
                    <output>{metre(room[key])}</output>
                    <input
                        type="range"
                        min={min}
                        max={max}
                        step={step}
                        value={room[key]}
                        aria-valuetext={metre(room[key])}
                        onChange={(e) => setRoom({ ...room, [key]: Number(e.target.value) })}
                    />
                </label>
            ))}
            <fieldset className="pa-paint">
                <legend>{t('Paint', 'Farbe')}</legend>
                {Object.entries(PAINTS).map(([id, p]) => (
                    <label key={id}>
                        <input
                            type="radio"
                            name="pa-paint"
                            checked={room.paint === id}
                            onChange={() => setRoom({ ...room, paint: id })}
                        />
                        <span>{t(...p.name)}</span>
                    </label>
                ))}
            </fieldset>
        </div>
    );
}

function Price({ colour }) {
    const t = useT();
    const euro = useEuro();
    const [room, setRoom] = useState(ROOM);
    const query = new URLSearchParams({ ...room, colour: colour.id });
    return (
        <section className="pa-price" aria-labelledby="pa-price">
            <div className="pa-card">
                <h2 id="pa-price">{t('What your room costs', 'Was Ihr Zimmer kostet')}</h2>
                <RoomSliders room={room} setRoom={setRoom} />
            </div>
            <div className="pa-sum">
                <output className="pa-euro">{euro(roomPrice(room))}</output>
                <p>
                    {t(
                        `For ${wallArea(room)} m² of wall, two coats, with filling, covering and VAT.`,
                        `Für ${wallArea(room)} m² Wand, zwei Anstriche, mit Spachteln, Abdecken und Mehrwertsteuer.`,
                    )}
                </p>
                <Link className="pa-btn pa-btn-on" to={`${BASE}/quote?${query}`}>
                    {t('Send us this room', 'Dieses Zimmer anfragen')}
                </Link>
            </div>
        </section>
    );
}

/** The same colour on four days, getting deeper coat by coat. */
function Days() {
    const t = useT();
    const days = [
        [
            0.08,
            t('Monday', 'Montag'),
            t(
                'We cover the floor and fill every hole.',
                'Wir decken den Boden ab und spachteln jedes Loch.',
            ),
        ],
        [
            0.3,
            t('Tuesday', 'Dienstag'),
            t(
                'We sand and prime. The wall drinks the first paint.',
                'Wir schleifen und grundieren. Die Wand saugt sich voll.',
            ),
        ],
        [
            0.7,
            t('Wednesday', 'Mittwoch'),
            t(
                'First coat. It looks patchy, and that is normal.',
                'Erster Anstrich. Er wirkt fleckig, das gehört so.',
            ),
        ],
        [
            1,
            t('Thursday', 'Donnerstag'),
            t(
                'Second coat. In the evening your sofa is back.',
                'Zweiter Anstrich. Am Abend steht Ihr Sofa wieder.',
            ),
        ],
    ];
    return (
        <section className="pa-days" aria-labelledby="pa-days">
            <h2 id="pa-days">{t('One room, four days', 'Ein Zimmer, vier Tage')}</h2>
            <ol>
                {days.map(([coat, day, text]) => (
                    <li key={day}>
                        <span className="pa-coat" aria-hidden="true">
                            <span style={{ opacity: coat }} />
                        </span>
                        <h3>{day}</h3>
                        <p>{text}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}

function Two() {
    const t = useT();
    const euro = useEuro();
    const kinds = [
        [
            'lime',
            t('Lime paint', 'Kalkfarbe'),
            t(
                'Matt like chalk and a little different on every metre. It takes in damp air, so we like it for bedrooms and old houses. You cannot scrub it.',
                'Matt wie Kreide und auf jedem Meter ein wenig anders. Sie nimmt feuchte Luft auf, darum passt sie gut in Schlafzimmer und alte Häuser. Schrubben darf man sie nicht.',
            ),
        ],
        [
            'emulsion',
            t('Emulsion paint', 'Dispersionsfarbe'),
            t(
                'Even, tough and quick to dry. Good for halls, kitchens and children. A wet cloth takes off most marks.',
                'Gleichmäßig, robust und schnell trocken. Gut für Flur, Küche und Kinder. Ein feuchtes Tuch nimmt die meisten Flecken weg.',
            ),
        ],
    ];
    return (
        <section className="pa-two" aria-labelledby="pa-two">
            <h2 id="pa-two">{t('Lime or emulsion?', 'Kalk oder Dispersion?')}</h2>
            {kinds.map(([id, name, text]) => (
                <div className="pa-card" key={id}>
                    <h3>{name}</h3>
                    <p>{text}</p>
                    <p className="pa-rate">
                        {euro(PAINTS[id].rate, 2)} {t('per m²', 'pro m²')}
                    </p>
                </div>
            ))}
        </section>
    );
}

function Questions() {
    const t = useT();
    const list = [
        [
            t('Do I have to move the furniture?', 'Muss ich die Möbel wegräumen?'),
            t(
                'Only small things. We push the rest to the middle and cover it.',
                'Nur Kleinigkeiten. Den Rest schieben wir in die Mitte und decken ihn ab.',
            ),
        ],
        [
            t('Can I sleep in the room?', 'Kann ich im Zimmer schlafen?'),
            t(
                'With lime paint yes, the same night. With emulsion we would wait one day.',
                'Bei Kalkfarbe ja, schon in derselben Nacht. Bei Dispersion würden wir einen Tag warten.',
            ),
        ],
        [
            t('What if I do not like the colour?', 'Und wenn mir die Farbe nicht gefällt?'),
            t(
                'That is what the first square metre is for. We mix it again until it is right.',
                'Dafür ist der erste Quadratmeter da. Wir mischen so lange nach, bis sie passt.',
            ),
        ],
    ];
    return (
        <section className="pa-ask" aria-labelledby="pa-ask">
            <h2 id="pa-ask">{t('Before we ring the bell', 'Bevor wir läuten')}</h2>
            <dl>
                {list.map(([q, a]) => (
                    <div key={q}>
                        <dt>{q}</dt>
                        <dd>{a}</dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}

function Foot() {
    const t = useT();
    return (
        <footer className="pa-foot">
            <p className="pa-foot-name" translate="no">
                Kalkreuther
            </p>
            <p>
                {t(
                    'Malerei Kalkreuther, painting inside and out',
                    'Malerei Kalkreuther, innen und außen',
                )}
            </p>
            <p>
                {t(
                    'Invented business. The room is a 3D render with models and a floor from Poly Haven (CC0).',
                    'Erfundener Betrieb. Das Zimmer ist ein 3D-Rendering mit Modellen und Boden von Poly Haven (CC0).',
                )}
            </p>
            <Credits ids={['painter-room']} />
        </footer>
    );
}

function Home({ colour, setColour }) {
    return (
        <>
            <Hero colour={colour} onPick={setColour} />
            <Bucket colour={colour} />
            <Price colour={colour} />
            <Days />
            <Two />
            <Questions />
        </>
    );
}

function Colours({ colour, setColour }) {
    const t = useT();
    return (
        <>
            <div className="pa-bar">
                <Nav />
            </div>
            <section className="pa-chart" aria-labelledby="pa-h1">
                <h1 id="pa-h1">
                    {t('Six paints we mix ourselves', 'Sechs Farben aus eigener Mischung')}
                </h1>
                <ul>
                    {COLOURS.map((c) => (
                        <li key={c.id} style={palette(c.hex)}>
                            <Link
                                to={BASE}
                                onClick={() => setColour(c)}
                                aria-current={c.id === colour.id ? 'true' : undefined}
                            >
                                <strong>{t(...c.name)}</strong>
                                <span>
                                    {c.mix.map(([en, de, g]) => (
                                        <span key={en}>
                                            {t(en, de)} {g} g
                                        </span>
                                    ))}
                                </span>
                                <em>{t('Put it on the wall', 'An die Wand')}</em>
                            </Link>
                        </li>
                    ))}
                </ul>
                <div className="pa-own">
                    <h2>{t('Your colour is not here?', 'Ihre Farbe fehlt?')}</h2>
                    <p>
                        {t(
                            'Bring us a chip of old paint, a stone or a scarf. We measure the colour and mix it again.',
                            'Bringen Sie uns ein Stück alte Farbe, einen Stein oder einen Schal. Wir messen den Ton und mischen ihn nach.',
                        )}
                    </p>
                    <Link className="pa-btn" to={`${BASE}/quote`}>
                        {t('Get a price', 'Preis holen')}
                    </Link>
                </div>
            </section>
        </>
    );
}

const within = (v, lo, hi, fallback) => (v >= lo && v <= hi ? v : fallback);

function Quote({ colour, setColour }) {
    const t = useT();
    const euro = useEuro();
    const [params] = useSearchParams();
    const [room, setRoom] = useState(() => ({
        l: within(Number(params.get('l')), 2, 10, ROOM.l),
        w: within(Number(params.get('w')), 2, 8, ROOM.w),
        h: within(Number(params.get('h')), 2.2, 4, ROOM.h),
        paint: PAINTS[params.get('paint')] ? params.get('paint') : ROOM.paint,
    }));
    return (
        <section className="pa-quote" aria-labelledby="pa-h1">
            <div className="pa-stage">
                <Room />
                <Nav />
                <div className="pa-say">
                    <h1 id="pa-h1">
                        {t('Your room in', 'Ihr Zimmer in')} {t(...colour.name)}
                    </h1>
                    <p className="pa-euro" aria-live="polite">
                        {euro(roomPrice(room))}
                    </p>
                    <p>
                        {t(
                            `${wallArea(room)} m² of wall, two coats, VAT included`,
                            `${wallArea(room)} m² Wand, zwei Anstriche, inklusive Mehrwertsteuer`,
                        )}
                    </p>
                    <Chips colour={colour} onPick={setColour} />
                </div>
            </div>
            <div className="pa-quote-form pa-card">
                <h2>{t('The room', 'Das Zimmer')}</h2>
                <RoomSliders room={room} setRoom={setRoom} />
                <h2>{t('And you', 'Und Sie')}</h2>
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
                            rows: 3,
                            optional: true,
                        },
                    ]}
                />
            </div>
        </section>
    );
}

export default function Painter({ page }) {
    const [params] = useSearchParams();
    const [colour, keep] = useState(() => find(params.get('colour')) ?? savedColour());
    const setColour = (c) => {
        keep(c);
        try {
            sessionStorage.setItem(KEY, c.id);
        } catch {
            // Private windows may refuse storage. The colour then lasts for this page only.
        }
    };
    return (
        <div className="pa" style={palette(colour.hex)}>
            <main id="main">
                {page === 'colours' && <Colours colour={colour} setColour={setColour} />}
                {page === 'quote' && <Quote colour={colour} setColour={setColour} />}
                {!page && <Home colour={colour} setColour={setColour} />}
            </main>
            <Foot />
        </div>
    );
}
