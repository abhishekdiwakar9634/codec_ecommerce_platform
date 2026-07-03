const express = require('express');
const router = express.Router();
const Category = require('../models/categoryModel');
const asyncHandler = require('express-async-handler');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', asyncHandler(async (req, res) => {
  const categories = await Category.find({});
  res.json(categories);
}));

router.post('/', protect, admin, asyncHandler(async (req, res) => {
  const { name, description } = req.body;
  const category = new Category({ name, description });
  const created = await category.save();
  res.status(201).json(created);
}));

module.exports = router;
