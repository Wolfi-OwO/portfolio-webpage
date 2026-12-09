/* ***************** IMPORT packages *********************** */
import crypto from 'node:crypto';
import { ViewCounterModel } from '../models/view-counter.js';
import { NotFound, Unauthorized } from '../middlewares/error-handlers.js';

/* ***************** CONFIG and CONSTS ********************* */
const OWNER_KEY = '__owner';
const DEFAULT_PAUSE_MINUTES = 120;
const MAX_PAUSE_MINUTES = 24 * 60;

/**
 * Only these names get a counter. Without a list anyone could create rows by
 * requesting /api/views/anything.svg, and push their own number into a README.
 */
const REPOS = new Set([
    'alpinfex',
    'burrow',
    'cli-image-upscaler',
    'dev-utilities',
    'hypr-desktop',
    'lattice',
    'learnsphere',
    'metrion',
    'ml-visualizer',
    'network-visualizer',
    'nutrilens',
    'pandoc-documentation-creator',
    'pandoc-presentation-creator',
    'portfolio-webpage',
    'weather-cli',
    'Wolfi-OwO',
    'woofi-developments',
]);

/**
 * A flat two-part badge. Text width is estimated at 6.5 px per character plus
 * padding: close enough for digits and a short label, and it avoids shipping a
 * font-metrics library for one image.
 *
 * @param {string} label
 * @param {number} count
 * @returns {string} the SVG document
 */
function badgeSvg(label, count) {
    label = label.replace(/[^A-Za-z0-9 ]/g, '').slice(0, 20) || 'views';
    const value = count.toLocaleString('en-US');
    const lw = Math.round(label.length * 6.5 + 14);
    const vw = Math.round(value.length * 6.5 + 14);
    const w = lw + vw;
    return (
        `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="20" role="img" aria-label="${label}: ${value}">` +
        `<title>${label}: ${value}</title>` +
        `<clipPath id="r"><rect width="${w}" height="20" rx="3"/></clipPath>` +
        `<g clip-path="url(#r)"><rect width="${lw}" height="20" fill="#555"/>` +
        `<rect x="${lw}" width="${vw}" height="20" fill="#2f6f9f"/></g>` +
        `<g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,DejaVu Sans,sans-serif" font-size="11">` +
        `<text x="${lw / 2}" y="14">${label}</text><text x="${lw + vw / 2}" y="14">${value}</text></g></svg>`
    );
}

/* ***************** DECLARE handlers *********************** */

/**
 * Counts one view and answers with the badge. No-store on purpose: a cached
 * image would show a stale number and, worse, hide views from the counter.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function countView(req, res, next) {
    try {
        const { repo } = req.params;
        if (!REPOS.has(repo)) return next(new NotFound('No counter for this name.'));

        const owner = await ViewCounterModel.findOne({ key: OWNER_KEY }).lean();
        const paused = owner?.pausedUntil && owner.pausedUntil > new Date();
        // HEAD is how some tools check that the image exists; it is not a view.
        // `?peek=1` shows the number without adding to it: the profile README lists every
        // project with its repo's count, and a profile visit is not a visit to the repo.
        const peek = req.query.peek === '1';
        const counts = req.method === 'GET' && !paused && !peek;

        const doc = counts
            ? await ViewCounterModel.findOneAndUpdate(
                  { key: repo },
                  { $inc: { count: 1 } },
                  { upsert: true, returnDocument: 'after' },
              ).lean()
            : await ViewCounterModel.findOne({ key: repo }).lean();

        res.set({
            'Content-Type': 'image/svg+xml; charset=utf-8',
            'Cache-Control': 'no-cache, no-store, must-revalidate, max-age=0',
            Pragma: 'no-cache',
            Expires: '0',
        });
        res.send(badgeSvg(String(req.query.label ?? 'views'), doc?.count ?? 0));
    } catch (error) {
        next(error);
    }
}

/**
 * Pauses (or resumes) counting while the owner browses their own repos.
 * `?key=…&minutes=N`; `minutes=0` resumes at once. The route does not exist
 * until VIEWS_OWNER_KEY is set, so a fresh deployment cannot be paused by guessing.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 * @param {import('express').NextFunction} next
 */
async function pauseCounting(req, res, next) {
    try {
        const expected = process.env.VIEWS_OWNER_KEY;
        if (!expected) return next(new NotFound('Not found.'));

        const given = Buffer.from(String(req.query.key ?? ''));
        const want = Buffer.from(expected);
        if (given.length !== want.length || !crypto.timingSafeEqual(given, want)) {
            return next(new Unauthorized('Wrong key.'));
        }

        const asked = Number.parseInt(String(req.query.minutes ?? DEFAULT_PAUSE_MINUTES), 10);
        const minutes = Number.isFinite(asked)
            ? Math.min(Math.max(asked, 0), MAX_PAUSE_MINUTES)
            : DEFAULT_PAUSE_MINUTES;
        const pausedUntil = minutes === 0 ? null : new Date(Date.now() + minutes * 60_000);

        await ViewCounterModel.updateOne(
            { key: OWNER_KEY },
            { $set: { pausedUntil } },
            { upsert: true },
        );

        res.set('Cache-Control', 'no-store');
        res.json({ paused: minutes > 0, minutes, pausedUntil });
    } catch (error) {
        next(error);
    }
}

export { countView, pauseCounting, badgeSvg, REPOS };
