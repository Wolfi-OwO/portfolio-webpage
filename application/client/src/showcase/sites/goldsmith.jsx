import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import '@fontsource-variable/commissioner/flar.css';
import { Link } from '../../i18n/router-links.jsx';
import { useLocale } from '../../i18n/LocaleContext.jsx';
import { Credits, ExampleForm, Photo, SiteHeader, useEuro, useT } from '../kit.jsx';
import {
    bandWeight,
    CARD_WIDTH,
    CSS_MM,
    metalBy,
    METALS,
    pairPrice,
    PIECES,
    ringSize,
    savedInner,
    savedScale,
    saveInner,
    saveScale,
} from './goldsmith-work.js';
import { Band, GoldMark, Piece } from './goldsmith-drawings.jsx';
import './goldsmith.css';

const BASE = '/showcase/goldsmith';

function useNumber() {
    const { locale } = useLocale();
    return (n, digits = 1) =>
        new Intl.NumberFormat(locale === 'de' ? 'de-AT' : 'en-GB', {
            minimumFractionDigits: digits,
            maximumFractionDigits: digits,
        }).format(n);
}

function PairMaker() {
    const t = useT();
    const euro = useEuro();
    const num = useNumber();
    const [metal, setMetal] = useState(METALS[0]);
    const [width, setWidth] = useState(4);
    const [curved, setCurved] = useState(true);
    return (
        <section className="go-pair">
            <div className="sx-wrap">
                <svg
                    viewBox="-13 -12 56 32"
                    role="img"
                    aria-label={t(
                        `Two bands, ${width} mm wide, ${metal.en}`,
                        `Zwei Ringe, ${num(width)} mm breit, ${metal.de}`,
                    )}
                >
                    <Band metal={metal} width={width} curved={curved} x={26} y={-3} r={11.6} />
                    <Band metal={metal} width={width} curved={curved} x={3} y={4} />
                </svg>
                <div>
                    <h2>
                        {t('Make your wedding rings with us', 'Machen Sie Ihre Eheringe mit uns')}
                    </h2>
                    <p>
                        {t(
                            'One Saturday, two benches. You saw, bend, solder and file, and we stand beside you.',
                            'Ein Samstag, zwei Werkbänke. Sie sägen, biegen, löten und feilen, wir stehen daneben.',
                        )}
                    </p>
                    <div className="go-metals" role="group" aria-label={t('Metal', 'Metall')}>
                        {METALS.map((m) => (
                            <button
                                key={m.id}
                                type="button"
                                aria-pressed={m === metal}
                                onClick={() => setMetal(m)}
                            >
                                <span style={{ background: m.base }} />
                                {t(m.en, m.de)}
                            </button>
                        ))}
                    </div>
                    <label className="go-range">
                        <span>
                            {t('Width', 'Breite')} <output>{num(width)} mm</output>
                        </span>
                        <input
                            type="range"
                            min="2.5"
                            max="7"
                            step="0.5"
                            value={width}
                            onChange={(e) => setWidth(Number(e.target.value))}
                        />
                    </label>
                    <label className="go-check">
                        <input
                            type="checkbox"
                            checked={curved}
                            onChange={(e) => setCurved(e.target.checked)}
                        />
                        {t('Rounded on the outside', 'Außen gewölbt')}
                    </label>
                    <p className="go-price" aria-live="polite">
                        <strong>{euro(pairPrice({ metal, width, curved }))}</strong>
                        <span>
                            {t(
                                `for both rings, about ${num(bandWeight({ metal, width }))} g each, the day included`,
                                `für beide Ringe, je etwa ${num(bandWeight({ metal, width }))} g, der Tag ist dabei`,
                            )}
                        </span>
                    </p>
                </div>
            </div>
        </section>
    );
}

function Home() {
    const t = useT();
    const euro = useEuro();
    return (
        <>
            <section className="go-open">
                <Photo
                    id="gold-hands"
                    alt={t(
                        'Hands working on a small piece of metal at the bench',
                        'Hände arbeiten an der Werkbank an einem kleinen Metallstück',
                    )}
                    sizes="(max-width: 760px) 100vw, 66vw"
                    eager
                />
                <div>
                    <h1>{t('Rings made at one bench', 'Ringe von einer Werkbank')}</h1>
                    <p>
                        {t(
                            'From the first sketch to the last polish, the same two hands.',
                            'Von der ersten Skizze bis zur Politur dieselben zwei Hände.',
                        )}
                    </p>
                    <Link className="sx-btn sx-btn-main" to={`${BASE}/ring-size`}>
                        {t('Find your ring size', 'Ringgröße finden')}
                    </Link>
                </div>
            </section>

            <section className="go-tray" aria-labelledby="go-tray-head">
                <div className="sx-wrap">
                    <h2 id="go-tray-head">
                        {t('On the bench this week', 'Diese Woche auf der Werkbank')}
                    </h2>
                    <Link to={`${BASE}/pieces`}>
                        {t('See them at real size', 'In echter Größe ansehen')}
                    </Link>
                </div>
                <ul tabIndex={0} aria-labelledby="go-tray-head">
                    {PIECES.map((p) => (
                        <li key={p.id}>
                            <Link to={`${BASE}/pieces?piece=${p.id}`}>
                                <Piece
                                    piece={p}
                                    mm={p.id === 'bangle' ? 4.4 : p.id === 'studs' ? 8 : 6.6}
                                    label=""
                                />
                                <span>{t(p.en, p.de)}</span>
                                <strong>{euro(p.price)}</strong>
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="go-old">
                <div className="sx-wrap">
                    <div>
                        <h2>
                            {t(
                                'Bring the ring nobody wears',
                                'Bringen Sie den Ring, den niemand trägt',
                            )}
                        </h2>
                        <p>
                            {t(
                                'We melt your old gold in front of you and make something new from it. You pay for the work and for any gold we add. What is left over goes home with you.',
                                'Wir schmelzen Ihr Altgold vor Ihren Augen und machen etwas Neues daraus. Sie zahlen die Arbeit und das Gold, das wir dazugeben. Was übrig bleibt, nehmen Sie mit.',
                            )}
                        </p>
                        <p>
                            {t(
                                `A plain ring from your own gold starts at ${euro(420)}.`,
                                `Ein schlichter Ring aus Ihrem Gold beginnt bei ${euro(420)}.`,
                            )}
                        </p>
                    </div>
                    <Photo
                        id="gold-anvil"
                        alt={t(
                            'Small anvil on a wooden block',
                            'Kleiner Amboss auf einem Holzblock',
                        )}
                        sizes="(max-width: 760px) 100vw, 44vw"
                    />
                </div>
            </section>

            <PairMaker />

            <section className="sx-wrap go-fix">
                <h2>{t('Repairs while you wait', 'Reparaturen, auf die Sie warten können')}</h2>
                <table>
                    <thead>
                        <tr>
                            <th scope="col">{t('Job', 'Arbeit')}</th>
                            <th scope="col">{t('Time', 'Dauer')}</th>
                            <th scope="col">{t('Price', 'Preis')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[
                            [t('Solder a chain', 'Kette löten'), 20, 24],
                            [t('Clean and polish a ring', 'Ring reinigen und polieren'), 25, 28],
                            [t('Tighten a loose stone', 'Losen Stein festsetzen'), 30, 35],
                            [
                                t('Make a ring one size larger', 'Ring eine Größe weiter machen'),
                                40,
                                49,
                            ],
                            [t('New clasp, silver', 'Neuer Verschluss, Silber'), 15, 32],
                        ].map(([job, min, price]) => (
                            <tr key={job}>
                                <th scope="row">{job}</th>
                                <td>{min} min</td>
                                <td>{euro(price)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section className="go-shop">
                <Photo
                    id="gold-benches"
                    alt={t('Workbenches at a window', 'Werkbänke an einem Fenster')}
                    sizes="100vw"
                />
                <div className="sx-wrap">
                    <h2>{t('The workshop is the shop', 'Die Werkstatt ist der Laden')}</h2>
                    <dl>
                        <div>
                            <dt>{t('Tuesday to Friday', 'Dienstag bis Freitag')}</dt>
                            <dd>{t('9:00 to 17:30', '9:00 bis 17:30')}</dd>
                        </div>
                        <div>
                            <dt>{t('Saturday', 'Samstag')}</dt>
                            <dd>{t('wedding rings only', 'nur Eheringe')}</dd>
                        </div>
                    </dl>
                    <Link className="sx-btn sx-btn-main" to={`${BASE}/ring-size#visit`}>
                        {t('Arrange a visit', 'Besuch vereinbaren')}
                    </Link>
                </div>
            </section>
        </>
    );
}

function Pieces() {
    const t = useT();
    const euro = useEuro();
    const num = useNumber();
    const [params, setParams] = useSearchParams();
    const [real, setReal] = useState(false);
    const scale = savedScale();
    const open = PIECES.find((p) => p.id === params.get('piece')) ?? PIECES[0];
    const metal = metalBy(open.metal);
    const pick = (id) => setParams({ piece: id }, { replace: true, preventScrollReset: true });
    return (
        <section className="sx-wrap go-pieces">
            <div className="go-pieces-head">
                <h1>{t('Six pieces, ready to wear', 'Sechs Stücke, fertig zum Tragen')}</h1>
                <label className="go-check">
                    <input
                        type="checkbox"
                        checked={real}
                        onChange={(e) => setReal(e.target.checked)}
                    />
                    {t('Show real size', 'Echte Größe zeigen')}
                </label>
            </div>
            <ul className="go-wall">
                {PIECES.map((p) => (
                    <li key={p.id} data-piece={p.id}>
                        <button
                            type="button"
                            aria-pressed={p === open}
                            aria-label={t(p.en, p.de)}
                            onClick={() => pick(p.id)}
                        >
                            <Piece
                                piece={p}
                                mm={
                                    real
                                        ? (scale ?? CSS_MM)
                                        : p.id === 'bangle'
                                          ? 4.6
                                          : p.id === 'studs'
                                            ? 7
                                            : 6.2
                                }
                                label=""
                            />
                        </button>
                    </li>
                ))}
            </ul>
            <div className="go-detail" aria-live="polite">
                <h2>{t(open.en, open.de)}</h2>
                <p>{t(...open.note)}</p>
                <dl>
                    <div>
                        <dt>{t('Metal', 'Metall')}</dt>
                        <dd>{t(metal.en, metal.de)}</dd>
                    </div>
                    <div>
                        <dt>{t('Weight', 'Gewicht')}</dt>
                        <dd>{num(open.gram)} g</dd>
                    </div>
                    <div>
                        <dt>{t('Across', 'Breite')}</dt>
                        <dd>{open.id === 'hoops' ? 22 : open.id === 'studs' ? 6 : open.w} mm</dd>
                    </div>
                </dl>
                <p className="go-price">
                    <strong>{euro(open.price)}</strong>
                </p>
                <Link
                    className="sx-btn sx-btn-main"
                    to={`${BASE}/ring-size?piece=${open.id}#visit`}
                >
                    {t('Try it on in the workshop', 'In der Werkstatt anprobieren')}
                </Link>
                {real && !scale && (
                    <p className="go-hint">
                        {t('Screens differ a little.', 'Bildschirme sind etwas verschieden.')}{' '}
                        <Link to={`${BASE}/ring-size`}>
                            {t('Set yours with a bank card', 'Mit einer Bankkarte einstellen')}
                        </Link>
                    </p>
                )}
            </div>
        </section>
    );
}

function RingSize() {
    const t = useT();
    const num = useNumber();
    const [params] = useSearchParams();
    const piece = PIECES.find((p) => p.id === params.get('piece'));
    const [mm, setMm] = useState(() => savedScale() ?? CSS_MM);
    const [inner, setInner] = useState(() => savedInner() ?? 17.2);
    const size = ringSize(inner);
    const nudge = (by) => {
        const next = Math.min(23, Math.max(13, Math.round((inner + by) * 10) / 10));
        setInner(next);
        saveInner(next);
    };
    return (
        <>
            <section className="sx-wrap go-size">
                <h1>{t('Your ring size in a minute', 'Ihre Ringgröße in einer Minute')}</h1>
                <div className="go-step">
                    <h2>{t('First, a bank card', 'Zuerst eine Bankkarte')}</h2>
                    <p>
                        {t(
                            'Hold it upright on the screen. Move the slider until both are equally wide.',
                            'Halten Sie sie hochkant an den Bildschirm. Schieben Sie, bis beide gleich breit sind.',
                        )}
                    </p>
                    <div className="go-stage">
                        <div className="go-card" style={{ width: CARD_WIDTH * mm }}>
                            <i />
                        </div>
                    </div>
                    <label className="go-range">
                        <span>{t('Width of the card', 'Breite der Karte')}</span>
                        <input
                            type="range"
                            min="2.6"
                            max="7"
                            step="0.01"
                            value={mm}
                            onChange={(e) => {
                                setMm(Number(e.target.value));
                                saveScale(e.target.value);
                            }}
                        />
                    </label>
                </div>
                <div className="go-step">
                    <h2>{t('Then a ring that fits', 'Dann ein Ring, der passt')}</h2>
                    <p>
                        {t(
                            'Lay it on the circle. The dark disc should just fill the inside.',
                            'Legen Sie ihn auf den Kreis. Die dunkle Scheibe soll das Innere gerade füllen.',
                        )}
                    </p>
                    <div className="go-stage">
                        <div
                            className="go-disc"
                            style={{ width: inner * mm, height: inner * mm }}
                        />
                    </div>
                    <div className="go-nudge">
                        <button type="button" className="sx-btn" onClick={() => nudge(-0.1)}>
                            {t('Smaller', 'Kleiner')}
                        </button>
                        <label className="go-range">
                            <span>{t('Inside', 'Innen')}</span>
                            <input
                                type="range"
                                min="13"
                                max="23"
                                step="0.1"
                                value={inner}
                                onChange={(e) => nudge(Number(e.target.value) - inner)}
                            />
                        </label>
                        <button type="button" className="sx-btn" onClick={() => nudge(0.1)}>
                            {t('Larger', 'Größer')}
                        </button>
                    </div>
                </div>
                <p className="go-result" aria-live="polite">
                    <strong>{t(`Size ${size}`, `Größe ${size}`)}</strong>
                    <span>
                        {t(
                            `${num(inner)} mm across. Fingers are thicker in the evening, so measure then.`,
                            `${num(inner)} mm Durchmesser. Abends sind Finger dicker, messen Sie also dann.`,
                        )}
                    </span>
                </p>
            </section>
            <section className="go-visit" id="visit">
                <div className="sx-wrap">
                    <div>
                        <h2>{t('Come and try it on', 'Kommen Sie zum Anprobieren')}</h2>
                        <p>
                            {t(
                                'Half an hour, no charge, coffee included. We measure again with real rings before anything is cut.',
                                'Eine halbe Stunde, kostenlos, mit Kaffee. Wir messen mit echten Ringen nach, bevor etwas gesägt wird.',
                            )}
                        </p>
                    </div>
                    <ExampleForm
                        submit={t('Ask for a visit', 'Besuch anfragen')}
                        summary={
                            <p className="go-note">
                                {piece ? `${t(piece.en, piece.de)}, ` : ''}
                                {piece
                                    ? t(`ring size ${size}`, `Ringgröße ${size}`)
                                    : t(`Ring size ${size}`, `Ringgröße ${size}`)}
                            </p>
                        }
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
                                    'We call to agree on a time.',
                                    'Wir rufen an, um die Zeit auszumachen.',
                                ),
                            },
                            {
                                name: 'day',
                                label: t('Which day suits you', 'Welcher Tag passt Ihnen'),
                                optional: true,
                            },
                        ]}
                    />
                </div>
            </section>
        </>
    );
}

const PAGES = { '': Home, pieces: Pieces, 'ring-size': RingSize };

export default function Goldsmith({ page }) {
    const t = useT();
    const Page = PAGES[page];
    return (
        <div className="go" data-page={page || 'home'}>
            <SiteHeader
                slug="goldsmith"
                name="Lunzbach"
                mark={<GoldMark />}
                links={[
                    ['', t('Workshop', 'Werkstatt')],
                    ['pieces', t('Pieces', 'Stücke')],
                ]}
                cta={['ring-size', t('Ring size', 'Ringgröße')]}
            />
            <main id="main">
                <Page />
            </main>
            <footer className="sx-foot go-foot">
                <div className="sx-wrap">
                    <p>
                        {t(
                            'Goldschmiede Lunzbach, rings, repairs and old gold',
                            'Goldschmiede Lunzbach, Ringe, Reparaturen und Altgold',
                        )}
                    </p>
                    {page === '' && <Credits ids={['gold-hands', 'gold-anvil', 'gold-benches']} />}
                </div>
            </footer>
        </div>
    );
}
