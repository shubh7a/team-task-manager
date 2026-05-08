export const formatDate = (date) => {
  if (!date) return null;
  return new Date(date).toISOString();
};

export const isOverdue = (dueDate) => {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date() && true;
};

export const getDateDifference = (date1, date2) => {
  const diffTime = Math.abs(new Date(date2) - new Date(date1));
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

export const calculateProjectProgress = (tasks) => {
  if (!tasks || tasks.length === 0) return 0;
  const completedTasks = tasks.filter((t) => t.status === 'completed').length;
  return Math.round((completedTasks / tasks.length) * 100);
};

export const getPriorityColor = (priority) => {
  const colors = {
    low: '#10b981',
    medium: '#f59e0b',
    high: '#ef4444',
    critical: '#8b5cf6',
  };
  return colors[priority] || '#6b7280';
};

export const getStatusColor = (status) => {
  const colors = {
    'todo': '#6b7280',
    'in-progress': '#3b82f6',
    'review': '#8b5cf6',
    'completed': '#10b981',
  };
  return colors[status] || '#6b7280';
};
