/* ***************** IMPORT packages *********************** */
import assert from 'assert';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import {
    parsePublicPath,
    applyToTemplate,
    renderBody,
    jsonLdScript,
    localize,
    pageMeta,
    businessJsonLd,
    urlFor,
} from '../../src/seo/render.js';
import { PUBLIC_ROUTES, META } from '../../src/seo/pages.js';
import { BLOG_ROUTES } from '../../src/seo/blog.js';
import { SEGMENT_ROUTES } from '../../src/seo/segments.js';
import { SHOWCASE_EXAMPLE_ROUTES, SHOWCASE_SITES } from '../../src/seo/showcase.js';

/* ***************** DECLARE testfunctions *********************** */
// The real source template, so a change to client/index.html that breaks a replacement fails here
// instead of silently sending the home page's tags on every route.
const template = readFileSync(
    path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'client', 'index.html'),
    'utf8',
);

describe('parsePublicPath', function () {
    it('reads language and route from the address', function () {
        assert.deepStrictEqual(parsePublicPath('/'), { locale: 'en', route: '/' });
        assert.deepStrictEqual(parsePublicPath('/de'), { locale: 'de', route: '/' });
        assert.deepStrictEqual(parsePublicPath('/de/services/'), {
            locale: 'de',
            route: '/services',
        });
        assert.deepStrictEqual(parsePublicPath('/career'), { locale: 'en', route: '/career' });
    });
    it('does not treat private or unknown paths as public pages', function () {
        for (const p of [
            '/secret',
            '/de/secret',
            '/admin/login',
            '/de/admin/login',
            '/nope',
            '/de/nope',
        ]) {
            assert.strictEqual(parsePublicPath(p), null, p);
        }
    });
    it('has German and English text for every public route', function () {
        for (const route of PUBLIC_ROUTES) {
            assert.ok(META[route].en.title && META[route].de.title, route);
            assert.ok(META[route].en.description && META[route].de.description, route);
        }
    });
});

describe('search result lengths', function () {
    it('keeps every title and description inside what a result page shows', function () {
        for (const [route, byLocale] of Object.entries(META)) {
            for (const [locale, { title, description }] of Object.entries(byLocale)) {
                const full =
                    route === '/'
                        ? `Woofi Developments: ${title}`
                        : `${title} - Woofi Developments`;
                assert.ok(full.length <= 60, `${locale} ${route} title is ${full.length}`);
                assert.ok(
                    description.length >= 70 && description.length <= 160,
                    `${locale} ${route} description is ${description.length}`,
                );
            }
        }
    });
});

describe('applyToTemplate', function () {
    it('gives a German page its own title, description, canonical and language', function () {
        const html = applyToTemplate(template, { route: '/services', locale: 'de' });
        assert.match(html, /<html lang="de"/);
        assert.match(html, /<title>Website erstellen lassen: Preise - Woofi Developments<\/title>/);
        assert.match(
            html,
            /rel="canonical"\s+href="https:\/\/www\.woofi-developments\.at\/de\/services"/,
        );
        assert.match(
            html,
            /property="og:url"[^>]*content="https:\/\/www\.woofi-developments\.at\/de\/services"/,
        );
        assert.match(html, /name="description"[^>]*content="Websites, Webanwendungen/);
        assert.match(html, /name="twitter:title"[^>]*content="Website erstellen lassen/);
    });
    it('lists both languages as alternates', function () {
        const html = applyToTemplate(template, { route: '/career', locale: 'en' });
        assert.match(html, /hreflang="en" href="https:\/\/www\.woofi-developments\.at\/career"/);
        assert.match(
            html,
            /hreflang="de" href="https:\/\/www\.woofi-developments\.at\/de\/career"/,
        );
        assert.match(
            html,
            /hreflang="x-default" href="https:\/\/www\.woofi-developments\.at\/career"/,
        );
    });
    it('puts the snapshot inside #root, once', function () {
        const html = applyToTemplate(template, {
            route: '/',
            locale: 'en',
            snapshot: '<h1>Hi</h1>',
        });
        assert.strictEqual((html.match(/<h1>Hi<\/h1>/g) ?? []).length, 1);
        assert.match(
            html,
            /<div id="root"><div data-prerender[^>]*><nav>.*<\/nav><main><h1>Hi<\/h1><\/main><\/div><\/div>/,
        );
    });
});

describe('renderBody', function () {
    const services = [
        {
            title: 'Website',
            description: 'Eine schnelle <b>Website</b>',
            deliverables: ['Design', 'Deployment'],
            priceFrom: 600,
            hourlyRate: 30,
            duration: '1–3 Wochen',
        },
    ];
    it('writes services with prices in the page language and escapes the text', function () {
        const de = renderBody('/services', 'de', { services });
        assert.match(de, /<h1>Leistungen<\/h1>/);
        assert.match(de, /ab 600\s€/);
        assert.match(de, /&lt;b&gt;Website&lt;\/b&gt;/);
        assert.ok(!de.includes('<b>'));
        const en = renderBody('/services', 'en', { services });
        assert.match(en, /starting at €600/);
    });
    it('gives pages whose text lives only in the app a heading and one line', function () {
        assert.match(renderBody('/impressum', 'de', {}), /^<h1>Impressum<\/h1><p>Angaben gemäß/);
    });
    it('features three projects on the home page', function () {
        const projects = ['Metrion', 'NetViz', 'Burrow', 'Kontor'].map((title) => ({
            title,
            description: `${title} text`,
        }));
        const html = renderBody('/', 'en', { projects });
        assert.match(html, /Metrion text/);
        assert.ok(!html.includes('Kontor text'));
    });
});

describe('jsonLdScript and localize', function () {
    it('cannot be closed early by a "<" in the data', function () {
        const script = jsonLdScript({ name: '</script><script>alert(1)</script>' });
        assert.strictEqual((script.match(/<\/script>/g) ?? []).length, 1);
    });
    it('applies a translation and keeps the other fields', function () {
        const item = {
            title: 'Webanwendung',
            priceFrom: 1200,
            translations: { en: { title: 'Web application' } },
        };
        assert.strictEqual(localize(item, 'en').title, 'Web application');
        assert.strictEqual(localize(item, 'en').priceFrom, 1200);
        assert.strictEqual(localize(item, 'de').title, 'Webanwendung');
    });
});

describe('case studies', function () {
    it('are public pages in both languages, each with its own title', function () {
        for (const slug of ['burrow', 'netviz', 'metrion', 'kontor']) {
            const route = `/case-studies/${slug}`;
            assert.ok(PUBLIC_ROUTES.includes(route));
            assert.deepStrictEqual(parsePublicPath(`/de${route}`), { locale: 'de', route });
            assert.ok(META[route].en.title.includes('Case Study'));
            // The NetViz page deliberately carries a search-driven German title instead of the generic one.
            const de = META[route].de.title;
            assert.ok(de.includes('Fallstudie') || de === 'Netzwerkvisualisierung mit NetViz', de);
        }
    });

    it('write the problem and every decision into the page text, in the right language', function () {
        const en = renderBody('/case-studies/burrow', 'en', {});
        assert.ok(en.includes('<h1>Burrow: '));
        assert.ok(en.includes('The problem'));
        assert.strictEqual((en.match(/<h3>/g) ?? []).length, 5);
        const de = renderBody('/case-studies/netviz', 'de', {});
        assert.ok(de.includes('Das Problem'));
        assert.ok(de.includes('Server-Sent Events'));
    });

    it('list all four on the index', function () {
        const html = renderBody('/case-studies', 'en', {});
        for (const name of ['Burrow', 'NetViz', 'Metrion', 'Kontor'])
            assert.ok(html.includes(name));
    });
});

describe('blog', function () {
    it('has an index and posts in both languages with their own titles', function () {
        for (const route of ['/blog', '/blog/how-a-website-project-runs']) {
            assert.ok(PUBLIC_ROUTES.includes(route));
            assert.deepStrictEqual(parsePublicPath(`/de${route}`), { locale: 'de', route });
            assert.ok(META[route].en.description.length > 60);
        }
        assert.notStrictEqual(
            META['/blog/how-a-website-project-runs'].en.title,
            META['/blog/how-a-website-project-runs'].de.title,
        );
    });

    it('writes the steps and the published conditions into the page text', function () {
        const en = renderBody('/blog/how-a-website-project-runs', 'en', {});
        assert.ok(
            en.includes('600 EUR') && en.includes('30 EUR per hour') && en.includes('14 days'),
        );
        const de = renderBody('/blog/how-a-website-project-runs', 'de', {});
        assert.ok(
            de.includes('600 EUR') && de.includes('30 EUR pro Stunde') && de.includes('14 Tage'),
        );
        const cost = renderBody('/blog/what-a-small-business-website-costs', 'de', {});
        assert.ok(cost.includes('Fixpreis') && cost.includes('50 Prozent'));
        assert.ok(renderBody('/blog', 'en', {}).includes('What a Small Business Homepage Needs'));
    });
});

describe('customer landing pages', function () {
    const slugs = [
        'local-business',
        'online-shops',
        'startups',
        'hairdressers-and-beauty',
        'trades-and-craftspeople',
        'cafes-and-restaurants',
        'website-cost-and-time',
    ];

    it('are public pages in both languages with their own titles and descriptions', function () {
        for (const slug of slugs) {
            const route = `/for/${slug}`;
            assert.ok(PUBLIC_ROUTES.includes(route));
            assert.deepStrictEqual(parsePublicPath(`/de${route}`), { locale: 'de', route });
            assert.notStrictEqual(META[route].en.title, META[route].de.title);
            assert.ok(META[route].en.description.length > 80);
        }
    });

    it('write the heading, problems, offer and steps into the page text', function () {
        for (const slug of slugs) {
            for (const lang of ['en', 'de']) {
                const html = renderBody(`/for/${slug}`, lang, {});
                assert.strictEqual((html.match(/<h1>/g) ?? []).length, 1, `${slug} ${lang}`);
                assert.strictEqual((html.match(/<h3>/g) ?? []).length, 6, `${slug} ${lang}`);
                assert.strictEqual((html.match(/<li><b>/g) ?? []).length, 4, `${slug} ${lang}`);
            }
        }
        assert.strictEqual(renderBody('/for/nothing', 'en', {}), '');
    });

    it('are listed in the sitemap in both languages', function () {
        const sitemap = readFileSync(
            path.join(
                path.dirname(fileURLToPath(import.meta.url)),
                '..',
                '..',
                'client',
                'public',
                'sitemap.xml',
            ),
            'utf8',
        );
        for (const slug of slugs) {
            assert.ok(sitemap.includes(`<loc>https://www.woofi-developments.at/for/${slug}</loc>`));
            assert.ok(
                sitemap.includes(`<loc>https://www.woofi-developments.at/de/for/${slug}</loc>`),
            );
        }
        // The sitemap is a static file, so a page added to blog.js or segments.js without a line here went unlisted
        // for days (the interface page and the cost post did). Every blog post is checked as well.
        for (const route of [...SEGMENT_ROUTES, ...BLOG_ROUTES]) {
            assert.ok(
                sitemap.includes(`<loc>https://www.woofi-developments.at${route}</loc>`),
                route,
            );
            assert.ok(
                sitemap.includes(`<loc>https://www.woofi-developments.at/de${route}</loc>`),
                route,
            );
        }
    });
});

// A result line shows about 60 characters; the site name is appended, so a longer base gets cut mid-word.
describe('page titles', function () {
    it('fit a result line with the site name appended', function () {
        for (const [route, langs] of Object.entries(META)) {
            for (const [lang, page] of Object.entries(langs)) {
                assert.ok(`${page.title} - Woofi Developments`.length <= 65, `${route} ${lang}`);
            }
        }
    });
});

describe('prerendered navigation', function () {
    it('holds a real link to every public page in the first response', function () {
        const html = applyToTemplate(
            '<html lang="en"><head></head><body><div id="root"></div></body></html>',
            {
                route: '/',
                locale: 'en',
            },
        );
        for (const route of PUBLIC_ROUTES) {
            assert.ok(html.includes(`<a href="${urlFor(route, 'en')}">`), route);
        }
    });
});

describe('brand search', function () {
    it('leads the home title with the brand in both languages and keeps the brand last elsewhere', function () {
        assert.match(pageMeta('/', 'en').title, /^Woofi Developments: /);
        assert.match(pageMeta('/', 'de').title, /^Woofi Developments: /);
        assert.match(pageMeta('/services', 'en').title, / - Woofi Developments$/);
    });

    it('describes the business as one entity linked to its other profiles', function () {
        const data = businessJsonLd([], 'en');
        assert.strictEqual(data['@id'], 'https://www.woofi-developments.at/#business');
        assert.deepStrictEqual(data.sameAs, [
            'https://github.com/Wolfi-OwO',
            'https://dev.to/wolfiowo',
        ]);
        assert.deepStrictEqual(data.alternateName, ['Woofi-Developments', 'woofi-developments.at']);
    });
});

describe('showcase', function () {
    for (const [locale, base] of [
        ['en', '/showcase'],
        ['de', '/de/showcase'],
    ]) {
        it(`the ${locale} overview links every example site`, function () {
            const html = renderBody('/showcase', locale);
            for (const site of SHOWCASE_SITES) {
                assert.ok(html.includes(`href="${base}/${site.slug}"`), site.slug);
                assert.ok(html.includes(site.name), site.name);
            }
        });
    }
    it('keeps the example sites out of the public (indexed) pages', function () {
        assert.ok(PUBLIC_ROUTES.includes('/showcase'));
        for (const route of SHOWCASE_EXAMPLE_ROUTES)
            assert.ok(!PUBLIC_ROUTES.includes(route), route);
    });
});
