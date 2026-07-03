const express = require('express');
const router = express.Router();
const {
  getUserProfile,
  updateUserProfile,
  addToWishlist,
  removeFromWishlist,
  getUsers,
} = require('../controllers/userController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/profile').get(protect, getUserProfile).put(protect, updateUserProfile);
router.route('/wishlist').post(protect, addToWishlist);
router.route('/wishlist/:productId').delete(protect, removeFromWishlist);
router.route('/').get(protect, admin, getUsers);

module.exports = router;
