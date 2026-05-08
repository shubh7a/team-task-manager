import React from 'react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import { Bell } from 'lucide-react';

const NotificationsPage = () => {
  const notifications = [
    {
      id: 1,
      type: 'task-assigned',
      title: 'You were assigned a task',
      message: 'Design Homepage - Mockups needed',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: false,
    },
    {
      id: 2,
      type: 'project-added',
      title: 'Added to project',
      message: 'You were added to Mobile App Redesign',
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      read: false,
    },
    {
      id: 3,
      type: 'deadline-alert',
      title: 'Deadline approaching',
      message: 'Homepage mockups due in 2 days',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      read: true,
    },
  ];

  return (
    <MainLayout>
      <div className="max-w-2xl space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 flex items-center gap-2">
            <Bell size={32} />
            Notifications
          </h1>
          <p className="text-neutral-500 mt-1">Stay updated with team activities</p>
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {notifications.length > 0 ? (
            notifications.map((notif) => (
              <Card
                key={notif.id}
                className={`p-4 border-l-4 ${notif.read ? 'border-l-neutral-300' : 'border-l-primary-500'}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    notif.read ? 'bg-neutral-100' : 'bg-primary-100'
                  }`}>
                    <Bell size={20} className={notif.read ? 'text-neutral-500' : 'text-primary-500'} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-neutral-900">{notif.title}</h3>
                    <p className="text-neutral-600 text-sm mt-1">{notif.message}</p>
                    <p className="text-neutral-400 text-xs mt-2">
                      {notif.timestamp.toLocaleDateString()} at {notif.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                  {!notif.read && (
                    <div className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0 mt-2"></div>
                  )}
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-8 text-center">
              <p className="text-neutral-500">No notifications</p>
            </Card>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default NotificationsPage;
