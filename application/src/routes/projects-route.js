/* ***************** IMPORT packages *********************** */
import express from 'express';

/* ***************** IMPORT REQUEST-HANDLER **************** */
import {
    getAllProjects,
    getProjectById,
    createNewProject,
    updateProjectById,
    deleteProjectById,
} from '../handlers/projects-handlers.js';

import { authMiddleware } from '../middlewares/authMiddleware.js';
import { adminWriteLimiter } from '../middlewares/attachment-limits.js';

/* ***************** CONFIG and CONSTS ********************* */
const projectsRouter = express.Router();

/* ***************** PUBLIC ROUTES ************************* */
projectsRouter.get('/', getAllProjects);
projectsRouter.get('/:id', getProjectById);

/* ***************** PROTECTED ROUTES ********************** */
projectsRouter.post('/', adminWriteLimiter, authMiddleware, createNewProject);
projectsRouter.put('/:id', adminWriteLimiter, authMiddleware, updateProjectById);
projectsRouter.delete('/:id', adminWriteLimiter, authMiddleware, deleteProjectById);

export { projectsRouter };
