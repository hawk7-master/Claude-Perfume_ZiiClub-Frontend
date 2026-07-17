// ===== Product Routes =====
const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect, adminOnly } = require('../middleware/auth');

// ────────────────────────────────────────
// GET /api/products — Get all products (public)
// ────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const { category, scentFamily, featured, sort } = req.query;
    const filter = { isActive: true };

    if (category) filter.category = category;
    if (scentFamily) filter.scentFamily = scentFamily;
    if (featured === 'true') filter.featured = true;

    let sortOption = { createdAt: -1 };
    if (sort === 'price-low') sortOption = { price: 1 };
    if (sort === 'price-high') sortOption = { price: -1 };
    if (sort === 'name') sortOption = { title: 1 };

    const products = await Product.find(filter).sort(sortOption);
    res.json({ success: true, count: products.length, products });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch products.' });
  }
});

// ────────────────────────────────────────
// GET /api/products/:id — Single product
// ────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch product.' });
  }
});

// ────────────────────────────────────────
// POST /api/products — Create product (admin)
// ────────────────────────────────────────
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({ success: true, message: 'Product created.', product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to create product.' });
  }
});

// ────────────────────────────────────────
// PUT /api/products/:id — Update product (admin)
// ────────────────────────────────────────
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }
    res.json({ success: true, message: 'Product updated.', product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update product.' });
  }
});

// ────────────────────────────────────────
// DELETE /api/products/:id — Delete product (admin)
// ────────────────────────────────────────
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }
    res.json({ success: true, message: 'Product deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to delete product.' });
  }
});

module.exports = router;
