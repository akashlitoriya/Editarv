const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  user_id: {
    type: String,
    default: uuidv4,
    unique: true,
    required: true,
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', UserSchema);
