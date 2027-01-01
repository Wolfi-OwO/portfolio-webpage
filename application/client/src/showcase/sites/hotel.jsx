import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import '@fontsource/tenor-sans/400.css';
import '@fontsource-variable/mulish/wght.css';
import { Link } from '../../i18n/router-links.jsx';
import { useLocale } from '../../i18n/LocaleContext.jsx';
import { Credits, ExampleForm, Photo, SiteHeader, useEuro, useT } from '../kit.jsx';
import { DINNER, KINDS, nightsBetween, stayPrice } from './hotel-stay.js';
import { PeakMark, RoomPlan } from './hotel-drawings.jsx';
import './hotel.css';

const BASE = '/showcase/hotel';
const HOURS = ['6', '7', '10', '16', '19', '22'];

function DayLine() {
    const t = useT();
    const [now, setNow] = useState('6');
    useEffect(() => {
        // The hour whose section crosses the middle of the screen is the current one.
        const watch = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setNow(e.target.dataset.hour)),
            { rootMargin: '-49% 0px -50% 0px' },
        );
        document.querySelectorAll('.ho [data-hour]').forEach((el) => watch.observe(el));
        return () => watch.disconnect();
    }, []);
    const go = (e, hour) => {
        e.preventDefault();
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        document
            .getElementById(`hour-${hour}`)
            .scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    };
    return (
        <nav className="ho-line" aria-label={t('Hours of the day', 'Stunden des Tages')}>
            <ol style={{ '--at': HOURS.indexOf(now) }}>
                {HOURS.map((h) => (
                    <li key={h}>
                        <a
                            href={`#hour-${h}`}
                            aria-current={now === h ? 'true' : undefined}
                            onClick={(e) => go(e, h)}
                        >
                            {h}:00
                        </a>
                    </li>
                ))}
            </ol>
        </nav>
    );
}

function Home() {
    const t = useT();
    const euro = useEuro();
    return (
        <div className="ho-day">
            <DayLine />
            <div className="ho-hours">
                <section className="ho-open" id="hour-6" data-hour="6">
                    <div>
                        <h1>
                            {t('A day at the lake starts quietly', 'Ein Tag am See beginnt leise')}
                        </h1>
                        <p>
                            {t(
                                'Twelve rooms below the rock face, open all year.',
                                'Zwölf Zimmer unter der Felswand, das ganze Jahr offen.',
                            )}
                        </p>
                        <Link className="sx-btn sx-btn-main" to={`${BASE}/stay`}>
                            {t('Choose your nights', 'Nächte auswählen')}
                        </Link>
                    </div>
                    <Photo
                        id="hotel-lake"
                        alt={t(
                            'Mist over a still lake, forest on the shore',
                            'Nebel über einem stillen See, Wald am Ufer',
                        )}
                        sizes="100vw"
                        eager
                        pos="60% 62%"
                    />
                </section>

                <section className="ho-seven" id="hour-7" data-hour="7">
                    <div>
                        <h2>
                            {t(
                                'Breakfast stands by the window until eleven',
                                'Das Frühstück steht bis elf am Fenster',
                            )}
                        </h2>
                        <p>
                            {t(
                                'Bread from our own oven, butter from the farm next door, eggs when you sit down. Nobody clears your table while you are still reading.',
                                'Brot aus dem eigenen Ofen, Butter vom Hof nebenan, Eier, wenn Sie sich setzen. Niemand räumt ab, solange Sie noch lesen.',
                            )}
                        </p>
                    </div>
                    <Photo
                        id="hotel-breakfast"
                        alt={t(
                            'Laid table at a wooden window',
                            'Gedeckter Tisch an einem Holzfenster',
                        )}
                        sizes="(max-width: 760px) 100vw, 48vw"
                    />
                </section>

                <section className="ho-ten" id="hour-10" data-hour="10">
                    <Photo
                        id="hotel-ridge"
                        alt={t('Snowy mountain ridge', 'Verschneiter Bergrücken')}
                        sizes="100vw"
                    />
                    <div className="ho-in">
                        <h2>
                            {t(
                                'Four walks start at the front door',
                                'Vier Wege beginnen an der Haustür',
                            )}
                        </h2>
                        <ul>
                            {[
                                [
                                    t('Round the lake', 'Rund um den See'),
                                    t('1 h 20', '1 Std. 20'),
                                    t('flat, fine with a pram', 'eben, auch mit Kinderwagen'),
                                ],
                                [
                                    t('Old mill', 'Alte Mühle'),
                                    t('2 h', '2 Std.'),
                                    t(
                                        'along the stream, muddy in spring',
                                        'am Bach entlang, im Frühling matschig',
                                    ),
                                ],
                                [
                                    t('Upper pasture', 'Obere Alm'),
                                    t('3 h 30', '3 Std. 30'),
                                    t(
                                        'soup at the top, June to September',
                                        'oben gibt es Suppe, Juni bis September',
                                    ),
                                ],
                                [
                                    t('The ridge', 'Der Grat'),
                                    t('7 h', '7 Std.'),
                                    t(
                                        'start early, we pack your lunch',
                                        'früh losgehen, wir packen die Jause',
                                    ),
                                ],
                            ].map(([name, time, note]) => (
                                <li key={name}>
                                    <strong>{name}</strong>
                                    <span>{time}</span>
                                    <em>{note}</em>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className="ho-four" id="hour-16" data-hour="16">
                    <Photo
                        id="hotel-lounge"
                        alt={t('Daybed between green doors', 'Liege zwischen grünen Türen')}
                        sizes="(max-width: 760px) 100vw, 60vw"
                    />
                    <div>
                        <h2>
                            {t('Boots off, cake at four', 'Schuhe aus, um vier gibt es Kuchen')}
                        </h2>
                        <p>
                            {t(
                                'The sauna heats from three. If it rains, there are two shelves of books and one good daybed, so be quick.',
                                'Die Sauna heizt ab drei. Wenn es regnet, gibt es zwei Regale Bücher und eine gute Liege, also seien Sie schnell.',
                            )}
                        </p>
                    </div>
                </section>

                <section className="ho-seventeen" id="hour-19" data-hour="19">
                    <div className="ho-in">
                        <h2>{t('One menu each evening', 'Jeden Abend ein Menü')}</h2>
                        <ol>
                            {[
                                [
                                    t('Beetroot soup', 'Rote-Rüben-Suppe'),
                                    t('horseradish, dark bread', 'Kren, dunkles Brot'),
                                ],
                                [
                                    t('Char from the lake', 'Saibling aus dem See'),
                                    t('brown butter, potatoes', 'braune Butter, Erdäpfel'),
                                ],
                                [
                                    t('or barley with mushrooms', 'oder Gerste mit Pilzen'),
                                    t('mountain cheese', 'Bergkäse'),
                                ],
                                [
                                    t('Baked apple', 'Bratapfel'),
                                    t('walnuts, vanilla', 'Walnüsse, Vanille'),
                                ],
                            ].map(([dish, with_]) => (
                                <li key={dish}>
                                    <strong>{dish}</strong>
                                    <span>{with_}</span>
                                </li>
                            ))}
                        </ol>
                        <p>
                            {t(
                                `${euro(DINNER)} for house guests. Tell us by noon what you do not eat.`,
                                `${euro(DINNER)} für Hausgäste. Sagen Sie uns bis Mittag, was Sie nicht essen.`,
                            )}
                        </p>
                    </div>
                </section>

                <section className="ho-night" id="hour-22" data-hour="22">
                    <Photo
                        id="hotel-stars"
                        alt={t('Milky Way over a dark lake', 'Milchstraße über einem dunklen See')}
                        sizes="100vw"
                        pos="50% 70%"
                    />
                    <div>
                        <h2>
                            {t(
                                'At ten we switch off the outside lights',
                                'Um zehn schalten wir das Licht draußen ab',
                            )}
                        </h2>
                        <p>
                            {t('Blankets hang by the lake door.', 'Decken hängen an der Seetür.')}
                        </p>
                    </div>
                </section>

                <section className="ho-sleep">
                    <Photo
                        id="hotel-room"
                        alt={t(
                            'Four-poster bed with white curtains',
                            'Himmelbett mit weißen Vorhängen',
                        )}
                        sizes="(max-width: 760px) 100vw, 50vw"
                    />
                    <div>
                        <h2>{t('And then you sleep', 'Und dann schlafen Sie')}</h2>
                        <ul>
                            {KINDS.map((k) => (
                                <li key={k.id}>
                                    <Link to={`${BASE}/rooms?room=${k.id}`}>{t(k.en, k.de)}</Link>
                                    <span>{euro(k.price)}</span>
                                </li>
                            ))}
                        </ul>
                        <p>
                            {t(
                                'Per night for two, with breakfast',
                                'Pro Nacht für zwei, mit Frühstück',
                            )}
                        </p>
                        <Link className="sx-btn sx-btn-main" to={`${BASE}/stay`}>
                            {t('Choose your nights', 'Nächte auswählen')}
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
}

function KindPicker({ kind, onPick }) {
    const t = useT();
    return (
        <div className="ho-kinds" role="group" aria-label={t('Room', 'Zimmer')}>
            {KINDS.map((k) => (
                <button
                    key={k.id}
                    type="button"
                    aria-pressed={k.id === kind.id}
                    onClick={() => onPick(k)}
                >
                    {t(k.en, k.de)}
                </button>
            ))}
        </div>
    );
}

const kindFrom = (params) => KINDS.find((k) => k.id === params.get('room')) ?? KINDS[1];

function Rooms() {
    const t = useT();
    const euro = useEuro();
    const [params] = useSearchParams();
    const [kind, setKind] = useState(() => kindFrom(params));
    const size = Math.round(kind.w * kind.d);
    const words = {
        gable: t(
            'Under the roof, with sloping walls and the morning sun. Tall people should mind the beam by the door.',
            'Unter dem Dach, mit schrägen Wänden und Morgensonne. Große Menschen achten auf den Balken bei der Tür.',
        ),
        lake: t(
            'A balcony with two chairs and nothing between you and the water. The bed stands so that you see the lake lying down.',
            'Ein Balkon mit zwei Stühlen und nichts zwischen Ihnen und dem Wasser. Das Bett steht so, dass Sie den See im Liegen sehen.',
        ),
        corner: t(
            'Windows on two sides, a sofa that turns into a bed for a child, and the longest balcony in the house.',
            'Fenster auf zwei Seiten, ein Sofa, das zum Kinderbett wird, und der längste Balkon im Haus.',
        ),
    };
    return (
        <>
            <section className="sx-wrap ho-rooms">
                <div>
                    <h1>{t('Twelve rooms in three sizes', 'Zwölf Zimmer in drei Größen')}</h1>
                    <KindPicker kind={kind} onPick={setKind} />
                    <p className="ho-words">{words[kind.id]}</p>
                    <dl>
                        <div>
                            <dt>{t('Size', 'Größe')}</dt>
                            <dd>{size} m²</dd>
                        </div>
                        <div>
                            <dt>{t('Bed', 'Bett')}</dt>
                            <dd>{kind.bed} × 200 cm</dd>
                        </div>
                        <div>
                            <dt>{t('View', 'Blick')}</dt>
                            <dd>{t(...kind.view)}</dd>
                        </div>
                        <div>
                            <dt>{t('Night for two', 'Nacht für zwei')}</dt>
                            <dd>{euro(kind.price)}</dd>
                        </div>
                    </dl>
                    <Link className="sx-btn sx-btn-main" to={`${BASE}/stay?room=${kind.id}`}>
                        {t('Choose nights for this room', 'Nächte für dieses Zimmer wählen')}
                    </Link>
                </div>
                <RoomPlan
                    kind={kind}
                    label={t(
                        `Floor plan, ${kind.en.toLowerCase()}, ${size} m²`,
                        `Grundriss, ${kind.de}, ${size} m²`,
                    )}
                />
            </section>
            <figure className="ho-wide">
                <Photo
                    id="hotel-room"
                    alt={t(
                        'Four-poster bed with white curtains',
                        'Himmelbett mit weißen Vorhängen',
                    )}
                    sizes="100vw"
                    pos="50% 62%"
                />
            </figure>
            <section className="sx-wrap ho-have">
                <div>
                    <h2>{t('In every room', 'In jedem Zimmer')}</h2>
                    <p>
                        {t(
                            'Wool blankets, a kettle with mountain herbs, a reading lamp on each side of the bed, and a shower with room to turn round.',
                            'Wolldecken, ein Wasserkocher mit Bergkräutern, eine Leselampe auf jeder Bettseite und eine Dusche, in der man sich umdrehen kann.',
                        )}
                    </p>
                </div>
                <div>
                    <h2>{t('If you ask', 'Auf Wunsch')}</h2>
                    <p>
                        {t(
                            'A cot, a second duvet, a desk, a bowl for the dog. Dogs cost €15 a night and stay off the bed.',
                            'Ein Gitterbett, eine zweite Decke, ein Schreibtisch, ein Napf für den Hund. Hunde kosten € 15 pro Nacht und bleiben vom Bett weg.',
                        )}
                    </p>
                </div>
                <div>
                    <h2>{t('Not in any room', 'In keinem Zimmer')}</h2>
                    <p>
                        {t(
                            'A television. There is one in the library, for ski races and wet afternoons.',
                            'Ein Fernseher. Einer steht in der Bibliothek, für Skirennen und verregnete Nachmittage.',
                        )}
                    </p>
                </div>
            </section>
        </>
    );
}

const dayStart = (d) => new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));

function Calendar({ stay, onChange }) {
    const t = useT();
    const { locale } = useLocale();
    const tag = locale === 'de' ? 'de-AT' : 'en-GB';
    const today = useMemo(() => dayStart(new Date()), []);
    const [offset, setOffset] = useState(0);
    const first = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + offset, 1));
    const count = new Date(
        Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0),
    ).getUTCDate();
    const blanks = (first.getUTCDay() + 6) % 7;
    const fmt = (options) => new Intl.DateTimeFormat(tag, { timeZone: 'UTC', ...options });
    const weekdays = Array.from({ length: 7 }, (_, i) =>
        fmt({ weekday: 'short' }).format(new Date(Date.UTC(2024, 0, 1 + i))),
    );
    const pick = (day) => {
        // First click sets the arrival, the second the departure. A third starts again.
        if (!stay.from || stay.to || day <= stay.from) onChange({ from: day, to: null });
        else onChange({ from: stay.from, to: day });
    };
    return (
        <div className="ho-cal">
            <div className="ho-cal-head">
                <button
                    type="button"
                    className="sx-btn"
                    disabled={offset === 0}
                    onClick={() => setOffset(offset - 1)}
                >
                    {t('Back', 'Zurück')}
                </button>
                <strong aria-live="polite">
                    {fmt({ month: 'long', year: 'numeric' }).format(first)}
                </strong>
                <button
                    type="button"
                    className="sx-btn"
                    disabled={offset === 11}
                    onClick={() => setOffset(offset + 1)}
                >
                    {t('Next', 'Weiter')}
                </button>
            </div>
            <div className="ho-cal-grid" aria-hidden="true">
                {weekdays.map((d) => (
                    <span key={d}>{d}</span>
                ))}
            </div>
            <div className="ho-cal-grid">
                {Array.from({ length: count }, (_, i) => {
                    const day = new Date(
                        Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), i + 1),
                    );
                    const edge = +day === +stay.from || +day === +stay.to;
                    const inside = stay.from && stay.to && day > stay.from && day < stay.to;
                    return (
                        <button
                            key={i}
                            type="button"
                            style={i === 0 ? { gridColumnStart: blanks + 1 } : undefined}
                            disabled={day < today}
                            aria-pressed={edge}
                            data-in={inside || undefined}
                            aria-label={fmt({
                                weekday: 'long',
                                day: 'numeric',
                                month: 'long',
                            }).format(day)}
                            onClick={() => pick(day)}
                        >
                            {i + 1}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

function Stay() {
    const t = useT();
    const euro = useEuro();
    const { locale } = useLocale();
    const [params] = useSearchParams();
    const [kind, setKind] = useState(() => kindFrom(params));
    const [guests, setGuests] = useState(2);
    const [dinner, setDinner] = useState(true);
    const [stay, setStay] = useState(() => {
        // Start with the second Friday from today for three nights, so the sum is never empty.
        const from = dayStart(new Date());
        from.setUTCDate(from.getUTCDate() + ((5 - from.getUTCDay() + 7) % 7) + 7);
        const to = new Date(from);
        to.setUTCDate(to.getUTCDate() + 3);
        return { from, to };
    });
    const day = (d) =>
        new Intl.DateTimeFormat(locale === 'de' ? 'de-AT' : 'en-GB', {
            timeZone: 'UTC',
            weekday: 'short',
            day: 'numeric',
            month: 'long',
        }).format(d);
    const nights = stay.to ? nightsBetween(stay.from, stay.to) : 0;
    const sum = nights ? stayPrice({ kind, nights, guests, dinner }) : null;
    const nightWord = nights === 1 ? t('night', 'Nacht') : t('nights', 'Nächte');
    return (
        <>
            <section className="sx-wrap ho-book">
                <h1>{t('When would you like to come?', 'Wann möchten Sie kommen?')}</h1>
                <Calendar stay={stay} onChange={setStay} />
                <div className="ho-bill">
                    <KindPicker kind={kind} onPick={setKind} />
                    <div className="ho-set">
                        <div role="group" aria-label={t('Guests', 'Gäste')} className="ho-kinds">
                            {[1, 2].map((n) => (
                                <button
                                    key={n}
                                    type="button"
                                    aria-pressed={guests === n}
                                    onClick={() => setGuests(n)}
                                >
                                    {n === 1
                                        ? t('One guest', 'Ein Gast')
                                        : t('Two guests', 'Zwei Gäste')}
                                </button>
                            ))}
                        </div>
                        <label>
                            <input
                                type="checkbox"
                                checked={dinner}
                                onChange={(e) => setDinner(e.target.checked)}
                            />
                            {t('Dinner each evening', 'Jeden Abend Abendessen')}
                        </label>
                    </div>
                    <div aria-live="polite">
                        {sum ? (
                            <>
                                <p className="ho-dates">
                                    {day(stay.from)} {t('to', 'bis')} {day(stay.to)}
                                </p>
                                <dl>
                                    <div>
                                        <dt>
                                            {nights} {nightWord}, {t(kind.en, kind.de)}
                                        </dt>
                                        <dd>{euro(sum.room, 2)}</dd>
                                    </div>
                                    {dinner && (
                                        <div>
                                            <dt>{t('Dinner', 'Abendessen')}</dt>
                                            <dd>{euro(sum.meals, 2)}</dd>
                                        </div>
                                    )}
                                    <div>
                                        <dt>{t('Local tax', 'Ortstaxe')}</dt>
                                        <dd>{euro(sum.tax, 2)}</dd>
                                    </div>
                                    <div className="ho-total">
                                        <dt>{t('Together', 'Zusammen')}</dt>
                                        <dd>{euro(sum.total, 2)}</dd>
                                    </div>
                                </dl>
                            </>
                        ) : (
                            <p className="ho-dates">
                                {t(
                                    `Arriving ${day(stay.from)}. Now pick the day you leave.`,
                                    `Anreise ${day(stay.from)}. Wählen Sie jetzt den Abreisetag.`,
                                )}
                            </p>
                        )}
                    </div>
                </div>
            </section>
            <section className="ho-ask">
                <div className="sx-wrap">
                    <div>
                        <h2>{t('We answer the same day', 'Wir antworten am selben Tag')}</h2>
                        <p>
                            {t(
                                'Your request is not a booking yet. We check the room and write back. You can cancel free of charge up to seven days before you arrive.',
                                'Ihre Anfrage ist noch keine Buchung. Wir prüfen das Zimmer und schreiben zurück. Bis sieben Tage vor der Anreise stornieren Sie kostenlos.',
                            )}
                        </p>
                    </div>
                    <ExampleForm
                        submit={t('Ask for these nights', 'Diese Nächte anfragen')}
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
                                name: 'email',
                                label: t('Email', 'E-Mail'),
                                type: 'email',
                                autoComplete: 'email',
                                missing: t(
                                    'We need an address to write back to.',
                                    'Wir brauchen eine Adresse für die Antwort.',
                                ),
                            },
                            {
                                name: 'wishes',
                                label: t(
                                    'Allergies, dog, late arrival',
                                    'Allergien, Hund, späte Anreise',
                                ),
                                rows: 3,
                                optional: true,
                            },
                        ]}
                    />
                </div>
            </section>
            <section className="ho-way">
                <Photo
                    id="hotel-hut"
                    alt={t('Wooden house in deep snow', 'Holzhaus im tiefen Schnee')}
                    sizes="(max-width: 760px) 100vw, 55vw"
                />
                <div>
                    <h2>
                        {t(
                            'Come by train, we fetch you',
                            'Kommen Sie mit der Bahn, wir holen Sie ab',
                        )}
                    </h2>
                    <p>
                        {t(
                            'The station is twelve minutes away. Tell us your train and somebody stands on the platform. It costs nothing.',
                            'Der Bahnhof ist zwölf Minuten entfernt. Sagen Sie uns Ihren Zug und jemand steht am Bahnsteig. Das kostet nichts.',
                        )}
                    </p>
                    <p>
                        {t(
                            'By car you need winter tyres from November to April. Parking is behind the barn.',
                            'Mit dem Auto brauchen Sie von November bis April Winterreifen. Geparkt wird hinter der Scheune.',
                        )}
                    </p>
                </div>
            </section>
        </>
    );
}

const PAGES = { '': Home, rooms: Rooms, stay: Stay };

export default function Hotel({ page }) {
    const t = useT();
    const Page = PAGES[page];
    return (
        <div className="ho" data-page={page || 'home'}>
            <div className="ho-head">
                <SiteHeader
                    slug="hotel"
                    name="Steinwandhof"
                    mark={<PeakMark />}
                    links={[
                        ['', t('The day', 'Der Tag')],
                        ['rooms', t('Rooms', 'Zimmer')],
                    ]}
                    cta={['stay', t('Choose nights', 'Nächte wählen')]}
                />
            </div>
            <main id="main">
                <Page />
            </main>
            <footer className="sx-foot ho-foot">
                <div className="sx-wrap">
                    <p>
                        {t(
                            'Hotel Steinwandhof, twelve rooms by the lake',
                            'Hotel Steinwandhof, zwölf Zimmer am See',
                        )}
                    </p>
                    <Credits
                        ids={
                            {
                                '': [
                                    'hotel-lake',
                                    'hotel-breakfast',
                                    'hotel-ridge',
                                    'hotel-lounge',
                                    'hotel-stars',
                                    'hotel-room',
                                ],
                                rooms: ['hotel-room'],
                                stay: ['hotel-hut'],
                            }[page]
                        }
                    />
                </div>
            </footer>
        </div>
    );
}
