import assert from 'assert';
import fs from 'node:fs/promises';
import { THESIS } from '../../src/utils/seed-thesis-attachment.js';

describe('the diploma thesis seed', function () {
    it('reads the PDF from the client, not from a folder above the application', async function () {
        // The build copies client/public into client/dist, so the source file proves the path without a build.
        await fs.access(THESIS.replace('/client/dist/', '/client/public/'));
        assert.match(THESIS, /application[\\/]client[\\/]dist/);
    });
});
