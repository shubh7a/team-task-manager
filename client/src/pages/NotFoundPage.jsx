import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 px-4">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-primary-500">404</h1>
        <p className="text-3xl font-bold text-neutral-900 mt-4">Page Not Found</p>
        <p className="text-neutral-500 mt-2">Sorry, the page you're looking for doesn't exist.</p>
        <Link to="/dashboard" className="mt-8 inline-block">
          <Button>
            <ArrowLeft size={20} />
            Go to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
