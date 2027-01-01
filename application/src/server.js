'use strict';

const __dirname = import.meta.dirname;
// server.js lives at src/, but the built client lives at ../client
// (a sibling of server/ under application/) — not a sibling of src/ itself.
const CLIENT_DIST = path.join(__dirname, '..', 'client', 'dist');

/* ***************** IMPORT packages *********************** */
import express from 'express';
import helmet from 'helmet';
import { createServer } from 'http';
import path from 'path';
import { readFile } from 'fs/promises';

/* ***************** IMPORT LIBS *************************** */
import { logger } from './utils/logger.js';
import { setupHealthChecks } from './utils/health-checks.js';
import { dropCurrentDatabase, setupDatabaseConnection } from './database/database.js';
import { backfillTranslations } from './utils/backfill-translations.js';
import { startStatusWarmer } from './handlers/status-handlers.js';
import { seedThesisAttachment } from './utils/seed-thesis-attachment.js';

/* ***************** IMPORT ROUTES **************** */
import { projectsRouter } from './routes/projects-route.js';
import { servicesRouter } from './routes/services-route.js';
import { availabilityRouter } from './routes/availability-route.js';
import { attachmentRouter } from './routes/attachment-route.js';
import { activityRouter } from './routes/activity-route.js';
import { technologiesRouter } from './routes/technologies-route.js';
import { authRouter } from './routes/auth-route.js';
import { infoRouter } from './routes/info-route.js';
import { monitorsRouter } from './routes/monitors-route.js';
import { statusRouter } from './routes/status-route.js';
import { secretRouter } from './routes/secret-route.js';
import { contactRouter } from './routes/contact-route.js';
import { errorHandler, NotFound } from './middlewares/error-handlers.js';
import { publicCache } from './middlewares/cache.js';
import { staticFileLimiter } from './middlewares/static-file-limit.js';
import { apiRootLinks } from './utils/hateoas.js';
import { KNOWN_CLIENT_ROUTES } from './client-routes.js';
import { isShowcaseExample } from './seo/showcase.js';
import { servePublicPage } from './seo/serve.js';
import { isStatusHost, renderStatusPage, statusRobots, statusSitemap } from './seo/status-host.js';

/* ***************** CONFIG and CONSTS ********************* */
/* Take configuration from environment variables or use hardcoded default value */
const HOSTNAME = process.env.BINDADDRESS || '0.0.0.0';
const PORT = process.env.PORT || 8080;
const MONGODB_CONNECTION_STRING =
    process.env.MONGODB_CONNECTION_STRING || 'mongodb://127.0.0.1/portfolio-app';
const MONGODB_RECREATE = process.env.MONGODB_RECREATE === 'true';

/* ***************** START UP ******************************* */
logger.info('Backend - Starting configuration...');

const REQUIRED_ENV_VARS = ['JWT_SECRET', 'ADMIN_USER', 'ADMIN_PASSWORD_HASH'];
const missingEnvVars = REQUIRED_ENV_VARS.filter((name) => !process.env[name]);
if (missingEnvVars.length > 0) {
    logger.error(
        `Backend - Missing required environment variable(s): ${missingEnvVars.join(', ')}`,
    );
    process.exit(1);
}

// This literal is the throwaway secret from tests/helpers/env-setup.js:9 and
// signs a checked-in admin token valid until 2036 (tests/tokens.js). There is
// no legitimate production use, so any deployed instance setting it is
// treated as instantly compromised and refused at boot. Scoped to
// NODE_ENV === 'production' (same convention as error-handlers.js) rather
// than unconditional: env-setup.js defaults JWT_SECRET to exactly this
// literal for the mocha suite, and every *.test.js imports this file
// directly (e.g. tests/api-404.test.js), so an unconditional check killed
// every test run before a single one executed — measured by actually
// running `mocha tests/api-404.test.js`, not assumed.
if (
    process.env.NODE_ENV === 'production' &&
    process.env.JWT_SECRET === 'test-jwt-secret-do-not-use-in-production'
) {
    logger.error('Backend - JWT_SECRET is set to the test-only value; refusing to start.');
    process.exit(1);
}

if (process.env.NODE_ENV === 'production' && process.env.TEST_MODE === 'true') {
    logger.error(
        'Backend - TEST_MODE=true is not allowed in production: it switches sign-in off; refusing to start.',
    );
    process.exit(1);
}

const app = express();

// Exactly one proxy hop sits in front of this app: Caddy (portfolio-caddy-1 ->
// web over the docker network edge-net; no host port maps to :8080). Its
// reverse_proxy has no trusted_proxies and no header_up override (checked in
// /opt/portfolio/Caddyfile), so it discards any client-supplied X-Forwarded-For
// and sets the real peer address. With 1, req.ip is that visitor address, so
// the express-rate-limit instances (status, login, secret) bucket per visitor
// instead of putting everyone in the Caddy container's bucket. The address
// lives only in the limiters' in-memory store: no disk, and Caddy's log filter
// deletes remote_ip. A numeric hop count is the strict form express-rate-limit
// accepts without its permissive-trust-proxy warning.
app.set('trust proxy', 1);

// Canonical host: the apex is registered as a custom domain on the container app
// and serves the same content as `www`, so without this every URL is reachable
// twice and Google reports duplicate pages. Redirect before anything else runs
// so static assets and API routes are covered too, and keep the path + query
// intact so deep links survive. `status.` is a separate entry point — untouched.
app.use((req, res, next) => {
    if (req.hostname.toLowerCase() === 'woofi-developments.at') {
        // An absolute-form request target must not be glued onto the host name.
        const target = req.originalUrl.startsWith('/') ? req.originalUrl : '/';
        return res.redirect(301, `https://www.woofi-developments.at${target}`);
    }
    next();
});

// Content-Security-Policy, Strict-Transport-Security, Referrer-Policy,
// X-Frame-Options and X-Content-Type-Options are turned off here on purpose:
// Caddy (the only reverse proxy in front of this app, infrastructure/Caddyfile)
// already sets each of them per-hostname, tuned to what the SPA actually
// needs. Measured with `curl -sI https://www.woofi-developments.at/`: every
// one of those five headers came back TWICE -- Caddy's value and helmet's
// default -- and a browser silently resolves two conflicting headers to
// whichever is stricter, which is not the same thing as either header
// alone and nobody notices until something is inexplicably blocked. One
// owner (the edge, since it is the one place that also serves the 502/503/
// 504/404/500 error pages and therefore must set these regardless of
// whether the app is even running) beats two. Helmet still sets everything
// it doesn't overlap with Caddy on (COOP, CORP, Origin-Agent-Cluster,
// X-DNS-Prefetch-Control, X-Download-Options, X-Permitted-Cross-Domain-
// Policies, X-XSS-Protection) as defense in depth.
app.use(
    helmet({
        contentSecurityPolicy: false,
        strictTransportSecurity: false,
        referrerPolicy: false,
        xFrameOptions: false,
        xContentTypeOptions: false,
    }),
);
app.use(
    express.json({
        type: ['application/json', 'application/merge-patch+json'],
    }),
);

// Ahead of express.static, which would answer with the www files.
app.get('/sitemap.xml', (req, res, next) => {
    if (!isStatusHost(req)) return next();
    res.type('application/xml').send(statusSitemap());
});
app.get('/robots.txt', (req, res, next) => {
    if (!isStatusHost(req)) return next();
    res.type('text/plain').send(statusRobots());
});

// use build folder of vite as static directory
// `index: false` — the SPA fallback below picks index.html vs status.html by
// hostname, so static must not shortcut `/` to index.html on its own.
const ASSETS_DIST = path.join(CLIENT_DIST, 'assets') + path.sep;
app.use(
    express.static(CLIENT_DIST, {
        index: false,
        // public/blog and public/showcase hold images. Without this, /blog and /showcase answer 301 to a
        // trailing slash, which is not the canonical address of the page.
        redirect: false,
        setHeaders: (res, filePath) => {
            // Vite content-hashes every filename under assets/ (e.g.
            // src-iZnCNtKj.js), so a changed file is always a NEW url — the
            // old filename can never point at different content. Safe to
            // cache for a year as immutable. Everything else (index.html,
            // status.html, favicon.svg, ...) must keep revalidating, or a
            // visitor keeps referencing dead hashes after a deploy.
            if (filePath.startsWith(ASSETS_DIST)) {
                res.set('Cache-Control', 'public, max-age=31536000, immutable');
            }
        },
    }),
);

// RFC 9116. express.static skips dot-directories, so this one file is served by hand.
app.get('/.well-known/security.txt', staticFileLimiter, (_req, res, next) => {
    res.type('text/plain').sendFile(
        path.join(CLIENT_DIST, '.well-known', 'security.txt'),
        { dotfiles: 'allow' },
        (error) => {
            if (error) next();
        },
    );
});

// setup routes
// Public read-only data: see middlewares/cache.js for why and for what is left out.
app.use(
    ['/api/info/', '/api/projects/', '/api/services/', '/api/availability/', '/api/technologies/'],
    publicCache(60, 600),
);
// Pages that must never appear in a search index. The header is the reliable half: it reaches the crawler on
// the HTML response itself, and unlike a robots.txt Disallow it does not publish the path to anyone reading
// /robots.txt (so /secret is deliberately NOT listed there or in the sitemap). A Disallow would also stop Google
// from fetching the page, which is the only way it ever sees a noindex.
const PRIVATE_PATH = /^\/(de\/)?(secret|admin)(\/|$)/i;
app.use((req, res, next) => {
    if (PRIVATE_PATH.test(req.path) || req.path.startsWith('/api/')) {
        res.set('X-Robots-Tag', 'noindex, nofollow, noarchive');
    } else if (isShowcaseExample(req.path)) {
        // The example businesses are invented, so they must not turn up as search results. Their overview page may.
        res.set('X-Robots-Tag', 'noindex');
    }
    next();
});

app.use('/api/activity/', publicCache(300, 3600));
app.use('/auth/', authRouter);
app.use('/api/info/', infoRouter);
app.use('/api/projects/', projectsRouter);
app.use('/api/services/', servicesRouter);
app.use('/api/availability/', availabilityRouter);
app.use('/api/attachments/', attachmentRouter);
app.use('/api/activity/', activityRouter);
app.use('/api/technologies/', technologiesRouter);
app.use('/api/monitors/', monitorsRouter);
app.use('/api/status/', statusRouter);
app.use('/api/secret/', secretRouter);
app.use('/api/contact/', contactRouter);

// The hypermedia discovery root: a client following links never has to know
// any other /api/* path up front, only this one.
app.get('/api', (_req, res) => {
    res.json({
        name: 'Portfolio Webpage API',
        version: process.env.APP_VERSION || 'dev',
        _links: apiRootLinks(),
    });
});

// Every /api/ router above only handles the sub-paths it defines; a request
// under /api/ that none of them match used to fall through all the way to
// Express's own built-in 404, which renders as `text/html` (confirmed:
// `curl -s .../api/gibt-es-nicht` came back `content-type: text/html`) --
// wrong for a JSON API and, since Caddy's edge error pages now intercept
// HTML 404s for real navigations, it would otherwise make a plain API 404
// double as an HTML page too. Scoped to `/api` only, ahead of the SPA
// catch-all below, so it never touches an actual client route.
app.use('/api', (req, _res, next) => {
    next(new NotFound(`Cannot ${req.method} ${req.originalUrl}`));
});

// Mirrors the paths defined in client/src/routes.jsx. The catch-all below
// always used to answer 200, even for a path no route matches -- client-side
// routing still rendered the right ErrorPage (React Router does its own
// matching independent of the HTTP status), but curl/crawlers/monitoring
// saw "this page exists" for something that provably doesn't. Keep in sync
// if a route is added or removed there.
// SPA fallback (support direct navigation to client routes like /projects).
// The `status.` subdomain gets its own standalone bundle instead of the main
// app's, and has no client router at all (status-main.jsx renders a single
// page unconditionally) -- it never had per-path 404 handling, and adding
// one is out of scope here, so its 200-for-everything behaviour is unchanged.
app.get(/^(?!\/api).*/, async (req, res) => {
    if (isStatusHost(req)) {
        try {
            const template = await readFile(path.join(CLIENT_DIST, 'status.html'), 'utf8');
            res.set('Cache-Control', 'no-cache');
            return res.type('html').send(renderStatusPage(template, req.path));
        } catch (_error) {
            return res.sendFile(path.join(CLIENT_DIST, 'status.html'));
        }
    }
    if (await servePublicPage(req, res, CLIENT_DIST)) return;
    const knownPath = KNOWN_CLIENT_ROUTES.has(req.path);
    res.status(knownPath ? 200 : 404).sendFile(path.join(CLIENT_DIST, 'index.html'));
});

// setup error handling middleware
app.use(errorHandler);

// create HTTP server
logger.info('Backend - Starting up ...');
const httpServer = createServer(app);

// setup health check endpoints on server
setupHealthChecks(httpServer);

// setup database connection
setupDatabaseConnection(MONGODB_CONNECTION_STRING, MONGODB_RECREATE)
    .then(backfillTranslations)
    .then(seedThesisAttachment)
    .then(() => {
        if (process.env.STATUS_WARMER !== 'off') startStatusWarmer();
    });
httpServer.dropCurrentDatabase = dropCurrentDatabase;

// Monitor checks are performed entirely by the separate monitor-checker Azure
// Function (every ~60s, 24/7); this service only reads the samples it writes to
// serve the status page — see GET /api/status/ → getStatusReport.

// start listening to HTTP requests
httpServer.listen(PORT, HOSTNAME, () => {
    logger.info(`Backend - Running on port ${PORT}...`);
});

export default httpServer;
