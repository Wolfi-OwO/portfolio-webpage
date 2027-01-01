import { Suspense, lazy, useEffect, useRef } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { Link } from '../i18n/router-links.jsx';
import { useLocale } from '../i18n/LocaleContext.jsx';
import { stripLocale, withLocale } from '../i18n/locale-path.js';
import { usePageMeta } from '../hooks/usePageMeta.js';
import { showcaseBySlug } from '../../../src/seo/showcase.js';
import { useT } from './kit.jsx';
import './kit.css';

const SITES = {
    joiner: lazy(() => import('./sites/joiner.jsx')),
    electrician: lazy(() => import('./sites/electrician.jsx')),
    painter: lazy(() => import('./sites/painter.jsx')),
    hotel: lazy(() => import('./sites/hotel.jsx')),
    goldsmith: lazy(() => import('./sites/goldsmith.jsx')),
    pottery: lazy(() => import('./sites/pottery.jsx')),
    winery: lazy(() => import('./sites/winery.jsx')),
    optician: lazy(() => import('./sites/optician.jsx')),
};

// The invented businesses stay out of search results. The server sends the same rule as a header;
// this covers visitors (and crawlers) who arrive here by clicking through from the overview.
function useNoIndex() {
    useEffect(() => {
        const existing = document.querySelector('meta[name="robots"]');
        const meta = existing ?? document.head.appendChild(document.createElement('meta'));
        const before = existing?.content;
        meta.name = 'robots';
        meta.content = 'noindex';
        return () => {
            if (existing) existing.content = before;
            else meta.remove();
        };
    }, []);
}

export default function ExampleShell() {
    const { site: slug, page = '' } = useParams();
    const { pathname } = useLocation();
    const { locale } = useLocale();
    const t = useT();
    const site = showcaseBySlug(slug);
    const known = site && (!page || site.pages.includes(page));
    if (!known) throw new Response('Not Found', { status: 404 });

    usePageMeta(`${site.name}, ${site[locale].title}`, SHORT[locale]);
    useNoIndex();

    // Router navigation keeps the scroll position, but a new page of a website starts at its top.
    const main = useRef(null);
    const first = useRef(true);
    useEffect(() => {
        window.scrollTo(0, 0);
        if (first.current) first.current = false;
        else main.current?.focus({ preventScroll: true });
    }, [slug, page]);

    const Site = SITES[slug];
    const other = locale === 'de' ? 'en' : 'de';
    return (
        <div className="sx">
            <aside className="sx-bar" aria-label={t('About this example', 'Über dieses Beispiel')}>
                <Link to="/showcase">{t('All examples', 'Alle Beispiele')}</Link>
                <p>
                    {t(
                        'Example website, the business is invented',
                        'Beispiel-Website, der Betrieb ist erfunden',
                    )}
                </p>
                {/* A plain link: the localized one would send the visitor back into the current language. */}
                <a href={withLocale(stripLocale(pathname), other)} hrefLang={other} lang={other}>
                    {other === 'de' ? 'Deutsch' : 'English'}
                </a>
                <Link className="sx-bar-ask" to="/contact">
                    {t('Ask for a website', 'Website anfragen')}
                </Link>
            </aside>
            <Suspense fallback={<div className="sx-wait" />}>
                <div className={`sx-site sx-${slug}`} ref={main} tabIndex={-1}>
                    <Site page={page} />
                </div>
            </Suspense>
        </div>
    );
}

const SHORT = {
    en: 'An example website for an invented business. Forms check your input but send nothing.',
    de: 'Eine Beispiel-Website für einen erfundenen Betrieb. Formulare prüfen die Eingaben, senden aber nichts.',
};
