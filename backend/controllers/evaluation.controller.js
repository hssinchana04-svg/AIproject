const Evaluation = require('../models/Evaluation');
const Attempt = require('../models/Attempt');
const { evaluateAnswer } = require('../services/ai.service');

// Evaluate a set of answers for a user's attempt
exports.evaluate = async (req, res, next) => {
  try {
    const { attemptId, questionAnswerPairs } = req.body;
    if (!attemptId || !questionAnswerPairs || !Array.isArray(questionAnswerPairs)) {
      return res.status(400).json({ message: 'Invalid evaluation payload' });
    }
    const attempt = await Attempt.findById(attemptId).populate('questionSet');
    if (!attempt) {
      return res.status(404).json({ message: 'Attempt not found' });
    }
    // Evaluate each answer with OpenAI
    const evaluations = [];
    let overallScore = 0;
    for (const pair of questionAnswerPairs) {
      const { question, answer } = pair;
      const result = await evaluateAnswer(question, answer);
      evaluations.push({
        question,
        answer,
        score: result.score,
        feedback: result.feedback,
        missingPoints: result.missingPoints,
      });
      overallScore += result.score || 0;
    }
    overallScore = Math.round((overallScore / questionAnswerPairs.length) * 10) / 10;
    // Optionally analyze strengths/weaknesses, summarize AI feedback
    const evalDoc = await Evaluation.create({
      user: req.user.id,
      attempt: attemptId,
      evaluations,
      overallScore,
      strengths: [],
      weaknesses: [],
      generalFeedback: '',
    });
    res.status(201).json({ evaluation: evalDoc });
  } catch (err) {
    next(err);
  }
};

