const { cloudinary } = require('../config/cloudinary');

async function deleteFromCloudinary(publicId, resourceType = 'auto') {
  return cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
}

module.exports = deleteFromCloudinary;
