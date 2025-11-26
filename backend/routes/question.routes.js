const express = require('express');
const router = express.Router();
const questionCtrl = require('../controllers/question.controller');
const auth = require('../middleware/auth');

// Generate new questions
router.post('/generate', auth, questionCtrl.generate);

// Get all user's questions
router.get('/', auth, questionCtrl.getUserQuestions);

module.exports = router;

