import React, { useState, useEffect } from 'react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { projectService } from '../services/api';
import { Plus, Search, Folder, Users, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, [search]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await projectService.getProjects({ search, limit: 20 });
      setProjects(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
      toast.error('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      toast.error('Project title is required');
      return;
    }

    try {
      setIsSubmitting(true);
      await projectService.createProject(formData);
      toast.success('Project created successfully');
      setFormData({ title: '', description: '' });
      setShowCreateForm(false);
      fetchProjects();
    } catch (error) {
      console.error('Failed to create project:', error);
      toast.error('Failed to create project');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">Projects</h1>
            <p className="text-neutral-500 mt-1">Manage all your projects</p>
          </div>
          <Button onClick={() => setShowCreateForm(true)}>
            <Plus size={20} />
            New Project
          </Button>
        </div>

        {/* Search */}
        <Input
          placeholder="Search projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          icon={<Search size={16} />}
        />

        {/* Create Form */}
        {showCreateForm && (
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Create New Project</h3>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <Input
                label="Project Title"
                placeholder="e.g., Mobile App Redesign"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
              <Input
                label="Description"
                placeholder="Project description"
                as="textarea"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
              <div className="flex gap-3">
                <Button type="submit" isLoading={isSubmitting}>
                  Create Project
                </Button>
                <Button type="button" variant="secondary" onClick={() => setShowCreateForm(false)}>
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        )}

        {/* Projects Grid */}
        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
          </div>
        ) : projects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link to={`/projects/${project._id}`}>
                  <Card className="p-6 h-full flex flex-col">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg" style={{ backgroundColor: project.color }} />
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        project.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-neutral-100 text-neutral-800'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-neutral-900 mb-2">{project.title}</h3>
                    <p className="text-neutral-500 text-sm mb-4 flex-1">{project.description || 'No description'}</p>
                    <div className="flex items-center gap-4 text-sm text-neutral-500 border-t border-neutral-200 pt-4">
                      <div className="flex items-center gap-1">
                        <Users size={16} />
                        {project.members?.length || 0} members
                      </div>
                      {project.dueDate && (
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          {new Date(project.dueDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <Folder size={48} className="mx-auto text-neutral-300 mb-4" />
            <p className="text-neutral-500">No projects found. Create one to get started!</p>
          </Card>
        )}
      </div>
    </MainLayout>
  );
};

export default ProjectsPage;
