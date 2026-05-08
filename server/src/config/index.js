import dotenv from 'dotenv';

dotenv.config();

export const config = {
  // Database
  dbUri: process.env.DB_URI || 'mongodb://localhost:27017/team-task-manager',
  
  // JWT
  jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret_key_here_must_be_at_least_32_characters_long',
  jwtExpire: process.env.JWT_EXPIRE || '7d',
  refreshTokenExpire: process.env.REFRESH_TOKEN_EXPIRE || '30d',
  
  // Server
  nodeEnv: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:3000',
  
  // Logging
  logLevel: process.env.LOG_LEVEL || 'debug',
  
  // Security
  rateLimitWindowMs: 15 * 60 * 1000, // 15 minutes
  rateLimitMaxRequests: 100,
  
  // Pagination
  defaultPageSize: 10,
  maxPageSize: 100,
  
  // Timeouts
  requestTimeout: 30000,
};

export default config;
