import { useState } from 'react';
import { useIntl } from 'react-intl';
import { Link } from '../../i18n/router-links.jsx';
import { usePublicPageMeta } from '../../hooks/usePublicPageMeta.js';
import { SHOWCASE_COPY, SHOWCASE_SITES } from '../../../../src/seo/showcase.js';
import './showcase-page.css';

// Every picture on this page is a capture of the example itself, one per language. After a visible change to an
// example, take its captures again.
const shot = (name, locale) => `/showcase/shots/${name}-${locale}.webp`;

const DESKTOP = { width: 1280, height: 800 };
const PHONE = { width: 390, height: 844 };

function Shot({ name, size, alt = '', eager = false, className }) {
    const { locale } = useIntl();
    return (
        <img
            className={className}
            src={shot(name, locale)}
            alt={alt}
            {...size}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
        />
    );
}

// Each example is shown by the one thing it does that the others do not, so each gets its own arrangement.
const SHADES = ['lake', 'brick', 'ochre', 'rose'];
const PICTURES = {
    joiner: (alt) => <Shot name="joiner-idea" size={DESKTOP} alt={alt} />,
    electrician: (alt) => <Shot name="electrician-idea" size={DESKTOP} alt={alt} />,
    painter: (alt) =>
        SHADES.map((s, i) => (
            <Shot key={s} name={`painter-${s}`} size={DESKTOP} alt={i ? '' : alt} />
        )),
    hotel: (alt) =>
        ['hotel-phone', 'hotel-seven', 'hotel-night'].map((s, i) => (
            <Shot key={s} name={s} size={PHONE} alt={i ? '' : alt} />
        )),
    goldsmith: (alt) => <Shot name="goldsmith-idea" size={DESKTOP} alt={alt} />,
    pottery: (alt) => <Shot name="pottery-idea" size={DESKTOP} alt={alt} />,
    winery: (alt) => <Shot name="winery-idea" size={DESKTOP} alt={alt} />,
    optician: (alt) => <Shot name="optician-idea" size={DESKTOP} alt={alt} />,
};

function Stage({ copy, locale, children }) {
    // Not the first one: its own section follows right below and would show the same picture twice.
    const [picked, setPicked] = useState('painter');
    const site = SHOWCASE_SITES.find((s) => s.slug === picked);
    return (
        <section className="shw-stage" aria-label={copy.pick}>
            {children}
            <div className="shw-trades" role="group" aria-label={copy.pick}>
                {SHOWCASE_SITES.map((s) => (
                    <button
                        key={s.slug}
                        type="button"
                        aria-pressed={s.slug === picked}
                        onClick={() => setPicked(s.slug)}
                    >
                        {s[locale].trade}
                    </button>
                ))}
            </div>
            <Link
                className={`shw-screens shw-${picked}`}
                to={`/showcase/${picked}`}
                aria-label={`${copy.open}, ${site.name}`}
            >
                <span key={picked} className="shw-pair">
                    <Shot className="shw-wide" name={`${picked}-home`} size={DESKTOP} eager />
                    <Shot className="shw-phone" name={`${picked}-phone`} size={PHONE} eager />
                </span>
            </Link>
            <Link className="btn shw-open" to={`/showcase/${picked}`}>
                {copy.open}
            </Link>
        </section>
    );
}

export default function ShowcasePage() {
    const { locale } = useIntl();
    usePublicPageMeta('/showcase');
    const copy = SHOWCASE_COPY[locale];
    return (
        <div className="pw">
            <div className="page wide shw-page" style={{ padding: 0 }}>
                <div className="shw-lead">
                    <Stage copy={copy} locale={locale}>
                        <header className="page-h">
                            <h1>{copy.heading}</h1>
                            <p className="lead">{copy.intro}</p>
                        </header>
                    </Stage>
                </div>

                <div className="shw-rest">
                    {SHOWCASE_SITES.map((s) => (
                        <section key={s.slug} className={`shw-idea shw-${s.slug}`}>
                            <div className="shw-text">
                                <h2>{s[locale].heading}</h2>
                                <p>{s[locale].idea}</p>
                                <Link to={`/showcase/${s.slug}`}>{s.name}</Link>
                            </div>
                            <div className="shw-pictures">
                                {PICTURES[s.slug](`${s.name}, ${s[locale].trade}`)}
                            </div>
                        </section>
                    ))}

                    <section className="shw-cost">
                        <h2>{copy.costHeading}</h2>
                        <div>
                            <dl>
                                {copy.cost.map(([term, value]) => (
                                    <div key={term}>
                                        <dt>{term}</dt>
                                        <dd>{value}</dd>
                                    </div>
                                ))}
                            </dl>
                            <p>{copy.costNote}</p>
                        </div>
                    </section>

                    <section className="shw-ask">
                        <h2>{copy.askHeading}</h2>
                        <p>{copy.ask}</p>
                        <Link className="btn" to="/contact">
                            {copy.cta}
                        </Link>
                    </section>
                    <p className="shw-credits">{copy.credits}</p>
                </div>
            </div>
        </div>
    );
}
