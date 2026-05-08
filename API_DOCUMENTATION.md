# API Documentation - Team Task Manager

## Base URL
```
Development: http://localhost:5000/api
Production: https://your-deployed-url/api
```

## Authentication
All protected endpoints require a JWT token in the `Authorization` header:
```
Authorization: Bearer <jwt_token>
```

---

## 📁 Auth Endpoints

### POST `/auth/register`
Register a new user account.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (201):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "member"
  }
}
```

**Errors:**
- 400: Email already registered
- 400: Invalid email format
- 400: Password too short

---

### POST `/auth/login`
Authenticate user and get JWT token.

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "member"
  }
}
```

**Errors:**
- 401: Invalid credentials
- 404: User not found
- 429: Too many login attempts

---

### POST `/auth/logout`
Logout current user.

**Headers:** Authorization required

**Response (200):**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

---

### GET `/auth/me`
Get current authenticated user.

**Headers:** Authorization required

**Response (200):**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "member",
    "avatar": "https://example.com/avatar.jpg",
    "bio": "Full Stack Developer",
    "isActive": true,
    "lastLogin": "2024-01-15T10:30:00Z"
  }
}
```

---

### PUT `/auth/profile`
Update user profile information.

**Headers:** Authorization required

**Request:**
```json
{
  "name": "Jane Doe",
  "avatar": "https://example.com/new-avatar.jpg",
  "bio": "Senior Developer"
}
```

**Response (200):**
```json
{
  "success": true,
  "user": { ... }
}
```

---

### POST `/auth/change-password`
Change user password.

**Headers:** Authorization required

**Request:**
```json
{
  "currentPassword": "password123",
  "newPassword": "newpassword456",
  "confirmPassword": "newpassword456"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

**Errors:**
- 400: Current password incorrect
- 400: Passwords don't match

---

### GET `/auth/users`
Get all users (admin only).

**Headers:** Authorization required

**Response (200):**
```json
{
  "success": true,
  "users": [
    {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "member",
      "isActive": true
    }
  ]
}
```

---

## 📁 Project Endpoints

### POST `/projects`
Create a new project.

**Headers:** Authorization required

**Request:**
```json
{
  "title": "Mobile App Redesign",
  "description": "Complete UI/UX redesign of the mobile app",
  "members": ["507f1f77bcf86cd799439012"],
  "priority": "high",
  "dueDate": "2024-12-31",
  "color": "#0ea5e9",
  "tags": ["design", "mobile"]
}
```

**Response (201):**
```json
{
  "success": true,
  "project": {
    "id": "507f1f77bcf86cd799439020",
    "title": "Mobile App Redesign",
    "description": "Complete UI/UX redesign of the mobile app",
    "admin": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "members": [...],
    "status": "active",
    "priority": "high",
    "dueDate": "2024-12-31",
    "color": "#0ea5e9",
    "tags": ["design", "mobile"],
    "archived": false,
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### GET `/projects`
Get all projects with pagination and filters.

**Headers:** Authorization required

**Query Parameters:**
- `search` (string) - Search by project title or description
- `status` (string) - Filter by status: active, completed, on-hold
- `page` (number) - Page number (default: 1)
- `limit` (number) - Results per page (default: 10)

**Example:** `GET /projects?search=redesign&status=active&page=1&limit=10`

**Response (200):**
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 47,
    "itemsPerPage": 10
  }
}
```

---

### GET `/projects/:id`
Get a specific project by ID.

**Headers:** Authorization required

**Response (200):**
```json
{
  "success": true,
  "project": { ... }
}
```

**Errors:**
- 404: Project not found
- 403: Not authorized to view this project

---

### PUT `/projects/:id`
Update a project (admin only).

**Headers:** Authorization required

**Request:**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "status": "in-progress",
  "priority": "critical",
  "dueDate": "2024-12-15"
}
```

**Response (200):**
```json
{
  "success": true,
  "project": { ... }
}
```

---

### DELETE `/projects/:id`
Delete a project (admin only).

**Headers:** Authorization required

**Response (200):**
```json
{
  "success": true,
  "message": "Project deleted successfully"
}
```

---

### POST `/projects/:id/members`
Add member to project.

**Headers:** Authorization required

**Request:**
```json
{
  "userId": "507f1f77bcf86cd799439012"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Member added successfully"
}
```

---

### DELETE `/projects/:id/members/:userId`
Remove member from project.

**Headers:** Authorization required

**Response (200):**
```json
{
  "success": true,
  "message": "Member removed successfully"
}
```

---

## 📁 Task Endpoints

### POST `/tasks`
Create a new task.

**Headers:** Authorization required

**Request:**
```json
{
  "title": "Design Homepage",
  "description": "Create high-fidelity mockups for the homepage",
  "project": "507f1f77bcf86cd799439020",
  "priority": "high",
  "status": "todo",
  "dueDate": "2024-02-15",
  "assignedTo": ["507f1f77bcf86cd799439012"]
}
```

**Response (201):**
```json
{
  "success": true,
  "task": {
    "id": "507f1f77bcf86cd799439030",
    "title": "Design Homepage",
    "description": "Create high-fidelity mockups for the homepage",
    "priority": "high",
    "status": "todo",
    "dueDate": "2024-02-15",
    "project": {
      "id": "507f1f77bcf86cd799439020",
      "title": "Mobile App Redesign"
    },
    "assignedTo": [...],
    "createdBy": { ... },
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### GET `/tasks`
Get all tasks with filters.

**Headers:** Authorization required

**Query Parameters:**
- `search` (string) - Search by task title or description
- `status` (string) - Filter by status: todo, in-progress, review, completed
- `priority` (string) - Filter by priority: low, medium, high, critical
- `project` (string) - Filter by project ID
- `page` (number) - Page number (default: 1)
- `limit` (number) - Results per page (default: 50)

**Example:** `GET /tasks?status=todo&priority=high&page=1&limit=20`

**Response (200):**
```json
{
  "success": true,
  "data": [...],
  "pagination": { ... }
}
```

---

### GET `/tasks/:id`
Get a specific task.

**Headers:** Authorization required

**Response (200):**
```json
{
  "success": true,
  "task": { ... }
}
```

---

### PUT `/tasks/:id`
Update a task.

**Headers:** Authorization required

**Request:**
```json
{
  "title": "Updated Title",
  "description": "Updated description",
  "priority": "critical",
  "dueDate": "2024-02-20"
}
```

**Response (200):**
```json
{
  "success": true,
  "task": { ... }
}
```

---

### PATCH `/tasks/:id/status`
Update task status.

**Headers:** Authorization required

**Request:**
```json
{
  "status": "in-progress"
}
```

**Response (200):**
```json
{
  "success": true,
  "task": { ... }
}
```

---

### DELETE `/tasks/:id`
Delete a task.

**Headers:** Authorization required

**Response (200):**
```json
{
  "success": true,
  "message": "Task deleted successfully"
}
```

---

### POST `/tasks/:id/comments`
Add comment to task.

**Headers:** Authorization required

**Request:**
```json
{
  "text": "This looks great! Ready for review."
}
```

**Response (201):**
```json
{
  "success": true,
  "comment": {
    "id": "507f1f77bcf86cd799439040",
    "text": "This looks great! Ready for review.",
    "author": {
      "id": "507f1f77bcf86cd799439011",
      "name": "John Doe"
    },
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

---

### POST `/tasks/:id/subtasks`
Add subtask to task.

**Headers:** Authorization required

**Request:**
```json
{
  "title": "Review mockups"
}
```

**Response (201):**
```json
{
  "success": true,
  "subtask": { ... }
}
```

---

## 📊 Dashboard Endpoints

### GET `/dashboard/stats`
Get dashboard statistics and metrics.

**Headers:** Authorization required

**Response (200):**
```json
{
  "success": true,
  "stats": {
    "totalProjects": 5,
    "activeProjects": 3,
    "completedProjects": 2,
    "totalTasks": 45,
    "completedTasks": 15,
    "pendingTasks": 8,
    "overdueTasks": 2,
    "tasksByStatus": {
      "todo": 15,
      "in-progress": 12,
      "review": 8,
      "completed": 15
    },
    "tasksByPriority": {
      "low": 8,
      "medium": 15,
      "high": 18,
      "critical": 4
    },
    "recentActivities": [
      {
        "id": "507f1f77bcf86cd799439050",
        "action": "Task completed",
        "description": "Design Homepage",
        "timestamp": "2024-01-15T10:30:00Z"
      }
    ]
  }
}
```

---

### GET `/dashboard/activity`
Get recent activities timeline.

**Headers:** Authorization required

**Query Parameters:**
- `days` (number) - Number of days to fetch (default: 7)

**Response (200):**
```json
{
  "success": true,
  "activities": [
    {
      "id": "507f1f77bcf86cd799439050",
      "type": "task_created",
      "title": "Task created",
      "description": "Design Homepage",
      "actor": {
        "id": "507f1f77bcf86cd799439011",
        "name": "John Doe"
      },
      "relatedTask": "507f1f77bcf86cd799439030",
      "timestamp": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### GET `/dashboard/projects/:id/analytics`
Get project-specific analytics.

**Headers:** Authorization required

**Response (200):**
```json
{
  "success": true,
  "analytics": {
    "projectId": "507f1f77bcf86cd799439020",
    "projectName": "Mobile App Redesign",
    "taskCompletion": 33.33,
    "totalTasks": 12,
    "completedTasks": 4,
    "pendingTasks": 8,
    "teamSize": 3,
    "daysRemaining": 45,
    "status": "on-track"
  }
}
```

---

## Error Response Format

All error responses follow this format:

```json
{
  "success": false,
  "error": "Error message",
  "statusCode": 400,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## Common HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request succeeded |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Not authorized |
| 404 | Not Found - Resource doesn't exist |
| 429 | Too Many Requests - Rate limited |
| 500 | Server Error - Something went wrong |

## Rate Limiting

API requests are rate limited:
- **General API**: 100 requests per 15 minutes
- **Auth endpoints**: 5 requests per 15 minutes
- **Other endpoints**: 1000 requests per hour

When rate limited, you'll receive a 429 response with `Retry-After` header.

## Pagination

List endpoints support pagination with:
- `page` - Page number (1-indexed)
- `limit` - Items per page

Response includes:
```json
{
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalItems": 47,
    "itemsPerPage": 10
  }
}
```

---

**API Version**: 1.0.0  
**Last Updated**: January 2024
