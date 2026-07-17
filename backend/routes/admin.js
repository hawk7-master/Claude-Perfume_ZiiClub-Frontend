// ===== Admin Routes =====
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Order = require('../models/Order');
const Suggestion = require('../models/Suggestion');
const { protect, adminOnly } = require('../middleware/auth');

// All admin routes require auth + admin role
router.use(protect, adminOnly);

// ────────────────────────────────────────
// GET /api/admin/dashboard — Overview stats
// ────────────────────────────────────────
router.get('/dashboard', async (req, res) => {
  try {
    const [totalUsers, totalOrders, totalSuggestions, recentUsers, recentOrders] = await Promise.all([
      User.countDocuments(),
      Order.countDocuments(),
      Suggestion.countDocuments(),
      User.find().sort({ createdAt: -1 }).limit(5).select('fullName email createdAt'),
      Order.find().sort({ createdAt: -1 }).limit(5).select('userEmail totalPrice deliveryStatus createdAt')
    ]);

    // Revenue
    const revenueResult = await Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);
    const totalRevenue = revenueResult[0]?.total || 0;

    // Pending suggestions
    const pendingSuggestions = await Suggestion.countDocuments({ status: 'new' });

    // Today's signups
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todaySignups = await User.countDocuments({ createdAt: { $gte: today } });

    res.json({
      success: true,
      stats: {
        totalUsers,
        totalOrders,
        totalSuggestions,
        totalRevenue,
        pendingSuggestions,
        todaySignups
      },
      recentUsers,
      recentOrders
    });

  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ success: false, message: 'Failed to load dashboard.' });
  }
});

// ────────────────────────────────────────
// GET /api/admin/users — All users
// ────────────────────────────────────────
router.get('/users', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find().sort({ createdAt: -1 }).skip(skip).limit(limit).select('-passwordHash'),
      User.countDocuments()
    ]);

    res.json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      users
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch users.' });
  }
});

// ────────────────────────────────────────
// GET /api/admin/orders — All orders
// ────────────────────────────────────────
router.get('/orders', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;
    const status = req.query.status; // optional filter

    const filter = status ? { deliveryStatus: status } : {};

    const [orders, total] = await Promise.all([
      Order.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Order.countDocuments(filter)
    ]);

    res.json({
      success: true,
      total,
      page,
      pages: Math.ceil(total / limit),
      orders
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch orders.' });
  }
});

// ────────────────────────────────────────
// PUT /api/admin/orders/:id — Update order status
// ────────────────────────────────────────
router.put('/orders/:id', async (req, res) => {
  try {
    const { deliveryStatus, paymentStatus } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    if (deliveryStatus) order.deliveryStatus = deliveryStatus;
    if (paymentStatus) order.paymentStatus = paymentStatus;

    await order.save();
    res.json({ success: true, message: 'Order updated.', order });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update order.' });
  }
});

// ────────────────────────────────────────
// GET /api/admin/suggestions — All feedback
// ────────────────────────────────────────
router.get('/suggestions', async (req, res) => {
  try {
    const status = req.query.status;
    const filter = status ? { status } : {};

    const suggestions = await Suggestion.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: suggestions.length, suggestions });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch suggestions.' });
  }
});

// ────────────────────────────────────────
// PUT /api/admin/suggestions/:id/reply — Reply to feedback
// ────────────────────────────────────────
router.put('/suggestions/:id/reply', async (req, res) => {
  try {
    const { adminReply } = req.body;
    const suggestion = await Suggestion.findById(req.params.id);

    if (!suggestion) {
      return res.status(404).json({ success: false, message: 'Suggestion not found.' });
    }

    suggestion.adminReply = adminReply;
    suggestion.status = 'replied';
    suggestion.repliedAt = new Date();

    await suggestion.save();
    res.json({ success: true, message: 'Reply sent.', suggestion });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to reply.' });
  }
});

// ────────────────────────────────────────
// GET /api/admin/analytics — Customer analytics
// ────────────────────────────────────────
router.get('/analytics', async (req, res) => {
  try {
    // Top customers by order count
    const topCustomers = await Order.aggregate([
      { $group: { _id: '$userEmail', orderCount: { $sum: 1 }, totalSpent: { $sum: '$totalPrice' } } },
      { $sort: { totalSpent: -1 } },
      { $limit: 10 }
    ]);

    // Orders per month (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const monthlyOrders = await Order.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      { $group: {
        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
        count: { $sum: 1 },
        revenue: { $sum: '$totalPrice' }
      }},
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Signup trend
    const signupTrend = await User.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      { $group: {
        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
        count: { $sum: 1 }
      }},
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    // Feedback breakdown by type
    const feedbackByType = await Suggestion.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } }
    ]);

    res.json({
      success: true,
      analytics: {
        topCustomers,
        monthlyOrders,
        signupTrend,
        feedbackByType
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load analytics.' });
  }
});

module.exports = router;
