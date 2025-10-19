const mongoose = require('mongoose');
const aiSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  file: { type: mongoose.Schema.Types.ObjectId, ref: 'File' },
  englishSummary: String,
  romanUrduSummary: String,
  highlights: [String],
  suggestedQuestions: [String],
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('AiInsight', aiSchema);
