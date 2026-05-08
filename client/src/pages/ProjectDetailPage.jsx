import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import { projectService, taskService } from '../services/api';
import { Users, Plus, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const ProjectDetailPage = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddMember, setShowAddMember] = useState(false);
  const [memberEmail, setMemberEmail] = useState('');

  useEffect(() => {
    fetchProjectDetails();
  }, [id]);

  const fetchProjectDetails = async () => {
    try {
      setLoading(true);
      const [projectRes, tasksRes] = await Promise.all([
        projectService.getProject(id),
        taskService.getTasks({ project: id }),
      ]);
      setProject(projectRes.data.project);
      setTasks(tasksRes.data.data || []);
    } catch (error) {
      console.error('Failed to fetch project:', error);
      toast.error('Failed to load project');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProject = async () => {
    if (!window.confirm('Are you sure you want to delete this project? This cannot be undone.')) return;
    
    try {
      await projectService.deleteProject(id);
      toast.success('Project deleted successfully');
      window.history.back();
    } catch (error) {
      console.error('Failed to delete project:', error);
      toast.error('Failed to delete project');
    }
  };

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      </MainLayout>
    );
  }

  if (!project) {
    return (
      <MainLayout>
        <Card className="p-8 text-center">
          <p className="text-neutral-500">Project not found</p>
        </Card>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Project Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-neutral-900">{project.title}</h1>
            <p className="text-neutral-500 mt-2">{project.description}</p>
          </div>
          <Button variant="danger" onClick={handleDeleteProject}>
            <Trash2 size={20} />
            Delete
          </Button>
        </div>

        {/* Project Info */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6">
            <p className="text-neutral-500 text-sm">Status</p>
            <p className="text-2xl font-bold mt-2 capitalize">{project.status}</p>
          </Card>
          <Card className="p-6">
            <p className="text-neutral-500 text-sm">Priority</p>
            <p className="text-2xl font-bold mt-2 capitalize">{project.priority}</p>
          </Card>
          <Card className="p-6">
            <p className="text-neutral-500 text-sm">Created</p>
            <p className="text-2xl font-bold mt-2">{new Date(project.createdAt).toLocaleDateString()}</p>
          </Card>
        </div>

        {/* Team Members */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <Users size={20} />
              Team Members ({project.members?.length || 0})
            </h3>
            <Button size="sm" onClick={() => setShowAddMember(!showAddMember)}>
              <Plus size={16} />
              Add Member
            </Button>
          </div>

          {showAddMember && (
            <div className="mb-4 p-4 bg-neutral-50 rounded-lg">
              <Input
                placeholder="member@example.com"
                value={memberEmail}
                onChange={(e) => setMemberEmail(e.target.value)}
              />
              <Button size="sm" className="mt-2">Add</Button>
            </div>
          )}

          <div className="space-y-3">
            {project.members?.map((member) => (
              <div key={member._id} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                <div>
                  <p className="font-semibold">{member.name}</p>
                  <p className="text-sm text-neutral-500">{member.email}</p>
                </div>
                <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded">
                  {member.role}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Project Tasks */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Project Tasks</h3>
          {tasks.length > 0 ? (
            <div className="space-y-3">
              {tasks.map((task) => (
                <div key={task._id} className="p-3 bg-neutral-50 rounded-lg">
                  <p className="font-semibold">{task.title}</p>
                  <div className="flex gap-2 mt-2">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      task.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {task.status}
                    </span>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      task.priority === 'critical' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500">No tasks in this project</p>
          )}
        </Card>
      </div>
    </MainLayout>
  );
};

export default ProjectDetailPage;
