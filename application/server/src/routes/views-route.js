/* ***************** IMPORT packages *********************** */
import express from 'express';

/* ***************** IMPORT REQUEST-HANDLER **************** */
import { countView, pauseCounting } from '../handlers/views-handlers.js';

/* ***************** CONFIG and CONSTS ********************* */
const viewsRouter = express.Router();

/* ***************** PUBLIC ROUTES ************************* */
// Registered first so "owner" is never read as a repository name.
viewsRouter.get('/owner', pauseCounting);
viewsRouter.get('/:repo.svg', countView);

export { viewsRouter };
