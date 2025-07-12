const { cloudinary } = require('../config/cloudinary');

async function uploadToCloudinary(filePath, resourceType = 'auto') {
  return cloudinary.uploader.upload(filePath, {
    resource_type: resourceType,
  });
}

module.exports = uploadToCloudinary;
