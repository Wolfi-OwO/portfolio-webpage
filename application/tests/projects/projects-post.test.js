/* ***************** IMPORT packages *********************** */
import httpServer from '../../src/server.js';
import assert from 'assert';
import request from 'supertest';
import { adminToken } from '../auth/common.js';
import { exampleProject, invalidProject } from './common.js';

/* ***************** DECLARE testfunctions *********************** */
describe('POST /api/projects', function () {
    beforeEach(async () => {
        await httpServer.dropCurrentDatabase(process.env.MONGODB_CONNECTION_STRING);
    });

    it('creates a project, answering 201 with a Location header pointing at it', async function () {
        const res = await request(httpServer)
            .post('/api/projects')
            .set('Authorization', `Bearer ${adminToken}`)
            .send(exampleProject)
            .expect('Content-Type', /json/)
            .expect(201);

        assert.equal(res.headers['location'], `/api/projects/${res.body._id}`);
        assert.equal(res.body.title, exampleProject.title);
    });

    it('answers 400 for an invalid project body', async function () {
        await request(httpServer)
            .post('/api/projects')
            .set('Authorization', `Bearer ${adminToken}`)
            .send(invalidProject)
            .expect(400);
    });

    it('answers 400 for a link that is not a web address', async function () {
        for (const repositoryUrl of ['javascript:alert(1)', 'data:text/html,hi']) {
            await request(httpServer)
                .post('/api/projects')
                .set('Authorization', `Bearer ${adminToken}`)
                .send({ ...exampleProject, repositoryUrl })
                .expect(400);
        }
    });

    it('accepts a project without a repository link', async function () {
        const { repositoryUrl: _private, ...project } = exampleProject;
        await request(httpServer)
            .post('/api/projects')
            .set('Authorization', `Bearer ${adminToken}`)
            .send(project)
            .expect(201);
    });

    it('requires an admin token', async function () {
        await request(httpServer).post('/api/projects').send(exampleProject).expect(401);
    });
});
