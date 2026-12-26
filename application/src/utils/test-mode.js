/**
 * Test mode: nobody signs in, every request is the one fixed admin test user. For trying the site on a laptop or in a
 * preview without credentials. The server refuses to boot with it set in production (see server.js), so it can never
 * open a real deployment. Read from the environment on every call so a test can switch it on and off.
 */
const TEST_USER = Object.freeze({ sub: 'test-user', role: 'admin' });

function isTestMode() {
    return process.env.TEST_MODE === 'true';
}

/** Sign-in routes have nothing to do in test mode: there is no account to open. */
function refuseInTestMode(_req, res, next) {
    if (!isTestMode()) return next();
    res.status(403).json({ status: 403, message: 'Sign-in is switched off in test mode.' });
}

export { TEST_USER, isTestMode, refuseInTestMode };
