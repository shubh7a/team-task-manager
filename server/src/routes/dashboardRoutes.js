import express from 'express';
import {
  getDashboardStats,
  getDashboardActivity,
  getProjectAnalytics,
} from '../controllers/dashboardController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

router.get('/stats', getDashboardStats);
router.get('/activity', getDashboardActivity);
router.get('/project/:projectId/analytics', getProjectAnalytics);

export default router;
