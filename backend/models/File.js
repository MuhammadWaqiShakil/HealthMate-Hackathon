const mongoose = require('mongoose');
const fileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  originalName: String,
  url: { type: String, required: true },
  fileType: { type: String }, // pdf, image etc
  uploadedAt: { type: Date, default: Date.now },
  aiInsight: { type: mongoose.Schema.Types.ObjectId, ref: 'AiInsight' }
});
module.exports = mongoose.model('File', fileSchema);
