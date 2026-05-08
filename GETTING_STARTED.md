# Quick Start Guide

Get up and running with Team Task Manager in 5 minutes!

## ⚡ Ultra-Quick Start (Docker)

```bash
# Clone and navigate
git clone <repo-url>
cd team-task-manager

# Start with Docker Compose
docker-compose up
```

Then visit:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- MongoDB: localhost:27017

Login with: `admin@example.com` / `password123`

---

## 📋 Standard Setup (Local)

### 1. Prerequisites
- Node.js 16+ ([Download](https://nodejs.org/))
- npm or yarn
- Git

### 2. Backend Setup (5 minutes)

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update .env with your MongoDB URI
# For local MongoDB:
# DB_URI=mongodb://localhost:27017/team-task-manager
# For MongoDB Atlas (recommended):
# DB_URI=mongodb+srv://username:password@cluster.mongodb.net/team-task-manager

# Start server in development mode
npm run dev
```

The server will start on `http://localhost:5000`

### 3. Frontend Setup (5 minutes)

```bash
# In a new terminal, navigate to client directory
cd client

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev
```

The app will open on `http://localhost:3000`

### 4. Seed Database (1 minute)

```bash
# In the server directory
npm run seed
```

This creates:
- 4 test users
- 3 sample projects
- 5 sample tasks

### 5. Login

Use test credentials:
```
Email: admin@example.com
Password: password123
```

Or sign up with a new account!

---

## 📦 Alternative: Docker Compose

All-in-one setup with MongoDB, backend, and frontend:

```bash
docker-compose up
```

Wait 30 seconds for services to start, then:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

---

## 🚀 Deployment to Railway (15 minutes)

### 1. Prepare MongoDB

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create database user
4. Get connection string

### 2. Deploy Backend

1. Go to [Railway](https://railway.app)
2. Click "New Project"
3. Connect GitHub
4. Add environment variables:
   - `DB_URI`: Your MongoDB connection string
   - `JWT_SECRET`: Generate a strong secret (min 32 chars)
   - `FRONTEND_URL`: Your frontend Railway URL
5. Deploy

### 3. Deploy Frontend

1. Create new Railway project
2. Connect same GitHub repo
3. Set `VITE_API_URL` to your backend Railway URL
4. Deploy

### 4. Test

Visit your Railway frontend URL and login!

---

## 📊 Project Structure

```
team-task-manager/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── api/           # API clients
│   │   └── context/       # State management
│   └── package.json
│
├── server/                 # Express backend
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── models/        # MongoDB models
│   │   ├── routes/        # API routes
│   │   └── middleware/    # Express middleware
│   └── package.json
│
├── docker-compose.yml      # Docker setup
├── README.md               # Full documentation
└── API_DOCUMENTATION.md    # API reference
```

---

## 🔑 Key Features

✅ **Authentication** - Secure login/signup with JWT  
✅ **Projects** - Create and manage projects  
✅ **Tasks** - Create tasks with priorities and deadlines  
✅ **Team** - Add team members and collaborate  
✅ **Dashboard** - View analytics and statistics  
✅ **Kanban** - Drag-and-drop task board  
✅ **Responsive** - Works on mobile, tablet, desktop  

---

## 🐛 Common Issues & Fixes

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Fix:** 
- Ensure MongoDB is running: `mongod`
- Or use MongoDB Atlas connection string

### Port Already in Use
```
Error: Port 5000/3000 is already in use
```
**Fix:**
```bash
# Change port in .env
PORT=5001  # for backend
```

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Fix:**
- Check `FRONTEND_URL` in backend .env matches your frontend URL
- Restart backend

### Build Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Clear cache
rm -rf .vite dist
npm run build
```

---

## 📚 Next Steps

1. **Explore the API** - See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
2. **Deploy to Production** - See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
3. **Understand Architecture** - See [INTERVIEW_PREP.md](./INTERVIEW_PREP.md)
4. **Run the Demo** - See [DEMO_SCRIPT.md](./DEMO_SCRIPT.md)

---

## 🆘 Need Help?

Check these files:
- **Setup Issues** → README.md → Troubleshooting
- **API Questions** → API_DOCUMENTATION.md
- **Deployment Help** → DEPLOYMENT_GUIDE.md
- **Architecture** → INTERVIEW_PREP.md

---

**Happy coding!** 🎉

For production deployment, see DEPLOYMENT_GUIDE.md
