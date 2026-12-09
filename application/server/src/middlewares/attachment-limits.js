import rateLimit from 'express-rate-limit';

// Files are read from the database, so every request costs a query and up to ten megabytes of bytes. The limits are
// per visitor (the app trusts one proxy hop, see server.js) and far above what a person opening a few files needs.
const message = (text) => ({ status: 429, message: text });

export const attachmentReadLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 120,
    standardHeaders: true,
    legacyHeaders: false,
    message: message('Too many requests. Please try again in a minute.'),
});

// Uploads and deletes are the admin's alone; this only stops a runaway client.
export const attachmentWriteLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 30,
    standardHeaders: true,
    legacyHeaders: false,
    message: message('Too many changes. Please try again in a minute.'),
});

// The admin's ordinary writes (entries, not files): a generous ceiling that only a runaway client reaches.
export const adminWriteLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 300,
    standardHeaders: true,
    legacyHeaders: false,
    message: message('Too many changes. Please try again in a minute.'),
});

// A README badge is loaded by GitHub's image proxy, so one address can stand for many readers. The ceiling is high on
// purpose; it only stops one client from hammering the counter, and the owner route shares it.
export const viewsLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 600,
    standardHeaders: true,
    legacyHeaders: false,
    message: message('Too many requests. Please try again in a minute.'),
});
