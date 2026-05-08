import express from 'express';
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} from '../controllers/taskController.js';

import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', protect, getTasks);
router.post('/', protect, authorize('admin'), createTask);
router.put('/:id', protect, updateTask); // Users might update status
router.delete('/:id', protect, authorize('admin'), deleteTask);

export default router;
