// Validates the structure for attempt creation
exports.validateAttempt = (req, res, next) => {
  const { questionSetId, answers } = req.body;
  if (!questionSetId || !Array.isArray(answers) || answers.length === 0) {
    return res.status(400).json({ message: 'Invalid attempt data.' });
  }
  next();
};

