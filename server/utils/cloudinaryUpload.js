const { cloudinary } = require('../config/cloudinary');

async function uploadToCloudinary(filePath, resourceType = 'auto') {
  try {
    const folder = process.env.CLOUDINARY_FOLDER || '';
    return cloudinary.uploader.upload(filePath, {
      resource_type: resourceType,
      folder,
    });
  } catch (err) {
    throw new Error(err.message);
  }
}

module.exports = uploadToCloudinary;
