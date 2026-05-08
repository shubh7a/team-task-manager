import Task from '../models/Task.js';
import Project from '../models/Project.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { getPaginationParams, formatPaginatedResponse } from '../utils/pagination.js';
import { isOverdue } from '../utils/helpers.js';

// Create task
export const createTask = asyncHandler(async (req, res) => {
  const { title, description, project, priority, status, dueDate, assignedTo } = req.body;
  
  // Check if project exists and user is member
  const projectDoc = await Project.findById(project);
  if (!projectDoc) {
    throw new AppError('Project not found', 404);
  }
  
  const task = await Task.create({
    title,
    description,
    project,
    priority,
    status,
    dueDate,
    assignedTo: assignedTo || [],
    createdBy: req.user.id,
  });
  
  const populatedTask = await task.populate([
    { path: 'assignedTo', select: 'name email avatar' },
    { path: 'createdBy', select: 'name email avatar' },
    { path: 'comments.author', select: 'name email avatar' },
  ]);
  
  res.status(201).json({
    success: true,
    message: 'Task created successfully',
    task: populatedTask,
  });
});

// Get all tasks
export const getTasks = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPaginationParams(req.query);
  const { search, status, priority, project, assignedTo } = req.query;
  
  const query = {};
  
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }
  
  if (status) query.status = status;
  if (priority) query.priority = priority;
  if (project) query.project = project;
  if (assignedTo) query.assignedTo = assignedTo;
  
  const tasks = await Task.find(query)
    .populate('assignedTo', 'name email avatar')
    .populate('createdBy', 'name email avatar')
    .populate('project', 'title')
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });
  
  const total = await Task.countDocuments(query);
  
  res.json({
    success: true,
    ...formatPaginatedResponse(
      tasks.map(task => ({
        ...task.toObject(),
        isOverdue: isOverdue(task.dueDate) && task.status !== 'completed',
      })),
      total,
      page,
      limit
    ),
  });
});

// Get single task
export const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id)
    .populate('assignedTo', 'name email avatar')
    .populate('createdBy', 'name email avatar')
    .populate('project', 'title')
    .populate('comments.author', 'name email avatar');
  
  if (!task) {
    throw new AppError('Task not found', 404);
  }
  
  res.json({
    success: true,
    task: {
      ...task.toObject(),
      isOverdue: isOverdue(task.dueDate) && task.status !== 'completed',
    },
  });
});

// Update task
export const updateTask = asyncHandler(async (req, res) => {
  let task = await Task.findById(req.params.id);
  
  if (!task) {
    throw new AppError('Task not found', 404);
  }
  
  const { title, description, status, priority, dueDate, assignedTo } = req.body;
  
  if (title) task.title = title;
  if (description) task.description = description;
  if (status) task.status = status;
  if (priority) task.priority = priority;
  if (dueDate) task.dueDate = dueDate;
  if (assignedTo) task.assignedTo = assignedTo;
  
  // Add activity log
  task.activityLogs.push({
    user: req.user.id,
    action: 'Task updated',
    changes: req.body,
  });
  
  await task.save();
  
  await task.populate([
    { path: 'assignedTo', select: 'name email avatar' },
    { path: 'createdBy', select: 'name email avatar' },
    { path: 'comments.author', select: 'name email avatar' },
  ]);
  
  res.json({
    success: true,
    message: 'Task updated successfully',
    task: {
      ...task.toObject(),
      isOverdue: isOverdue(task.dueDate) && task.status !== 'completed',
    },
  });
});

// Update task status
export const updateTaskStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  
  let task = await Task.findById(req.params.id);
  
  if (!task) {
    throw new AppError('Task not found', 404);
  }
  
  task.status = status;
  
  // Add activity log
  task.activityLogs.push({
    user: req.user.id,
    action: `Status changed to ${status}`,
  });
  
  await task.save();
  
  await task.populate([
    { path: 'assignedTo', select: 'name email avatar' },
    { path: 'createdBy', select: 'name email avatar' },
  ]);
  
  res.json({
    success: true,
    message: 'Task status updated successfully',
    task,
  });
});

// Delete task
export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);
  
  if (!task) {
    throw new AppError('Task not found', 404);
  }
  
  await Task.findByIdAndDelete(req.params.id);
  
  res.json({
    success: true,
    message: 'Task deleted successfully',
  });
});

// Add comment to task
export const addCommentToTask = asyncHandler(async (req, res) => {
  const { content } = req.body;
  
  const task = await Task.findById(req.params.id);
  
  if (!task) {
    throw new AppError('Task not found', 404);
  }
  
  task.comments.push({
    author: req.user.id,
    content,
  });
  
  await task.save();
  
  await task.populate('comments.author', 'name email avatar');
  
  res.json({
    success: true,
    message: 'Comment added successfully',
    task,
  });
});

// Add subtask
export const addSubtask = asyncHandler(async (req, res) => {
  const { title, assignedTo, dueDate } = req.body;
  
  const task = await Task.findById(req.params.id);
  
  if (!task) {
    throw new AppError('Task not found', 404);
  }
  
  task.subtasks.push({
    title,
    assignedTo,
    dueDate,
  });
  
  await task.save();
  
  await task.populate('subtasks.assignedTo', 'name email avatar');
  
  res.json({
    success: true,
    message: 'Subtask added successfully',
    task,
  });
});

// Update subtask status
export const updateSubtaskStatus = asyncHandler(async (req, res) => {
  const { subtaskId, completed } = req.body;
  
  const task = await Task.findById(req.params.id);
  
  if (!task) {
    throw new AppError('Task not found', 404);
  }
  
  const subtask = task.subtasks.id(subtaskId);
  if (!subtask) {
    throw new AppError('Subtask not found', 404);
  }
  
  subtask.completed = completed;
  await task.save();
  
  res.json({
    success: true,
    message: 'Subtask updated successfully',
    task,
  });
});
