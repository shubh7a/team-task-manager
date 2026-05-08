# Railway Deployment Guide

## Prerequisites
- Railway account (https://railway.app)
- GitHub repository with the project
- MongoDB Atlas account and cluster
- Vercel or other domain provider (optional)

## Step-by-Step Deployment

### 1. Prepare MongoDB Atlas

1. Go to MongoDB Atlas (https://www.mongodb.com/cloud/atlas)
2. Create a cluster (free tier available)
3. Create a database user:
   - Username: your_username
   - Password: your_secure_password
4. Get connection string:
   - Go to Cluster → Connect → Connect your application
   - Copy the connection string
   - Replace `<username>` and `<password>` with your credentials
   - Replace `myFirstDatabase` with `team-task-manager`

Example:
```
mongodb+srv://username:password@cluster.mongodb.net/team-task-manager?retryWrites=true&w=majority
```

### 2. Deploy Backend on Railway

1. Go to Railway (https://railway.app)
2. Click "New Project"
3. Select "Deploy from GitHub"
4. Connect your GitHub repository
5. Select the project repository
6. Select `server` as the root directory
7. Click "Deploy"

#### Configure Environment Variables:

In Railway Dashboard → Variables:

```
DB_URI=mongodb+srv://username:password@cluster.mongodb.net/team-task-manager?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_must_be_at_least_32_characters_long_12345
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-frontend-railway-url.railway.app
```

#### Configure Build Settings:

- **Build Command**: `npm install`
- **Start Command**: `node src/server.js`
- **Procfile** (optional): `web: node src/server.js`

#### Get Backend URL:

After deployment completes, Railway will provide a public URL:
```
https://team-task-manager-backend-production.up.railway.app
```

### 3. Deploy Frontend on Railway

1. In Railway, click "New Project"
2. Select "Deploy from GitHub"
3. Select the same repository
4. Select `client` as the root directory
5. Click "Deploy"

#### Configure Environment Variables:

In Railway Dashboard → Variables:

```
VITE_API_URL=https://your-backend-railway-url/api
```

#### Configure Build Settings:

- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm run preview`

#### Get Frontend URL:

After deployment, you'll get a public URL:
```
https://team-task-manager-frontend-production.up.railway.app
```

### 4. Update Backend CORS

1. Go back to backend service in Railway
2. Update `FRONTEND_URL` variable with the actual frontend Railway URL
3. Redeploy backend

### 5. Seed Database (Production)

Option A: Use Railway terminal
```bash
# Connect to railway via CLI
railway link

# Run seed script
npm run seed
```

Option B: Manual database setup
```javascript
// Access MongoDB Atlas directly and insert sample data
```

### 6. Configure Custom Domain (Optional)

1. In Railway, go to Settings
2. Add custom domain
3. Update DNS records with your domain provider
4. Wait for SSL certificate generation

## Environment Variables Reference

### Backend (.env)
```
# Database
DB_URI=mongodb+srv://username:password@cluster.mongodb.net/team-task-manager

# JWT
JWT_SECRET=your_secret_key_min_32_chars
JWT_EXPIRE=7d
REFRESH_TOKEN_EXPIRE=30d

# Server
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-frontend-url.railway.app

# Logging
LOG_LEVEL=info
```

### Frontend (.env)
```
VITE_API_URL=https://your-backend-url/api
VITE_APP_NAME=Team Task Manager
VITE_APP_VERSION=1.0.0
```

## Troubleshooting

### Backend Connection Issues

**Problem**: `MongooseError: Cannot connect to MongoDB`

**Solutions**:
1. Check MongoDB Atlas IP whitelist
   - Go to Network Access
   - Add your Railway IP or 0.0.0.0 (allow all)
2. Verify connection string format
3. Check username/password in DB_URI
4. Ensure database name is correct

### Frontend API Errors

**Problem**: `CORS error` or `Cannot fetch from backend`

**Solutions**:
1. Verify `VITE_API_URL` environment variable
2. Check backend CORS configuration
3. Ensure backend is actually deployed and running
4. Check network tab in browser dev tools

### Deployment Failures

**Problem**: Build fails on Railway

**Solutions**:
1. Check build logs in Railway dashboard
2. Verify package.json has correct scripts
3. Check for missing environment variables
4. Ensure Node.js version compatibility

## Performance Tips

1. **Database Optimization**
   - Create appropriate indexes
   - Use projection to select only needed fields
   - Implement pagination

2. **Frontend Optimization**
   - Enable gzip compression
   - Use CDN for static assets
   - Implement lazy loading
   - Minify CSS/JavaScript

3. **Backend Optimization**
   - Use caching for frequently accessed data
   - Implement rate limiting
   - Use connection pooling

## Monitoring & Logging

### Railway Monitoring
- Go to Service → Monitoring
- Check CPU, Memory, Network usage
- View real-time logs

### Application Logging
- Backend logs are visible in Railway dashboard
- Check logs for errors and warnings
- Monitor database queries

## Backup & Recovery

1. **MongoDB Atlas Backups**
   - Automated daily backups
   - Manual snapshots available
   - Retention depends on plan

2. **Code Backup**
   - Repository on GitHub serves as backup
   - Always have production .env backed up securely

## Updates & Maintenance

### Updating Code
1. Push changes to GitHub
2. Railway automatically redeploys (if enabled)
3. Or manually trigger redeploy in Railway dashboard

### Updating Dependencies
```bash
# Test locally first
npm update

# Commit and push
git add package.json package-lock.json
git commit -m "Update dependencies"
git push
```

## Cost Estimation (Railway)

- **Free Tier**: $5/month credit, suitable for small projects
- **Starter Plan**: $20/month - suitable for production
- **MongoDB Atlas**: Free tier includes 512MB storage

## Support & Resources

- Railway Docs: https://docs.railway.app
- MongoDB Atlas Docs: https://docs.mongodb.com/atlas
- Vite Docs: https://vitejs.dev
- React Docs: https://react.dev
- Express Docs: https://expressjs.com

---

**Deployment Status**: ✅ Ready for production

**Estimated Setup Time**: 30-45 minutes

**Go live!** 🚀
