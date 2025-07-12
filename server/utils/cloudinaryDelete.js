const { cloudinary } = require('../config/cloudinary');

async function deleteFromCloudinary(publicId) {
  return cloudinary.uploader.destroy(publicId);
}

module.exports = deleteFromCloudinary;
