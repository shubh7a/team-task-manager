import React from 'react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/ui/Card';
import { Calendar } from 'lucide-react';

const CalendarPage = () => {
  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 flex items-center gap-2">
            <Calendar size={32} />
            Calendar
          </h1>
          <p className="text-neutral-500 mt-1">View your tasks and deadlines</p>
        </div>

        {/* Calendar Placeholder */}
        <Card className="p-12 text-center">
          <Calendar size={64} className="mx-auto text-neutral-300 mb-4" />
          <h3 className="text-xl font-bold text-neutral-900 mb-2">Calendar View</h3>
          <p className="text-neutral-500">
            Calendar integration will display all your tasks and deadlines in a visual calendar format.
          </p>
        </Card>
      </div>
    </MainLayout>
  );
};

export default CalendarPage;
