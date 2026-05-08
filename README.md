# Team Task Manager - Collaborative Task Management Platform

A modern, production-ready SaaS application for team collaboration, project management, and task tracking. Built with React, Node.js, MongoDB, and deployed to Railway.

## 🎯 Features

### Core Features
- ✅ **Secure Authentication** - JWT-based login/signup with password hashing
- ✅ **Project Management** - Create, edit, delete, and manage projects
- ✅ **Task Management** - Create tasks with priorities, deadlines, and assignments
- ✅ **Team Collaboration** - Add team members and manage permissions
- ✅ **Real-time Dashboard** - Analytics and productivity metrics
- ✅ **Role-based Access** - Admin and Member roles with specific permissions
- ✅ **Task Tracking** - Multiple task statuses (Todo, In Progress, Review, Completed)
- ✅ **Priority Management** - Low, Medium, High, Critical priorities

### Advanced Features
- 📊 **Analytics Dashboard** - View project progress, task completion rates
- 📋 **Kanban Board** - Drag-and-drop task management (UI ready)
- 📅 **Calendar View** - Visual task scheduling
- 🔔 **Notifications** - In-app notifications for task updates
- 👥 **Team Management** - View team members and roles
- 📱 **Responsive Design** - Mobile, tablet, and desktop support
- 🎨 **Modern UI** - Beautiful, polished interface with Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router DOM** - Navigation
- **Axios** - HTTP client
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Framer Motion** - Animations
- **Recharts** - Data visualization
- **Lucide React** - Icons
- **React Hot Toast** - Notifications

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **Express Validator** - Input validation
- **Helmet** - Security
- **Morgan** - Logging
- **CORS** - Cross-origin requests

### Deployment
- **Railway** - Cloud hosting
- **MongoDB Atlas** - Cloud database
- **Docker** - Containerization

## 📁 Project Structure

```
team-task-manager/
├── client/                    # Frontend (React + Vite)
│   ├── public/
│   ├── src/
│   │   ├── api/              # API clients
│   │   ├── assets/           # Images, fonts
│   │   ├── components/       # React components
│   │   │   ├── auth/         # Authentication components
│   │   │   ├── common/       # Reusable components
│   │   │   ├── dashboard/    # Dashboard components
│   │   │   ├── layout/       # Layout components
│   │   │   ├── ui/           # UI components
│   │   │   ├── projects/     # Project components
│   │   │   ├── tasks/        # Task components
│   │   │   └── kanban/       # Kanban components
│   │   ├── context/          # React Context
│   │   ├── hooks/            # Custom hooks
│   │   ├── layouts/          # Page layouts
│   │   ├── pages/            # Page components
│   │   ├── routes/           # Route configuration
│   │   ├── services/         # API services
│   │   ├── styles/           # Global styles
│   │   ├── utils/            # Utility functions
│   │   ├── validations/      # Validation schemas
│   │   ├── App.jsx           # Main app component
│   │   └── main.jsx          # Entry point
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── server/                    # Backend (Express + Node.js)
│   ├── src/
│   │   ├── config/           # Configuration files
│   │   ├── controllers/      # Request handlers
│   │   ├── middleware/       # Express middleware
│   │   ├── models/           # Mongoose models
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic
│   │   ├── utils/            # Utility functions
│   │   ├── validations/      # Input validators
│   │   ├── seed/             # Database seeding
│   │   ├── app.js            # Express app
│   │   └── server.js         # Server entry point
│   ├── package.json
│   ├── .env.example
│   └── Dockerfile
│
├── docker-compose.yml        # Docker composition
├── railway.json              # Railway deployment config
├── README.md                 # This file
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- MongoDB Atlas account (or local MongoDB)

### Local Setup

#### 1. Clone the repository
```bash
git clone <repository-url>
cd team-task-manager
```

#### 2. Setup Backend

```bash
cd server

# Copy environment variables
cp .env.example .env

# Install dependencies
npm install

# Update .env with your MongoDB URI
# DB_URI=mongodb+srv://username:password@cluster.mongodb.net/team-task-manager

# Start development server
npm run dev

# Or seed database with dummy data
npm run seed
```

#### 3. Setup Frontend

```bash
cd ../client

# Copy environment variables
cp .env.example .env

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Test Credentials (After Seeding)

```
Admin User:
Email: admin@example.com
Password: password123

Regular User 1:
Email: john@example.com
Password: password123

Regular User 2:
Email: jane@example.com
Password: password123

Regular User 3:
Email: bob@example.com
Password: password123
```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register
```
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}

Response: 201 Created
{
  "success": true,
  "token": "jwt_token",
  "user": { ... }
}
```

#### Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "success": true,
  "token": "jwt_token",
  "user": { ... }
}
```

#### Get Current User
```
GET /auth/me
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "member"
  }
}
```

### Project Endpoints

#### Create Project
```
POST /projects
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Mobile App Redesign",
  "description": "Redesign the mobile application",
  "members": ["user_id1", "user_id2"],
  "priority": "high",
  "dueDate": "2024-12-31"
}

Response: 201 Created
{
  "success": true,
  "project": { ... }
}
```

#### Get All Projects
```
GET /projects?search=&status=active&page=1&limit=20
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "data": [ ... ],
  "pagination": { ... }
}
```

#### Get Single Project
```
GET /projects/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "project": { ... }
}
```

#### Update Project
```
PUT /projects/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "New Title",
  "status": "completed"
}

Response: 200 OK
{
  "success": true,
  "project": { ... }
}
```

#### Delete Project
```
DELETE /projects/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "message": "Project deleted successfully"
}
```

### Task Endpoints

#### Create Task
```
POST /tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Design Homepage",
  "description": "Create high-fidelity mockups",
  "project": "project_id",
  "priority": "high",
  "status": "todo",
  "dueDate": "2024-11-30",
  "assignedTo": ["user_id"]
}

Response: 201 Created
{
  "success": true,
  "task": { ... }
}
```

#### Get All Tasks
```
GET /tasks?search=&status=&priority=&project=&page=1&limit=50
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "data": [ ... ],
  "pagination": { ... }
}
```

#### Update Task
```
PUT /tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "New Title",
  "status": "in-progress",
  "priority": "critical"
}

Response: 200 OK
{
  "success": true,
  "task": { ... }
}
```

#### Update Task Status
```
PATCH /tasks/:id/status
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "completed"
}

Response: 200 OK
{
  "success": true,
  "task": { ... }
}
```

### Dashboard Endpoints

#### Get Dashboard Statistics
```
GET /dashboard/stats
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "stats": {
    "totalProjects": 5,
    "activeProjects": 3,
    "completedTasks": 15,
    "pendingTasks": 8,
    "overdueTasks": 2,
    "tasksByStatus": { ... },
    "tasksByPriority": { ... },
    "recentActivities": [ ... ]
  }
}
```

#### Get Dashboard Activity
```
GET /dashboard/activity?days=7
Authorization: Bearer <token>

Response: 200 OK
{
  "success": true,
  "activities": [ ... ]
}
```

## 🚀 Deployment to Railway

### Prerequisites
- Railway account (railway.app)
- GitHub repository
- MongoDB Atlas cluster

### Steps

1. **Prepare Environment Variables**
   - Add to Railway secrets:
     - `DB_URI`: Your MongoDB Atlas connection string
     - `JWT_SECRET`: Generate a strong secret
     - `FRONTEND_URL`: Your Railway frontend URL
     - `NODE_ENV`: `production`

2. **Deploy Backend**
   - Connect your GitHub repository to Railway
   - Select the `server` directory
   - Railway will automatically detect Node.js
   - Add environment variables
   - Deploy

3. **Deploy Frontend**
   - Create a new Railway service
   - Select the `client` directory
   - Add `VITE_API_URL` pointing to your deployed backend
   - Deploy

4. **Configure CORS**
   - Update backend `.env` with frontend Railway URL
   - Redeploy backend

### Railway Build Commands
- Backend: `npm install && npm run build` (if needed)
- Frontend: `npm install && npm run build && npm start`

### Production Checklist
- [ ] Set NODE_ENV to production
- [ ] Use strong JWT_SECRET
- [ ] Enable HTTPS
- [ ] Configure MongoDB backups
- [ ] Set up monitoring/logging
- [ ] Configure firewall rules
- [ ] Enable rate limiting

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **JWT Authentication**: Secure token-based auth
- **CORS Configuration**: Restricted to frontend domain
- **Helmet**: Security headers
- **Input Validation**: Express Validator
- **Rate Limiting**: Prevent brute force attacks
- **HTTP Only Cookies**: Secure token storage
- **Role-based Access Control**: Admin/Member distinction

## 📊 Database Schema

### User Model
```javascript
{
  name: String (required),
  email: String (unique, required),
  password: String (hashed, required),
  role: String (admin/member),
  avatar: String,
  bio: String,
  isActive: Boolean,
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Project Model
```javascript
{
  title: String (required),
  description: String,
  admin: ObjectId (ref: User),
  members: [ObjectId] (ref: User),
  status: String (active/completed/on-hold),
  priority: String (low/medium/high/critical),
  dueDate: Date,
  archived: Boolean,
  color: String,
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Task Model
```javascript
{
  title: String (required),
  description: String,
  priority: String (low/medium/high/critical),
  status: String (todo/in-progress/review/completed),
  dueDate: Date,
  assignedTo: [ObjectId] (ref: User),
  project: ObjectId (ref: Project, required),
  createdBy: ObjectId (ref: User),
  subtasks: [Subtask],
  comments: [Comment],
  attachments: [Attachment],
  activityLogs: [ActivityLog],
  createdAt: Date,
  updatedAt: Date
}
```

## 🎨 UI/UX Highlights

- **Modern Design**: Clean, minimal interface inspired by Linear, Jira
- **Responsive**: Mobile, tablet, and desktop support
- **Smooth Animations**: Framer Motion transitions
- **Dark Mode Ready**: Tailwind CSS theming
- **Accessible**: WCAG compliant components
- **Fast Performance**: Optimized React components, lazy loading
- **Loading States**: Skeleton loaders and spinners
- **Error Handling**: User-friendly error messages
- **Empty States**: Helpful guidance when no data

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Verify connection string format
- Check IP whitelist on MongoDB Atlas
- Ensure network connectivity
- Try with Mongo Compass first

### Authentication Issues
- Clear browser cookies/localStorage
- Check JWT_SECRET matches between frontend and backend
- Verify token expiration settings
- Check CORS configuration

### Build Issues
- Clear `node_modules` and reinstall
- Clear Vite cache: `rm -rf .vite`
- Update Node.js to latest stable
- Check for conflicting dependencies

## 📝 Notes

- Test credentials are available after running seed script
- All passwords hashed with bcryptjs
- JWT tokens expire after 7 days by default
- Database uses MongoDB Atlas (free tier supported)
- Frontend builds to ~200KB gzipped

## 📄 License

This project is provided as-is for educational and demonstration purposes.

## 👥 Support

For issues or questions, please contact the development team.

---

**Built with ❤️ for Team Collaboration**
