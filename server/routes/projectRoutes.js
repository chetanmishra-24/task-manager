import express from 'express';
import {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
} from '../controllers/projectController.js';

import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', protect, getProjects);
router.get('/:id', protect, getProjectById);

router.post(
  '/',
  protect,
  authorize('admin'),
  createProject
);

router.put(
  '/:id',
  protect,
  authorize('admin'),
  updateProject
);

router.delete(
  '/:id',
  protect,
  authorize('admin'),
  deleteProject
);

export default router;
