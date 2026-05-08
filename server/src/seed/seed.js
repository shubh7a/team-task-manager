import User from '../models/User.js';
import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { connectDB, disconnectDB } from '../config/database.js';

const seedDatabase = async () => {
  try {
    await connectDB();
    console.log('🌱 Starting database seed...');

    // Clear existing data
    await User.deleteMany({});
    await Project.deleteMany({});
    await Task.deleteMany({});
    console.log('✅ Cleared existing data');

    // Create users
    const users = await User.create([
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        role: 'admin',
        bio: 'Project administrator',
      },
      {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
        role: 'member',
        bio: 'Full Stack Developer',
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        password: 'password123',
        role: 'member',
        bio: 'Product Designer',
      },
      {
        name: 'Bob Johnson',
        email: 'bob@example.com',
        password: 'password123',
        role: 'member',
        bio: 'Project Manager',
      },
    ]);
    console.log(`✅ Created ${users.length} users`);

    // Create projects
    const projects = await Project.create([
      {
        title: 'Mobile App Redesign',
        description: 'Complete redesign of the mobile application with modern UI/UX',
        admin: users[0]._id,
        members: [users[0]._id, users[1]._id, users[2]._id],
        status: 'active',
        priority: 'high',
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        color: '#0ea5e9',
        tags: ['design', 'mobile'],
      },
      {
        title: 'Backend API Optimization',
        description: 'Optimize API performance and implement caching strategies',
        admin: users[0]._id,
        members: [users[0]._id, users[1]._id, users[3]._id],
        status: 'active',
        priority: 'medium',
        dueDate: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
        color: '#8b5cf6',
        tags: ['backend', 'performance'],
      },
      {
        title: 'Q4 Marketing Campaign',
        description: 'Plan and execute Q4 marketing initiatives',
        admin: users[0]._id,
        members: [users[0]._id, users[3]._id],
        status: 'active',
        priority: 'critical',
        dueDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
        color: '#f59e0b',
        tags: ['marketing', 'campaign'],
      },
    ]);
    console.log(`✅ Created ${projects.length} projects`);

    // Create tasks
    const tasks = await Task.create([
      {
        title: 'Design Homepage Mockups',
        description: 'Create high-fidelity mockups for the homepage redesign',
        priority: 'critical',
        status: 'in-progress',
        project: projects[0]._id,
        createdBy: users[0]._id,
        assignedTo: [users[2]._id],
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
      {
        title: 'Implement User Authentication',
        description: 'Add JWT-based authentication to the application',
        priority: 'high',
        status: 'completed',
        project: projects[1]._id,
        createdBy: users[0]._id,
        assignedTo: [users[1]._id],
        dueDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
      },
      {
        title: 'Database Schema Design',
        description: 'Design MongoDB schemas for the new features',
        priority: 'high',
        status: 'review',
        project: projects[1]._id,
        createdBy: users[0]._id,
        assignedTo: [users[1]._id],
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      },
      {
        title: 'Create Marketing Materials',
        description: 'Design promotional videos and graphics for Q4 campaign',
        priority: 'high',
        status: 'todo',
        project: projects[2]._id,
        createdBy: users[0]._id,
        assignedTo: [users[3]._id],
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      },
      {
        title: 'Conduct User Testing',
        description: 'Perform usability testing with 20+ users',
        priority: 'medium',
        status: 'todo',
        project: projects[0]._id,
        createdBy: users[0]._id,
        assignedTo: [users[2]._id],
        dueDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
      },
    ]);
    console.log(`✅ Created ${tasks.length} tasks`);

    console.log('🎉 Database seeded successfully!');
    console.log('\n📝 Test Credentials:');
    console.log('   Admin: admin@example.com / password123');
    console.log('   User 1: john@example.com / password123');
    console.log('   User 2: jane@example.com / password123');
    console.log('   User 3: bob@example.com / password123');

    await disconnectDB();
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();
