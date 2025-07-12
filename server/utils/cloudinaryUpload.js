const { cloudinary } = require('../config/cloudinary');

async function uploadToCloudinary(filePath, resourceType = 'auto') {
  const folder = process.env.CLOUDINARY_FOLDER || '';
  return cloudinary.uploader.upload(filePath, {
    resource_type: resourceType,
    folder,
  });
}

module.exports = uploadToCloudinary;
