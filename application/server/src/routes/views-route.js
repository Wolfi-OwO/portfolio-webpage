/* ***************** IMPORT packages *********************** */
import express from 'express';

/* ***************** IMPORT REQUEST-HANDLER **************** */
import { countView, pauseCounting } from '../handlers/views-handlers.js';
import { viewsLimiter } from '../middlewares/attachment-limits.js';

/* ***************** CONFIG and CONSTS ********************* */
const viewsRouter = express.Router();

/* ***************** PUBLIC ROUTES ************************* */
// Registered first so "owner" is never read as a repository name.
viewsRouter.get('/owner', viewsLimiter, pauseCounting);
viewsRouter.get('/:repo.svg', viewsLimiter, countView);

export { viewsRouter };
