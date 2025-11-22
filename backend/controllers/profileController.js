const storageService = require('../services/storageService');

async function getProfiles(req, res, next) {
  try {
    const userId = req.user.id;
    const profiles = await storageService.getProfilesByUserId(userId);
    res.json(profiles);
  } catch (error) {
    next(error);
  }
}

async function getProfileById(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const profile = await storageService.getProfileById(id, userId);
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    
    res.json(profile);
  } catch (error) {
    next(error);
  }
}

async function createProfile(req, res, next) {
  try {
    const userId = req.user.id;
    const profileData = req.body;
    const profile = await storageService.createProfile(userId, profileData);
    res.status(201).json(profile);
  } catch (error) {
    next(error);
  }
}

async function updateProfile(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const profileData = req.body;
    const profile = await storageService.updateProfile(id, userId, profileData);
    
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    
    res.json(profile);
  } catch (error) {
    next(error);
  }
}

async function deleteProfile(req, res, next) {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const deleted = await storageService.deleteProfile(id, userId);
    
    if (!deleted) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    
    res.json({ message: 'Profile deleted successfully' });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};

