# Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT (React)                          │
│  (Vite + Tailwind + React Router + Framer Motion)           │
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Pages       │  │  Components  │  │  Services    │      │
│  ├──────────────┤  ├──────────────┤  ├──────────────┤      │
│  │ Dashboard    │  │ Auth         │  │ API Client   │      │
│  │ Projects     │  │ Layouts      │  │ Services     │      │
│  │ Tasks        │  │ Forms        │  │ Utilities    │      │
│  │ Kanban       │  │ Charts       │  │              │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                 │                  │              │
│         └─────────────────┴──────────────────┘              │
│                        │                                    │
│                   Context API                              │
│              (Auth State Management)                        │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/HTTPS
                    Axios Instance
                   (Interceptors)
                         │
        ┌────────────────┴────────────────┐
        │                                 │
┌───────▼──────────────────────────────────────────┐
│              API Gateway / Load Balancer         │
│              (Railway / Nginx)                    │
└────────────┬──────────────────────────────────────┘
             │
┌────────────▼────────────────────────────────────┐
│         BACKEND (Express.js)                    │
│                                                 │
│  ┌─────────────────────────────────────────┐   │
│  │         Express Middleware              │   │
│  │  ┌───────────────────────────────────┐ │   │
│  │  │ 1. CORS / Helmet (Security)       │ │   │
│  │  │ 2. Logger (Morgan)                │ │   │
│  │  │ 3. Body Parser                    │ │   │
│  │  │ 4. Auth (JWT Verification)        │ │   │
│  │  │ 5. Validation                     │ │   │
│  │  │ 6. Rate Limiter                   │ │   │
│  │  │ 7. Error Handler                  │ │   │
│  │  └───────────────────────────────────┘ │   │
│  └─────────────────────────────────────────┘   │
│                                                 │
│  ┌──────────────┐  ┌──────────────┐           │
│  │  Routes      │  │  Controllers │           │
│  ├──────────────┤  ├──────────────┤           │
│  │ auth.routes  │  │ authCtrl     │           │
│  │ project...   │  │ projectCtrl  │           │
│  │ task...      │  │ taskCtrl     │           │
│  │ dashboard... │  │ dashboardCtrl│           │
│  └──────────────┘  └──────────────┘           │
│                                                 │
│  ┌──────────────────────────────────────────┐ │
│  │         Models (Mongoose)                │ │
│  │  ┌──────────┐  ┌──────────┐             │ │
│  │  │ User     │  │ Project  │             │ │
│  │  ├──────────┤  ├──────────┤             │ │
│  │  │ Task     │  │ Notif    │             │ │
│  │  └──────────┘  └──────────┘             │ │
│  └──────────────────────────────────────────┘ │
└────────────┬───────────────────────────────────┘
             │ Mongoose ODM
             │ (Connection Pool)
┌────────────▼───────────────────────────────────┐
│           MongoDB Database                     │
│                                                 │
│  ┌──────────────────────────────────────────┐ │
│  │ Collections:                             │ │
│  │ - users (with indexes)                   │ │
│  │ - projects (with admin/members refs)     │ │
│  │ - tasks (with nested docs)               │ │
│  │ - notifications                          │ │
│  │ - activityLogs                           │ │
│  └──────────────────────────────────────────┘ │
└────────────────────────────────────────────────┘
```

---

## Data Flow

### 1. Authentication Flow

```
User Input (Login Form)
        │
        ▼
Validation (Zod)
        │
        ▼
POST /auth/login (Axios)
        │
        ▼
Backend Route Handler
        │
        ▼
Auth Middleware (Skip for login)
        │
        ▼
Controller Logic
        │
        ├─→ Query User from DB
        │
        ├─→ Hash Comparison
        │
        ├─→ Generate JWT Token
        │
        ▼
Response + JWT Token
        │
        ▼
Store Token (localStorage/cookies)
        │
        ▼
Update Auth Context
        │
        ▼
Redirect to Dashboard
```

### 2. Request-Response Flow

```
React Component
    │
    ▼
API Service Call (apiClient.post())
    │
    ▼
Axios Interceptor (Add Token)
    │
    ▼
HTTP Request to Backend
    │
    ▼
Express Middleware Stack
├─→ Security (Helmet, CORS)
├─→ Logging (Morgan)
├─→ Parsing (bodyParser)
├─→ Authentication (JWT)
├─→ Validation (express-validator)
├─→ Rate Limiting
└─→ Error Handler (wrapper)
    │
    ▼
Route Handler
    │
    ▼
Controller Function
    │
    ├─→ Business Logic
    ├─→ Database Query (Mongoose)
    ├─→ Error Handling
    └─→ Response Formatting
    │
    ▼
Database Query Result
    │
    ▼
Format & Return Response
    │
    ▼
HTTP Response (JSON)
    │
    ▼
Axios Response Interceptor
    │
    ▼
Update Component State
    │
    ▼
Re-render Component
```

---

## Component Architecture

### Page Structure
```
Pages/
├─ LandingPage
│  ├─ Hero Section
│  ├─ Features Section
│  └─ CTA
│
├─ LoginPage / SignupPage
│  └─ Auth Forms
│
├─ DashboardPage
│  ├─ Stats Cards
│  ├─ Charts
│  ├─ Overdue Tasks
│  └─ Recent Activities
│
├─ ProjectsPage
│  ├─ Search Bar
│  ├─ Create Project Form
│  └─ Projects Grid
│
├─ TasksPage
│  ├─ Filters
│  ├─ Search
│  └─ Tasks List
│
└─ KanbanPage
   └─ Kanban Columns
```

### Component Hierarchy
```
MainLayout
├─ Navbar
│  ├─ Logo
│  ├─ Notifications
│  └─ User Menu
│
└─ Sidebar
   ├─ Menu Items
   └─ User Info

Protected Routes
├─ Dashboard
├─ Projects
├─ Tasks
├─ Kanban
├─ Calendar
└─ Team
```

---

## State Management Strategy

### Global State (Context API)
```
AuthContext
├─ user: User | null
├─ isAuthenticated: boolean
├─ isLoading: boolean
└─ Methods:
   ├─ login()
   ├─ register()
   ├─ logout()
   └─ updateProfile()
```

### Local State (useState)
```
Component State
├─ Form Data
├─ UI States (loading, error)
├─ Modal/Dialog States
├─ Sidebar Toggle
└─ Filters & Search
```

### Database State
```
MongoDB Collections
├─ User Documents
├─ Project Documents
├─ Task Documents
└─ Notification Documents
```

---

## API Endpoint Organization

```
/api
├─ /auth
│  ├─ POST   /register
│  ├─ POST   /login
│  ├─ POST   /logout
│  ├─ GET    /me
│  ├─ PUT    /profile
│  ├─ POST   /change-password
│  └─ GET    /users
│
├─ /projects
│  ├─ POST   /
│  ├─ GET    /
│  ├─ GET    /:id
│  ├─ PUT    /:id
│  ├─ DELETE /:id
│  ├─ POST   /:id/members
│  └─ DELETE /:id/members/:userId
│
├─ /tasks
│  ├─ POST   /
│  ├─ GET    /
│  ├─ GET    /:id
│  ├─ PUT    /:id
│  ├─ PATCH  /:id/status
│  ├─ DELETE /:id
│  ├─ POST   /:id/comments
│  └─ POST   /:id/subtasks
│
└─ /dashboard
   ├─ GET    /stats
   ├─ GET    /activity
   └─ GET    /projects/:id/analytics
```

---

## Database Schema Relationships

```
User
├─ _id: ObjectId (PK)
├─ name: String
├─ email: String (unique)
├─ password: String (hashed)
├─ role: String (admin/member)
└─ timestamps

Project
├─ _id: ObjectId (PK)
├─ title: String
├─ admin: ObjectId (FK to User)
├─ members: [ObjectId] (FK to User)
├─ status: String
├─ dueDate: Date
└─ timestamps

Task
├─ _id: ObjectId (PK)
├─ title: String
├─ project: ObjectId (FK to Project)
├─ assignedTo: [ObjectId] (FK to User)
├─ createdBy: ObjectId (FK to User)
├─ status: String
├─ priority: String
├─ comments: [Subdocument]
│  ├─ text: String
│  ├─ author: ObjectId (FK to User)
│  └─ timestamp: Date
├─ subtasks: [Subdocument]
│  ├─ title: String
│  └─ completed: Boolean
├─ activityLogs: [Subdocument]
│  ├─ action: String
│  ├─ actor: ObjectId (FK to User)
│  └─ timestamp: Date
└─ timestamps
```

---

## Security Layers

```
Frontend Layer
├─ Input Validation (Zod)
├─ HTTPS/TLS
├─ Token Storage (localStorage/cookies)
├─ Protected Routes
└─ CORS Configuration

Network Layer
├─ HTTPS/TLS Encryption
└─ API Gateway

Backend Layer
├─ JWT Verification
├─ Input Validation
├─ Rate Limiting
├─ CORS Headers
├─ Helmet Security Headers
├─ Password Hashing (bcryptjs)
├─ Role-based Access Control
└─ Environment Variable Protection

Database Layer
├─ Schema Validation
├─ Indexes for Performance
├─ Connection Pooling
└─ Backups (MongoDB Atlas)
```

---

## Deployment Architecture

```
Repository (GitHub)
        │
        ▼
Railway Platform
        │
    ┌───┴────┐
    │        │
    ▼        ▼
Frontend  Backend
Service   Service
    │        │
    │        │
    │        ▼
    │    MongoDB Atlas
    │    (Cloud Database)
    │
    ▼
CDN / Static Files
    │
    ▼
User Browser
```

---

## Error Handling Flow

```
User Action
    │
    ▼
Input Validation
├─→ Valid? Continue
└─→ Invalid? Show Error Toast

API Request
    │
    ▼
Network Error?
├─→ Yes? Show Connection Error
└─→ No? Continue

Server Response
    │
    ▼
Success (200-299)?
├─→ Yes? Update State, Show Success Toast
└─→ No? Continue

Client Error (400-499)?
├─→ 401? Redirect to Login
├─→ 403? Show Forbidden Message
├─→ 404? Show Not Found
└─→ Other? Show Validation Errors

Server Error (500+)?
└─→ Show Error Message, Log Error
```

---

## Performance Optimization Strategy

```
Frontend
├─ Code Splitting
├─ Lazy Loading
├─ Memoization
├─ Debouncing Search
└─ Optimized Builds

Backend
├─ Database Indexing
├─ Connection Pooling
├─ Query Optimization
├─ Pagination
└─ Caching Ready

Network
├─ Gzip Compression
├─ CDN for Assets
├─ Minified Files
└─ Image Optimization
```

---

## Scalability Considerations

### Horizontal Scaling
```
Load Balancer
├─ Backend Service 1
├─ Backend Service 2
└─ Backend Service N
     │
     ├─ MongoDB Replica Set
     └─ Redis Cache (optional)
```

### Database Scaling
```
MongoDB Atlas
├─ Auto-scaling
├─ Sharding (if needed)
├─ Replication
└─ Backups
```

### Frontend Scaling
```
CDN
├─ Multiple edge locations
└─ Cache static assets
```

---

Built with modern architectural patterns for maintainability and scalability! 🚀
