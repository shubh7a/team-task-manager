import apiClient from './apiClient';

// Auth Services
export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  logout: () => apiClient.post('/auth/logout'),
  getCurrentUser: () => apiClient.get('/auth/me'),
  updateProfile: (data) => apiClient.put('/auth/profile', data),
  changePassword: (data) => apiClient.post('/auth/change-password', data),
  getAllUsers: () => apiClient.get('/auth/users'),
};

// Project Services
export const projectService = {
  createProject: (data) => apiClient.post('/projects', data),
  getProjects: (params) => apiClient.get('/projects', { params }),
  getProject: (id) => apiClient.get(`/projects/${id}`),
  updateProject: (id, data) => apiClient.put(`/projects/${id}`, data),
  deleteProject: (id) => apiClient.delete(`/projects/${id}`),
  addMember: (id, data) => apiClient.post(`/projects/${id}/members`, data),
  removeMember: (id, data) => apiClient.delete(`/projects/${id}/members`, { data }),
};

// Task Services
export const taskService = {
  createTask: (data) => apiClient.post('/tasks', data),
  getTasks: (params) => apiClient.get('/tasks', { params }),
  getTask: (id) => apiClient.get(`/tasks/${id}`),
  updateTask: (id, data) => apiClient.put(`/tasks/${id}`, data),
  updateTaskStatus: (id, data) => apiClient.patch(`/tasks/${id}/status`, data),
  deleteTask: (id) => apiClient.delete(`/tasks/${id}`),
  addComment: (id, data) => apiClient.post(`/tasks/${id}/comments`, data),
  addSubtask: (id, data) => apiClient.post(`/tasks/${id}/subtasks`, data),
  updateSubtaskStatus: (id, data) => apiClient.patch(`/tasks/${id}/subtasks/status`, data),
};

// Dashboard Services
export const dashboardService = {
  getStats: () => apiClient.get('/dashboard/stats'),
  getActivity: (params) => apiClient.get('/dashboard/activity', { params }),
  getProjectAnalytics: (projectId) => apiClient.get(`/dashboard/project/${projectId}/analytics`),
};
