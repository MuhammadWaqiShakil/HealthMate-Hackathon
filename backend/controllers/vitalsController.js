const asyncHandler = require('express-async-handler');
const Vital = require('../models/Vital');

exports.addVital = asyncHandler(async (req, res) => {
  const { type, value, note, date } = req.body;
  const doc = await Vital.create({ user: req.user._id, type, value, note, date: date || Date.now() });
  res.json(doc);
});

exports.listVitals = asyncHandler(async (req, res) => {
  const docs = await Vital.find({ user: req.user._id }).sort({ date: -1 });
  res.json(docs);
});
