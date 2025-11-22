const fs = require('fs').promises;
const path = require('path');
const { DATA_DIR } = require('../config/db');
const User = require('../models/User');
const Profile = require('../models/Profile');

const USERS_FILE = path.join(DATA_DIR, 'users.json');
const PROFILES_FILE = path.join(DATA_DIR, 'profiles.json');
const TOKENS_FILE = path.join(DATA_DIR, 'refreshTokens.json');

// File locking mechanism (simple implementation)
let fileLocks = {};

async function acquireLock(filePath) {
  while (fileLocks[filePath]) {
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  fileLocks[filePath] = true;
}

function releaseLock(filePath) {
  delete fileLocks[filePath];
}

// Users
async function getUsers() {
  try {
    const data = await fs.readFile(USERS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

async function saveUsers(users) {
  await fs.writeFile(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
}

async function getUserByEmail(email) {
  const users = await getUsers();
  const userData = users.find(u => u.email === email);
  return userData ? new User(userData) : null;
}

async function saveUser(user) {
  await acquireLock(USERS_FILE);
  try {
    const users = await getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index >= 0) {
      users[index] = user;
    } else {
      users.push(user);
    }
    await saveUsers(users);
  } finally {
    releaseLock(USERS_FILE);
  }
}

// Profiles
async function getProfiles() {
  try {
    const data = await fs.readFile(PROFILES_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

async function saveProfiles(profiles) {
  await fs.writeFile(PROFILES_FILE, JSON.stringify(profiles, null, 2), 'utf8');
}

async function getProfilesByUserId(userId) {
  const profiles = await getProfiles();
  return profiles.filter(p => p.userId === userId).map(p => new Profile(p));
}

async function getProfileById(id, userId) {
  const profiles = await getProfiles();
  const profileData = profiles.find(p => p.id === id && p.userId === userId);
  return profileData ? new Profile(profileData) : null;
}

async function createProfile(userId, profileData) {
  await acquireLock(PROFILES_FILE);
  try {
    const profiles = await getProfiles();
    const profile = new Profile({
      id: generateId(),
      userId,
      ...profileData
    });
    profiles.push(profile);
    await saveProfiles(profiles);
    return profile;
  } finally {
    releaseLock(PROFILES_FILE);
  }
}

async function updateProfile(id, userId, profileData) {
  await acquireLock(PROFILES_FILE);
  try {
    const profiles = await getProfiles();
    const index = profiles.findIndex(p => p.id === id && p.userId === userId);
    if (index === -1) {
      return null;
    }
    profiles[index] = {
      ...profiles[index],
      ...profileData,
      updatedAt: new Date().toISOString()
    };
    await saveProfiles(profiles);
    return new Profile(profiles[index]);
  } finally {
    releaseLock(PROFILES_FILE);
  }
}

async function deleteProfile(id, userId) {
  await acquireLock(PROFILES_FILE);
  try {
    const profiles = await getProfiles();
    const index = profiles.findIndex(p => p.id === id && p.userId === userId);
    if (index === -1) {
      return false;
    }
    profiles.splice(index, 1);
    await saveProfiles(profiles);
    return true;
  } finally {
    releaseLock(PROFILES_FILE);
  }
}

// Refresh Tokens
async function getRefreshTokens() {
  try {
    const data = await fs.readFile(TOKENS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return {};
    }
    throw error;
  }
}

async function saveRefreshTokens(tokens) {
  await fs.writeFile(TOKENS_FILE, JSON.stringify(tokens, null, 2), 'utf8');
}

async function saveRefreshToken(userId, token) {
  await acquireLock(TOKENS_FILE);
  try {
    const tokens = await getRefreshTokens();
    tokens[userId] = token;
    await saveRefreshTokens(tokens);
  } finally {
    releaseLock(TOKENS_FILE);
  }
}

async function getRefreshToken(userId, token) {
  const tokens = await getRefreshTokens();
  return tokens[userId] === token ? token : null;
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

module.exports = {
  getUserByEmail,
  saveUser,
  getProfilesByUserId,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile,
  saveRefreshToken,
  getRefreshToken
};

