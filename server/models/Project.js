const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const galleryItemSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
}, { _id: false });

const ProjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  thumbnail: {
    type: String,
  },
  gallery: {
    type: [galleryItemSchema],
    default: [],
  },
  cloudinary_public_ids: {
    type: [String],
    default: [],
  },
  category: {
    type: String,
    enum: ['video-editing', 'personal-projects', 'motion-graphics'],
    required: true,
  },
  is_enabled: {
    type: Boolean,
    default: false,
  },
  project_Id: {
    type: String,
    default: uuidv4,
    unique: true,
    required: true,
  },
  user_id: {
    type: String,
    required: true,
  },
  file_type: {
    type: String,
    enum: ['image', 'video'],
    required: true,
  },
}, {
  timestamps: true,
  toJSON: {
    transform: function (doc, ret) {
      delete ret._id;
      delete ret.__v;
      return ret;
    }
  }
});

module.exports = mongoose.model('Project', ProjectSchema);
