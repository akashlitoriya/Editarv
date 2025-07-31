const Project = require('../models/Project');
const uploadToCloudinary = require('../utils/cloudinaryUpload');
const deleteFromCloudinary = require('../utils/cloudinaryDelete');
const multerUpload = require('../middlewares/multerUpload');
const fs = require('fs');

// Controller for creating a project
const createProject = async (req, res) => {
  let uploadedFileIds = [];
  try {
    const { name, category, is_enabled } = req.body;
    if (!name || !category) {
      return res.status(400).json({ message: 'Name and category are required.' });
    }
    if (!req?.files || (!req.files.gallery || req.files.gallery.length === 0)) {
      return res.status(400).json({ message: 'At least one file is required in gallery.' });
    }
    if (!req.files?.gallery?.[0].mimetype.startsWith('image') && !req.files.thumbnail) {
      return res.status(400).json({ message: 'thumbnail is required.' });
    }
    const validCategories = ['video-editing', 'personal-projects', 'motion-graphics'];
    if (!validCategories.includes(category)) {
      return res.status(400).json({ message: 'Invalid category provided.' });
    }

    // Upload files to Cloudinary
    const gallery = [];
    const cloudinary_public_ids = [];
    let thumbnailUploadRes = null;
    if (!req.files.gallery[0].mimetype.startsWith('image') && req.files.thumbnail && req.files.thumbnail.length > 0) {
      thumbnailUploadRes = await uploadToCloudinary(req.files.thumbnail[0].path, 'image');
      cloudinary_public_ids.push(thumbnailUploadRes.public_id);
      uploadedFileIds.push(thumbnailUploadRes.public_id);
    }
    
    for (let i = 0; i < req.files.gallery.length; i++) {
      const file = req.files.gallery[i];
      const resourceType = file.mimetype.startsWith('image') ? 'image' : 'video';
      const result = await uploadToCloudinary(file.path, resourceType);
      gallery.push({ url: result.secure_url });
      cloudinary_public_ids.push(result.public_id);
      uploadedFileIds.push(result.public_id);
      // Remove local file after upload
      fs.unlinkSync(file.path);
    }

    const user_id = req.user.user_id;

    const project = new Project({
      name,
      category,
      thumbnail: thumbnailUploadRes?.secure_url,
      gallery,
      is_enabled: is_enabled === true || is_enabled === 'true',
      cloudinary_public_ids,
      user_id,
      file_type: req?.files?.gallery?.[0]?.mimetype?.startsWith('image') ? 'image' : 'video',
    });
    await project.save();
    res.status(201).json({ message: 'Project created successfully', project });
  } catch (error) {
    // Clean up all files in uploads directory if error occurs
    try {
      for (const item of uploadedFileIds){
        await deleteFromCloudinary(item);
      }
      const uploadsDir = __dirname.replace('controllers', 'uploads');
      const files = fs.readdirSync(uploadsDir);
      for (const file of files) {
        const filePath = `${uploadsDir}/${file}`;
        try {
          fs.unlinkSync(filePath);
        } catch (err) {
          console.error('Failed to clean up file:', filePath, err);
        }
      }
    } catch (cleanupErr) {
      console.error('Failed to clean up uploads directory:', cleanupErr);
    }
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Controller for deleting a project
const deleteProject = async (req, res) => {
  try {
    const { project_Id } = req.params;
    const project = await Project.findOne({ project_Id });
    if (!project) {
      return res.status(404).json({ message: 'Project not found.' });
    }
    // Delete all files from Cloudinary
    if (project.cloudinary_public_ids && project.cloudinary_public_ids.length > 0) {
      for (const publicId of project.cloudinary_public_ids) {
        await deleteFromCloudinary(publicId);
      }
    }
    await Project.deleteOne({ project_Id });
    res.status(200).json({ message: 'Project deleted successfully.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Controller for fetching projects
const fetchProjects = async (req, res) => {
  try {
    const { category, is_enabled, page = 1, limit = 10 } = req.query;
    const query = {};
    if (category) {
      query.category = category;
    }
    if (typeof is_enabled !== 'undefined') {
      query.is_enabled = is_enabled === 'true' || is_enabled === true;
    }
    if (req.query.user_id) {
      query.user_id = req.query.user_id;
    }
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const projects = await Project.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .select('-cloudinary_public_ids');
    const total = await Project.countDocuments(query);
    res.status(200).json({
      projects,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = { upload: multerUpload, createProject, deleteProject, fetchProjects };
