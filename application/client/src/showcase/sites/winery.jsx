import { useState } from 'react';
import { Link } from '../../i18n/router-links.jsx';
import '@fontsource/libre-caslon-display/400.css';
import '@fontsource-variable/libre-franklin';
import { ExampleForm, SiteHeader, useEuro, useT } from '../kit.jsx';
import './winery.css';

const img = (name) => `/showcase/wine-${name}.webp`;

const WINES = [
    {
        id: 'white',
        name: 'Riesling 2025',
        price: 12.5,
        taste: [
            'Dry, green apple and a little stone. For fish or a warm evening.',
            'Trocken, grüner Apfel und etwas Stein. Zu Fisch oder an einem warmen Abend.',
        ],
    },
    {
        id: 'rose',
        name: 'Rosé 2026',
        price: 11,
        taste: [
            'Pressed the same day it was picked. Wild strawberry, very fresh.',
            'Am Tag der Lese gepresst. Walderdbeere, sehr frisch.',
        ],
    },
    {
        id: 'red',
        name: 'Zweigelt 2023',
        price: 15,
        taste: [
            'One year in oak. Dark cherry and pepper, for the Sunday roast.',
            'Ein Jahr im Eichenfass. Dunkle Kirsche und Pfeffer, zum Sonntagsbraten.',
        ],
    },
];

const byId = (id) => WINES.find((w) => w.id === id);

const YEAR = [
    [
        ['February', 'Februar'],
        ['Pruning', 'Rebschnitt'],
        [
            'Every vine is cut back by hand to one cane.',
            'Jeder Stock wird von Hand auf eine Rute geschnitten.',
        ],
    ],
    [
        ['June', 'Juni'],
        ['Flowering', 'Blüte'],
        [
            'A calm, dry week now decides how big the harvest will be.',
            'Eine ruhige, trockene Woche entscheidet jetzt über die Menge.',
        ],
    ],
    [
        ['September', 'September'],
        ['Harvest', 'Lese'],
        [
            'We pick in the cool of the morning, into small crates.',
            'Gelesen wird in der Morgenkühle, in kleine Kisten.',
        ],
    ],
    [
        ['December', 'Dezember'],
        ['Bottling', 'Füllung'],
        [
            'White and rosé go into the bottle. The red waits another year.',
            'Weiß und Rosé kommen in die Flasche. Der Rote wartet noch ein Jahr.',
        ],
    ],
];

function Crate() {
    const t = useT();
    const euro = useEuro();
    const [slots, setSlots] = useState(['white', 'white', 'rose', 'red', null, null]);
    const count = slots.filter(Boolean).length;
    const total = slots.reduce((sum, id) => sum + (id ? byId(id).price : 0), 0);

    const add = (id) =>
        setSlots((s) => {
            const free = s.indexOf(null);
            return free < 0 ? s : s.with(free, id);
        });
    const remove = (i) => setSlots((s) => s.with(i, null));
    // A full crate travels free; an empty one cannot be ordered.
    const postage = count > 0 && count < 6 ? 6.9 : 0;
    const status =
        count === 6
            ? t(`Crate full, ${euro(total, 2)}`, `Kiste voll, ${euro(total, 2)}`)
            : t(
                  `${count} of 6 bottles, ${euro(total, 2)}`,
                  `${count} von 6 Flaschen, ${euro(total, 2)}`,
              );

    return (
        <>
            <section className="wi-hero" id="top">
                <h1>{t('Six bottles, packed your way', 'Sechs Flaschen, nach Ihrer Wahl')}</h1>
                <p className="wi-lead">
                    {t(
                        'Add a wine below. Tap a bottle in the crate to take it out again.',
                        'Unten einen Wein dazulegen. Eine Flasche in der Kiste antippen, um sie herauszunehmen.',
                    )}
                </p>

                {/* On a phone this stays on screen while the wines scroll by. */}
                <div className="wi-dock">
                    <div className="wi-crate">
                        <img
                            className="wi-box"
                            src={img('crate')}
                            alt=""
                            width="1500"
                            height="1016"
                            fetchPriority="high"
                        />
                        {slots.map((id, i) => (
                            <div className="wi-slot" key={i} style={{ '--i': i }}>
                                {id ? (
                                    <img key={id} src={img(id)} alt="" width="360" height="1080" />
                                ) : (
                                    <span aria-hidden="true">{i + 1}</span>
                                )}
                                {/* Stays when the place is empty, so the keyboard focus does too. */}
                                <button
                                    type="button"
                                    onClick={() => id && remove(i)}
                                    aria-disabled={!id}
                                    aria-label={
                                        id
                                            ? t(
                                                  `Take out ${byId(id).name}, place ${i + 1}`,
                                                  `${byId(id).name} herausnehmen, Platz ${i + 1}`,
                                              )
                                            : t(`Place ${i + 1}, empty`, `Platz ${i + 1}, leer`)
                                    }
                                />
                            </div>
                        ))}
                    </div>

                    <div className="wi-order">
                        <p role="status">{status}</p>
                        <a className="sx-btn sx-btn-main" href="#order">
                            {t('Order this crate', 'Diese Kiste bestellen')}
                        </a>
                    </div>
                </div>

                <ul className="wi-wines">
                    {WINES.map((w) => (
                        <li key={w.id}>
                            <span className="wi-flat">
                                <img src={img(w.id)} alt="" width="360" height="1080" />
                            </span>
                            <h2>{w.name}</h2>
                            <p>{t(...w.taste)}</p>
                            <span className="wi-price">{euro(w.price, 2)}</span>
                            <button
                                type="button"
                                className="sx-btn"
                                disabled={count === 6}
                                onClick={() => add(w.id)}
                            >
                                {t('Add to the crate', 'In die Kiste')}
                                <span className="wi-hide"> {w.name}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </section>

            <section className="wi-year sx-wrap" aria-labelledby="wi-year-h">
                <h2 id="wi-year-h">{t('One year on the slope', 'Ein Jahr am Hang')}</h2>
                <ol>
                    {YEAR.map(([month, title, text]) => (
                        <li key={title[0]}>
                            <p className="wi-month">{t(...month)}</p>
                            <h3>{t(...title)}</h3>
                            <p>{t(...text)}</p>
                        </li>
                    ))}
                </ol>
            </section>

            <section className="wi-send sx-wrap" id="order" aria-labelledby="wi-send-h">
                <div>
                    <h2 id="wi-send-h">{t('Have it sent', 'Zusenden lassen')}</h2>
                    <p>
                        {t(
                            'A full crate of six travels free within Austria, fewer bottles cost €6.90. We pack on Mondays.',
                            'Eine volle Kiste mit sechs Flaschen reist in Österreich gratis, weniger Flaschen kosten € 6,90. Gepackt wird montags.',
                        )}
                    </p>
                    <ul>
                        {WINES.map((w) => {
                            const n = slots.filter((id) => id === w.id).length;
                            return n ? (
                                <li key={w.id}>
                                    <span>
                                        {n} × {w.name}
                                    </span>
                                    <span>{euro(n * w.price, 2)}</span>
                                </li>
                            ) : null;
                        })}
                        {postage ? (
                            <li>
                                <span>{t('Postage', 'Versand')}</span>
                                <span>{euro(postage, 2)}</span>
                            </li>
                        ) : null}
                        <li className="wi-sum">
                            <span>
                                {count
                                    ? t('Together', 'Zusammen')
                                    : t('Your crate is empty.', 'Ihre Kiste ist leer.')}
                            </span>
                            {count ? <span>{euro(total + postage, 2)}</span> : null}
                        </li>
                    </ul>
                </div>
                {count ? (
                    <ExampleForm
                        submit={t('Send the order', 'Bestellung absenden')}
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
                                    'We need your email to confirm.',
                                    'Für die Bestätigung brauchen wir Ihre E-Mail.',
                                ),
                            },
                            {
                                name: 'address',
                                label: t(
                                    'Street, postcode and town',
                                    'Straße, Postleitzahl und Ort',
                                ),
                                autoComplete: 'street-address',
                                rows: 2,
                                missing: t(
                                    'Where should the crate go?',
                                    'Wohin soll die Kiste gehen?',
                                ),
                            },
                        ]}
                    />
                ) : (
                    <p>
                        <a href="#top">
                            {t('Add a bottle first', 'Zuerst eine Flasche dazulegen')}
                        </a>
                    </p>
                )}
            </section>
        </>
    );
}

function Visit() {
    const t = useT();
    const euro = useEuro();
    return (
        <section className="wi-visit sx-wrap">
            <div>
                <h1>{t('Taste before you pack', 'Erst kosten, dann packen')}</h1>
                <p>
                    {t(
                        `Fridays at 16:00 and Saturdays at 10:00, in the press house. Five wines, bread and a walk to the vines, ${euro(18)} each. Free if you take a crate home.`,
                        `Freitags um 16:00 und samstags um 10:00 im Presshaus. Fünf Weine, Brot und ein Gang zu den Reben, ${euro(18)} pro Person. Wer eine Kiste mitnimmt, kostet gratis.`,
                    )}
                </p>
            </div>
            <ExampleForm
                submit={t('Ask for a date', 'Termin anfragen')}
                fields={[
                    {
                        name: 'name',
                        label: t('Your name', 'Ihr Name'),
                        autoComplete: 'name',
                        missing: t('Please tell us your name.', 'Bitte sagen Sie uns Ihren Namen.'),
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
                    {
                        name: 'when',
                        label: t('Which day, and how many of you', 'Welcher Tag, und wie viele'),
                        missing: t(
                            'Please write a day and a number of people.',
                            'Bitte Tag und Personenzahl angeben.',
                        ),
                    },
                ]}
            />
        </section>
    );
}

function Vine() {
    return (
        <svg width="24" height="30" viewBox="0 0 24 30" aria-hidden="true">
            <g fill="currentColor">
                <path d="M11 1h2v7h-2z" />
                <circle cx="6" cy="11" r="4" />
                <circle cx="15" cy="11" r="4" />
                <circle cx="10.5" cy="17.5" r="4" />
                <circle cx="19" cy="17.5" r="3" />
                <circle cx="13" cy="24.5" r="4" />
            </g>
        </svg>
    );
}

export default function Winery({ page }) {
    const t = useT();
    const Page = page === 'visit' ? Visit : Crate;
    return (
        <div className="wi">
            <SiteHeader
                slug="winery"
                name="Weingut Amselgrund"
                mark={<Vine />}
                links={[['', t('Wines', 'Weine')]]}
                cta={['visit', t('Tasting', 'Verkostung')]}
            />
            <main id="main">
                <Page />
            </main>
            <footer className="sx-foot wi-foot">
                <div className="sx-wrap">
                    <p>
                        {t(
                            'Weingut Amselgrund is an invented business. The crate and bottles are 3D renders made for this example.',
                            'Das Weingut Amselgrund ist erfunden. Kiste und Flaschen sind 3D-Renderings für dieses Beispiel.',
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
