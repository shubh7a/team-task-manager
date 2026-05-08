import Task from '../models/Task.js';
import Project from '../models/Project.js';
import User from '../models/User.js';
import { asyncHandler } from '../middleware/errorHandler.js';
import { isOverdue } from '../utils/helpers.js';

// Get dashboard statistics
export const getDashboardStats = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  
  // Get user's projects
  const userProjects = await Project.find({
    $or: [{ admin: userId }, { members: userId }],
  });
  const projectIds = userProjects.map(p => p._id);
  
  // Get statistics
  const totalProjects = await Project.countDocuments({
    $or: [{ admin: userId }, { members: userId }],
  });
  
  const activeProjects = await Project.countDocuments({
    $and: [
      { $or: [{ admin: userId }, { members: userId }] },
      { status: 'active' },
    ],
  });
  
  const allTasks = await Task.find({ project: { $in: projectIds } });
  
  const completedTasks = allTasks.filter(t => t.status === 'completed').length;
  const pendingTasks = allTasks.filter(t => t.status !== 'completed').length;
  const overdueTasks = allTasks.filter(t => isOverdue(t.dueDate) && t.status !== 'completed').length;
  
  const tasksByStatus = {
    todo: allTasks.filter(t => t.status === 'todo').length,
    'in-progress': allTasks.filter(t => t.status === 'in-progress').length,
    review: allTasks.filter(t => t.status === 'review').length,
    completed: completedTasks,
  };
  
  const tasksByPriority = {
    low: allTasks.filter(t => t.priority === 'low').length,
    medium: allTasks.filter(t => t.priority === 'medium').length,
    high: allTasks.filter(t => t.priority === 'high').length,
    critical: allTasks.filter(t => t.priority === 'critical').length,
  };
  
  // Recent activities
  const recentActivities = allTasks
    .filter(t => t.activityLogs && t.activityLogs.length > 0)
    .flatMap(t => t.activityLogs.map(log => ({ ...log, taskId: t._id, taskTitle: t.title })))
    .sort((a, b) => b.createdAt - a.createdAt)
    .slice(0, 10);
  
  // Get overdue tasks with project info
  const overdueTasksWithDetails = await Task.find({
    project: { $in: projectIds },
    dueDate: { $lt: new Date() },
    status: { $ne: 'completed' },
  })
    .populate('project', 'title')
    .populate('assignedTo', 'name email')
    .limit(5);
  
  res.json({
    success: true,
    stats: {
      totalProjects,
      activeProjects,
      completedTasks,
      pendingTasks,
      overdueTasks,
      totalTasks: allTasks.length,
      tasksByStatus,
      tasksByPriority,
      recentActivities,
      overdueTasksWithDetails,
    },
  });
});

// Get dashboard activity timeline
export const getDashboardActivity = asyncHandler(async (req, res) => {
  const userId = req.user.id;
  const { days = 7 } = req.query;
  
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - parseInt(days));
  
  // Get user's projects
  const userProjects = await Project.find({
    $or: [{ admin: userId }, { members: userId }],
  });
  const projectIds = userProjects.map(p => p._id);
  
  // Get all tasks updated in the period
  const recentTasks = await Task.find({
    project: { $in: projectIds },
    updatedAt: { $gte: startDate },
  })
    .populate('createdBy', 'name email avatar')
    .populate('project', 'title')
    .sort({ updatedAt: -1 })
    .limit(50);
  
  // Get new projects
  const newProjects = await Project.find({
    $or: [{ admin: userId }, { members: userId }],
    createdAt: { $gte: startDate },
  })
    .populate('admin', 'name email avatar')
    .sort({ createdAt: -1 })
    .limit(20);
  
  const timeline = [
    ...recentTasks.map(t => ({
      type: 'task',
      action: 'Task updated',
      title: t.title,
      user: t.createdBy,
      project: t.project,
      timestamp: t.updatedAt,
    })),
    ...newProjects.map(p => ({
      type: 'project',
      action: 'Project created',
      title: p.title,
      user: p.admin,
      timestamp: p.createdAt,
    })),
  ].sort((a, b) => b.timestamp - a.timestamp);
  
  res.json({
    success: true,
    activities: timeline,
  });
});

// Get project analytics
export const getProjectAnalytics = asyncHandler(async (req, res) => {
  const { projectId } = req.params;
  
  const tasks = await Task.find({ project: projectId });
  
  if (tasks.length === 0) {
    return res.json({
      success: true,
      analytics: {
        taskCompletionRate: 0,
        tasksByStatus: { todo: 0, 'in-progress': 0, review: 0, completed: 0 },
        tasksByPriority: { low: 0, medium: 0, high: 0, critical: 0 },
        averageTasksPerDay: 0,
      },
    });
  }
  
  const tasksByStatus = {
    todo: tasks.filter(t => t.status === 'todo').length,
    'in-progress': tasks.filter(t => t.status === 'in-progress').length,
    review: tasks.filter(t => t.status === 'review').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };
  
  const tasksByPriority = {
    low: tasks.filter(t => t.priority === 'low').length,
    medium: tasks.filter(t => t.priority === 'medium').length,
    high: tasks.filter(t => t.priority === 'high').length,
    critical: tasks.filter(t => t.priority === 'critical').length,
  };
  
  const completionRate = (tasksByStatus.completed / tasks.length) * 100;
  
  res.json({
    success: true,
    analytics: {
      taskCompletionRate: Math.round(completionRate),
      tasksByStatus,
      tasksByPriority,
      totalTasks: tasks.length,
    },
  });
});
