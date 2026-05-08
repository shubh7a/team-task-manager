import express from 'express';
import {
  createProject,
  getProjects,
  getProject,
  updateProject,
  deleteProject,
  addMemberToProject,
  removeMemberFromProject,
} from '../controllers/projectController.js';
import { authenticate, authorize } from '../middleware/auth.js';
import {
  validateCreateProject,
  validateUpdateProject,
  handleValidationErrors,
} from '../validations/validators.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.post('/', validateCreateProject, handleValidationErrors, createProject);
router.get('/', getProjects);
router.get('/:id', getProject);
router.put('/:id', validateUpdateProject, handleValidationErrors, updateProject);
router.delete('/:id', deleteProject);
router.post('/:id/members', addMemberToProject);
router.delete('/:id/members', removeMemberFromProject);

export default router;
