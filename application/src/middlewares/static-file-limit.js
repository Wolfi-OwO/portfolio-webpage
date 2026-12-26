import rateLimit from 'express-rate-limit';

// security.txt is read from disk on every request. The limit is per visitor (the app trusts one proxy hop, see
// server.js) and far above what a person or a scanner checking the file needs.
export const staticFileLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 60,
    standardHeaders: true,
    legacyHeaders: false,
    message: { status: 429, message: 'Too many requests. Please try again in a minute.' },
});
