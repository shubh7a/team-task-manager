import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';
import { getPaginationParams, formatPaginatedResponse } from '../utils/pagination.js';

// Create project
export const createProject = asyncHandler(async (req, res) => {
  const { title, description, members, priority, dueDate } = req.body;
  
  const project = await Project.create({
    title,
    description,
    admin: req.user.id,
    members: members || [req.user.id],
    priority,
    dueDate,
  });
  
  const populatedProject = await project.populate([
    { path: 'admin', select: 'name email avatar role' },
    { path: 'members', select: 'name email avatar role' },
  ]);
  
  res.status(201).json({
    success: true,
    message: 'Project created successfully',
    project: populatedProject,
  });
});

// Get all projects
export const getProjects = asyncHandler(async (req, res) => {
  const { page, limit, skip } = getPaginationParams(req.query);
  const { search, status, archived } = req.query;
  
  const query = {};
  
  if (req.user.role !== 'admin') {
    query.$or = [
      { admin: req.user.id },
      { members: req.user.id },
    ];
  }
  
  if (search) {
    query.$or = [
      ...(query.$or || []),
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }
  
  if (status) query.status = status;
  if (archived !== undefined) query.archived = archived === 'true';
  
  const projects = await Project.find(query)
    .populate('admin', 'name email avatar role')
    .populate('members', 'name email avatar role')
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });
  
  const total = await Project.countDocuments(query);
  
  res.json({
    success: true,
    ...formatPaginatedResponse(projects, total, page, limit),
  });
});

// Get single project
export const getProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate('admin', 'name email avatar role')
    .populate('members', 'name email avatar role');
  
  if (!project) {
    throw new AppError('Project not found', 404);
  }
  
  res.json({
    success: true,
    project,
  });
});

// Update project
export const updateProject = asyncHandler(async (req, res) => {
  let project = await Project.findById(req.params.id);
  
  if (!project) {
    throw new AppError('Project not found', 404);
  }
  
  // Check authorization
  if (project.admin.toString() !== req.user.id && req.user.role !== 'admin') {
    throw new AppError('Not authorized to update this project', 403);
  }
  
  const { title, description, status, priority, dueDate, members } = req.body;
  
  if (title) project.title = title;
  if (description) project.description = description;
  if (status) project.status = status;
  if (priority) project.priority = priority;
  if (dueDate) project.dueDate = dueDate;
  if (members) project.members = members;
  
  await project.save();
  
  await project.populate([
    { path: 'admin', select: 'name email avatar role' },
    { path: 'members', select: 'name email avatar role' },
  ]);
  
  res.json({
    success: true,
    message: 'Project updated successfully',
    project,
  });
});

// Delete project
export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  
  if (!project) {
    throw new AppError('Project not found', 404);
  }
  
  // Check authorization
  if (project.admin.toString() !== req.user.id && req.user.role !== 'admin') {
    throw new AppError('Not authorized to delete this project', 403);
  }
  
  // Delete all tasks associated with project
  await Task.deleteMany({ project: project._id });
  
  // Delete project
  await Project.findByIdAndDelete(req.params.id);
  
  res.json({
    success: true,
    message: 'Project deleted successfully',
  });
});

// Add member to project
export const addMemberToProject = asyncHandler(async (req, res) => {
  const { memberId } = req.body;
  
  const project = await Project.findById(req.params.id);
  
  if (!project) {
    throw new AppError('Project not found', 404);
  }
  
  // Check authorization
  if (project.admin.toString() !== req.user.id && req.user.role !== 'admin') {
    throw new AppError('Not authorized to add members to this project', 403);
  }
  
  if (project.members.includes(memberId)) {
    throw new AppError('Member already added to project', 400);
  }
  
  project.members.push(memberId);
  await project.save();
  
  await project.populate([
    { path: 'admin', select: 'name email avatar role' },
    { path: 'members', select: 'name email avatar role' },
  ]);
  
  res.json({
    success: true,
    message: 'Member added to project successfully',
    project,
  });
});

// Remove member from project
export const removeMemberFromProject = asyncHandler(async (req, res) => {
  const { memberId } = req.body;
  
  const project = await Project.findById(req.params.id);
  
  if (!project) {
    throw new AppError('Project not found', 404);
  }
  
  // Check authorization
  if (project.admin.toString() !== req.user.id && req.user.role !== 'admin') {
    throw new AppError('Not authorized to remove members from this project', 403);
  }
  
  project.members = project.members.filter(m => m.toString() !== memberId);
  await project.save();
  
  await project.populate([
    { path: 'admin', select: 'name email avatar role' },
    { path: 'members', select: 'name email avatar role' },
  ]);
  
  res.json({
    success: true,
    message: 'Member removed from project successfully',
    project,
  });
});
