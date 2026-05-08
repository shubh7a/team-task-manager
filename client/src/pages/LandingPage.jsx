import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, TrendingUp, Zap } from 'lucide-react';
import Button from '../components/ui/Button';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center text-white">
              T
            </div>
            Team Manager
          </Link>
          <div className="flex gap-4">
            <Link to="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/signup">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
            Collaborate Like Never Before
          </h1>
          <p className="text-xl text-neutral-600 mb-8">
            Manage projects, track tasks, and boost team productivity with our all-in-one platform
          </p>
          <div className="flex gap-4 justify-center mb-12">
            <Link to="/signup">
              <Button size="lg">
                Get Started
                <ArrowRight size={20} />
              </Button>
            </Link>
            <Link to="/login">
              <Button size="lg" variant="secondary">
                Learn More
              </Button>
            </Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=500&fit=crop"
            alt="Dashboard"
            className="rounded-lg shadow-2xl w-full max-w-2xl mx-auto"
          />
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Powerful Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Users size={32} />,
                title: 'Team Collaboration',
                description: 'Invite team members and collaborate in real-time'
              },
              {
                icon: <TrendingUp size={32} />,
                title: 'Analytics Dashboard',
                description: 'Track progress with beautiful charts and metrics'
              },
              {
                icon: <Zap size={32} />,
                title: 'Smart Task Management',
                description: 'Organize tasks with priorities, deadlines, and assignments'
              }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
                <div className="text-primary-500 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-neutral-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-primary">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8">Join thousands of teams using Team Task Manager</p>
          <Link to="/signup">
            <Button size="lg" variant="secondary">
              Create Free Account
              <ArrowRight size={20} />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-8 px-4 text-center">
        <p>&copy; 2024 Team Task Manager. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
