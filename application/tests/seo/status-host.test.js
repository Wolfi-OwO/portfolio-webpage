import httpServer from '../../src/server.js';
import assert from 'assert';
import request from 'supertest';
import { readFileSync } from 'fs';
import { renderStatusPage } from '../../src/seo/status-host.js';

const template = readFileSync(new URL('../../client/status.html', import.meta.url), 'utf8');
const HOST = 'status.woofi-developments.at';

describe('status host search metadata', function () {
    it('gives each page its own indexable canonical, title and description', function () {
        for (const [path, title] of [
            ['/', 'Service status'],
            ['/incidents', 'Incident history'],
        ]) {
            const html = renderStatusPage(template, path);
            assert.match(html, /content="index, follow"/);
            assert.ok(html.includes(`rel="canonical" href="https://${HOST}${path}"`));
            assert.ok(html.includes(`<title>${title} - Woofi Developments</title>`));
        }
    });

    it('keeps other paths out of the index', function () {
        assert.match(renderStatusPage(template, '/whatever'), /content="noindex, follow"/);
    });

    it('serves its own sitemap and robots.txt', async function () {
        const sitemap = await request(httpServer).get('/sitemap.xml').set('Host', HOST).expect(200);
        assert.ok(sitemap.text.includes(`<loc>https://${HOST}/incidents</loc>`));
        const robots = await request(httpServer).get('/robots.txt').set('Host', HOST).expect(200);
        assert.ok(robots.text.includes(`Sitemap: https://${HOST}/sitemap.xml`));
    });
});
