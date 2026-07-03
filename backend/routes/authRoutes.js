const express = require('express');
const router = express.Router();
const {
  registerUser,
  authUser,
  refreshToken,
} = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/refresh', refreshToken);

module.exports = router;
