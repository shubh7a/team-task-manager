import React from 'react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import { LayoutGrid } from 'lucide-react';

const KanbanPage = () => {
  const columns = ['todo', 'in-progress', 'review', 'completed'];
  const tasks = {
    todo: [
      { id: 1, title: 'Design homepage mockups', priority: 'high' },
      { id: 2, title: 'Create user flow diagram', priority: 'medium' },
    ],
    'in-progress': [
      { id: 3, title: 'Develop dashboard', priority: 'high' },
    ],
    review: [
      { id: 4, title: 'API integration', priority: 'medium' },
    ],
    completed: [
      { id: 5, title: 'Project setup', priority: 'low' },
      { id: 6, title: 'Database design', priority: 'medium' },
    ],
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'critical':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 flex items-center gap-2">
            <LayoutGrid size={32} />
            Kanban Board
          </h1>
          <p className="text-neutral-500 mt-1">Drag and drop tasks to update their status</p>
        </div>

        {/* Kanban Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-96">
          {columns.map((column) => (
            <Card key={column} className="p-4 flex flex-col">
              <h3 className="font-bold text-neutral-900 mb-4 capitalize">{column.replace('-', ' ')}</h3>
              <div className="space-y-3 flex-1">
                {tasks[column]?.map((task) => (
                  <Card key={task.id} className="p-3 bg-neutral-50 cursor-grab hover:shadow-md transition">
                    <p className="text-sm font-semibold text-neutral-900">{task.title}</p>
                    <div className="mt-2">
                      <span className={`inline-block text-xs font-semibold px-2 py-1 rounded ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                    </div>
                  </Card>
                ))}
                <div className="p-3 border-2 border-dashed border-neutral-300 rounded-lg text-center text-neutral-500 text-sm">
                  + Add Task
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default KanbanPage;
