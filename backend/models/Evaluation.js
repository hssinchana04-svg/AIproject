const mongoose = require('mongoose');

const evaluationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  attempt: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Attempt',
    required: true,
  },
  evaluations: [
    {
      question: { type: String, required: true },
      answer: { type: String, required: true },
      score: { type: Number, required: true, min: 0, max: 10 },
      feedback: { type: String },
      missingPoints: { type: String },
    }
  ],
  overallScore: {
    type: Number,
    min: 0,
    max: 10,
  },
  strengths: { type: [String] },
  weaknesses: { type: [String] },
  generalFeedback: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Evaluation', evaluationSchema);

