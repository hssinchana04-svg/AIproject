const express = require('express');
const router = express.Router();
const attemptCtrl = require('../controllers/attempt.controller');
const auth = require('../middleware/auth');

// Submit an attempt
router.post('/', auth, attemptCtrl.create);

// Get all user attempts
router.get('/', auth, attemptCtrl.getUserAttempts);

module.exports = router;

