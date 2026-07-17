// ===== Product Model =====
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Product title is required'],
    trim: true
  },
  category: {
    type: String,
    enum: ['her', 'him', 'unisex', 'gifts'],
    required: true
  },
  price: {
    type: Number,
    required: [true, 'Price is required']
  },
  originalPrice: {
    type: Number,
    default: null
  },
  stock: {
    type: Number,
    default: 100
  },
  images: [{
    type: String
  }],
  description: {
    type: String,
    default: ''
  },
  notes: {
    type: String, // e.g. 'Rose · Peony · White Musk'
    default: ''
  },
  scentFamily: {
    type: String,
    enum: ['floral', 'oud', 'fresh', 'sweet', 'oriental', 'woody', 'citrus'],
    default: 'floral'
  },
  size: {
    type: String,
    default: '100ml'
  },
  featured: {
    type: Boolean,
    default: false
  },
  bestseller: {
    type: Boolean,
    default: false
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
