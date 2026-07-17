// ===== Auth Routes =====
const express = require('express');
const router = express.Router();
const validator = require('validator');
const User = require('../models/User');
const { protect, generateToken } = require('../middleware/auth');
const { sendWelcomeEmail } = require('../utils/email');

// ────────────────────────────────────────
// POST /api/auth/signup
// ────────────────────────────────────────
router.post('/signup', async (req, res) => {
  try {
    const { email, password, fullName, phone, gender } = req.body;

    // Validate email
    if (!email || !validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
    }

    // Validate password
    if (!password || password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists.' });
    }

    // Create new user
    const user = await User.create({
      email: email.toLowerCase(),
      passwordHash: password, // Will be hashed by pre-save hook
      fullName: fullName || '',
      phone: phone || '',
      gender: gender || ''
    });

    // Generate token
    const token = generateToken(user._id);

    // Send welcome email (async, don't wait)
    sendWelcomeEmail(user.email, user.fullName);

    res.status(201).json({
      success: true,
      message: 'Account created successfully! Welcome to Cloudé.',
      token,
      user: user.toJSON()
    });

  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// ────────────────────────────────────────
// POST /api/auth/login
// ────────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    // Find user
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    // Generate token
    const token = generateToken(user._id);

    res.json({
      success: true,
      message: `Welcome back, ${user.fullName || 'fragrance lover'}!`,
      token,
      user: user.toJSON()
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// ────────────────────────────────────────
// GET /api/auth/me — Get current user
// ────────────────────────────────────────
router.get('/me', protect, async (req, res) => {
  res.json({ success: true, user: req.user });
});

// ────────────────────────────────────────
// PUT /api/auth/profile — Update profile
// ────────────────────────────────────────
router.put('/profile', protect, async (req, res) => {
  try {
    const { fullName, phone, gender, preferences, addresses } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    if (fullName !== undefined) user.fullName = fullName;
    if (phone !== undefined) user.phone = phone;
    if (gender !== undefined) user.gender = gender;
    if (preferences !== undefined) user.preferences = preferences;
    if (addresses !== undefined) user.addresses = addresses;

    await user.save();

    res.json({ success: true, message: 'Profile updated.', user: user.toJSON() });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// ────────────────────────────────────────
// PUT /api/auth/wishlist — Toggle wishlist item
// ────────────────────────────────────────
router.put('/wishlist', protect, async (req, res) => {
  try {
    const { productId, productName, action } = req.body; // action: 'add' or 'remove'

    const user = await User.findById(req.user._id);

    if (action === 'add') {
      const exists = user.wishlist.find(w => w.productId === productId);
      if (!exists) {
        user.wishlist.push({ productId, productName });
      }
    } else {
      user.wishlist = user.wishlist.filter(w => w.productId !== productId);
    }

    await user.save();
    res.json({ success: true, wishlist: user.wishlist });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
