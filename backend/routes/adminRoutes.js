const express = require('express');
const router = express.Router();
const { getAdminSummary } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/summary', protect, admin, getAdminSummary);

module.exports = router;
