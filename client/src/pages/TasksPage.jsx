import React, { useEffect, useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { taskService } from '../services/api';
import { Plus, Search, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { getPriorityColor, getStatusColor } from '../utils/helpers';
import { motion } from 'framer-motion';

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ status: '', priority: '' });
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    project: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, [search, filters]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const params = {
        search,
        ...filters,
        limit: 50,
      };
      const response = await taskService.getTasks(params);
      setTasks(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error('Task title is required');
      return;
    }

    try {
      setIsSubmitting(true);
      // For now, we'll skip project requirement for demo
      const data = {
        ...formData,
        project: formData.project || '000000000000000000000001',
      };
      await taskService.createTask(data);
      toast.success('Task created successfully');
      setFormData({ title: '', description: '', priority: 'medium', project: '' });
      setShowCreateForm(false);
      fetchTasks();
    } catch (error) {
      console.error('Failed to create task:', error);
      toast.error('Failed to create task');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    
    try {
      await taskService.deleteTask(taskId);
      toast.success('Task deleted successfully');
      fetchTasks();
    } catch (error) {
      console.error('Failed to delete task:', error);
      toast.error('Failed to delete task');
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await taskService.updateTaskStatus(taskId, { status: newStatus });
      toast.success('Task status updated');
      fetchTasks();
    } catch (error) {
      console.error('Failed to update task status:', error);
      toast.error('Failed to update task status');
    }
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">Tasks</h1>
            <p className="text-neutral-500 mt-1">Manage all your tasks</p>
          </div>
          <Button onClick={() => setShowCreateForm(true)}>
            <Plus size={20} />
            New Task
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1"
          />
          <Select
            options={[
              { label: 'All Status', value: '' },
              { label: 'Todo', value: 'todo' },
              { label: 'In Progress', value: 'in-progress' },
              { label: 'Review', value: 'review' },
              { label: 'Completed', value: 'completed' },
            ]}
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          />
          <Select
            options={[
              { label: 'All Priority', value: '' },
              { label: 'Low', value: 'low' },
              { label: 'Medium', value: 'medium' },
              { label: 'High', value: 'high' },
              { label: 'Critical', value: 'critical' },
            ]}
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
          />
        </div>

        {/* Create Form */}
        {showCreateForm && (
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Create New Task</h3>
            <form onSubmit={handleCreateTask} className="space-y-4">
              <Input
                label="Task Title"
                placeholder="e.g., Design homepage"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
              <Input
                label="Description"
                placeholder="Task description"
                as="textarea"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
              <Select
                label="Priority"
                options={[
                  { label: 'Low', value: 'low' },
                  { label: 'Medium', value: 'medium' },
                  { label: 'High', value: 'high' },
                  { label: 'Critical', value: 'critical' },
                ]}
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              />
              <div className="flex gap-3">
                <Button type="submit" isLoading={isSubmitting}>
                  Create Task
                </Button>
                <Button type="button" variant="secondary" onClick={() => setShowCreateForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Tasks List */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
        ) : tasks.length > 0 ? (
          <Card className="p-0 divide-y">
            {tasks.map((task, i) => (
              <motion.div
                key={task._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="p-4 hover:bg-neutral-50 transition"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-neutral-900">{task.title}</h3>
                    <p className="text-sm text-neutral-500 mt-1">{task.description}</p>
                    <div className="flex gap-2 mt-3">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Select
                      options={[
                        { label: 'Todo', value: 'todo' },
                        { label: 'In Progress', value: 'in-progress' },
                        { label: 'Review', value: 'review' },
                        { label: 'Completed', value: 'completed' },
                      ]}
                      value={task.status}
                      onChange={(e) => handleStatusChange(task._id, e.target.value)}
                    />
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDeleteTask(task._id)}
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </Card>
        ) : (
          <Card className="p-8 text-center">
            <p className="text-neutral-500">No tasks found</p>
          </Card>
        )}
      </div>
    </MainLayout>
  );
};

export default TasksPage;
