import { CASE_STUDIES, INDEX_COPY, studyBySlug } from './case-studies.js';
import { BLOG_POSTS, BLOG_COPY, postBySlug, paragraphs } from './blog.js';
import { SEGMENT_COPY, segmentBySlug } from './segments.js';
import { SHOWCASE_COPY, SHOWCASE_SITES } from './showcase.js';
import { SITE_NAME, ORIGIN, PUBLIC_ROUTES, META, COPY } from './pages.js';

// Pure functions, no database and no files: they turn a template, a route and some records into the HTML
// the server sends. seo/serve.js feeds them real data.

const esc = (value) =>
    String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

// '/de/career/' -> { locale: 'de', route: '/career' }. null when the path is not a public page.
function parsePublicPath(pathname) {
    const trimmed = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const locale = /^\/de(\/|$)/.test(trimmed) ? 'de' : 'en';
    const stripped = trimmed.replace(/^\/de(?=\/|$)/, '') || '/';
    return PUBLIC_ROUTES.includes(stripped) ? { locale, route: stripped } : null;
}

const urlFor = (route, locale) =>
    `${ORIGIN}${locale === 'de' ? (route === '/' ? '/de' : `/de${route}`) : route}`;

// Same shape as the client's localize(): a record keeps the language it was written in, and
// `translations.<locale>` carries the other one.
const localize = (item, locale) =>
    item?.translations?.[locale] ? { ...item, ...item.translations[locale] } : item;

function pageMeta(route, locale) {
    const { title, description } = META[route][locale];
    // The home page leads with the brand: a search for the bare name should read as this business, and "WOOFi" alone
    // is also a crypto exchange. Inner pages keep the brand last so their own topic leads the result line.
    return {
        title: route === '/' ? `${SITE_NAME}: ${title}` : `${title} - ${SITE_NAME}`,
        description,
    };
}

// JSON-LD sits inside a <script>, so a "<" in the data must not be able to close it.
const jsonLdScript = (data) =>
    `<script type="application/ld+json" data-prerender>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

function businessJsonLd(services, locale) {
    const data = {
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        '@id': `${ORIGIN}/#business`,
        name: SITE_NAME,
        alternateName: ['Woofi-Developments', 'woofi-developments.at'],
        url: ORIGIN,
        // The same entity on the other places it lives, so a search engine joins them into one brand.
        sameAs: ['https://github.com/Wolfi-OwO', 'https://dev.to/wolfiowo'],
        inLanguage: locale,
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Villach',
            addressRegion: 'Kärnten',
            addressCountry: 'AT',
        },
        areaServed: ['Kärnten', 'Österreich'],
    };
    if (services.length > 0) {
        data.hasOfferCatalog = {
            '@type': 'OfferCatalog',
            name: locale === 'de' ? 'Leistungen' : 'Services',
            itemListElement: services.map((s) => ({
                '@type': 'Offer',
                ...(s.priceFrom > 0
                    ? {
                          priceSpecification: {
                              '@type': 'PriceSpecification',
                              minPrice: s.priceFrom,
                              priceCurrency: 'EUR',
                          },
                      }
                    : {}),
                itemOffered: { '@type': 'Service', name: s.title, description: s.description },
            })),
        };
    }
    return data;
}

const money = (n, locale) =>
    new Intl.NumberFormat(locale === 'de' ? 'de' : 'en', {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
    }).format(n);

const list = (items) =>
    items.length ? `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>` : '';

// The level follows the page: a skipped heading level breaks the outline screen readers and crawlers build.
function projectItem(p, techNames, level) {
    const tech = (p.technologies ?? []).map((id) => techNames[String(id)]).filter(Boolean);
    return (
        `<article><h${level}>${esc(p.title)}</h${level}><p>${esc(p.description)}</p>` +
        (tech.length ? `<p>${esc(tech.join(', '))}</p>` : '') +
        '</article>'
    );
}

// The page's text as plain, semantic HTML. The app replaces it as soon as it starts, so a visitor never
// reads it twice; a crawler that does not run scripts, or runs them late, reads it first.
function renderCaseStudy(route, locale) {
    const copy = INDEX_COPY[locale];
    if (route === '/case-studies') {
        return (
            `<h1>${esc(copy.h1)}</h1><p>${esc(copy.lead)}</p>` +
            CASE_STUDIES.map(
                (s) => `<article><h2>${esc(s.name)}</h2><p>${esc(s[locale].summary)}</p></article>`,
            ).join('')
        );
    }
    const study = studyBySlug(route.replace('/case-studies/', ''));
    if (!study) return '';
    const text = study[locale];
    return (
        `<h1>${esc(text.h1 ?? `${study.name}: ${text.kind}`)}</h1><p>${esc(text.summary)}</p>` +
        `<h2>${esc(copy.problem)}</h2><p>${esc(text.problem)}</p>` +
        `<h2>${esc(copy.decisions)}</h2>` +
        text.decisions.map((d) => `<h3>${esc(d.title)}</h3><p>${esc(d.body)}</p>`).join('') +
        `<h2>${esc(copy.result)}</h2><p>${esc(text.result)}</p>` +
        `<p>${esc(copy.stack)}: ${esc(study.stack.join(', '))}</p>`
    );
}

function renderBlog(route, locale) {
    const copy = BLOG_COPY[locale];
    if (route === '/blog') {
        return (
            `<h1>${esc(copy.h1)}</h1><p>${esc(copy.lead)}</p>` +
            BLOG_POSTS.map(
                (p) =>
                    `<article><img src="${p.cover}" alt="${esc(p.coverAlt[locale])}" width="1200" height="630"><h2>${esc(p[locale].title)}</h2><p>${esc(p[locale].description)}</p></article>`,
            ).join('')
        );
    }
    const post = postBySlug(route.replace('/blog/', ''));
    if (!post) return '';
    const text = post[locale];
    return (
        `<h1>${esc(text.title)}</h1><p>${esc(text.intro)}</p>` +
        `<img src="${post.cover}" alt="${esc(post.coverAlt[locale])}" width="1200" height="630">` +
        text.sections
            .map(
                (d) =>
                    `<h2>${esc(d.title)}</h2>${paragraphs(d.body)
                        .map((b) => `<p>${esc(b)}</p>`)
                        .join('')}`,
            )
            .join('') +
        `<p>${esc(text.closing)}</p>`
    );
}

function renderSegment(route, locale) {
    const segment = segmentBySlug(route.replace('/for/', ''));
    if (!segment) return '';
    const text = segment[locale];
    const copy = SEGMENT_COPY[locale];
    return (
        `<h1>${esc(text.h1)}</h1><p>${esc(text.lead)}</p>` +
        `<h2>${esc(copy.problems)}</h2>` +
        text.problems.map((d) => `<h3>${esc(d.title)}</h3><p>${esc(d.body)}</p>`).join('') +
        `<h2>${esc(copy.offer)}</h2>` +
        text.offer.map((d) => `<h3>${esc(d.title)}</h3><p>${esc(d.body)}</p>`).join('') +
        `<h2>${esc(copy.process)}</h2><ol>` +
        copy.steps.map(([a, b]) => `<li><b>${esc(a)}</b> ${esc(b)}</li>`).join('') +
        '</ol>'
    );
}

function renderShowcase(locale) {
    const copy = SHOWCASE_COPY[locale];
    const base = locale === 'de' ? '/de/showcase' : '/showcase';
    return (
        `<h1>${esc(copy.heading)}</h1><p>${esc(copy.intro)}</p>` +
        SHOWCASE_SITES.map(
            (s) =>
                `<h2>${esc(s[locale].heading)}</h2><p>${esc(s[locale].idea)}</p>` +
                `<p><a href="${base}/${s.slug}">${esc(s[locale].trade)}, ${esc(s.name)}</a></p>`,
        ).join('') +
        `<h2>${esc(copy.costHeading)}</h2><dl>` +
        copy.cost.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('') +
        `</dl><p>${esc(copy.costNote)}</p><h2>${esc(copy.askHeading)}</h2><p>${esc(copy.ask)}</p>`
    );
}

// Same list as the career page component; the first HTML needs real outbound links too.
const CAREER_LINKS = [
    ['https://www.linkedin.com/in/kofler-phillip-8666ab338/', 'LinkedIn'],
    ['https://github.com/Wolfi-OwO', 'GitHub'],
    ['https://gitlab.com/woofi4', 'GitLab'],
];

function renderBody(route, locale, data) {
    if (route.startsWith('/for/')) return renderSegment(route, locale);
    if (route === '/blog' || route.startsWith('/blog/')) return renderBlog(route, locale);
    if (route === '/showcase') return renderShowcase(locale);
    if (route === '/case-studies' || route.startsWith('/case-studies/'))
        return renderCaseStudy(route, locale);
    const { services = [], projects = [], career = [], techNames = {} } = data;
    const kind = {
        '/': 'home',
        '/services': 'services',
        '/projects': 'projects',
        '/career': 'career',
        '/contact': 'contact',
    }[route];
    // The legal pages have no data-driven snapshot, but the first HTML still needs a heading and one line of text.
    if (!kind)
        return META[route]
            ? `<h1>${esc(META[route][locale].title)}</h1><p>${esc(META[route][locale].description)}</p>`
            : '';
    const copy = COPY[kind][locale];

    if (kind === 'home') {
        const featured = ['Metrion', 'NetViz', 'Burrow']
            .map((t) => projects.find((p) => p.title === t))
            .filter(Boolean);
        return (
            `<h1>${esc(copy.h1)}</h1><p>${esc(copy.role)}</p><p>${esc(copy.bio)}</p>` +
            `<h2>${esc(copy.selected)}</h2>${featured.map((p) => projectItem(p, techNames, 3)).join('')}`
        );
    }
    if (kind === 'services') {
        const cards = services
            .map(
                (s) =>
                    `<article><h2>${esc(s.title)}</h2><p>${esc(s.description)}</p>` +
                    list((s.deliverables ?? []).map(esc)) +
                    `<p>${esc(s.priceFrom ? `${copy.from} ${money(s.priceFrom, locale)}` : copy.onRequest)}` +
                    `${s.hourlyRate ? `, ${esc(money(s.hourlyRate, locale))} / h` : ''}` +
                    `${s.duration ? `, ${esc(s.duration)}` : ''}</p></article>`,
            )
            .join('');
        return `<h1>${esc(copy.h1)}</h1>${cards}<p>${esc(copy.note)}</p>`;
    }
    if (kind === 'projects') {
        return `<h1>${esc(copy.h1)}</h1><p>${esc(copy.lead)}</p>${projects.map((p) => projectItem(p, techNames, 2)).join('')}`;
    }
    if (kind === 'career') {
        const entry = (e) =>
            `<article><h3>${esc(e.title)}</h3><p>${esc(e.organisation)}${e.location ? `, ${esc(String(e.location).split(',')[0])}` : ''}</p>` +
            `${e.description ? `<p>${esc(e.description)}</p>` : ''}</article>`;
        const work = career.filter((e) => e.kind !== 'education');
        const school = career.filter((e) => e.kind === 'education');
        return (
            `<h1>${esc(copy.h1)}</h1>` +
            `<h2>${esc(copy.work)}</h2>${work.map(entry).join('')}` +
            `<h2>${esc(copy.education)}</h2>${school.map(entry).join('')}` +
            `<h2>${locale === 'de' ? 'Weitere Profile' : 'Find me elsewhere'}</h2><ul>${CAREER_LINKS.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul>`
        );
    }
    return `<h1>${esc(copy.h1)}</h1><p>${esc(META[route][locale].description)}</p>`;
}

// Sets a <meta> tag's content whichever way round its attributes are written and however the tag is wrapped.
function setMeta(html, attr, value, content) {
    const re = new RegExp(`(<meta\\s[^>]*?${attr}="${value}"[^>]*?content=")[^"]*(")`);
    return re.test(html) ? html.replace(re, (_m, a, b) => `${a}${esc(content)}${b}`) : html;
}

// Fills the built index.html for one public page. `snapshot` is the page body, `extraHead` more head tags.
function applyToTemplate(template, { route, locale, snapshot = '', extraHead = '' }) {
    const { title, description } = pageMeta(route, locale);
    const canonical = urlFor(route, locale);
    let html = template
        .replace(/<html\s+lang="[^"]*"/, `<html lang="${locale}"`)
        .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(title)}</title>`)
        .replace(
            /(<link\s+rel="canonical"\s+href=")[^"]*(")/,
            (_m, a, b) => `${a}${canonical}${b}`,
        );
    html = setMeta(html, 'name', 'description', description);
    html = setMeta(html, 'property', 'og:url', canonical);
    html = setMeta(html, 'property', 'og:title', title);
    html = setMeta(html, 'property', 'og:description', description);
    html = setMeta(html, 'name', 'twitter:title', title);
    html = setMeta(html, 'name', 'twitter:description', description);

    const alternates = [
        ['en', urlFor(route, 'en')],
        ['de', urlFor(route, 'de')],
        ['x-default', urlFor(route, 'en')],
    ]
        .map(
            ([lang, href]) =>
                `<link rel="alternate" hreflang="${lang}" href="${href}" data-hreflang="${lang}" />`,
        )
        .join('\n        ');
    html = html.replace(
        '</head>',
        () => `        ${alternates}\n        ${extraHead}\n    </head>`,
    );

    // Visually hidden, not display:none: it is the same text the app shows a moment later, kept for
    // readers that never run the app (crawlers, screen readers before it starts) and gone once it mounts.
    const hidden =
        'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%)';
    // The app's own navigation is built from client state, so the first response held no <a href> at all and
    // Search Console reported "no referring page" for pages only the sitemap listed. Real links to every public page.
    const nav = `<nav>${PUBLIC_ROUTES.map((r) => `<a href="${urlFor(r, locale)}">${esc(META[r][locale].title)}</a>`).join(' ')}</nav>`;
    return html.replace(
        '<div id="root"></div>',
        () =>
            `<div id="root"><div data-prerender style="${hidden}">${nav}<main>${snapshot}</main></div></div>`,
    );
}

export {
    esc,
    parsePublicPath,
    urlFor,
    localize,
    pageMeta,
    jsonLdScript,
    businessJsonLd,
    renderBody,
    applyToTemplate,
};
