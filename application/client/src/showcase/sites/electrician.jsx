import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import '@fontsource-variable/gabarito/wght.css';
import { Link } from '../../i18n/router-links.jsx';
import { useLocale } from '../../i18n/LocaleContext.jsx';
import { Credits, ExampleForm, Photo, SiteHeader, useEuro, useT } from '../kit.jsx';
import { ROOMS } from './electrician-data.js';
import { FuseBox, House, Van } from './electrician-drawings.jsx';
import './electrician.css';

const BASE = '/showcase/electrician';

function Mark() {
    return (
        <svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true">
            <rect width="26" height="30" rx="5" fill="var(--ink)" />
            <rect x="6" y="6" width="14" height="9" rx="1.5" fill="var(--sun)" />
            <rect x="6" y="15" width="14" height="9" rx="1.5" fill="#8fa3c0" />
        </svg>
    );
}

function useRooms() {
    const t = useT();
    return {
        kitchen: {
            name: t('Kitchen', 'Küche'),
            job: t('New hob, more sockets', 'Neues Kochfeld, mehr Steckdosen'),
            text: t(
                'An induction hob needs its own line. We run it from the fuse box and add sockets where the kettle stands.',
                'Ein Induktionsfeld braucht eine eigene Leitung. Wir ziehen sie vom Sicherungskasten und setzen Steckdosen dort, wo der Wasserkocher steht.',
            ),
            time: t('half a day', 'ein halber Tag'),
            from: 340,
        },
        living: {
            name: t('Living room', 'Wohnzimmer'),
            job: t('Light you can dim', 'Licht zum Dimmen'),
            text: t(
                'We swap the switch for a dimmer and check that your lamps get along with it.',
                'Wir tauschen den Schalter gegen einen Dimmer und prüfen, ob Ihre Lampen damit zurechtkommen.',
            ),
            time: t('one hour', 'eine Stunde'),
            from: 145,
        },
        bedroom: {
            name: t('Bedroom', 'Schlafzimmer'),
            job: t('A switch on each side of the bed', 'Ein Schalter auf jeder Bettseite'),
            text: t(
                'Wireless switches, so no wall gets opened. They stick or screw on.',
                'Funkschalter, also muss keine Wand auf. Sie werden geklebt oder geschraubt.',
            ),
            time: t('one hour', 'eine Stunde'),
            from: 180,
        },
        bath: {
            name: t('Bathroom', 'Bad'),
            job: t('Mirror light and a fan', 'Spiegellicht und Lüfter'),
            text: t(
                'Near water there are strict distances. We plan the fan, the light and the socket so they fit.',
                'Neben Wasser gelten strenge Abstände. Wir planen Lüfter, Licht und Steckdose so, dass sie passen.',
            ),
            time: t('half a day', 'ein halber Tag'),
            from: 390,
        },
        garage: {
            name: t('Garage', 'Garage'),
            job: t('Charging point for the car', 'Ladestation fürs Auto'),
            text: t(
                'We check the house connection, mount the box and register it with the grid operator.',
                'Wir prüfen den Hausanschluss, montieren die Box und melden sie beim Netzbetreiber an.',
            ),
            time: t('one day', 'ein Tag'),
            from: 1290,
        },
        cellar: {
            name: t('Cellar', 'Keller'),
            job: t('A new fuse box', 'Ein neuer Sicherungskasten'),
            text: t(
                'Old fuses out, breakers and residual-current protection in. The power is off for one day.',
                'Alte Sicherungen raus, Automaten und FI-Schutz hinein. Der Strom ist einen Tag lang weg.',
            ),
            time: t('one day', 'ein Tag'),
            from: 1480,
        },
    };
}

function Home() {
    const t = useT();
    const euro = useEuro();
    const rooms = useRooms();
    const [room, setRoom] = useState('kitchen');
    const [fuse, setFuse] = useState('small');
    const now = rooms[room];
    const checks = {
        small: [
            t('One small switch is down', 'Ein kleiner Schalter ist unten'),
            t(
                'Unplug what you used last, then push it up',
                'Zuletzt benutztes Gerät ausstecken, dann hochdrücken',
            ),
            t(
                'If it stays up, the device was the problem. If it drops again, leave it down and tell us which one it is.',
                'Bleibt er oben, war es das Gerät. Fällt er wieder, lassen Sie ihn unten und sagen Sie uns, welcher es ist.',
            ),
        ],
        wide: [
            t('The wide switch is down', 'Der breite Schalter ist unten'),
            t('Current is going where it should not', 'Strom fließt, wo er nicht soll'),
            t(
                'Try it once. If it drops again, do not force it. Often it is a washing machine or a lamp outdoors.',
                'Versuchen Sie es einmal. Fällt er wieder, nicht erzwingen. Oft ist es die Waschmaschine oder eine Lampe im Freien.',
            ),
        ],
        up: [
            t('All are up, still dark', 'Alle oben, trotzdem finster'),
            t('Look out of the window', 'Schauen Sie aus dem Fenster'),
            t(
                'If the neighbours are dark too, it is the grid and your operator is already on it. If not, call us out.',
                'Ist es bei den Nachbarn auch finster, liegt es am Netz und der Betreiber arbeitet schon daran. Wenn nicht, holen Sie uns.',
            ),
        ],
    };
    return (
        <>
            <section className="el-hero">
                <div className="sx-wrap el-hero-grid">
                    <div className="el-hero-text">
                        <h1>
                            {t(
                                'Which room needs an electrician?',
                                'Welcher Raum braucht einen Elektriker?',
                            )}
                        </h1>
                        <div className="el-job" aria-live="polite">
                            <h2>{now.job}</h2>
                            <p>{now.text}</p>
                            <p className="el-from">
                                <strong>
                                    {t('from', 'ab')} {euro(now.from)}
                                </strong>
                                <span>
                                    {t('with VAT,', 'mit USt.,')} {now.time}
                                </span>
                            </p>
                        </div>
                        <Link
                            className="sx-btn sx-btn-main"
                            to={`${BASE}/appointment?kind=planned&room=${room}`}
                        >
                            {t('Book this job', 'Diese Arbeit buchen')}
                        </Link>
                    </div>
                    <div className="el-house">
                        <House
                            lit={[room]}
                            label={t(
                                `House in section, light on: ${now.name}`,
                                `Haus im Schnitt, Licht an: ${now.name}`,
                            )}
                        />
                        <div role="group" aria-label={t('Rooms', 'Räume')}>
                            {Object.entries(ROOMS).map(([key, r]) => (
                                <button
                                    key={key}
                                    type="button"
                                    aria-pressed={room === key}
                                    onClick={() => setRoom(key)}
                                    style={{
                                        left: `${r.x / 10}%`,
                                        top: `${r.y / 6.4}%`,
                                        width: `${r.w / 10}%`,
                                        height: `${r.h / 6.4}%`,
                                    }}
                                >
                                    <span>{rooms[key].name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="el-fuse" id="fuse">
                <div className="sx-wrap">
                    <h2>
                        {t(
                            'Power gone? Look in the fuse box first',
                            'Strom weg? Zuerst in den Sicherungskasten schauen',
                        )}
                    </h2>
                    <div className="el-fuse-grid">
                        <FuseBox
                            state={fuse}
                            label={t(
                                `Fuse box: ${checks[fuse][0]}`,
                                `Sicherungskasten: ${checks[fuse][0]}`,
                            )}
                        />
                        <div>
                            <div
                                className="el-tabs"
                                role="group"
                                aria-label={t('What do you see?', 'Was sehen Sie?')}
                            >
                                {Object.entries(checks).map(([key, [name]]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        aria-pressed={fuse === key}
                                        onClick={() => setFuse(key)}
                                    >
                                        {name}
                                    </button>
                                ))}
                            </div>
                            <div className="el-answer" aria-live="polite">
                                <h3>{checks[fuse][1]}</h3>
                                <p>{checks[fuse][2]}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="el-old">
                <Photo
                    id="electric-stair"
                    alt={t(
                        'View up the stairwell of an older house',
                        'Blick durch das Stiegenhaus eines älteren Hauses',
                    )}
                    sizes="(max-width: 760px) 100vw, 50vw"
                    pos="0% 50%"
                />
                <div>
                    <h2>
                        {t(
                            'Houses from before 1975 often have two wires',
                            'In Häusern vor 1975 liegen oft nur zwei Drähte',
                        )}
                    </h2>
                    <p>
                        {t(
                            'The third one is the protective earth. You can spot old wiring yourself: fabric on the cables, round porcelain fuses, sockets without the two metal clips.',
                            'Der dritte ist der Schutzleiter. Alte Leitungen erkennen Sie selbst: Stoff um die Kabel, runde Porzellansicherungen, Steckdosen ohne die zwei Metallbügel.',
                        )}
                    </p>
                    <p>
                        {t(
                            'We measure the whole house in one morning and write down what has to go now and what can wait.',
                            'Wir messen das ganze Haus an einem Vormittag durch und schreiben auf, was gleich weg muss und was warten kann.',
                        )}
                    </p>
                    <Link className="sx-btn" to={`${BASE}/appointment?kind=planned&room=check`}>
                        {t('Book the check for €260', 'Prüfung um € 260 buchen')}
                    </Link>
                </div>
            </section>

            <section className="el-charge">
                <div className="sx-wrap">
                    <h2>{t('Full by breakfast', 'Bis zum Frühstück voll')}</h2>
                    <Photo
                        id="electric-car"
                        alt={t(
                            'Charging cable plugged into an electric car',
                            'Ladekabel an einem Elektroauto',
                        )}
                        sizes="(max-width: 760px) 100vw, 1160px"
                    />
                    <table>
                        <caption>{t('Charging 50 kWh at home', '50 kWh zu Hause laden')}</caption>
                        <tbody>
                            {[
                                [t('Household socket, 2.3 kW', 'Steckdose, 2,3 kW'), 22],
                                [t('Charging point, 3.7 kW', 'Ladestation, 3,7 kW'), 13.5],
                                [t('Charging point, 11 kW', 'Ladestation, 11 kW'), 4.5],
                            ].map(([name, hours]) => (
                                <tr key={name}>
                                    <th scope="row">{name}</th>
                                    <td>
                                        <i
                                            style={{ width: `calc((100% - 7rem) * ${hours / 22})` }}
                                        />
                                        <span>
                                            {String(hours).replace('.', t('.', ','))}{' '}
                                            {t('hours', 'Stunden')}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className="sx-wrap el-who">
                <div>
                    <h2>{t('Two people, one van', 'Zwei Leute, ein Bus')}</h2>
                    <p>
                        {t(
                            'Whoever picks up the phone also does the job. We carry the usual breakers, switches and cable, so most repairs are done in one visit.',
                            'Wer abhebt, macht auch die Arbeit. Die üblichen Automaten, Schalter und Kabel sind im Bus, die meisten Reparaturen gehen also mit einem Besuch.',
                        )}
                    </p>
                </div>
                <Van />
            </section>

            <section className="el-area">
                <div className="sx-wrap">
                    <h2>{t('When and where we drive', 'Wann und wohin wir fahren')}</h2>
                    <dl>
                        <div>
                            <dt>{t('Planned work', 'Geplante Arbeiten')}</dt>
                            <dd>
                                {t('Monday to Friday, 7 to 16', 'Montag bis Freitag, 7 bis 16 Uhr')}
                            </dd>
                        </div>
                        <div>
                            <dt>{t('Faults', 'Störungen')}</dt>
                            <dd>{t('every day until 21', 'jeden Tag bis 21 Uhr')}</dd>
                        </div>
                        <div>
                            <dt>{t('Up to 15 km', 'Bis 15 km')}</dt>
                            <dd>{t('travel costs €38', 'Anfahrt € 38')}</dd>
                        </div>
                        <div>
                            <dt>{t('Up to 40 km', 'Bis 40 km')}</dt>
                            <dd>{t('travel costs €64', 'Anfahrt € 64')}</dd>
                        </div>
                    </dl>
                    <Link className="sx-btn sx-btn-main" to={`${BASE}/appointment`}>
                        {t('Pick a time', 'Termin aussuchen')}
                    </Link>
                </div>
            </section>
        </>
    );
}

function Prices() {
    const t = useT();
    const euro = useEuro();
    const [find, setFind] = useState('');
    const min = (n) => t(`${n} min`, `${n} Min.`);
    const h = (n) => t(`${n} h`, `${n} Std.`);
    const rows = [
        [t('Swap a socket or switch', 'Steckdose oder Schalter tauschen'), min(20), 48],
        [
            t('Add a socket on an existing line', 'Steckdose an bestehender Leitung ergänzen'),
            h(1),
            120,
        ],
        [t('Hang a ceiling lamp', 'Deckenlampe montieren'), min(40), 75],
        [t('Fit a dimmer', 'Dimmer einbauen'), h(1), 145],
        [t('Pair of wireless switches', 'Funkschalter, zwei Stück'), h(1), 180],
        [t('Connect a hob or oven', 'Herd oder Kochfeld anschließen'), h(1), 135],
        [t('New line for an induction hob', 'Neue Leitung für Induktionsfeld'), h(4), 340],
        [t('Bathroom fan with timer', 'Badlüfter mit Nachlauf'), h(3), 310],
        [t('Find a fault, first hour', 'Fehlersuche, erste Stunde'), h(1), 98],
        [t('Replace the residual-current switch', 'FI-Schalter tauschen'), h(1), 190],
        [t('New fuse box, 12 circuits', 'Neuer Sicherungskasten, 12 Kreise'), h(8), 1480],
        [t('Check of the whole house', 'Prüfung des ganzen Hauses'), h(4), 260],
        [t('Charging point, 11 kW', 'Ladestation, 11 kW'), h(8), 1290],
        [t('Network socket per room', 'Netzwerkdose pro Raum'), h(2), 165],
        [t('Outdoor lamp with motion sensor', 'Außenlampe mit Bewegungsmelder'), h(2), 185],
    ];
    const hits = rows.filter(([name]) => name.toLowerCase().includes(find.trim().toLowerCase()));
    const bill = [
        [t('Travel, up to 15 km', 'Anfahrt bis 15 km'), 38],
        [t('Two sockets added', 'Zwei Steckdosen ergänzt'), 240],
        [t('Ceiling lamp hung', 'Deckenlampe montiert'), 75],
    ];
    return (
        <>
            <section className="sx-wrap el-list">
                <div className="el-list-head">
                    <h1>{t('What it costs', 'Was es kostet')}</h1>
                    <label>
                        <span>{t('Search a job', 'Arbeit suchen')}</span>
                        <input
                            type="search"
                            value={find}
                            onChange={(e) => setFind(e.target.value)}
                            placeholder={t('for example lamp', 'zum Beispiel Lampe')}
                        />
                    </label>
                </div>
                <table>
                    <thead>
                        <tr>
                            <th scope="col">{t('Job', 'Arbeit')}</th>
                            <th scope="col">{t('Takes about', 'Dauert etwa')}</th>
                            <th scope="col">{t('From', 'Ab')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {hits.map(([name, time, from]) => (
                            <tr key={name}>
                                <th scope="row">{name}</th>
                                <td>{time}</td>
                                <td>{euro(from)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <p className="el-count" role="status">
                    {hits.length === 0
                        ? t(
                              'Nothing on the list. Describe it when you book and we name a price before we start.',
                              'Nicht auf der Liste. Beschreiben Sie es bei der Buchung, wir nennen den Preis vor Beginn.',
                          )
                        : t(
                              'All prices with VAT and usual material, plus travel.',
                              'Alle Preise mit USt. und üblichem Material, zuzüglich Anfahrt.',
                          )}
                </p>
            </section>
            <section className="el-bill">
                <div className="sx-wrap">
                    <div>
                        <h2>
                            {t('One morning in a child’s room', 'Ein Vormittag im Kinderzimmer')}
                        </h2>
                        <p>
                            {t(
                                'This is how a bill reads. If a job turns out bigger, we stop and ask you first.',
                                'So liest sich eine Rechnung. Wird eine Arbeit größer, hören wir auf und fragen Sie zuerst.',
                            )}
                        </p>
                        <Link className="sx-btn sx-btn-main" to={`${BASE}/appointment`}>
                            {t('Pick a time', 'Termin aussuchen')}
                        </Link>
                    </div>
                    <table>
                        <tbody>
                            {bill.map(([name, sum]) => (
                                <tr key={name}>
                                    <th scope="row">{name}</th>
                                    <td>{euro(sum)}</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <th scope="row">{t('Total with VAT', 'Summe mit USt.')}</th>
                                <td>{euro(bill.reduce((a, [, n]) => a + n, 0))}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </section>
        </>
    );
}

const nextWorkdays = (count) => {
    const days = [];
    const day = new Date();
    while (days.length < count) {
        day.setDate(day.getDate() + 1);
        if (day.getDay() % 6 !== 0) days.push(new Date(day));
    }
    return days;
};

// A fixed pattern of taken slots, so the calendar looks like a real week and not like an empty one.
const TAKEN = ['0-7', '0-9', '0-13', '1-7', '1-11', '2-9', '2-11', '3-13', '4-7'];

function Appointment() {
    const t = useT();
    const { locale } = useLocale();
    const rooms = useRooms();
    const [query] = useSearchParams();
    const [kind, setKind] = useState(query.get('kind') === 'planned' ? 'planned' : 'fault');
    const [slot, setSlot] = useState('1-9');
    const [days] = useState(() => nextWorkdays(5));
    const room = query.get('room');
    const wanted =
        room === 'check'
            ? t('Check of the whole house', 'Prüfung des ganzen Hauses')
            : Object.hasOwn(rooms, room ?? '')
              ? `${rooms[room].name}: ${rooms[room].job}`
              : '';
    const lang = locale === 'de' ? 'de-AT' : 'en-GB';
    const [d, hour] = slot.split('-').map(Number);
    const contact = [
        {
            name: 'name',
            label: t('Your name', 'Ihr Name'),
            autoComplete: 'name',
            missing: t('Please tell us your name.', 'Bitte sagen Sie uns Ihren Namen.'),
        },
        {
            name: 'phone',
            label: t('Phone', 'Telefon'),
            type: 'tel',
            autoComplete: 'tel',
            missing: t(
                'We call before we drive off, so we need a number.',
                'Wir rufen vor der Abfahrt an und brauchen eine Nummer.',
            ),
        },
        {
            name: 'street',
            label: t('Street and town', 'Straße und Ort'),
            autoComplete: 'street-address',
            missing: t('We need to know where to go.', 'Wir müssen wissen, wohin wir fahren.'),
        },
    ];
    return (
        <section className="el-book" data-kind={kind}>
            <div className="sx-wrap">
                <h1>
                    {kind === 'fault'
                        ? t('Something is broken right now', 'Gerade ist etwas kaputt')
                        : t(
                              'Pick a morning or an afternoon',
                              'Vormittag oder Nachmittag aussuchen',
                          )}
                </h1>
                <div
                    className="el-kind"
                    role="group"
                    aria-label={t('What is it about?', 'Worum geht es?')}
                >
                    <button
                        type="button"
                        aria-pressed={kind === 'fault'}
                        onClick={() => setKind('fault')}
                    >
                        {t('A fault', 'Eine Störung')}
                    </button>
                    <button
                        type="button"
                        aria-pressed={kind === 'planned'}
                        onClick={() => setKind('planned')}
                    >
                        {t('Planned work', 'Geplante Arbeit')}
                    </button>
                </div>
                <div className="el-book-grid">
                    {kind === 'fault' ? (
                        <div className="el-now">
                            <h2>
                                {t(
                                    'We come today if you write before 17',
                                    'Schreiben Sie vor 17 Uhr, kommen wir heute',
                                )}
                            </h2>
                            <p>
                                {t(
                                    'Leave the switch that dropped where it is. Unplug what was running. If something smells burnt, switch off the main switch and go outside.',
                                    'Lassen Sie den gefallenen Schalter, wie er ist. Stecken Sie aus, was gelaufen ist. Riecht es verbrannt, Hauptschalter aus und hinausgehen.',
                                )}
                            </p>
                            <p>
                                {t(
                                    'The first hour costs €98 plus travel, after 18 and on weekends €147.',
                                    'Die erste Stunde kostet € 98 plus Anfahrt, nach 18 Uhr und am Wochenende € 147.',
                                )}
                            </p>
                            <Link to={`${BASE}#fuse`}>
                                {t(
                                    'Check the fuse box first',
                                    'Zuerst den Sicherungskasten prüfen',
                                )}
                            </Link>
                        </div>
                    ) : (
                        <fieldset className="el-slots">
                            <legend>{t('Free times', 'Freie Termine')}</legend>
                            {days.map((day, i) => (
                                <div key={i}>
                                    <span>
                                        {new Intl.DateTimeFormat(lang, {
                                            weekday: 'short',
                                            day: 'numeric',
                                            month: 'short',
                                        }).format(day)}
                                    </span>
                                    {[7, 9, 11, 13].map((from) => {
                                        const id = `${i}-${from}`;
                                        const taken = TAKEN.includes(id);
                                        return (
                                            <label key={id} data-taken={taken}>
                                                <input
                                                    type="radio"
                                                    name="slot"
                                                    disabled={taken}
                                                    checked={slot === id}
                                                    onChange={() => setSlot(id)}
                                                />
                                                <span>{t(`${from}:00`, `${from} Uhr`)}</span>
                                            </label>
                                        );
                                    })}
                                </div>
                            ))}
                        </fieldset>
                    )}
                    <div className="el-form">
                        <ExampleForm
                            key={kind}
                            submit={
                                kind === 'fault'
                                    ? t('Report the fault', 'Störung melden')
                                    : t('Book this time', 'Termin buchen')
                            }
                            fields={contact}
                            summary={
                                kind === 'planned' ? (
                                    <p className="el-chosen">
                                        <strong>
                                            {new Intl.DateTimeFormat(lang, {
                                                weekday: 'long',
                                                day: 'numeric',
                                                month: 'long',
                                            }).format(days[d])}
                                            , {t(`${hour}:00`, `${hour} Uhr`)}
                                        </strong>
                                        {wanted && <span>{wanted}</span>}
                                    </p>
                                ) : null
                            }
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

const PAGES = { '': Home, prices: Prices, appointment: Appointment };

export default function Electrician({ page }) {
    const t = useT();
    const Page = PAGES[page];
    return (
        <>
            {page !== 'appointment' && (
                <section className="el-alarm" aria-label={t('Power cut', 'Stromausfall')}>
                    <div className="sx-wrap">
                        <p>
                            {t(
                                'No power? We drive out until 21.',
                                'Kein Strom? Wir fahren bis 21 Uhr aus.',
                            )}
                        </p>
                        <Link to={`${BASE}/appointment?kind=fault`}>
                            {t('Report a fault', 'Störung melden')}
                        </Link>
                    </div>
                </section>
            )}
            <div className="sx-wrap">
                <SiteHeader
                    slug="electrician"
                    name="Elektro Drahtner"
                    mark={<Mark />}
                    links={[
                        ['', t('Rooms', 'Räume')],
                        ['prices', t('Prices', 'Preise')],
                    ]}
                    cta={['appointment', t('Appointment', 'Termin')]}
                />
            </div>
            <main id="main">
                <Page />
            </main>
            <footer className="sx-foot el-foot">
                <div className="sx-wrap">
                    <p>
                        {t(
                            'Elektro Drahtner, two electricians for houses and flats',
                            'Elektro Drahtner, zwei Elektriker für Haus und Wohnung',
                        )}
                    </p>
                    {page === '' && <Credits ids={['electric-stair', 'electric-car']} />}
                </div>
            </footer>
        </>
    );
}
