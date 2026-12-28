/* ***************** IMPORT packages *********************** */
import express from 'express';

/* ***************** IMPORT REQUEST-HANDLER **************** */
import {
    getAllServices,
    getServiceById,
    createNewService,
    updateServiceById,
    deleteServiceById,
} from '../handlers/services-handlers.js';

import { authMiddleware } from '../middlewares/authMiddleware.js';
import { optionalAuth } from '../middlewares/optionalAuth.js';
import { adminWriteLimiter, publicReadLimiter } from '../middlewares/attachment-limits.js';

/* ***************** CONFIG and CONSTS ********************* */
const servicesRouter = express.Router();

/* ***************** PUBLIC ROUTES ************************* */
servicesRouter.get('/', publicReadLimiter, optionalAuth, getAllServices);
servicesRouter.get('/:id', publicReadLimiter, optionalAuth, getServiceById);

/* ***************** PROTECTED ROUTES ********************** */
servicesRouter.post('/', adminWriteLimiter, authMiddleware, createNewService);
servicesRouter.put('/:id', adminWriteLimiter, authMiddleware, updateServiceById);
servicesRouter.delete('/:id', adminWriteLimiter, authMiddleware, deleteServiceById);

export { servicesRouter };
