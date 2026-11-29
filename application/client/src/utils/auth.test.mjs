import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

// The module reads localStorage, which node does not have: a plain stand-in is enough.
const store = new Map();
globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
};

const { TOKEN_STORAGE_KEY, authHeaders, getAdminToken, isAdmin } = await import('./auth.js');

const jwt = (payload) => `x.${Buffer.from(JSON.stringify(payload)).toString('base64url')}.y`;
const now = () => Math.floor(Date.now() / 1000);

beforeEach(() => store.clear());

test('a token that is still valid counts as signed in', () => {
    const token = jwt({ sub: 'admin', exp: now() + 600 });
    store.set(TOKEN_STORAGE_KEY, token);
    assert.equal(isAdmin(), true);
    assert.equal(authHeaders().Authorization, `Bearer ${token}`);
});

test('an expired token is signed out and forgotten', () => {
    store.set(TOKEN_STORAGE_KEY, jwt({ sub: 'admin', exp: now() - 60 }));
    assert.equal(isAdmin(), false);
    assert.equal(getAdminToken(), null);
    assert.equal(store.has(TOKEN_STORAGE_KEY), false);
    assert.deepEqual(authHeaders(), {});
});

test('no token means signed out', () => {
    assert.equal(isAdmin(), false);
});
