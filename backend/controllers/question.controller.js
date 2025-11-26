const Question = require('../models/Question');
const { generateInterviewQuestions } = require('../services/ai.service');

// Generate and save a new interview question set
exports.generate = async (req, res, next) => {
  try {
    const { jobRole, difficulty } = req.body;
    if (!jobRole || !difficulty) {
      return res.status(400).json({ message: 'Role and difficulty required' });
    }
    // Generate using AI service
    const questions = await generateInterviewQuestions(jobRole, difficulty);
    const questionSet = await Question.create({
      user: req.user.id,
      jobRole,
      difficulty,
      questions,
    });
    res.status(201).json({ questionSet });
  } catch (err) {
    next(err);
  }
};

// Get all question sets for user
exports.getUserQuestions = async (req, res, next) => {
  try {
    const sets = await Question.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ sets });
  } catch (err) {
    next(err);
  }
};

