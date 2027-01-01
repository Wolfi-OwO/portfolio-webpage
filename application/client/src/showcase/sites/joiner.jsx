import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import '@fontsource-variable/familjen-grotesk/wght.css';
import '@fontsource/newsreader/400.css';
import { Link } from '../../i18n/router-links.jsx';
import { useLocale } from '../../i18n/LocaleContext.jsx';
import { Credits, ExampleForm, Photo, SiteHeader, useEuro, useT } from '../kit.jsx';
import { Shot, Stage } from './joiner-stage.jsx';
import { LENGTH, PIECES, STEP, WOODS } from './joiner-data.js';
import './joiner.css';

const BASE = '/showcase/joiner';
const START = { length: 200, wood: 'larch', drawer: false };

const priceOf = ({ length, wood, drawer }) => {
    const middle = 900 + (length / 100) * 0.9 * WOODS[wood].rate + (drawer ? 240 : 0);
    const round = (n) => Math.round(n / 50) * 50;
    return [round(middle * 0.94), round(middle * 1.08)];
};

// The table travels to the enquiry in the address, so a reload or a shared link keeps the measurements.
const toQuery = ({ length, wood, drawer }) =>
    `?length=${length}&wood=${wood}${drawer ? '&drawer=1' : ''}`;
const fromQuery = (q) => {
    const length = Number(q.get('length'));
    return {
        // Only the rendered lengths exist, so any other number in the address snaps to the nearest one.
        length:
            length >= LENGTH.min && length <= LENGTH.max
                ? LENGTH.min + Math.round((length - LENGTH.min) / STEP) * STEP
                : START.length,
        wood: Object.hasOwn(WOODS, q.get('wood') ?? '') ? q.get('wood') : START.wood,
        drawer: q.get('drawer') === '1',
    };
};

function Mark() {
    return (
        <svg width="30" height="26" viewBox="0 0 30 26" aria-hidden="true">
            <path d="M1 5h28v5H1zM4 10h5v15H4zM21 10h5v15h-5z" fill="var(--accent)" />
        </svg>
    );
}

function TableControls({ table, change }) {
    const t = useT();
    const { locale } = useLocale();
    return (
        <div className="jo-controls">
            <label className="jo-length">
                <span>
                    {t('Length', 'Länge')} <output>{table.length} cm</output>
                </span>
                <input
                    type="range"
                    min={LENGTH.min}
                    max={LENGTH.max}
                    step={STEP}
                    value={table.length}
                    onChange={(e) => change({ length: Number(e.target.value) })}
                />
            </label>
            <fieldset className="jo-woods">
                <legend>{t('Wood', 'Holz')}</legend>
                {Object.entries(WOODS).map(([key, w]) => (
                    <label key={key}>
                        <input
                            type="radio"
                            name="wood"
                            checked={table.wood === key}
                            onChange={() => change({ wood: key })}
                        />
                        <img
                            src={`/showcase/join-wood-${key}.webp`}
                            alt=""
                            width="56"
                            height="56"
                        />
                        <span>{w[locale]}</span>
                    </label>
                ))}
            </fieldset>
            <label className="jo-check">
                <input
                    type="checkbox"
                    checked={table.drawer}
                    onChange={(e) => change({ drawer: e.target.checked })}
                />
                <span>{t('With a drawer', 'Mit Lade')}</span>
            </label>
        </div>
    );
}

function useTableLabel() {
    const t = useT();
    const { locale } = useLocale();
    return ({ length, wood, drawer }) =>
        t(
            `A ${WOODS[wood][locale].toLowerCase()} table, ${length} cm long, 90 cm deep, 75 cm high${drawer ? ', with a drawer' : ''}`,
            `Ein Tisch aus ${WOODS[wood][locale]}, ${length} cm lang, 90 cm tief, 75 cm hoch${drawer ? ', mit Lade' : ''}`,
        );
}

function Range({ table }) {
    const t = useT();
    const euro = useEuro();
    const [low, high] = priceOf(table);
    return (
        <p className="jo-price">
            <strong>
                {euro(low)} {t('to', 'bis')} {euro(high)}
            </strong>
            <span>
                {t('with VAT, delivered and set up', 'mit USt., geliefert und aufgestellt')}
            </span>
        </p>
    );
}

function Home() {
    const t = useT();
    const { locale } = useLocale();
    const euro = useEuro();
    const label = useTableLabel();
    const [table, setTable] = useState(START);
    const change = (part) => setTable((now) => ({ ...now, ...part }));
    const steps = [
        [
            t('First week', 'Erste Woche'),
            t(
                'We come to you, measure the room and listen. The visit is free within 40 km.',
                'Wir kommen zu Ihnen, messen den Raum aus und hören zu. Der Besuch ist im Umkreis von 40 km kostenlos.',
            ),
        ],
        [
            t('Second week', 'Zweite Woche'),
            t(
                'You get a drawing with every measurement and a fixed price.',
                'Sie bekommen eine Zeichnung mit allen Maßen und einen Fixpreis.',
            ),
        ],
        [
            t('Weeks three to nine', 'Woche drei bis neun'),
            t(
                'We build. Come by once the boards are laid out and choose the grain.',
                'Wir bauen. Kommen Sie vorbei, wenn die Bretter ausgelegt sind, und suchen Sie die Maserung aus.',
            ),
        ],
        [
            t('Fitting day', 'Montagetag'),
            t(
                'We carry it in, fit it and take the packaging with us.',
                'Wir tragen alles hinein, bauen es ein und nehmen die Verpackung mit.',
            ),
        ],
    ];
    const prices = [
        [t('Stool, larch', 'Hocker, Lärche'), 190],
        [t('Bench, 170 cm', 'Bank, 170 cm'), 620],
        [t('Dining table, 200 cm', 'Esstisch, 200 cm'), priceOf(START)[0]],
        [t('Interior door with frame', 'Innentür mit Stock'), 1150],
        [t('Fitted wardrobe, per metre', 'Einbauschrank, pro Meter'), 1400],
        [t('Kitchen without appliances', 'Küche ohne Geräte'), 14500],
    ];
    const woods = {
        larch: t(
            'Grows on the slopes around us. Reddish, resinous, darkens in the sun.',
            'Wächst auf den Hängen rundherum. Rötlich, harzig, dunkelt in der Sonne nach.',
        ),
        oak: t(
            'Hard enough for four children and a dog. Takes oil well.',
            'Hart genug für vier Kinder und einen Hund. Nimmt Öl gut an.',
        ),
        ash: t(
            'The lightest one, with a bold grain. Good for stairs.',
            'Das hellste Holz, mit kräftiger Maserung. Gut für Stiegen.',
        ),
        walnut: t(
            'Dark and calm. We buy it by the trunk, so ask what is in stock.',
            'Dunkel und ruhig. Wir kaufen es stammweise, fragen Sie, was gerade da ist.',
        ),
    };
    return (
        <>
            <section className="jo-hero">
                <div className="jo-hero-text">
                    <h1>{t('A table, built to your room', 'Ein Tisch, gebaut für Ihren Raum')}</h1>
                    <p>
                        {t(
                            'Pull the table to the length you need. We build it that way.',
                            'Ziehen Sie den Tisch auf die Länge, die Sie brauchen. So bauen wir ihn.',
                        )}
                    </p>
                </div>
                <Stage
                    table={table}
                    onLength={(length) => change({ length })}
                    label={label(table)}
                />
                <div className="sx-wrap jo-bar">
                    <TableControls table={table} change={change} />
                    <div className="jo-buy">
                        <Range table={table} />
                        <Link
                            className="sx-btn sx-btn-main"
                            to={`${BASE}/enquiry${toQuery(table)}`}
                        >
                            {t('Ask for this table', 'Diesen Tisch anfragen')}
                        </Link>
                    </div>
                </div>
            </section>

            <section className="jo-plane">
                <Photo
                    id="joiner-plane"
                    alt={t(
                        'An old wooden hand plane with curled shavings',
                        'Ein alter Holzhobel mit gerollten Spänen',
                    )}
                    sizes="(max-width: 760px) 100vw, 60vw"
                />
                <div>
                    <h2>
                        {t(
                            'Solid wood, planed by hand at the end',
                            'Massivholz, am Schluss von Hand gehobelt',
                        )}
                    </h2>
                    <p>
                        {t(
                            'The machines do the rough work. The last pass is a hand plane, because you can feel it when you run your palm over the top.',
                            'Das Grobe machen die Maschinen. Den letzten Zug macht der Handhobel, denn das spürt man, wenn man mit der Hand über die Platte streicht.',
                        )}
                    </p>
                </div>
            </section>

            <section className="jo-build">
                <div className="sx-wrap">
                    <h2>{t('What leaves our workshop', 'Was unsere Werkstatt verlässt')}</h2>
                    <div className="jo-floorline" aria-hidden="true">
                        {['wardrobe', 'hall', 'sideboard', 'table', 'stool'].map((kind) => (
                            <Shot
                                key={kind}
                                kind={kind}
                                wood={LINEUP.find((p) => p.kind === kind).wood}
                                size={[PIECES[kind].w, PIECES[kind].h]}
                            />
                        ))}
                    </div>
                    <div className="jo-build-text">
                        <div>
                            <h3>{t('Kitchens', 'Küchen')}</h3>
                            <p>
                                {t(
                                    'Planned around how you cook, down to the drawer for the baking trays.',
                                    'Geplant danach, wie Sie kochen, bis zur Lade für die Backbleche.',
                                )}
                            </p>
                        </div>
                        <div>
                            <h3>{t('Tables and benches', 'Tische und Bänke')}</h3>
                            <p>
                                {t(
                                    'For corners that no shop measured.',
                                    'Für Ecken, die kein Möbelhaus gemessen hat.',
                                )}
                            </p>
                            <Link to={`${BASE}/furniture`}>
                                {t('See six pieces with sizes', 'Sechs Stücke mit Maßen ansehen')}
                            </Link>
                        </div>
                        <div>
                            <h3>{t('Doors and stairs', 'Türen und Stiegen')}</h3>
                            <p>
                                {t(
                                    'New ones, and copies of old ones that are missing.',
                                    'Neue, und Kopien von alten, die fehlen.',
                                )}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="jo-planks" aria-labelledby="jo-planks">
                <h2 id="jo-planks" className="sx-wrap">
                    {t('Four woods we keep in the yard', 'Vier Hölzer, die bei uns liegen')}
                </h2>
                {Object.entries(woods).map(([key, text]) => (
                    <div key={key} className={`jo-plank jo-plank-${key}`}>
                        <img
                            src={`/showcase/join-board-${key}.webp`}
                            alt=""
                            loading="lazy"
                            width="1600"
                            height="320"
                        />
                        <h3>{WOODS[key][locale]}</h3>
                        <p>{text}</p>
                    </div>
                ))}
            </section>

            <section className="sx-wrap jo-steps">
                <h2>
                    {t(
                        'About ten weeks from visit to fitting',
                        'Rund zehn Wochen vom Besuch bis zur Montage',
                    )}
                </h2>
                <dl>
                    {steps.map(([when, what]) => (
                        <div key={when}>
                            <dt>{when}</dt>
                            <dd>{what}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="jo-repair">
                <div className="sx-wrap">
                    <div>
                        <h2>
                            {t(
                                'Bring us the chair that wobbles',
                                'Bringen Sie uns den Sessel, der wackelt',
                            )}
                        </h2>
                        <p>
                            {t(
                                'We glue, patch and replace single parts. A loose chair costs about 60 euros and takes two weeks. If a repair is not worth it, we tell you before we start.',
                                'Wir leimen, flicken und ersetzen einzelne Teile. Ein lockerer Sessel kostet rund 60 Euro und dauert zwei Wochen. Wenn sich eine Reparatur nicht lohnt, sagen wir das vorher.',
                            )}
                        </p>
                    </div>
                    <Photo
                        id="joiner-chairs"
                        alt={t(
                            'Wooden chairs waiting for repair',
                            'Holzsessel, die auf die Reparatur warten',
                        )}
                        sizes="(max-width: 760px) 100vw, 480px"
                    />
                </div>
            </section>

            <section className="sx-wrap jo-prices">
                <h2>{t('What things start at', 'Ab diesen Preisen')}</h2>
                <table>
                    <tbody>
                        {prices.map(([what, from]) => (
                            <tr key={what}>
                                <th scope="row">{what}</th>
                                <td>{euro(from)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section className="sx-wrap jo-visit">
                <Photo
                    id="joiner-workshop"
                    alt={t(
                        'A workbench below a window in a small workshop',
                        'Eine Werkbank unter dem Fenster einer kleinen Werkstatt',
                    )}
                    sizes="(max-width: 760px) 100vw, 1160px"
                />
                <div>
                    <h2>{t('Come and smell the larch', 'Kommen Sie Lärche riechen')}</h2>
                    <p>
                        {t(
                            'The workshop is open Monday to Thursday from 7 to 16, Friday until 12. The gate next to the wood yard is the right one.',
                            'Die Werkstatt ist Montag bis Donnerstag von 7 bis 16 Uhr offen, am Freitag bis 12. Das Tor neben dem Holzlager ist das richtige.',
                        )}
                    </p>
                    <Link className="sx-btn sx-btn-main" to={`${BASE}/enquiry`}>
                        {t('Ask for a measuring visit', 'Besuch zum Ausmessen anfragen')}
                    </Link>
                </div>
            </section>
        </>
    );
}

const LINEUP = [
    { kind: 'wardrobe', room: 'bedroom', wood: 'larch', price: 3900, en: 'Wardrobe', de: 'Kasten' },
    {
        kind: 'sideboard',
        room: 'dining',
        wood: 'oak',
        price: 2450,
        en: 'Sideboard',
        de: 'Anrichte',
    },
    {
        kind: 'table',
        room: 'dining',
        wood: 'larch',
        price: 1950,
        en: 'Dining table',
        de: 'Esstisch',
    },
    { kind: 'stool', room: 'kitchen', wood: 'ash', price: 190, en: 'Stool', de: 'Hocker' },
    {
        kind: 'hall',
        room: 'hall',
        wood: 'oak',
        price: 1280,
        en: 'Coat rack with seat',
        de: 'Garderobe mit Sitz',
    },
    { kind: 'bench', room: 'kitchen', wood: 'walnut', price: 1090, en: 'Bench', de: 'Bank' },
];

function Furniture() {
    const t = useT();
    const { locale } = useLocale();
    const euro = useEuro();
    const [room, setRoom] = useState('all');
    const [kind, setKind] = useState('sideboard');
    const [wood, setWood] = useState('oak');
    const rooms = [
        ['all', t('All rooms', 'Alle Räume')],
        ['kitchen', t('Kitchen', 'Küche')],
        ['dining', t('Dining room', 'Esszimmer')],
        ['hall', t('Hall', 'Vorzimmer')],
        ['bedroom', t('Bedroom', 'Schlafzimmer')],
    ];
    const pick = (p) => {
        setKind(p.kind);
        setWood(p.wood);
    };
    const filter = (key) => {
        setRoom(key);
        const inRoom = LINEUP.filter((p) => key === 'all' || p.room === key);
        if (!inRoom.some((p) => p.kind === kind)) pick(inRoom[0]);
    };
    const open = LINEUP.find((p) => p.kind === kind);
    const { w, h, d } = PIECES[kind];
    const price =
        Math.round((open.price * (0.45 + (0.55 * WOODS[wood].rate) / WOODS[open.wood].rate)) / 10) *
        10;
    return (
        <>
            <section className="jo-line">
                <div className="sx-wrap">
                    <h1>
                        {t(
                            'Six pieces, all at the same scale',
                            'Sechs Stücke, alle im selben Maßstab',
                        )}
                    </h1>
                    <div
                        className="jo-rooms"
                        role="group"
                        aria-label={t('Filter by room', 'Nach Raum filtern')}
                    >
                        {rooms.map(([key, name]) => (
                            <button
                                key={key}
                                type="button"
                                aria-pressed={room === key}
                                onClick={() => filter(key)}
                            >
                                {name}
                            </button>
                        ))}
                    </div>
                </div>
                <div
                    className="jo-row"
                    tabIndex={0}
                    role="group"
                    aria-label={t('Furniture, scrolls sideways', 'Möbel, seitlich scrollbar')}
                >
                    <ul>
                        {LINEUP.map((p) => {
                            const size = PIECES[p.kind];
                            const off = room !== 'all' && p.room !== room;
                            return (
                                <li key={p.kind} data-off={off}>
                                    <button
                                        type="button"
                                        disabled={off}
                                        aria-pressed={kind === p.kind}
                                        onClick={() => pick(p)}
                                    >
                                        <Shot
                                            kind={p.kind}
                                            wood={p.wood}
                                            size={[size.w, size.h]}
                                            eager
                                        />
                                        <span>{p[locale]}</span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            <section className="sx-wrap jo-open" aria-live="polite">
                <figure className="jo-sheet">
                    <div className="jo-measure">
                        <Shot
                            key={`${kind}-${wood}`}
                            kind={kind}
                            wood={wood}
                            size={[w, h]}
                            eager
                            alt={t(
                                `${open.en}: ${w} cm wide, ${h} cm high, ${d} cm deep`,
                                `${open.de}: ${w} cm breit, ${h} cm hoch, ${d} cm tief`,
                            )}
                        />
                    </div>
                    <figcaption>
                        <span>{t(`${w} cm wide`, `${w} cm breit`)}</span>
                        <span>{t(`${h} cm high`, `${h} cm hoch`)}</span>
                        <span>{t(`${d} cm deep`, `${d} cm tief`)}</span>
                    </figcaption>
                </figure>
                <div>
                    <h2>{open[locale]}</h2>
                    <p className="jo-price">
                        <strong>
                            {t('from', 'ab')} {euro(price)}
                        </strong>
                        <span>
                            {t(
                                `in ${WOODS[wood].en.toLowerCase()}, ${w} by ${d} cm, ${h} cm high`,
                                `in ${WOODS[wood].de}, ${w} mal ${d} cm, ${h} cm hoch`,
                            )}
                        </span>
                    </p>
                    <fieldset className="jo-woods">
                        <legend>{t('Wood', 'Holz')}</legend>
                        {Object.entries(WOODS).map(([key, x]) => (
                            <label key={key}>
                                <input
                                    type="radio"
                                    name="piece-wood"
                                    checked={wood === key}
                                    onChange={() => setWood(key)}
                                />
                                <img
                                    src={`/showcase/join-wood-${key}.webp`}
                                    alt=""
                                    width="56"
                                    height="56"
                                />
                                <span>{x[locale]}</span>
                            </label>
                        ))}
                    </fieldset>
                    <p>
                        {t(
                            'Every measurement can change. The price moves with it, the joints stay the same.',
                            'Jedes Maß lässt sich ändern. Der Preis geht mit, die Verbindungen bleiben gleich.',
                        )}
                    </p>
                    <Link className="sx-btn sx-btn-main" to={`${BASE}/enquiry`}>
                        {t('Ask about this piece', 'Zu diesem Stück anfragen')}
                    </Link>
                </div>
            </section>

            <section className="jo-care">
                <Photo
                    id="joiner-lathe"
                    alt={t(
                        'Hands turning a piece of wood on a lathe',
                        'Hände drechseln ein Stück Holz',
                    )}
                    sizes="100vw"
                />
                <div className="sx-wrap">
                    <h2>{t('Oil it once a year', 'Einmal im Jahr ölen')}</h2>
                    <p>
                        {t(
                            'A cloth, a spoon of linseed oil, twenty minutes. The first bottle comes with the furniture.',
                            'Ein Tuch, ein Löffel Leinöl, zwanzig Minuten. Die erste Flasche liegt beim Möbel dabei.',
                        )}
                    </p>
                </div>
            </section>
        </>
    );
}

function Enquiry() {
    const t = useT();
    const label = useTableLabel();
    const [query, setQuery] = useSearchParams();
    const carried = query.has('length');
    const table = fromQuery(query);
    const change = (part) =>
        setQuery(toQuery({ ...table, ...part }), { replace: true, preventScrollReset: true });
    return (
        <>
            <section className="sx-wrap jo-ask">
                <div className="jo-ask-sheet">
                    <h1>
                        {carried
                            ? t('Your table', 'Ihr Tisch')
                            : t('Tell us what you need', 'Erzählen Sie uns, was Sie brauchen')}
                    </h1>
                    <p>
                        {carried
                            ? t(
                                  'Still not final, so change what you like.',
                                  'Noch ist nichts fix, ändern Sie, was Sie möchten.',
                              )
                            : t(
                                  'If it is a table, set the size here. For anything else, describe it in the form.',
                                  'Wenn es ein Tisch ist, stellen Sie hier die Größe ein. Alles andere beschreiben Sie im Formular.',
                              )}
                    </p>
                    <Stage
                        table={table}
                        onLength={(length) => change({ length })}
                        label={label(table)}
                    />
                    <TableControls table={table} change={change} />
                    <Range table={table} />
                </div>
                <div className="jo-ask-form">
                    <h2>
                        {t('When can we come and measure?', 'Wann dürfen wir ausmessen kommen?')}
                    </h2>
                    <ExampleForm
                        submit={t('Send enquiry', 'Anfrage senden')}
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
                                    'We need a number to agree on a day.',
                                    'Wir brauchen eine Nummer, um einen Tag auszumachen.',
                                ),
                            },
                            {
                                name: 'room',
                                label: t('Which room is it for?', 'Für welchen Raum?'),
                                missing: t(
                                    'One word is enough, for example kitchen.',
                                    'Ein Wort reicht, zum Beispiel Küche.',
                                ),
                            },
                            {
                                name: 'message',
                                label: t('Anything we should know', 'Was wir noch wissen sollten'),
                                rows: 4,
                                optional: true,
                            },
                        ]}
                    />
                </div>
            </section>
            <section className="jo-next">
                <div className="sx-wrap">
                    <h2>
                        {t(
                            'We call within two working days',
                            'Wir rufen innerhalb von zwei Werktagen an',
                        )}
                    </h2>
                    <p>
                        {t(
                            'Then we agree on a day for the visit. You pay nothing until you have said yes to the drawing and the price.',
                            'Dann machen wir einen Tag für den Besuch aus. Sie zahlen nichts, bevor Sie zur Zeichnung und zum Preis Ja gesagt haben.',
                        )}
                    </p>
                </div>
            </section>
        </>
    );
}

const PAGES = { '': Home, furniture: Furniture, enquiry: Enquiry };
const PHOTOS = {
    '': ['joiner-plane', 'joiner-chairs', 'joiner-workshop'],
    furniture: ['joiner-lathe'],
    enquiry: [],
};

export default function Joiner({ page }) {
    const t = useT();
    const Page = PAGES[page];
    return (
        <>
            <div className="sx-wrap">
                <SiteHeader
                    slug="joiner"
                    name="Tischlerei Lärchenau"
                    mark={<Mark />}
                    links={[
                        ['', t('Workshop', 'Werkstatt')],
                        ['furniture', t('Furniture', 'Möbel')],
                    ]}
                    cta={['enquiry', t('Enquiry', 'Anfrage')]}
                />
            </div>
            <main id="main">
                <Page />
            </main>
            <footer className="sx-foot jo-foot">
                <div className="sx-wrap">
                    <p>
                        {t(
                            'Tischlerei Lärchenau, joinery for one valley',
                            'Tischlerei Lärchenau, für ein Tal gebaut',
                        )}
                    </p>
                    <p>
                        {t(
                            'Invented business. The table and boards are 3D renders with models and wood from Poly Haven (CC0).',
                            'Erfundener Betrieb. Tisch und Bretter sind 3D-Renderings mit Modellen und Holz von Poly Haven (CC0).',
                        )}
                    </p>
                    {PHOTOS[page].length > 0 && <Credits ids={PHOTOS[page]} />}
                </div>
            </footer>
        </>
    );
}
