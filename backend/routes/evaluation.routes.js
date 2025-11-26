const express = require('express');
const router = express.Router();
const evaluationCtrl = require('../controllers/evaluation.controller');
const auth = require('../middleware/auth');

// Submit evaluation for an attempt
router.post('/', auth, evaluationCtrl.evaluate);

module.exports = router;

