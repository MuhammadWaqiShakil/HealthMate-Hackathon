const mongoose = require('mongoose');
const vitalSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['BP','Sugar','Weight','Other'], default: 'Other' },
  value: String,
  note: String,
  date: { type: Date, default: Date.now }
});
module.exports = mongoose.model('Vital', vitalSchema);
