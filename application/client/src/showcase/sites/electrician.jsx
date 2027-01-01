import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import '@fontsource-variable/host-grotesk/wght.css';
import { Link, NavLink } from '../../i18n/router-links.jsx';
import { useLocale } from '../../i18n/LocaleContext.jsx';
import { Credits, ExampleForm, Photo, useEuro, useMenu, useT } from '../kit.jsx';
import './electrician.css';

const BASE = '/showcase/electrician';

/** One rendered room, twice: at dusk and with the lamp on. Upright windows get their own framing. */
function Room({ light, onChange }) {
    const t = useT();
    const set = (state, shape, widths) =>
        widths.map((w) => `/showcase/evening-${state}${shape}-${w}.webp ${w}w`).join(', ');
    return (
        <div className="el-room">
            {['off', 'on'].map((state) => (
                <picture key={state} className={`el-shot el-shot-${state}`} aria-hidden="true">
                    <source
                        media="(max-aspect-ratio: 1/1)"
                        srcSet={set(state, '-tall', [640, 1200])}
                        sizes="100vw"
                    />
                    <img
                        src={`/showcase/evening-${state}-1280.webp`}
                        srcSet={set(state, '', [1280, 1920, 2560])}
                        sizes="100vw"
                        width="2560"
                        height="1440"
                        alt=""
                        fetchPriority={state === 'off' ? 'high' : 'low'}
                        decoding="async"
                    />
                </picture>
            ))}
            {/* The switch is part of the picture; the button lies exactly on it. */}
            <button
                type="button"
                role="switch"
                aria-checked={light}
                aria-label={t('Lamp', 'Lampe')}
                className="el-switch"
                onClick={() => onChange(!light)}
            >
                <span className="el-hint" aria-hidden="true">
                    {light ? t('Lamp on', 'Licht an') : t('Try the switch', 'Drück mal')}
                </span>
            </button>
        </div>
    );
}

/** The table from the home page, for the other pages. */
function Still({ state }) {
    return (
        <img
            src={`/showcase/evening-${state}-1280.webp`}
            srcSet={`/showcase/evening-${state}-1280.webp 1280w, /showcase/evening-${state}-1920.webp 1920w`}
            sizes="(max-width: 900px) 100vw, 45vw"
            width="1280"
            height="720"
            alt=""
            loading="lazy"
            decoding="async"
        />
    );
}

function Header() {
    const t = useT();
    const { open, close, id, buttonProps } = useMenu();
    return (
        <header className="el-head" data-open={open}>
            <Link className="el-name" to={BASE} translate="no">
                Elektro Drahtner
            </Link>
            <button {...buttonProps} className="el-menu">
                {open ? t('Close', 'Schließen') : t('Menu', 'Menü')}
            </button>
            <nav id={id} className="el-nav" aria-label="Elektro Drahtner" onClick={close}>
                <NavLink to={`${BASE}/prices`}>{t('Prices', 'Preise')}</NavLink>
                <NavLink to={`${BASE}/appointment`}>{t('Book a visit', 'Termin')}</NavLink>
                <Link className="el-nav-fault" to={`${BASE}/appointment?kind=fault`}>
                    {t('No power?', 'Kein Strom?')}
                </Link>
            </nav>
        </header>
    );
}

function useJobs() {
    const t = useT();
    return [
        {
            id: 'lamp',
            photo: 'glass-lamp',
            pos: '50% 60%',
            name: t('Hang a lamp', 'Lampe aufhängen'),
            text: t(
                'Over the table, at the height you choose while we hold it.',
                'Über dem Tisch, in der Höhe, die du aussuchst, während wir sie halten.',
            ),
            from: 75,
            alt: t(
                'A glass lamp with a glowing filament in front of a window',
                'Eine Glaslampe mit glühendem Faden vor einem Fenster',
            ),
        },
        {
            id: 'dimmer',
            photo: 'filament',
            pos: '50% 50%',
            name: t('Fit a dimmer', 'Dimmer einbauen'),
            text: t(
                'We check first whether your lamps can be dimmed at all.',
                'Wir prüfen zuerst, ob sich deine Lampen überhaupt dimmen lassen.',
            ),
            from: 145,
            alt: t('A bulb glowing low under an orange shade', 'Eine schwach glühende Birne'),
        },
        {
            id: 'stairs',
            photo: 'electric-stair',
            pos: '50% 50%',
            name: t('Light on the stairs', 'Licht im Stiegenhaus'),
            text: t(
                'It goes on when someone walks past and off when nobody does.',
                'Es geht an, wenn jemand kommt, und aus, wenn niemand mehr da ist.',
            ),
            from: 185,
            alt: t('A staircase with built-in lights', 'Eine Treppe mit eingebautem Licht'),
        },
        {
            id: 'bed',
            photo: 'wall-lamp',
            pos: '40% 50%',
            name: t('A switch by the bed', 'Schalter am Bett'),
            text: t(
                'Two wireless switches, one on each side. No dust, no open wall.',
                'Zwei Funkschalter, einer auf jeder Seite. Kein Staub, keine offene Wand.',
            ),
            from: 180,
            alt: t(
                'A black and brass lamp on a pale wall',
                'Eine Wandlampe in Schwarz und Messing',
            ),
        },
        {
            id: 'car',
            photo: 'electric-car',
            pos: '50% 50%',
            name: t('Charge the car', 'Auto laden'),
            text: t(
                'An 11 kW charging point with its own line from the fuse box.',
                'Eine Ladestation mit 11 kW und eigener Leitung vom Sicherungskasten.',
            ),
            from: 1290,
            alt: t('An electric car on a charging cable', 'Ein Elektroauto am Ladekabel'),
        },
    ];
}

function Jobs() {
    const t = useT();
    const euro = useEuro();
    const jobs = useJobs();
    const [shown, setShown] = useState('lamp');
    return (
        <section className="el-jobs" aria-labelledby="el-jobs">
            <div className="el-jobs-list">
                <h2 id="el-jobs">{t('What people call us for', 'Weshalb man uns anruft')}</h2>
                <ul>
                    {jobs.map((job) => (
                        <li key={job.id} data-shown={shown === job.id}>
                            <Link
                                to={`${BASE}/appointment?kind=planned&job=${job.id}`}
                                onPointerEnter={() => setShown(job.id)}
                                onFocus={() => setShown(job.id)}
                            >
                                <span className="el-job-name">{job.name}</span>
                                <span className="el-job-from">
                                    {t('from', 'ab')} {euro(job.from)}
                                </span>
                                <span className="el-job-text">{job.text}</span>
                            </Link>
                            <div className="el-job-photo" aria-hidden="true">
                                <Photo id={job.photo} alt="" pos={job.pos} sizes="100vw" />
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="el-jobs-stage">
                {jobs.map((job) => (
                    <div key={job.id} data-shown={shown === job.id} aria-hidden={shown !== job.id}>
                        <Photo
                            id={job.photo}
                            alt={job.alt}
                            pos={job.pos}
                            sizes="(max-width: 900px) 1px, 50vw"
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}

/** Kelvin, the colour the light leaves on a white wall, and where it belongs. */
const WARMTH = [
    [2200, '#ffb465'],
    [2700, '#ffc98c'],
    [3000, '#ffd7a8'],
    [3500, '#ffe4c4'],
    [4000, '#fff0de'],
    [5000, '#f4f5f7'],
    [6500, '#d5e4fb'],
];

function Warmth() {
    const t = useT();
    const { locale } = useLocale();
    const [step, setStep] = useState(1);
    const [kelvin] = WARMTH[step];
    const places = [
        t(
            'Candle light. For the corner with the armchair.',
            'Kerzenlicht. Für die Ecke mit dem Sessel.',
        ),
        t(
            'Living room and bedroom. Skin and wood look good.',
            'Wohnzimmer und Schlafzimmer. Haut und Holz sehen gut aus.',
        ),
        t(
            'The dining table, and a hall you come home to.',
            'Der Esstisch und ein Vorraum, in den man gern heimkommt.',
        ),
        t('The bathroom, if you do your make-up there.', 'Das Bad, wenn du dich dort schminkst.'),
        t(
            'Above the worktop, where you cut things.',
            'Über der Arbeitsplatte, wo geschnitten wird.',
        ),
        t('Desk and hobby room. Keeps you awake.', 'Schreibtisch und Hobbyraum. Hält wach.'),
        t('The workshop and the garage. Nowhere else.', 'Werkstatt und Garage. Sonst nirgends.'),
    ];
    const number = new Intl.NumberFormat(locale === 'de' ? 'de-AT' : 'en-IE').format(kelvin);
    return (
        <section className="el-warmth" aria-labelledby="el-warmth">
            <Photo
                id="wall-lamp"
                alt={t(
                    'A black and brass wall lamp on a white wall',
                    'Eine schwarze Wandlampe mit Messing an einer weißen Wand',
                )}
                pos="60% 50%"
            />
            {WARMTH.map(([k, colour], i) => (
                <span
                    key={k}
                    className="el-tint"
                    data-shown={i === step}
                    style={{ backgroundColor: colour }}
                    aria-hidden="true"
                />
            ))}
            <div className="el-warmth-text">
                <h2 id="el-warmth">
                    {t('Which white do you want?', 'Welches Weiß hättest du gern?')}
                </h2>
                <p className="el-kelvin" aria-hidden="true">
                    {number} K
                </p>
                <p className="el-warmth-place" aria-live="polite">
                    {places[step]}
                </p>
                <input
                    type="range"
                    min="0"
                    max={WARMTH.length - 1}
                    value={step}
                    aria-label={t('Colour of the light', 'Farbe des Lichts')}
                    aria-valuetext={`${number} Kelvin`}
                    onChange={(e) => setStep(Number(e.target.value))}
                />
                <p className="el-warmth-ends" aria-hidden="true">
                    <span>{t('warm', 'warm')}</span>
                    <span>{t('cold', 'kalt')}</span>
                </p>
            </div>
        </section>
    );
}

function Wires() {
    const t = useT();
    return (
        <section className="el-wires" aria-labelledby="el-wires">
            <div className="el-wires-head">
                <h2 id="el-wires">
                    {t(
                        'Two wires in the wall. There should be three.',
                        'Zwei Drähte in der Wand. Es sollten drei sein.',
                    )}
                </h2>
                <p>
                    {t(
                        'In houses from before 1975 the earth wire is often missing. It is the one that trips the switch before you get a shock. We open one socket in every room and tell you what we found.',
                        'In Häusern von vor 1975 fehlt oft der Schutzleiter. Er sorgt dafür, dass der Schalter fällt, bevor du einen Schlag bekommst. Wir öffnen in jedem Raum eine Steckdose und sagen dir, was wir gefunden haben.',
                    )}
                </p>
                <Link className="el-link" to={`${BASE}/appointment?kind=planned&job=check`}>
                    {t('Have the house checked', 'Haus prüfen lassen')}
                </Link>
            </div>
            <ul className="el-cable">
                <li className="el-wire-l">{t('Live, brown', 'Außenleiter, braun')}</li>
                <li className="el-wire-n">{t('Neutral, blue', 'Neutralleiter, blau')}</li>
                <li className="el-wire-pe">
                    <span>{t('Earth, green and yellow', 'Schutzleiter, grün-gelb')}</span>
                </li>
            </ul>
        </section>
    );
}

function Fuse() {
    const t = useT();
    const steps = [
        [
            t('Look at the street', 'Schau auf die Straße'),
            t(
                'If the neighbours are dark too, it is the grid. Call your grid operator.',
                'Ist es bei den Nachbarn auch dunkel, liegt es am Netz. Ruf den Netzbetreiber an.',
            ),
        ],
        [
            t('Unplug what you used last', 'Zieh aus, was zuletzt lief'),
            t(
                'Kettle, iron, drill. It is often that one.',
                'Wasserkocher, Bügeleisen, Bohrmaschine. Oft ist es genau das.',
            ),
        ],
        [
            t('Push the switch back up', 'Schieb den Schalter hinauf'),
            t(
                'Once. If it drops again, leave it down and call us.',
                'Einmal. Fällt er wieder, lass ihn unten und ruf uns.',
            ),
        ],
    ];
    return (
        <section className="el-fuse" id="fuse" aria-labelledby="el-fuse">
            <h2 id="el-fuse">{t('Power gone? Try this first', 'Strom weg? Probier zuerst das')}</h2>
            <ol>
                {steps.map(([name, text]) => (
                    <li key={name}>
                        <h3>{name}</h3>
                        <p>{text}</p>
                    </li>
                ))}
            </ol>
            <p className="el-fuse-burnt">
                {t(
                    'If it smells burnt, switch off the main switch and go outside.',
                    'Wenn es verbrannt riecht, schalte den Hauptschalter aus und geh hinaus.',
                )}
            </p>
            <Link className="el-btn el-btn-dark" to={`${BASE}/appointment?kind=fault`}>
                {t('Still dark, report it', 'Noch dunkel, Störung melden')}
            </Link>
        </section>
    );
}

function Bill({ link = true }) {
    const t = useT();
    const euro = useEuro();
    const rows = [
        [t('Travel, up to 15 km', 'Anfahrt bis 15 km'), 38],
        [t('Two sockets added', 'Zwei Steckdosen ergänzt'), 240],
        [t('Ceiling lamp hung', 'Deckenlampe montiert'), 75],
    ];
    return (
        <section className="el-bill" aria-labelledby="el-bill">
            <h2 id="el-bill">
                {t('One morning in a child’s room', 'Ein Vormittag im Kinderzimmer')}
            </h2>
            <dl>
                {rows.map(([name, sum]) => (
                    <div key={name}>
                        <dt>{name}</dt>
                        <dd>{euro(sum)}</dd>
                    </div>
                ))}
                <div className="el-bill-sum">
                    <dt>{t('You pay', 'Du zahlst')}</dt>
                    <dd>{euro(353)}</dd>
                </div>
            </dl>
            <p>
                {t(
                    'With VAT. If a job turns out bigger, we stop and ask you first.',
                    'Mit USt. Wird eine Arbeit größer, hören wir auf und fragen dich zuerst.',
                )}
            </p>
            {link && (
                <Link className="el-link" to={`${BASE}/prices`}>
                    {t('All prices', 'Alle Preise')}
                </Link>
            )}
        </section>
    );
}

function Hours() {
    const t = useT();
    return (
        <section className="el-hours" aria-labelledby="el-hours">
            <Photo
                id="bulbs"
                alt={t(
                    'Warm bulbs hanging from a wooden beam',
                    'Warme Glühbirnen an einem Holzbalken',
                )}
                pos="50% 40%"
            />
            <div>
                <h2 id="el-hours">
                    {t('We are two, and we pick up', 'Wir sind zu zweit und heben ab')}
                </h2>
                <dl>
                    <div>
                        <dt>{t('Planned work', 'Geplante Arbeit')}</dt>
                        <dd>
                            {t('Monday to Friday, 7 to 16', 'Montag bis Freitag, 7 bis 16 Uhr')}
                        </dd>
                    </div>
                    <div>
                        <dt>{t('No power', 'Kein Strom')}</dt>
                        <dd>{t('every day until 21', 'jeden Tag bis 21 Uhr')}</dd>
                    </div>
                </dl>
                <Link className="el-btn" to={`${BASE}/appointment`}>
                    {t('Pick a time', 'Termin aussuchen')}
                </Link>
            </div>
        </section>
    );
}

function Home({ light, setLight }) {
    const t = useT();
    return (
        <>
            <section className="el-hero">
                <div className="el-hero-text">
                    <h1>
                        <span>{t('You press the switch.', 'Du drückst den Schalter.')}</span>{' '}
                        <span>{t('We do the rest.', 'Den Rest machen wir.')}</span>
                    </h1>
                    <p>
                        {t(
                            'Two electricians for houses and flats, with every price on this site.',
                            'Zwei Elektriker für Haus und Wohnung. Alle Preise stehen hier.',
                        )}
                    </p>
                    <Link className="el-btn" to={`${BASE}/appointment`}>
                        {t('Book a visit', 'Termin buchen')}
                    </Link>
                </div>
                <Room light={light} onChange={setLight} />
            </section>
            <Jobs />
            <Warmth />
            <Wires />
            <Fuse />
            <Bill />
            <Hours />
        </>
    );
}

function Prices() {
    const t = useT();
    const euro = useEuro();
    const [find, setFind] = useState('');
    const min = (n) => t(`${n} min`, `${n} Min.`);
    const h = (n) => t(`${n} h`, `${n} Std.`);
    const groups = [
        [
            t('Light', 'Licht'),
            [
                [t('Hang a ceiling lamp', 'Deckenlampe montieren'), min(40), 75],
                [t('Fit a dimmer', 'Dimmer einbauen'), h(1), 145],
                [t('Pair of wireless switches', 'Funkschalter, zwei Stück'), h(1), 180],
                [t('Outdoor lamp with motion sensor', 'Außenlampe mit Bewegungsmelder'), h(2), 185],
            ],
        ],
        [
            t('Sockets and lines', 'Steckdosen und Leitungen'),
            [
                [t('Swap a socket or switch', 'Steckdose oder Schalter tauschen'), min(20), 48],
                [
                    t('Add a socket on an existing line', 'Steckdose an bestehender Leitung'),
                    h(1),
                    120,
                ],
                [t('Network socket per room', 'Netzwerkdose pro Raum'), h(2), 165],
                [t('Connect a hob or oven', 'Herd oder Kochfeld anschließen'), h(1), 135],
                [t('New line for an induction hob', 'Neue Leitung für Induktionsfeld'), h(4), 340],
                [t('Bathroom fan with timer', 'Badlüfter mit Nachlauf'), h(3), 310],
            ],
        ],
        [
            t('Fuse box and safety', 'Sicherungskasten und Schutz'),
            [
                [t('Find a fault, first hour', 'Fehlersuche, erste Stunde'), h(1), 98],
                [t('Replace the residual-current switch', 'FI-Schalter tauschen'), h(1), 190],
                [t('Check of the whole house', 'Prüfung des ganzen Hauses'), h(4), 260],
                [t('Charging point, 11 kW', 'Ladestation, 11 kW'), h(8), 1290],
                [t('New fuse box, 12 circuits', 'Neuer Sicherungskasten, 12 Kreise'), h(8), 1480],
            ],
        ],
    ];
    const word = find.trim().toLowerCase();
    const hits = groups
        .map(([name, rows]) => [name, rows.filter(([job]) => job.toLowerCase().includes(word))])
        .filter(([, rows]) => rows.length > 0);
    return (
        <>
            <section className="el-prices">
                <div className="el-prices-head">
                    <h1>{t('What it costs', 'Was es kostet')}</h1>
                    <label htmlFor="el-find">{t('Search a job', 'Arbeit suchen')}</label>
                    <input
                        id="el-find"
                        type="search"
                        value={find}
                        placeholder={t('for example lamp', 'zum Beispiel Lampe')}
                        autoComplete="off"
                        onChange={(e) => setFind(e.target.value)}
                    />
                    <p role="status">
                        {hits.length === 0
                            ? t(
                                  'Nothing on the list. Describe it when you book and we name a price before we start.',
                                  'Nichts gefunden. Beschreib es beim Termin, und wir nennen den Preis, bevor wir anfangen.',
                              )
                            : t(
                                  'All prices with VAT and usual material, plus travel.',
                                  'Alle Preise mit USt. und üblichem Material, zuzüglich Anfahrt.',
                              )}
                    </p>
                    <div className="el-prices-photo el-peek">
                        <Still state="on" />
                    </div>
                </div>
                <div className="el-tables">
                    {hits.map(([name, rows]) => (
                        <table key={name}>
                            <caption>{name}</caption>
                            <thead>
                                <tr>
                                    <th scope="col">{t('Job', 'Arbeit')}</th>
                                    <th scope="col">{t('Takes about', 'Dauert etwa')}</th>
                                    <th scope="col">{t('From', 'Ab')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map(([job, time, from]) => (
                                    <tr key={job}>
                                        <th scope="row">{job}</th>
                                        <td>{time}</td>
                                        <td>{euro(from)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}
                </div>
            </section>
            <Bill link={false} />
        </>
    );
}

/** Slots that are gone in the example: day index and hour. */
const TAKEN = ['0-7', '0-9', '0-13', '1-7', '1-11', '2-9', '2-11', '3-13', '4-7'];

function nextWorkdays(count) {
    const days = [];
    const day = new Date();
    while (days.length < count) {
        day.setDate(day.getDate() + 1);
        if (day.getDay() % 6 !== 0) days.push(new Date(day));
    }
    return days;
}

function Appointment() {
    const t = useT();
    const euro = useEuro();
    const { locale } = useLocale();
    const [params, setParams] = useSearchParams();
    const [slot, setSlot] = useState('1-9');
    const [days] = useState(() => nextWorkdays(5));
    const fault = params.get('kind') === 'fault';
    const jobs = useJobs();
    const job =
        params.get('job') === 'check'
            ? { name: t('Check of the whole house', 'Prüfung des ganzen Hauses') }
            : jobs.find((j) => j.id === params.get('job'));
    const language = locale === 'de' ? 'de-AT' : 'en-GB';
    const [d, hour] = slot.split('-').map(Number);
    const long = new Intl.DateTimeFormat(language, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
    });
    const weekday = new Intl.DateTimeFormat(language, { weekday: 'short' });
    const date = new Intl.DateTimeFormat(language, { day: 'numeric', month: 'short' });

    const kinds = [
        ['planned', t('Planned work', 'Geplante Arbeit')],
        ['fault', t('A fault', 'Eine Störung')],
    ];
    return (
        <section className="el-book" data-fault={fault}>
            <div className="el-book-head">
                <h1>
                    {fault
                        ? t('We come today', 'Wir kommen heute')
                        : t('When should we come?', 'Wann sollen wir kommen?')}
                </h1>
                <fieldset className="el-kind">
                    <legend>{t('What is it about?', 'Worum geht es?')}</legend>
                    {kinds.map(([kind, label]) => (
                        <label key={kind}>
                            <input
                                type="radio"
                                name="kind"
                                checked={fault === (kind === 'fault')}
                                onChange={() => setParams({ kind }, { replace: true })}
                            />
                            <span>{label}</span>
                        </label>
                    ))}
                </fieldset>
                {/* A fault puts the lamp out. */}
                <div className="el-book-photo el-peek" data-kind={fault ? 'fault' : 'planned'}>
                    <Still state="on" />
                    <Still state="off" />
                </div>
                {fault && (
                    <div className="el-now">
                        <p>
                            {t(
                                'If you write before 17, we are there the same day. Leave the switch that dropped where it is and unplug what was running.',
                                'Wenn du vor 17 Uhr schreibst, sind wir am selben Tag da. Lass den gefallenen Schalter, wie er ist, und zieh aus, was gerade lief.',
                            )}
                        </p>
                        <p>
                            {t(
                                `The first hour costs ${euro(98)} plus travel, after 18 and at weekends ${euro(147)}.`,
                                `Die erste Stunde kostet ${euro(98)} plus Anfahrt, ab 18 Uhr und am Wochenende ${euro(147)}.`,
                            )}
                        </p>
                    </div>
                )}
            </div>
            <div className="el-book-form">
                <ExampleForm
                    key={fault ? 'fault' : 'planned'}
                    fields={[
                        {
                            name: 'name',
                            label: t('Your name', 'Dein Name'),
                            autoComplete: 'name',
                            missing: t('Please tell us your name.', 'Bitte sag uns deinen Namen.'),
                        },
                        {
                            name: 'phone',
                            label: t('Phone', 'Telefon'),
                            type: 'tel',
                            autoComplete: 'tel',
                            missing: t(
                                'We call before we drive off, so we need a number.',
                                'Wir rufen an, bevor wir losfahren, und brauchen dafür eine Nummer.',
                            ),
                        },
                        {
                            name: 'street',
                            label: t('Street and town', 'Straße und Ort'),
                            autoComplete: 'street-address',
                            missing: t('Where should we go?', 'Wohin sollen wir fahren?'),
                        },
                    ]}
                    submit={
                        fault
                            ? t('Report the fault', 'Störung melden')
                            : t('Book this time', 'Termin buchen')
                    }
                    summary={
                        fault ? null : (
                            <>
                                <fieldset className="el-slots">
                                    <legend>{t('Free times', 'Freie Zeiten')}</legend>
                                    {days.map((day, i) => (
                                        <div
                                            key={day.toISOString()}
                                            role="group"
                                            aria-label={long.format(day)}
                                        >
                                            <p aria-hidden="true">
                                                <b>{weekday.format(day)}</b> {date.format(day)}
                                            </p>
                                            {[7, 9, 11, 13].map((at) => {
                                                const id = `${i}-${at}`;
                                                return (
                                                    <label key={id}>
                                                        <input
                                                            type="radio"
                                                            name="slot"
                                                            value={id}
                                                            checked={slot === id}
                                                            disabled={TAKEN.includes(id)}
                                                            onChange={() => setSlot(id)}
                                                        />
                                                        <span>{at}:00</span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    ))}
                                </fieldset>
                                <p className="el-chosen" aria-live="polite">
                                    {job ? `${job.name}, ` : ''}
                                    {t(
                                        `${long.format(days[d])} at ${hour}:00`,
                                        `${long.format(days[d])} um ${hour}:00 Uhr`,
                                    )}
                                </p>
                            </>
                        )
                    }
                />
            </div>
        </section>
    );
}

const PAGES = { '': Home, prices: Prices, appointment: Appointment };

export default function Electrician({ page }) {
    const t = useT();
    const Page = PAGES[page];
    // The switch on the home page sets the light for the whole site, so it lives above the pages.
    const [light, setLight] = useState(false);
    return (
        <div className="el" data-light={light ? 'on' : 'off'} data-page={page || 'home'}>
            <Header />
            <main id="main">
                <Page light={light} setLight={setLight} />
            </main>
            <footer className="el-foot">
                <p>
                    {t(
                        'Elektro Drahtner, two electricians for houses and flats',
                        'Elektro Drahtner, zwei Elektriker für Haus und Wohnung',
                    )}
                </p>
                <p>
                    {t(
                        'Invented business. The evening room is a 3D render with models from Poly Haven (CC0), the other pictures are photos.',
                        'Erfundener Betrieb. Das Abendzimmer ist ein 3D-Rendering mit Modellen von Poly Haven (CC0), die anderen Bilder sind Fotos.',
                    )}
                </p>
                <Credits
                    ids={[
                        'evening-room',
                        'glass-lamp',
                        'filament',
                        'electric-stair',
                        'wall-lamp',
                        'electric-car',
                        'bulbs',
                    ]}
                />
            </footer>
        </div>
    );
}
