import httpServer from '../../src/server.js';
import assert from 'assert';
import request from 'supertest';
import { readFileSync } from 'fs';
import { validateQueryParams } from '../../src/utils/validateQueryParams.js';
import { errorHandler } from '../../src/middlewares/error-handlers.js';

const rejects = (query) =>
    assert.throws(
        () => validateQueryParams(query, 'title'),
        (err) => err.name === 'ValidationError',
    );

describe('query parameter hardening', function () {
    it('refuses operator objects smuggled in through a JSON list', function () {
        rejects({ title: '[{"$regex":".*"}]' });
        rejects({ title: '[not json]' });
    });

    it('refuses repeated sort and embed parameters instead of crashing', function () {
        rejects({ sort: ['title', 'title'] });
        rejects({ embed: ['technologies', 'technologies'] });
    });

    it('drops keys that are not field names', function () {
        const { filter } = validateQueryParams({ 'a.$where': '1', 'x y': '1', track: 'career' });
        assert.deepEqual(filter, { track: 'career' });
    });

    it('still takes a plain JSON list', function () {
        const { filter } = validateQueryParams({ track: '["career","availability"]' });
        assert.deepEqual(filter, { track: { $in: ['career', 'availability'] } });
    });

    it('answers a bad list filter with 400', async function () {
        await request(httpServer).get('/api/technologies/?tech=[oops]').expect(400);
    });
});

describe('error responses', function () {
    function answer(error) {
        const sent = {};
        const res = {
            header() {},
            status(code) {
                sent.status = code;
                return this;
            },
            json(body) {
                sent.body = body;
            },
        };
        errorHandler(error, { path: '/x', method: 'GET' }, res);
        return sent;
    }

    it('hides the internals of an unexpected error', function () {
        const error = Object.assign(new Error('E11000 db internals'), { keyValue: { secret: 1 } });
        const { body } = answer(error);
        assert.equal(body.message, 'Unexpected');
        assert.doesNotMatch(JSON.stringify(body), /internals|keyValue/);
    });

    it('never echoes or logs the raw request body of a parse failure', function () {
        const error = Object.assign(new Error('bad json'), { status: 400, body: '{"password":"x' });
        const { body } = answer(error);
        assert.equal('body' in body, false);
        assert.equal('body' in error, false);
    });
});

describe('admin write routes', function () {
    it('are rate limited', async function () {
        for (const path of ['projects', 'services', 'technologies', 'monitors']) {
            const res = await request(httpServer).post(`/api/${path}/`).send({}).expect(401);
            assert.ok(res.headers['ratelimit-limit'], `${path} has no rate limit`);
        }
    });
});

describe('passkeys', function () {
    it('require the authenticator to verify the person', async function () {
        const res = await request(httpServer).post('/auth/passkey/options').send({}).expect(200);
        assert.equal(res.body.options.userVerification, 'required');
        const source = readFileSync(
            new URL('../../src/handlers/passkey-handlers.js', import.meta.url),
            'utf8',
        );
        assert.doesNotMatch(source, /requireUserVerification: false/);
    });
});

describe('public read routes', function () {
    it('are rate limited', async function () {
        for (const path of ['projects', 'services', 'technologies', 'availability']) {
            const res = await request(httpServer).get(`/api/${path}/`);
            assert.ok(res.headers['ratelimit-limit'], `${path} has no rate limit`);
        }
    });
});
