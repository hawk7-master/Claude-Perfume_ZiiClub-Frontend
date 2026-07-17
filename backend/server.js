// ═══════════════════════════════════════════════
// ✨ CLOUDÉ PERFUMES — Premium Backend Server ✨
// ═══════════════════════════════════════════════
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
require('dotenv').config();

const connectDB = require('./config/db');
const { apiLimiter, authLimiter } = require('./middleware/rateLimiter');

// Initialize Express
const app = express();
const PORT = process.env.PORT || 5000;

// Redirect Netlify functions requests to standard Express API routes
app.use((req, res, next) => {
  if (req.url.startsWith('/.netlify/functions/')) {
    req.url = req.url.replace('/.netlify/functions/', '/api/');
  }
  next();
});

// ───── Connect to MongoDB ─────
connectDB();

// ───── Security Middleware ─────
app.use(helmet({
  contentSecurityPolicy: false, // Allow inline styles/scripts from frontend
  crossOriginEmbedderPolicy: false
}));

app.use(cors({
  origin: process.env.CLIENT_URL || '*',
  credentials: true
}));

// ───── Body Parsers ─────
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ───── Rate Limiting ─────
app.use('/api/', apiLimiter);
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/signup', authLimiter);

// ───── Serve Static Frontend ─────
// Serves all existing HTML/CSS/JS from the frontend directory
app.use(express.static(path.join(__dirname, '../frontend')));

// ───── API Routes ─────
app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/suggestions', require('./routes/suggestions'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/products', require('./routes/products'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/recommend', require('./routes/recommend'));

// ───── Health Check ─────
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Cloudé Perfumes API is running ✨',
    timestamp: new Date().toISOString()
  });
});

// ───── Seed Admin Account ─────
const User = require('./models/User');
async function seedAdmin() {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@cloudeperfumes.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'CloudeAdmin2026!';

    const exists = await User.findOne({ email: adminEmail });
    if (!exists) {
      await User.create({
        email: adminEmail,
        passwordHash: adminPassword,
        fullName: 'Cloudé Admin',
        role: 'admin',
        isVerified: true
      });
      console.log(`👑 Admin account created: ${adminEmail}`);
    }
  } catch (err) {
    // Admin already exists or DB not connected yet — silent
  }
}

// ───── Error Handler ─────
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  res.status(500).json({ success: false, message: 'Internal server error.' });
});

// ───── Start Server ─────
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, async () => {
    console.log('');
    console.log('═══════════════════════════════════════════');
    console.log('  ✨ CLOUDÉ PERFUMES — Backend Server');
    console.log(`  🌐 http://localhost:${PORT}`);
    console.log(`  📡 API: http://localhost:${PORT}/api`);
    console.log('═══════════════════════════════════════════');
    console.log('');
    await seedAdmin();
  });
} else {
  // Run seeder in production serverless env
  seedAdmin().catch(console.error);
}

// Export for Vercel serverless deployment
module.exports = app;
