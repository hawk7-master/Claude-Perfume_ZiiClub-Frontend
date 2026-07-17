// ===== Order Routes =====
const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { protect } = require('../middleware/auth');
const { sendOrderEmail } = require('../utils/email');

// ────────────────────────────────────────
// POST /api/orders — Create new order
// ────────────────────────────────────────
router.post('/', protect, async (req, res) => {
  try {
    const { products, totalPrice, paymentMethod, shippingAddress, notes } = req.body;

    // Validate
    if (!products || products.length === 0) {
      return res.status(400).json({ success: false, message: 'Order must contain at least one product.' });
    }
    if (!totalPrice || totalPrice <= 0) {
      return res.status(400).json({ success: false, message: 'Invalid total price.' });
    }

    // Create order
    const order = await Order.create({
      userId: req.user._id,
      userEmail: req.user.email,
      products,
      totalPrice,
      paymentMethod: paymentMethod || 'cod',
      shippingAddress: shippingAddress || {},
      notes: notes || ''
    });

    // Send confirmation email (async)
    sendOrderEmail(req.user.email, order);

    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      order
    });

  } catch (error) {
    console.error('Order error:', error);
    res.status(500).json({ success: false, message: 'Failed to place order.' });
  }
});

// ────────────────────────────────────────
// GET /api/orders/my-orders — User's orders
// ────────────────────────────────────────
router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id })
      .sort({ createdAt: -1 });

    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch orders.' });
  }
});

// ────────────────────────────────────────
// GET /api/orders/:id — Single order detail
// ────────────────────────────────────────
router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    // Ensure user owns this order (unless admin)
    if (order.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch order.' });
  }
});

module.exports = router;
