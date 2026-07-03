const asyncHandler = require('express-async-handler');
const bcrypt = require('bcryptjs');
const User = require('../models/userModel');

const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password').populate('wishlist', 'name image price');
  if (user) {
    res.json(user);
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(req.body.password, salt);
    }
    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      wishlist: updatedUser.wishlist,
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

const addToWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    const productId = req.body.productId;
    if (!user.wishlist.includes(productId)) {
      user.wishlist.push(productId);
    }
    await user.save();
    res.json(user.wishlist);
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

const removeFromWishlist = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    user.wishlist = user.wishlist.filter(
      (item) => item.toString() !== req.params.productId
    );
    await user.save();
    res.json(user.wishlist);
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password');
  res.json(users);
});

module.exports = {
  getUserProfile,
  updateUserProfile,
  addToWishlist,
  removeFromWishlist,
  getUsers,
};
