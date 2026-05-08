import express from 'express';
import {
  createTask,
  getTasks,
  getTask,
  updateTask,
  updateTaskStatus,
  deleteTask,
  addCommentToTask,
  addSubtask,
  updateSubtaskStatus,
} from '../controllers/taskController.js';
import { authenticate } from '../middleware/auth.js';
import {
  validateCreateTask,
  validateUpdateTask,
  validateUpdateTaskStatus,
  handleValidationErrors,
} from '../validations/validators.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.post('/', validateCreateTask, handleValidationErrors, createTask);
router.get('/', getTasks);
router.get('/:id', getTask);
router.put('/:id', validateUpdateTask, handleValidationErrors, updateTask);
router.patch('/:id/status', validateUpdateTaskStatus, handleValidationErrors, updateTaskStatus);
router.delete('/:id', deleteTask);
router.post('/:id/comments', addCommentToTask);
router.post('/:id/subtasks', addSubtask);
router.patch('/:id/subtasks/status', updateSubtaskStatus);

export default router;
