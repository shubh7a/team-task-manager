import User from '../models/User.js';
import { generateToken, setTokenCookie, clearTokenCookie } from '../utils/jwt.js';
import { asyncHandler, AppError } from '../middleware/errorHandler.js';

// Register
export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  
  // Check if user exists
  let user = await User.findOne({ email });
  if (user) {
    throw new AppError('Email already registered', 400);
  }
  
  // Create user
  user = await User.create({
    name,
    email,
    password,
    role: 'member',
  });
  
  // Generate token
  const token = generateToken(user._id, user.role);
  setTokenCookie(res, token);
  
  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
    },
  });
});

// Login
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  
  // Get user with password field
  const user = await User.findOne({ email }).select('+password');
  
  if (!user || !(await user.comparePassword(password))) {
    throw new AppError('Invalid email or password', 401);
  }
  
  // Update last login
  user.lastLogin = new Date();
  await user.save({ validateBeforeSave: false });
  
  // Generate token
  const token = generateToken(user._id, user.role);
  setTokenCookie(res, token);
  
  res.json({
    success: true,
    message: 'Logged in successfully',
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
    },
  });
});

// Logout
export const logout = asyncHandler(async (req, res) => {
  clearTokenCookie(res);
  res.json({
    success: true,
    message: 'Logged out successfully',
  });
});

// Get current user
export const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id);
  
  if (!user) {
    throw new AppError('User not found', 404);
  }
  
  res.json({
    success: true,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      bio: user.bio,
      createdAt: user.createdAt,
    },
  });
});

// Update profile
export const updateProfile = asyncHandler(async (req, res) => {
  const { name, bio, avatar } = req.body;
  
  const user = await User.findByIdAndUpdate(
    req.user.id,
    { name, bio, avatar },
    { new: true, runValidators: true }
  );
  
  res.json({
    success: true,
    message: 'Profile updated successfully',
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar,
      bio: user.bio,
    },
  });
});

// Change password
export const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  
  const user = await User.findById(req.user.id).select('+password');
  
  if (!(await user.comparePassword(currentPassword))) {
    throw new AppError('Current password is incorrect', 401);
  }
  
  user.password = newPassword;
  await user.save();
  
  res.json({
    success: true,
    message: 'Password changed successfully',
  });
});

// Get all users (admin only)
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find({ isActive: true }).select('-password');
  
  res.json({
    success: true,
    users,
  });
});
