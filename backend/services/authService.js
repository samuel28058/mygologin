const bcrypt = require('bcryptjs');
const jwtUtils = require('../utils/jwtUtils');
const storageService = require('./storageService');
const User = require('../models/User');

async function createUser({ username, email, password }) {
  // Check if user already exists
  const existingUser = await storageService.getUserByEmail(email);
  if (existingUser) {
    const error = new Error('User already exists');
    error.statusCode = 409;
    throw error;
  }
  
  // Hash password
  const passwordHash = await bcrypt.hash(password, 10);
  
  // Create user
  const user = new User({
    id: generateId(),
    username,
    email,
    passwordHash
  });
  
  await storageService.saveUser(user);
  return user;
}

async function authenticateUser(email, password) {
  const user = await storageService.getUserByEmail(email);
  
  if (!user) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }
  
  const isValidPassword = await bcrypt.compare(password, user.passwordHash);
  if (!isValidPassword) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }
  
  const accessToken = jwtUtils.generateAccessToken({ id: user.id, email: user.email });
  const refreshToken = jwtUtils.generateRefreshToken({ id: user.id });
  
  // Store refresh token (in production, use Redis or DB)
  await storageService.saveRefreshToken(user.id, refreshToken);
  
  return {
    user: user.toJSON(),
    accessToken,
    refreshToken
  };
}

async function refreshAccessToken(refreshToken) {
  try {
    const decoded = jwtUtils.verifyRefreshToken(refreshToken);
    
    // Verify token exists in storage
    const storedToken = await storageService.getRefreshToken(decoded.id, refreshToken);
    if (!storedToken) {
      const error = new Error('Invalid refresh token');
      error.statusCode = 403;
      throw error;
    }
    
    const accessToken = jwtUtils.generateAccessToken({ id: decoded.id, email: decoded.email });
    const newRefreshToken = jwtUtils.generateRefreshToken({ id: decoded.id });
    
    // Update stored refresh token
    await storageService.saveRefreshToken(decoded.id, newRefreshToken);
    
    return { accessToken, refreshToken: newRefreshToken };
  } catch (error) {
    if (error.name === 'TokenExpiredError' || error.name === 'JsonWebTokenError') {
      error.statusCode = 403;
    }
    throw error;
  }
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

module.exports = {
  createUser,
  authenticateUser,
  refreshAccessToken
};

