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
import { adminWriteLimiter, publicReadLimiter } from '../middlewares/attachment-limits.js';

/* ***************** CONFIG and CONSTS ********************* */
const technologiesRouter = express.Router();

/* ***************** PUBLIC ROUTES ************************* */
technologiesRouter.get('/', publicReadLimiter, getAllTechnologies);
technologiesRouter.get('/:id', publicReadLimiter, getTechnologyById);

/* ***************** PROTECTED ROUTES ********************** */
technologiesRouter.post('/', adminWriteLimiter, authMiddleware, createTechnology);
technologiesRouter.put('/:id', adminWriteLimiter, authMiddleware, updateTechnologyById);
technologiesRouter.delete('/:id', adminWriteLimiter, authMiddleware, deleteTechnologyById);

export { technologiesRouter };
