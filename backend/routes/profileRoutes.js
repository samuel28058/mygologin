const express = require('express');
const router = express.Router();
const profileController = require('../controllers/profileController');
const authenticateToken = require('../middleware/authMiddleware');
const { validateProfile } = require('../middleware/validateRequest');

// All profile routes require authentication
router.use(authenticateToken);

router.get('/', profileController.getProfiles);
router.get('/:id', profileController.getProfileById);
router.post('/', validateProfile, profileController.createProfile);
router.put('/:id', validateProfile, profileController.updateProfile);
router.delete('/:id', profileController.deleteProfile);

module.exports = router;

