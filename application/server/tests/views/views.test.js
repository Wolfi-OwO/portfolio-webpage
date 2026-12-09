/* ***************** IMPORT packages *********************** */
import assert from 'assert';
import request from 'supertest';
import httpServer from '../../src/server.js';
import { ViewCounterModel } from '../../src/models/view-counter.js';

const KEY = 'only-for-the-tests';
// supertest only buffers text types; an SVG would otherwise come back with no body.
const asText = (res, done) => {
    let data = '';
    res.on('data', (chunk) => (data += chunk));
    res.on('end', () => done(null, data));
};
const countOf = async (repo) => (await ViewCounterModel.findOne({ key: repo }))?.count ?? 0;

describe('views badge', function () {
    beforeEach(async () => {
        process.env.VIEWS_OWNER_KEY = KEY;
        await httpServer.dropCurrentDatabase(process.env.MONGODB_CONNECTION_STRING);
    });
    after(() => delete process.env.VIEWS_OWNER_KEY);

    it('counts every GET and answers with an uncached SVG', async function () {
        await request(httpServer).get('/api/views/burrow.svg').expect(200);
        const res = await request(httpServer)
            .get('/api/views/burrow.svg')
            .buffer(true)
            .parse(asText)
            .expect(200);

        assert.match(res.headers['content-type'], /image\/svg\+xml/);
        assert.match(res.headers['cache-control'], /no-store/);
        assert.match(res.body, /views: 2/);
        assert.strictEqual(await countOf('burrow'), 2);
    });

    it('shows the number without counting when peek=1', async function () {
        await request(httpServer).get('/api/views/burrow.svg').expect(200);
        await request(httpServer).get('/api/views/burrow.svg?peek=1').expect(200);
        assert.strictEqual(await countOf('burrow'), 1);
    });

    it('does not count HEAD requests', async function () {
        await request(httpServer).head('/api/views/burrow.svg').expect(200);
        assert.strictEqual(await countOf('burrow'), 0);
    });

    it('refuses a name that is not on the list and creates no row', async function () {
        await request(httpServer).get('/api/views/not-mine.svg').expect(404);
        assert.strictEqual(await ViewCounterModel.countDocuments(), 0);
    });

    it('uses the label from the query, stripped of markup', async function () {
        const res = await request(httpServer)
            .get('/api/views/Wolfi-OwO.svg?label=Profile%20views<script>')
            .buffer(true)
            .parse(asText);
        assert.match(res.body, /Profile views/);
        assert.ok(!res.body.includes('<script'));
    });

    it('stops counting while the owner has paused it, and resumes on minutes=0', async function () {
        await request(httpServer).get(`/api/views/owner?key=${KEY}&minutes=30`).expect(200);
        await request(httpServer).get('/api/views/lattice.svg').expect(200);
        assert.strictEqual(await countOf('lattice'), 0);

        await request(httpServer).get(`/api/views/owner?key=${KEY}&minutes=0`).expect(200);
        await request(httpServer).get('/api/views/lattice.svg').expect(200);
        assert.strictEqual(await countOf('lattice'), 1);
    });

    it('rejects a wrong key and a missing key', async function () {
        await request(httpServer).get('/api/views/owner?key=nope').expect(401);
        await request(httpServer).get('/api/views/owner').expect(401);
    });

    it('does not exist until VIEWS_OWNER_KEY is configured', async function () {
        delete process.env.VIEWS_OWNER_KEY;
        await request(httpServer).get('/api/views/owner?key=anything').expect(404);
    });
});
