import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import '@fontsource-variable/epilogue/wght.css';
import { Link, NavLink } from '../../i18n/router-links.jsx';
import { useLocale } from '../../i18n/LocaleContext.jsx';
import { Credits, ExampleForm, Photo, useEuro, useT } from '../kit.jsx';
import { HOUSES, PAINTS, inkOn, roomPrice, wallArea } from './painter-colours.js';
import './painter.css';

const BASE = '/showcase/painter';
const KEY = 'showcase-painter-house';
const CREDITS = [...HOUSES.map((h) => h.photo), 'flats-colour', 'paint-brushes'];
const ROOM = { l: 5, w: 4, h: 2.6, paint: 'emulsion' };

const find = (id) => HOUSES.find((h) => h.id === id);

// The chosen colour stays while the visitor walks through the three pages.
function savedHouse() {
    try {
        return find(sessionStorage.getItem(KEY)) ?? HOUSES[3];
    } catch {
        return HOUSES[3];
    }
}

/** Lets a house grow into its recipe where the browser can do it, and simply swaps where it cannot. */
function grow(change) {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || still) {
        flushSync(change);
        return;
    }
    document.startViewTransition(() => flushSync(change));
}

const painted = (hex) => ({ '--wall': hex, '--on-wall': inkOn(hex) });

/** A strip at the bottom edge, like the pavement in front of the houses. */
function Pavement() {
    const t = useT();
    return (
        <header className="pa-nav">
            <Link className="pa-name" to={BASE} translate="no">
                Kalkreuther
            </Link>
            <nav aria-label="Malerei Kalkreuther">
                <NavLink to={`${BASE}/colours`}>{t('Colours', 'Farben')}</NavLink>
                <NavLink className="pa-nav-main" to={`${BASE}/quote`}>
                    {t('Get a price', 'Preis holen')}
                </NavLink>
            </nav>
        </header>
    );
}

/** Mouse users get the same push as touch users. Touch and pen keep the browser's own scrolling. */
function useDragScroll() {
    const drag = useRef(null);
    const end = (e) => {
        const d = drag.current;
        drag.current = null;
        if (!d?.moved) return;
        delete e.currentTarget.dataset.drag;
        // Where the push would come to rest, with the same decay as normal scrolling.
        const rest = (d.speed * 0.998) / (1 - 0.998);
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (Math.abs(rest) > 20 && e.timeStamp - d.time < 80)
            e.currentTarget.scrollBy({ left: -rest * 0.6, behavior: still ? 'auto' : 'smooth' });
    };
    return {
        onPointerDown(e) {
            if (e.pointerType !== 'mouse' || e.button !== 0) return;
            drag.current = {
                x: e.clientX,
                from: e.currentTarget.scrollLeft,
                last: e.clientX,
                time: e.timeStamp,
                speed: 0,
            };
        },
        onPointerMove(e) {
            const d = drag.current;
            if (!d) return;
            if (!d.moved && Math.abs(e.clientX - d.x) < 10) return;
            if (!d.moved) {
                d.moved = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                e.currentTarget.dataset.drag = 'true';
            }
            e.currentTarget.scrollLeft = d.from - (e.clientX - d.x);
            d.speed = (e.clientX - d.last) / Math.max(1, e.timeStamp - d.time);
            d.last = e.clientX;
            d.time = e.timeStamp;
        },
        onPointerUp: end,
        onPointerCancel: end,
        onDragStart: (e) => e.preventDefault(),
    };
}

function Street({ onOpen }) {
    const t = useT();
    const strip = useDragScroll();
    return (
        <section className="pa-street" aria-labelledby="pa-h1" {...strip}>
            <div className="pa-claim">
                <h1 id="pa-h1">
                    <span>{t('Pick a house.', 'Haus aussuchen.')}</span>{' '}
                    <span>{t('Get its colour.', 'Farbe bekommen.')}</span>
                </h1>
                <p>
                    {t(
                        'We are painters. Tap a house and we mix that colour for your wall.',
                        'Wir sind Maler. Tippen Sie auf ein Haus, wir mischen die Farbe für Ihre Wand.',
                    )}
                </p>
                <Link className="pa-btn" to={`${BASE}/quote`}>
                    {t('Get a price', 'Preis holen')}
                </Link>
            </div>
            <ul className="pa-houses" aria-label={t('Six houses', 'Sechs Häuser')}>
                {HOUSES.map((h) => (
                    <li key={h.id} className={`pa-house pa-house-${h.id}`}>
                        <button
                            type="button"
                            id={`pa-open-${h.id}`}
                            onClick={() => onOpen(h)}
                            style={painted(h.hex)}
                        >
                            <span className="pa-crop" style={{ viewTransitionName: `pa-${h.id}` }}>
                                <Photo
                                    id={h.photo}
                                    alt={t(...h.alt)}
                                    eager
                                    pos={h.pos}
                                    sizes="(max-width: 760px) 70vw, 34vw"
                                />
                            </span>
                            <span className="pa-tag">{t(...h.name)}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

function Recipe({ house, onClose }) {
    const t = useT();
    const euro = useEuro();
    const title = useRef(null);
    useEffect(() => {
        title.current?.focus({ preventScroll: true });
    }, [house]);
    return (
        <section className="pa-recipe" aria-labelledby="pa-h1">
            <div className="pa-recipe-text">
                <button type="button" className="pa-text-btn" onClick={onClose}>
                    {t('All six houses', 'Alle sechs Häuser')}
                </button>
                <h1 id="pa-h1" ref={title} tabIndex={-1}>
                    {t(...house.name)}
                </h1>
                <p>{t(...house.note)}</p>
                <dl className="pa-mix">
                    <div>
                        <dt>{t('White lime paint', 'Weiße Kalkfarbe')}</dt>
                        <dd>10 l</dd>
                    </div>
                    {house.mix.map(([en, de, g]) => (
                        <div key={en}>
                            <dt>{t(en, de)}</dt>
                            <dd>{g} g</dd>
                        </div>
                    ))}
                </dl>
                <Link className="pa-btn" to={`${BASE}/quote?colour=${house.id}&paint=lime`}>
                    {t(
                        `A room in this colour, ${euro(roomPrice({ ...ROOM, paint: 'lime' }))}`,
                        `Ein Zimmer in dieser Farbe, ${euro(roomPrice({ ...ROOM, paint: 'lime' }))}`,
                    )}
                </Link>
            </div>
            <div className="pa-recipe-photo">
                <span className="pa-crop" style={{ viewTransitionName: `pa-${house.id}` }}>
                    <Photo
                        id={house.photo}
                        alt={t(...house.alt)}
                        eager
                        pos={house.wide}
                        sizes="(max-width: 760px) 100vw, 58vw"
                    />
                </span>
                {house.parts.length > 0 && (
                    <ul className="pa-parts">
                        {house.parts.map(([en, de, hex]) => (
                            <li key={en} style={painted(hex)}>
                                {t(en, de)}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </section>
    );
}

/** One bare wall. The colour lies over it the way paint does: ribs and shadow stay visible. */
function PaintedWall({ house, id = 'wall-bare' }) {
    const [coats, setCoats] = useState([house]);
    if (coats[coats.length - 1].id !== house.id) setCoats([coats[coats.length - 1], house]);
    return (
        <span className="pa-wall" aria-hidden="true">
            {coats.map((c, i) => (
                <span key={c.id} className={i > 0 ? 'pa-coat pa-coat-new' : 'pa-coat'}>
                    <Photo id={id} alt="" pos="100% 100%" />
                    <span style={{ background: c.hex }} />
                </span>
            ))}
        </span>
    );
}

function Swatches({ house, onPick }) {
    const t = useT();
    return (
        <div className="pa-swatches" role="group" aria-label={t('Wall colour', 'Wandfarbe')}>
            {HOUSES.map((h) => (
                <button
                    key={h.id}
                    type="button"
                    aria-pressed={h.id === house.id}
                    onClick={() => onPick(h)}
                    style={painted(h.hex)}
                >
                    <span>{t(...h.name)}</span>
                </button>
            ))}
        </div>
    );
}

function Repaint({ house, onPick }) {
    const t = useT();
    return (
        <section className="pa-repaint" aria-labelledby="pa-repaint" style={painted(house.hex)}>
            <PaintedWall house={house} />
            <h2 id="pa-repaint">{t('Now on a big wall', 'Und jetzt an einer großen Wand')}</h2>
            <div className="pa-repaint-foot">
                <p>
                    {t(
                        'A colour looks stronger on a wall than on a card. So we paint one square metre at your place first, and you look at it for a day.',
                        'An der Wand wirkt eine Farbe kräftiger als auf der Karte. Darum streichen wir bei Ihnen zuerst einen Quadratmeter, und Sie schauen ihn einen Tag lang an.',
                    )}
                </p>
                <Swatches house={house} onPick={onPick} />
            </div>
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

function Price({ house }) {
    const t = useT();
    const euro = useEuro();
    const [room, setRoom] = useState(ROOM);
    const query = new URLSearchParams({ ...room, colour: house.id });
    return (
        <section className="pa-price" aria-labelledby="pa-price">
            <div>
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
                <Link className="pa-btn" to={`${BASE}/quote?${query}`}>
                    {t('Send us this room', 'Dieses Zimmer anfragen')}
                </Link>
            </div>
        </section>
    );
}

/** The same wall on four days. The strips get closer to the full colour, coat by coat. */
function Days({ house }) {
    const t = useT();
    const days = [
        [
            0,
            t('Monday', 'Montag'),
            t(
                'We cover the floor and fill every hole.',
                'Wir decken den Boden ab und spachteln jedes Loch.',
            ),
        ],
        [
            0.22,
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
                {days.map(([coat, day, text], i) => (
                    <li key={day}>
                        <span className="pa-strip" aria-hidden="true">
                            <Photo id="wall-bare" alt="" pos={`${i * 18}% 40%`} sizes="50vw" />
                            <span style={{ background: house.hex, opacity: coat }} />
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
    return (
        <section className="pa-two" aria-labelledby="pa-two">
            <h2 id="pa-two">{t('Lime or emulsion?', 'Kalk oder Dispersion?')}</h2>
            <div className="pa-two-a">
                <h3>{t('Lime paint', 'Kalkfarbe')}</h3>
                <p>
                    {t(
                        'Matt like chalk and a little different on every metre. It takes in damp air, so we like it for bedrooms and old houses. You cannot scrub it.',
                        'Matt wie Kreide und auf jedem Meter ein wenig anders. Sie nimmt feuchte Luft auf, darum passt sie gut in Schlafzimmer und alte Häuser. Schrubben darf man sie nicht.',
                    )}
                </p>
                <p className="pa-rate">
                    {t(
                        `${euro(PAINTS.lime.rate, 2)} per m²`,
                        `${euro(PAINTS.lime.rate, 2)} pro m²`,
                    )}
                </p>
            </div>
            <div className="pa-two-b">
                <h3>{t('Emulsion paint', 'Dispersionsfarbe')}</h3>
                <p>
                    {t(
                        'Even, tough and quick to dry. Good for halls, kitchens and children. A wet cloth takes off most marks.',
                        'Gleichmäßig, robust und schnell trocken. Gut für Flur, Küche und Kinder. Ein feuchtes Tuch nimmt die meisten Flecken weg.',
                    )}
                </p>
                <p className="pa-rate">
                    {t(
                        `${euro(PAINTS.emulsion.rate, 2)} per m²`,
                        `${euro(PAINTS.emulsion.rate, 2)} pro m²`,
                    )}
                </p>
            </div>
            <Photo
                id="paint-brushes"
                alt={t('Used paint brushes', 'Gebrauchte Malerpinsel')}
                className="pa-two-photo"
                sizes="(max-width: 760px) 100vw, 50vw"
            />
        </section>
    );
}

function Outside() {
    const t = useT();
    return (
        <section className="pa-outside" aria-labelledby="pa-outside">
            <Photo
                id="flats-colour"
                alt={t(
                    'Apartment house painted in red, yellow and grey',
                    'Wohnhaus in Rot, Gelb und Grau',
                )}
                pos="50% 40%"
            />
            <div>
                <h2 id="pa-outside">
                    {t('Outside from May to September', 'Draußen von Mai bis September')}
                </h2>
                <p>
                    {t(
                        'A facade needs dry days and nights above eight degrees. Ask in winter, then you get a place in spring.',
                        'Eine Fassade braucht trockene Tage und Nächte über acht Grad. Fragen Sie im Winter, dann ist im Frühling ein Platz frei.',
                    )}
                </p>
            </div>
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

function Foot({ house }) {
    const t = useT();
    return (
        <footer className="pa-foot" style={painted(house.hex)}>
            <p className="pa-foot-name" translate="no">
                Kalkreuther
            </p>
            <p>
                {t(
                    'Malerei Kalkreuther, painting inside and out',
                    'Malerei Kalkreuther, innen und außen',
                )}
            </p>
            <Credits ids={CREDITS} />
        </footer>
    );
}

function Home({ house, setHouse }) {
    const [params] = useSearchParams();
    const [open, setOpen] = useState(() => Boolean(find(params.get('house'))));
    const show = (h) =>
        grow(() => {
            setHouse(h);
            setOpen(true);
        });
    const back = () => {
        grow(() => setOpen(false));
        document.getElementById(`pa-open-${house.id}`)?.focus({ preventScroll: true });
    };
    return (
        <>
            {open ? <Recipe house={house} onClose={back} /> : <Street onOpen={show} />}
            <Repaint house={house} onPick={setHouse} />
            <Price house={house} />
            <Days house={house} />
            <Two />
            <Outside />
            <Questions />
        </>
    );
}

function Colours() {
    const t = useT();
    return (
        <section className="pa-chart" aria-labelledby="pa-h1">
            <h1 id="pa-h1">{t('Six colours from six houses', 'Sechs Farben von sechs Häusern')}</h1>
            <ul>
                {HOUSES.map((h) => (
                    <li key={h.id} style={painted(h.hex)}>
                        <Link to={`${BASE}?house=${h.id}`}>
                            <span className="pa-chart-name">{t(...h.name)}</span>
                            <span className="pa-chart-mix">
                                {h.mix.map(([en, de, g]) => (
                                    <span key={en}>
                                        {t(en, de)} {g} g
                                    </span>
                                ))}
                            </span>
                            <span className="pa-chart-photo">
                                <Photo
                                    id={h.photo}
                                    alt=""
                                    pos={h.wide}
                                    sizes="(max-width: 760px) 40vw, 30vw"
                                />
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
            <div className="pa-own">
                <h2>{t('Your own house is missing?', 'Ihr Haus fehlt?')}</h2>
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
    );
}

const within = (v, lo, hi, fallback) => (v >= lo && v <= hi ? v : fallback);

function Quote({ house, setHouse }) {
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
            <div className="pa-quote-wall" style={painted(house.hex)}>
                <PaintedWall house={house} />
                <h1 id="pa-h1">
                    {t('Your room in', 'Ihr Zimmer in')} {t(...house.name)}
                </h1>
                <p className="pa-euro" aria-live="polite">
                    {euro(roomPrice(room))}
                </p>
                <p className="pa-quote-what">
                    {t(
                        `${wallArea(room)} m² of wall, two coats, VAT included`,
                        `${wallArea(room)} m² Wand, zwei Anstriche, inklusive Mehrwertsteuer`,
                    )}
                </p>
                <Swatches house={house} onPick={setHouse} />
            </div>
            <div className="pa-quote-form">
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
    const [house, keep] = useState(
        () => find(params.get('house') ?? params.get('colour')) ?? savedHouse(),
    );
    const setHouse = (h) => {
        keep(h);
        try {
            sessionStorage.setItem(KEY, h.id);
        } catch {
            // Private windows may refuse storage. The colour then lasts for this page only.
        }
    };
    return (
        <div className="pa">
            <Pavement />
            <main id="main">
                {page === 'colours' && <Colours />}
                {page === 'quote' && <Quote house={house} setHouse={setHouse} />}
                {!page && <Home house={house} setHouse={setHouse} />}
            </main>
            <Foot house={house} />
        </div>
    );
}
