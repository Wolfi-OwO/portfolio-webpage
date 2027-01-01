/* ***************** IMPORT packages *********************** */
import httpServer from '../../src/server.js';
import assert from 'assert';
import { mkdir, rm } from 'fs/promises';
import request from 'supertest';
import { KNOWN_CLIENT_ROUTES } from '../../src/client-routes.js';

/* ***************** DECLARE testfunctions *********************** */
// Regression test for a measured bug: an unmatched /api/ path used to fall
// through to Express's built-in 404, which answers `text/html` — wrong for
// a JSON API, and it would also get swallowed by the SPA-fallback 200 an
// unmatched non-API path gets. See the app.use('/api', ...) guard in
// server.js this exercises.
describe('GET /api/<unknown>', function () {
    it('answers 404 as JSON, not the SPA HTML shell', async function () {
        const res = await request(httpServer).get('/api/gibt-es-nicht');
        assert.strictEqual(res.status, 404);
        assert.match(res.headers['content-type'], /application\/json/);
        assert.strictEqual(res.body.status, 404);
    });
});

describe('GET /livez, /readyz', function () {
    it('/livez answers ok without touching the database', async function () {
        const res = await request(httpServer).get('/livez');
        assert.strictEqual(res.status, 200);
        assert.strictEqual(res.body.status, 'ok');
    });

    it('/readyz mirrors /api/ready (same handler, canonical alias)', async function () {
        const [ready, readyz] = await Promise.all([
            request(httpServer).get('/api/ready'),
            request(httpServer).get('/readyz'),
        ]);
        assert.strictEqual(readyz.status, ready.status);
        assert.deepStrictEqual(readyz.body, ready.body);
    });
});

// The private pages must carry a noindex header, and the public ones must not.
describe('X-Robots-Tag on private pages', function () {
    for (const path of [
        '/secret',
        '/admin/login',
        '/de/secret',
        '/de/admin/login',
        '/api/gibt-es-nicht',
        // Invented businesses: they must never turn up as search results.
        '/showcase/joiner',
        '/de/showcase/hotel/rooms',
    ]) {
        it(`${path} is marked noindex`, async function () {
            const res = await request(httpServer).get(path);
            assert.match(res.headers['x-robots-tag'] ?? '', /noindex/);
        });
    }
    it('a public page is not marked noindex', async function () {
        const res = await request(httpServer).get('/career');
        assert.strictEqual(res.headers['x-robots-tag'], undefined);
    });
    it('the showcase overview is not marked noindex, only the example sites are', async function () {
        for (const path of ['/showcase', '/de/showcase']) {
            const res = await request(httpServer).get(path);
            assert.strictEqual(res.headers['x-robots-tag'], undefined);
        }
    });
    it('the German public page is not marked noindex either', async function () {
        const res = await request(httpServer).get('/de/career');
        assert.strictEqual(res.headers['x-robots-tag'], undefined);
    });
});

// The German site mirrors the English routes under /de. The route list is tested directly: a request
// for a page file would depend on the client build being present, which CI's backend job does not have.
describe('German routes under /de', function () {
    for (const path of ['/de', '/de/services', '/de/career', '/de/impressum']) {
        it(`${path} is a known page`, function () {
            assert.ok(KNOWN_CLIENT_ROUTES.has(path));
        });
    }
    it('every English page has a German twin', function () {
        for (const path of KNOWN_CLIENT_ROUTES) {
            if (path === '/' || path.startsWith('/de')) continue;
            assert.ok(KNOWN_CLIENT_ROUTES.has(`/de${path}`), `${path} has no /de twin`);
        }
    });
    it('pages that share their name with an image folder are not redirected', async function () {
        for (const name of ['blog', 'showcase']) {
            // Express only redirects when the folder exists. Without a client build it is made for this
            // request and removed again, or the test could never fail in CI.
            const made = await mkdir(new URL(`../../client/dist/${name}`, import.meta.url), {
                recursive: true,
            });
            try {
                const res = await request(httpServer).get(`/${name}`);
                assert.strictEqual(res.headers.location, undefined, name);
                assert.notStrictEqual(res.status, 301, name);
            } finally {
                if (made) await rm(made, { recursive: true });
            }
        }
    });
    it('an unknown German path is not a known page', function () {
        assert.ok(!KNOWN_CLIENT_ROUTES.has('/de/gibt-es-nicht'));
    });
});
