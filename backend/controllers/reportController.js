const asyncHandler = require('express-async-handler');
const cloudinary = require('../utils/cloudinary');
const File = require('../models/File');
const AiInsight = require('../models/AiInsight');
const { sendToGemini } = require('../utils/gemini');

exports.uploadReport = asyncHandler(async (req, res) => {
  if(!req.file) return res.status(400).json({ message: 'No file uploaded' });

  // upload buffer to Cloudinary
  const uploaded = await cloudinary.uploader.upload_stream(
    { resource_type: 'auto', folder: `healthmate/${req.user._id}` },
    async (error, result) => {
      if (error) {
        console.error(error);
        return res.status(500).json({ message: 'Upload failed' });
      } else {
        // Save file metadata
        const fileDoc = await File.create({
          user: req.user._id,
          originalName: req.file.originalname,
          url: result.secure_url,
          fileType: req.file.mimetype
        });

        // Send to Gemini for AI analysis (async-ish)
        const aiResult = await sendToGemini(result.secure_url, req.user._id);

        const insight = await AiInsight.create({
          user: req.user._id,
          file: fileDoc._id,
          englishSummary: aiResult.englishSummary,
          romanUrduSummary: aiResult.romanUrduSummary,
          highlights: aiResult.highlights,
          suggestedQuestions: aiResult.suggestedQuestions
        });

        fileDoc.aiInsight = insight._id;
        await fileDoc.save();

        return res.json({ file: fileDoc, insight });
      }
    }
  );
  // write file buffer
  uploaded.end(req.file.buffer);
});

exports.listReports = asyncHandler(async (req, res) => {
  const files = await File.find({ user: req.user._id }).sort({ uploadedAt: -1 }).populate('aiInsight');
  res.json(files);
});

exports.getReport = asyncHandler(async (req, res) => {
  const file = await File.findById(req.params.id).populate('aiInsight');
  if(!file || file.user.toString() !== req.user._id.toString()) return res.status(404).json({ message: 'Not found' });
  res.json(file);
});
