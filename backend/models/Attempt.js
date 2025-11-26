const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  questionSet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Question',
    required: true,
  },
  answers: [
    {
      type: String,
      required: true,
    },
  ],
  score: {
    type: Number,
    min: 0,
    max: 10,
  },
}, { timestamps: true });

module.exports = mongoose.model('Attempt', attemptSchema);

