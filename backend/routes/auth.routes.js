const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/auth');

// Signup new user
router.post('/signup', authController.signup);

// Login user
router.post('/login', authController.login);

// Get user profile (protected)
router.get('/profile', authMiddleware, authController.getProfile);

module.exports = router;

