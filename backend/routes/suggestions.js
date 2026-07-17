// ===== Suggestion Routes =====
const express = require('express');
const router = express.Router();
const Suggestion = require('../models/Suggestion');
const { protect } = require('../middleware/auth');
const { sendSuggestionEmail } = require('../utils/email');

// ────────────────────────────────────────
// POST /api/suggestions — Submit feedback
// ────────────────────────────────────────
router.post('/', protect, async (req, res) => {
  try {
    const { message, type, rating } = req.body;

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Please enter your feedback.' });
    }

    const suggestion = await Suggestion.create({
      userId: req.user._id,
      email: req.user.email,
      fullName: req.user.fullName || 'Anonymous',
      type: type || 'feedback',
      message: message.trim(),
      rating: rating || null
    });

    // Send thank-you email
    sendSuggestionEmail(req.user.email, req.user.fullName);

    res.status(201).json({
      success: true,
      message: 'Thank you for your feedback! We truly value your input.',
      suggestion
    });

  } catch (error) {
    console.error('Suggestion error:', error);
    res.status(500).json({ success: false, message: 'Failed to submit feedback.' });
  }
});

// ────────────────────────────────────────
// GET /api/suggestions/my-feedback — User's feedback
// ────────────────────────────────────────
router.get('/my-feedback', protect, async (req, res) => {
  try {
    const suggestions = await Suggestion.find({ userId: req.user._id })
      .sort({ createdAt: -1 });

    res.json({ success: true, count: suggestions.length, suggestions });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch feedback.' });
  }
});

module.exports = router;
