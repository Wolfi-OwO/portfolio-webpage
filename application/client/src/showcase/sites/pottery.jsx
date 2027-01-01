import '@fontsource/newsreader/latin-400.css';
import '@fontsource-variable/host-grotesk';
import { useState } from 'react';
import { Link } from '../../i18n/router-links.jsx';
import { ExampleForm, SiteHeader, useEuro, useT } from '../kit.jsx';
import './pottery.css';

const img = (name) => `/showcase/pot-${name}.webp`;

const GLAZES = [
    {
        id: 'ash',
        name: ['Ash', 'Asche'],
        note: ['Warm white with iron specks', 'Warmes Weiß mit Eisensprenkeln'],
    },
    {
        id: 'celadon',
        name: ['Celadon', 'Seladon'],
        note: ['Pale green, deep in the grooves', 'Blassgrün, tief in den Rillen'],
    },
    {
        id: 'tenmoku',
        name: ['Tenmoku', 'Tenmoku'],
        note: ['Nearly black, rust at the rim', 'Fast schwarz, rostbraun am Rand'],
    },
    {
        id: 'cobalt',
        name: ['Cobalt', 'Kobalt'],
        note: ['Dense blue, never quite even', 'Dichtes Blau, nie ganz gleich'],
    },
];

const PIECES = [
    { id: 'cup', name: ['Cup', 'Tasse'], size: ['300 ml', '300 ml'], price: 28 },
    { id: 'bowl', name: ['Bowl', 'Schale'], size: ['23 cm wide', '23 cm breit'], price: 46 },
    { id: 'plate', name: ['Plate', 'Teller'], size: ['28 cm wide', '28 cm breit'], price: 38 },
    { id: 'jug', name: ['Jug', 'Krug'], size: ['1.2 litres', '1,2 Liter'], price: 64 },
    { id: 'vase', name: ['Vase', 'Vase'], size: ['30 cm tall', '30 cm hoch'], price: 72 },
];

/** All four glazes stay stacked, so a change is a short cross-fade instead of a blank while loading. */
function Glazed({ name, glaze, alt, className, ...rest }) {
    return (
        <span className={`po-stack ${className ?? ''}`}>
            {GLAZES.map((g) => (
                <img
                    key={g.id}
                    src={img(`${name}-${g.id}`)}
                    alt={g.id === glaze ? alt : ''}
                    data-on={g.id === glaze}
                    decoding="async"
                    {...rest}
                />
            ))}
        </span>
    );
}

function GlazePicker({ glaze, setGlaze }) {
    const t = useT();
    const now = GLAZES.find((g) => g.id === glaze);
    return (
        <fieldset className="po-glazes">
            <legend>{t('Glaze', 'Glasur')}</legend>
            <div>
                {GLAZES.map((g) => (
                    <label key={g.id} className={`po-dot po-dot-${g.id}`}>
                        <input
                            type="radio"
                            name="glaze"
                            checked={g.id === glaze}
                            onChange={() => setGlaze(g.id)}
                        />
                        <span>{t(...g.name)}</span>
                    </label>
                ))}
            </div>
            <p>{t(...now.note)}</p>
        </fieldset>
    );
}

function Shelf({ glaze, setGlaze }) {
    const t = useT();
    const euro = useEuro();
    const [order, setOrder] = useState({});
    const glazeName = (id) => t(...GLAZES.find((g) => g.id === id).name);
    const add = (key, by) =>
        setOrder((o) => {
            const next = { ...o, [key]: (o[key] ?? 0) + by };
            if (next[key] <= 0) delete next[key];
            return next;
        });
    const lines = Object.entries(order).map(([key, n]) => {
        const [piece, g] = key.split(':');
        return { key, n, g, piece: PIECES.find((p) => p.id === piece) };
    });
    const total = lines.reduce((sum, l) => sum + l.n * l.piece.price, 0);

    return (
        <>
            <section className="po-hero">
                <div className="po-words">
                    <h1>{t('Stoneware, thrown in Carinthia', 'Steinzeug, gedreht in Kärnten')}</h1>
                    <p>
                        {t(
                            'Choose a glaze and the whole shelf changes with it.',
                            'Wählen Sie eine Glasur, und das ganze Regal zieht mit.',
                        )}
                    </p>
                    <GlazePicker glaze={glaze} setGlaze={setGlaze} />
                </div>
                <picture className="po-still">
                    <source
                        media="(max-width: 760px), (orientation: portrait)"
                        srcSet={img(`set-tall-${glaze}`)}
                    />
                    <img
                        key={glaze}
                        src={img(`set-wide-${glaze}`)}
                        alt={t(
                            `Vase, jug, bowl, cup and plate in the ${glazeName(glaze)} glaze`,
                            `Vase, Krug, Schale, Tasse und Teller in der Glasur ${glazeName(glaze)}`,
                        )}
                        fetchPriority="high"
                    />
                </picture>
            </section>

            <section className="po-shelf sx-wrap" aria-labelledby="po-shelf-h">
                <h2 id="po-shelf-h">{t('On the shelf now', 'Gerade im Regal')}</h2>
                <ul>
                    {PIECES.map((p) => (
                        <li key={p.id}>
                            <Glazed
                                name={`piece-${p.id}`}
                                glaze={glaze}
                                alt={`${t(...p.name)}, ${glazeName(glaze)}`}
                                loading="lazy"
                                width="1200"
                                height="1200"
                            />
                            <h3>{t(...p.name)}</h3>
                            <p>{`${t(...p.size)}, ${euro(p.price)}`}</p>
                            <button
                                type="button"
                                className="sx-btn"
                                onClick={() => add(`${p.id}:${glaze}`, 1)}
                            >
                                {t('Put aside', 'Zurücklegen')}
                                <span className="po-hidden">: {t(...p.name)}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="po-order sx-wrap" aria-labelledby="po-order-h">
                <div>
                    <h2 id="po-order-h">{t('Put aside for you', 'Für Sie zurückgelegt')}</h2>
                    <div aria-live="polite">
                        {lines.length === 0 ? (
                            <p>
                                {t(
                                    'Nothing yet. Pick pieces from the shelf, mix glazes if you like.',
                                    'Noch nichts. Wählen Sie Stücke aus dem Regal, gern auch in verschiedenen Glasuren.',
                                )}
                            </p>
                        ) : (
                            <ul>
                                {lines.map((l) => (
                                    <li key={l.key}>
                                        <span>{`${l.n} × ${t(...l.piece.name)}, ${glazeName(l.g)}`}</span>
                                        <span>{euro(l.n * l.piece.price)}</span>
                                        <button type="button" onClick={() => add(l.key, -1)}>
                                            {t('One less', 'Eins weniger')}
                                            <span className="po-hidden">
                                                : {t(...l.piece.name)}
                                            </span>
                                        </button>
                                    </li>
                                ))}
                                <li className="po-total">
                                    <span>{t('Together', 'Zusammen')}</span>
                                    <span>{euro(total)}</span>
                                </li>
                            </ul>
                        )}
                    </div>
                </div>
                <ExampleForm
                    submit={t('Send the list', 'Liste senden')}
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
                                'We need your email to answer.',
                                'Für die Antwort brauchen wir Ihre E-Mail.',
                            ),
                        },
                    ]}
                />
            </section>

            <section className="po-weeks sx-wrap" aria-labelledby="po-weeks-h">
                <h2 id="po-weeks-h">
                    {t('A cup takes three weeks', 'Eine Tasse braucht drei Wochen')}
                </h2>
                <ol>
                    <li>
                        <h3>{t('Thrown', 'Gedreht')}</h3>
                        <p>
                            {t(
                                'Ten minutes on the wheel. The handle follows the next morning.',
                                'Zehn Minuten an der Scheibe. Der Henkel kommt am nächsten Morgen dazu.',
                            )}
                        </p>
                    </li>
                    <li>
                        <h3>{t('Dried', 'Getrocknet')}</h3>
                        <p>
                            {t(
                                'A week on the rack, slowly, so nothing cracks.',
                                'Eine Woche im Regal, langsam, damit nichts reißt.',
                            )}
                        </p>
                    </li>
                    <li>
                        <h3>{t('Glazed', 'Glasiert')}</h3>
                        <p>
                            {t(
                                'Fired once, then dipped by hand. The line above the foot is where the fingers held it.',
                                'Einmal gebrannt, dann von Hand getaucht. Die Linie über dem Fuß ist die Stelle, an der die Finger waren.',
                            )}
                        </p>
                    </li>
                    <li>
                        <h3>{t('Fired', 'Gebrannt')}</h3>
                        <p>
                            {t(
                                '1240 degrees, then two days of cooling with the door shut.',
                                '1240 Grad, dann zwei Tage bei geschlossener Tür abkühlen.',
                            )}
                        </p>
                    </li>
                </ol>
            </section>
        </>
    );
}

const EVENINGS = [
    { id: 'tue', label: ['Tuesday, 18:00 to 20:30', 'Dienstag, 18:00 bis 20:30'], seats: 2 },
    { id: 'thu', label: ['Thursday, 18:00 to 20:30', 'Donnerstag, 18:00 bis 20:30'], seats: 5 },
    { id: 'sat', label: ['Saturday, 10:00 to 12:30', 'Samstag, 10:00 bis 12:30'], seats: 0 },
];

function Courses({ glaze, setGlaze }) {
    const t = useT();
    const euro = useEuro();
    const [evening, setEvening] = useState('thu');
    return (
        <section className="po-course sx-wrap">
            <div className="po-course-show">
                <Glazed
                    name="piece-cup"
                    glaze={glaze}
                    alt={t('A finished cup from the course', 'Eine fertige Tasse aus dem Kurs')}
                    width="1200"
                    height="1200"
                />
                <GlazePicker glaze={glaze} setGlaze={setGlaze} />
            </div>
            <div>
                <h1>{t('Throw your own cup', 'Drehen Sie Ihre eigene Tasse')}</h1>
                <p>
                    {t(
                        `Two evenings, six people at most, ${euro(95)} with clay and firing. You collect your cup three weeks later, in the glaze you choose here.`,
                        `Zwei Abende, höchstens sechs Personen, ${euro(95)} mit Ton und Brand. Drei Wochen später holen Sie Ihre Tasse ab, in der Glasur, die Sie hier wählen.`,
                    )}
                </p>
                <fieldset className="po-evenings">
                    <legend>{t('First evening', 'Erster Abend')}</legend>
                    {EVENINGS.map((e) => (
                        <label key={e.id}>
                            <input
                                type="radio"
                                name="evening"
                                disabled={!e.seats}
                                checked={evening === e.id}
                                onChange={() => setEvening(e.id)}
                            />
                            <span>{t(...e.label)}</span>
                            <small>
                                {e.seats
                                    ? t(`${e.seats} places left`, `noch ${e.seats} Plätze`)
                                    : t('full', 'voll')}
                            </small>
                        </label>
                    ))}
                </fieldset>
                <ExampleForm
                    submit={t('Ask for a place', 'Platz anfragen')}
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
                                'We need your email to answer.',
                                'Für die Antwort brauchen wir Ihre E-Mail.',
                            ),
                        },
                    ]}
                />
            </div>
        </section>
    );
}

function FootMark() {
    return (
        <svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true">
            <path
                d="M8 2h10l-2 6c5 3 8 7 8 12 0 4-2 7-4 8H6c-2-1-4-4-4-8 0-5 3-9 8-12z"
                fill="currentColor"
            />
        </svg>
    );
}

export default function Pottery({ page }) {
    const t = useT();
    const [glaze, setGlaze] = useState('celadon');
    const Page = page === 'courses' ? Courses : Shelf;
    return (
        <div className="po" data-glaze={glaze}>
            <SiteHeader
                slug="pottery"
                name="Töpferei Lehmrot"
                mark={<FootMark />}
                links={[['', t('Shelf', 'Regal')]]}
                cta={['courses', t('Evening course', 'Abendkurs')]}
            />
            <main id="main">
                <Page glaze={glaze} setGlaze={setGlaze} />
            </main>
            <footer className="sx-foot po-foot">
                <div className="sx-wrap">
                    <p>
                        {t(
                            'Töpferei Lehmrot is an invented business. The pots are 3D renders made for this example.',
                            'Die Töpferei Lehmrot ist erfunden. Die Gefäße sind 3D-Renderings für dieses Beispiel.',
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
