import React, { useEffect, useState } from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import { dashboardService } from '../services/api';
import { AlertCircle, TrendingUp, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const COLORS = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b'];

const StatCard = ({ icon: Icon, label, value, color }) => (
  <Card className="p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-neutral-500 text-sm font-medium">{label}</p>
        <p className="text-3xl font-bold text-neutral-900 mt-2">{value}</p>
      </div>
      <div className={`p-3 rounded-lg ${color}`}>
        <Icon size={24} className="text-white" />
      </div>
    </div>
  </Card>
);

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await dashboardService.getStats();
        setStats(response.data.stats);
      } catch (error) {
        console.error('Failed to fetch stats:', error);
        toast.error('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      </MainLayout>
    );
  }

  if (!stats) {
    return (
      <MainLayout>
        <Card className="p-8 text-center">
          <p className="text-neutral-500">Failed to load dashboard</p>
        </Card>
      </MainLayout>
    );
  }

  const taskStatusData = [
    { name: 'Todo', value: stats.tasksByStatus.todo },
    { name: 'In Progress', value: stats.tasksByStatus['in-progress'] },
    { name: 'Review', value: stats.tasksByStatus.review },
    { name: 'Completed', value: stats.tasksByStatus.completed },
  ];

  const taskPriorityData = [
    { name: 'Low', value: stats.tasksByPriority.low },
    { name: 'Medium', value: stats.tasksByPriority.medium },
    { name: 'High', value: stats.tasksByPriority.high },
    { name: 'Critical', value: stats.tasksByPriority.critical },
  ];

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-neutral-900">Dashboard</h1>
          <p className="text-neutral-500 mt-1">Welcome back! Here's your project overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6">
          <StatCard
            icon={AlertCircle}
            label="Total Projects"
            value={stats.totalProjects}
            color="bg-blue-500"
          />
          <StatCard
            icon={TrendingUp}
            label="Active Projects"
            value={stats.activeProjects}
            color="bg-green-500"
          />
          <StatCard
            icon={CheckCircle}
            label="Completed Tasks"
            value={stats.completedTasks}
            color="bg-purple-500"
          />
          <StatCard
            icon={Clock}
            label="Overdue Tasks"
            value={stats.overdueTasks}
            color="bg-red-500"
          />
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Task Status Chart */}
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Tasks by Status</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={taskStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {taskStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          {/* Task Priority Chart */}
          <Card className="p-6">
            <h3 className="text-lg font-bold mb-4">Tasks by Priority</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={taskPriorityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#0ea5e9" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Overdue Tasks */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Overdue Tasks</h3>
          {stats.overdueTasksWithDetails?.length > 0 ? (
            <div className="space-y-3">
              {stats.overdueTasksWithDetails.map((task) => (
                <div key={task._id} className="flex items-center justify-between p-3 bg-neutral-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-neutral-900">{task.title}</p>
                    <p className="text-sm text-neutral-500">{task.project?.title}</p>
                  </div>
                  <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-semibold">
                    Overdue
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500">No overdue tasks</p>
          )}
        </Card>

        {/* Recent Activity */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-4">Recent Activities</h3>
          {stats.recentActivities?.length > 0 ? (
            <div className="space-y-3">
              {stats.recentActivities.slice(0, 5).map((activity, i) => (
                <div key={i} className="flex gap-3 py-2 border-b border-neutral-200 last:border-0">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex-shrink-0"></div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-neutral-900">{activity.action}</p>
                    <p className="text-xs text-neutral-500">
                      {new Date(activity.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500">No recent activities</p>
          )}
        </Card>
      </div>
    </MainLayout>
  );
};

export default DashboardPage;
