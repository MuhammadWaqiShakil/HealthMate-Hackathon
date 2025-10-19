const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { addVital, listVitals } = require('../controllers/vitalsController');

router.post('/', auth, addVital);
router.get('/', auth, listVitals);

module.exports = router;
