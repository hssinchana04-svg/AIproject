const Attempt = require('../models/Attempt');
const Question = require('../models/Question');

// Save a new attempt for the current user
exports.create = async (req, res, next) => {
  try {
    const { questionSetId, answers, score } = req.body;
    if (!questionSetId || !answers || !Array.isArray(answers)) {
      return res.status(400).json({ message: 'Invalid attempt payload' });
    }
    // Check if the corresponding question set exists
    const questionSet = await Question.findById(questionSetId);
    if (!questionSet) {
      return res.status(404).json({ message: 'Question set not found' });
    }
    const attempt = await Attempt.create({
      user: req.user.id,
      questionSet: questionSetId,
      answers,
      score,
    });
    res.status(201).json({ attempt });
  } catch (err) {
    next(err);
  }
};

// Get all user's attempts (sorted by date desc)
exports.getUserAttempts = async (req, res, next) => {
  try {
    const attempts = await Attempt.find({ user: req.user.id }).sort({ createdAt: -1 }).populate('questionSet');
    res.json({ attempts });
  } catch (err) {
    next(err);
  }
};

