/* ***************** IMPORT packages *********************** */
import httpServer from '../../src/server.js';
import assert from 'assert';
import request from 'supertest';

/* ***************** DECLARE testfunctions *********************** */
describe('test mode', function () {
    afterEach(function () {
        delete process.env.TEST_MODE;
    });

    it('is absent from /api/info while off', async function () {
        const res = await request(httpServer).get('/api/info').expect(200);
        assert.equal(res.body.testMode, undefined);
    });

    it('says so on /api/info and turns every request into the admin', async function () {
        process.env.TEST_MODE = 'true';
        const info = await request(httpServer).get('/api/info').expect(200);
        assert.equal(info.body.testMode, true);
        // A route behind the admin guard answers without any token (here: not 401/403).
        const res = await request(httpServer).get('/auth/passkeys');
        assert.notEqual(res.status, 401);
        assert.notEqual(res.status, 403);
    });

    it('switches the sign-in routes off', async function () {
        process.env.TEST_MODE = 'true';
        await request(httpServer).post('/auth/login').send({ password: 'x' }).expect(403);
        await request(httpServer).post('/auth/passkey/options').send({}).expect(403);
        await request(httpServer).post('/auth/passkey/login').send({}).expect(403);
    });

    it('leaves the admin guard shut while off', async function () {
        await request(httpServer).get('/auth/passkeys').expect(401);
    });
});
