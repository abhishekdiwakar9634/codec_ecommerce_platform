const asyncHandler = require('express-async-handler');
const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadImage = asyncHandler(async (req, res) => {
  if (!req.files || !req.files.image) {
    res.status(400);
    throw new Error('Image file is required');
  }
  const file = req.files.image;
  const result = await cloudinary.uploader.upload(file.tempFilePath, {
    folder: 'codec-ecommerce',
  });
  res.json({ url: result.secure_url, public_id: result.public_id });
});

module.exports = { uploadImage };
