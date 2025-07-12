const Project = require('../models/Project');
const uploadToCloudinary = require('../utils/cloudinaryUpload');
const deleteFromCloudinary = require('../utils/cloudinaryDelete');
const multerUpload = require('../middlewares/multerUpload');
const fs = require('fs');

// Controller for creating a project
const createProject = async (req, res) => {
  try {
    const { name, category, is_enabled } = req.body;
    if (!name || !category) {
      return res.status(400).json({ message: 'Name and category are required.' });
    }
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'At least one file is required.' });
    }
    const validCategories = ['video-editing', 'cgi', 'motion-graphics'];
    if (!validCategories.includes(category)) {
      return res.status(400).json({ message: 'Invalid category provided.' });
    }

    // Upload files to Cloudinary
    const gallery = [];
    let thumbnailUrl = '';
    const cloudinary_public_ids = [];
    for (let i = 0; i < req.files.length; i++) {
      const file = req.files[i];
      const resourceType = file.mimetype.startsWith('image') ? 'image' : 'video';
      const result = await uploadToCloudinary(file.path, resourceType);
      // First file is thumbnail
      if (i === 0) {
        thumbnailUrl = result.secure_url;
      } else {
        gallery.push({ url: result.secure_url });
      }
      
      cloudinary_public_ids.push(result.public_id);
      // Remove local file after upload
      fs.unlinkSync(file.path);
    }

    const user_id = req.user.user_id;

    const project = new Project({
      name,
      category,
      thumbnail: thumbnailUrl,
      gallery,
      is_enabled: is_enabled === true || is_enabled === 'true',
      cloudinary_public_ids,
      user_id,
    });
    await project.save();
    res.status(201).json({ message: 'Project created successfully', project });
  } catch (error) {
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
