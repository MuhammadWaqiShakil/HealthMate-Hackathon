const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() }); // store in memory then upload to cloudinary
const { uploadReport } = require('../controllers/reportController');

router.post('/upload', auth, upload.single('file'), uploadReport);
router.get('/list', auth, require('../controllers/reportController').listReports);
router.get('/:id', auth, require('../controllers/reportController').getReport);

module.exports = router;
