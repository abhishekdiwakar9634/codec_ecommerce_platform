const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const Order = require('../models/orderModel');
const Product = require('../models/productModel');
const Category = require('../models/categoryModel');

const getAdminSummary = asyncHandler(async (req, res) => {
  const usersCount = await User.countDocuments();
  const productsCount = await Product.countDocuments();
  const ordersCount = await Order.countDocuments();
  const categoriesCount = await Category.countDocuments();

  const salesData = await Order.aggregate([
    {
      $group: {
        _id: null,
        totalSales: { $sum: '$totalPrice' },
      },
    },
  ]);

  res.json({
    usersCount,
    productsCount,
    ordersCount,
    categoriesCount,
    totalSales: salesData[0]?.totalSales || 0,
  });
});

module.exports = { getAdminSummary };
