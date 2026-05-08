# Demo Script - Team Task Manager

## 5-Minute Demo Flow

### 1. Landing Page (30 seconds)
- Show the beautiful landing page with hero section
- Highlight the three key features
- Navigate to signup

### 2. User Registration (1 minute)
- Click "Sign Up"
- Fill in details:
  - Name: "Demo User"
  - Email: "demo@example.com"
  - Password: "Password123"
  - Confirm Password: "Password123"
- Click "Sign Up"
- Show successful login and redirect to dashboard

### 3. Dashboard Overview (1 minute)
- Show the dashboard with stats cards
  - Total Projects: 3
  - Active Projects: 2
  - Completed Tasks: 15
  - Overdue Tasks: 2
- Show the charts section
  - Pie chart for task status distribution
  - Bar chart for task priority distribution
- Explain the overdue tasks section
- Show recent activities timeline

### 4. Projects Management (1 minute)
- Click on "Projects" in sidebar
- Show the projects grid with 3 sample projects
- Click "New Project" button
- Show project creation form
- Create a sample project:
  - Title: "Website Redesign"
  - Description: "Complete redesign of company website"
  - Click Create
- Show the newly created project in the list

### 5. Task Management (1 minute)
- Click on "Tasks" in sidebar
- Show the tasks list with filters
- Click "New Task" button
- Create a sample task:
  - Title: "Create landing page mockups"
  - Description: "High-fidelity mockups for landing page"
  - Priority: "High"
  - Click Create
- Show filters (status, priority)
- Update a task status using the dropdown

### 6. Kanban Board (30 seconds)
- Click on "Kanban Board" in sidebar
- Show the kanban columns (Todo, In Progress, Review, Completed)
- Explain drag-and-drop functionality
- Show sample tasks in each column

### 7. Team Members (30 seconds)
- Click on "Team" in sidebar
- Show the list of team members
- Display member roles (Admin, Member)

### 8. User Profile (30 seconds)
- Click on user avatar in navbar
- Click "Profile Settings"
- Show profile information
- Show security/password change section

### Key Points to Highlight

✅ **Professional UI**
- Clean, modern interface
- Tailwind CSS styling
- Responsive design
- Smooth animations

✅ **Core Features**
- Easy signup/login
- Project creation and management
- Task tracking with priorities and status
- Team collaboration tools
- Analytics dashboard

✅ **User Experience**
- Intuitive navigation
- Quick actions (buttons, dropdowns)
- Loading states
- Toast notifications
- Responsive mobile view

✅ **Technical Excellence**
- React hooks and Context API
- Express.js REST API
- MongoDB database
- JWT authentication
- Clean code architecture

## Common Questions & Answers

**Q: What happens if I create multiple projects?**
A: All projects are saved to MongoDB and displayed in the projects page with pagination.

**Q: Can I manage team members?**
A: Yes, project admins can add/remove team members from projects.

**Q: Are tasks stored permanently?**
A: Yes, all tasks are stored in MongoDB and persist across sessions.

**Q: How is security handled?**
A: We use JWT tokens for authentication, password hashing with bcryptjs, and role-based access control.

**Q: Can this be deployed to production?**
A: Yes! The application is ready for deployment to Railway, Vercel, or any cloud platform.

## Demo Data

Use these test accounts to explore different features:

```
Admin Account:
Email: admin@example.com
Password: password123

Regular User:
Email: john@example.com
Password: password123
```

## Technical Stack Summary

**Frontend:**
- React 18 with Vite
- Tailwind CSS for styling
- React Router for navigation
- Axios for API calls
- Framer Motion for animations
- Recharts for data visualization

**Backend:**
- Express.js server
- MongoDB database
- Mongoose ODM
- JWT authentication
- Helmet for security

**Deployment:**
- Railway (recommended)
- Docker containerization
- MongoDB Atlas
- Environment-based configuration

---

Use this script during technical interviews and client presentations!
