/* ***************** IMPORT packages *********************** */
import express from 'express';

/* ***************** IMPORT REQUEST-HANDLER **************** */
import {
    getAllTechnologies,
    getTechnologyById,
    createTechnology,
    updateTechnologyById,
    deleteTechnologyById,
} from '../handlers/technologies-handlers.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { adminWriteLimiter } from '../middlewares/attachment-limits.js';

/* ***************** CONFIG and CONSTS ********************* */
const technologiesRouter = express.Router();

/* ***************** PUBLIC ROUTES ************************* */
technologiesRouter.get('/', getAllTechnologies);
technologiesRouter.get('/:id', getTechnologyById);

/* ***************** PROTECTED ROUTES ********************** */
technologiesRouter.post('/', adminWriteLimiter, authMiddleware, createTechnology);
technologiesRouter.put('/:id', adminWriteLimiter, authMiddleware, updateTechnologyById);
technologiesRouter.delete('/:id', adminWriteLimiter, authMiddleware, deleteTechnologyById);

export { technologiesRouter };
