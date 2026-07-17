// ===== Suggestion / Feedback Model =====
const mongoose = require('mongoose');

const suggestionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  email: {
    type: String,
    required: true
  },
  fullName: {
    type: String,
    default: 'Anonymous'
  },
  type: {
    type: String,
    enum: ['suggestion', 'complaint', 'feedback', 'feature-request', 'luxury-request'],
    default: 'feedback'
  },
  message: {
    type: String,
    required: [true, 'Message is required'],
    maxlength: 2000
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: null
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'urgent'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['new', 'read', 'replied', 'resolved', 'archived'],
    default: 'new'
  },
  adminReply: {
    type: String,
    default: ''
  },
  repliedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Suggestion', suggestionSchema);
