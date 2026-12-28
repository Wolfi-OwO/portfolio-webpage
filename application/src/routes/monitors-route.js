/* ***************** IMPORT packages *********************** */
import express from 'express';

/* ***************** IMPORT REQUEST-HANDLER **************** */
import {
    getAllMonitors,
    createMonitor,
    updateMonitorById,
    deleteMonitorById,
} from '../handlers/monitors-handlers.js';

import { authMiddleware } from '../middlewares/authMiddleware.js';
import { adminWriteLimiter } from '../middlewares/attachment-limits.js';

/* ***************** CONFIG and CONSTS ********************* */
const monitorsRouter = express.Router();

/* ***************** PROTECTED ROUTES ********************** */
// Admin-only raw monitor documents (containerApp resourceGroup/name). No client
// read path uses it, and it had no rate limit while public.
monitorsRouter.get('/', adminWriteLimiter, authMiddleware, getAllMonitors);
monitorsRouter.post('/', adminWriteLimiter, authMiddleware, createMonitor);
monitorsRouter.put('/:id', adminWriteLimiter, authMiddleware, updateMonitorById);
monitorsRouter.delete('/:id', adminWriteLimiter, authMiddleware, deleteMonitorById);

export { monitorsRouter };
