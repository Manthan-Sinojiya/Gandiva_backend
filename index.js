const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

// Security Headers (Helmet)
app.use(
  helmet({
    contentSecurityPolicy: false, // Prevents blocking static inline assets/styles when serving client dist
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

// Disable Express X-Powered-By header
app.disable('x-powered-by');

// CORS Configuration
const allowedOrigins = process.env.ALLOWED_ORIGINS
  ? process.env.ALLOWED_ORIGINS.split(',').map((o) => o.trim())
  : '*';

app.use(
  cors({
    origin: allowedOrigins,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Payload Size Protection (mitigates DoS via oversized JSON bodies)
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// General Rate Limiter for all API routes (100 requests per 15 minutes)
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests from this IP. Please try again in 15 minutes.' },
});

// Strict Rate Limiter for sensitive Contact endpoints (5 requests per 15 minutes)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many project inquiries sent from this IP. Please wait 15 minutes before submitting again.' },
});

app.use('/api/', generalLimiter);
app.use('/api/contact', contactLimiter);

// Mount API Routes
app.use('/api', apiRoutes);

// MongoDB Graceful Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/manthan_portfolio';

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB successfully.');
  })
  .catch((err) => {
    console.log('⚠️ MongoDB connection warning:', err.message);
    console.log('ℹ️ Running backend API in lightweight memory mode.');
  });

const fs = require('fs');
const distPath = path.join(__dirname, '../client/dist');

// Serve Client static assets in production or whenever client build is present
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.resolve(distPath, 'index.html'));
  });
}


// Global Centralized Error Handler (prevents sensitive stack trace leakage)
app.use((err, req, res, _next) => {
  console.error('Unhandled Server Error:', err);
  const isDev = process.env.NODE_ENV === 'development';
  return res.status(err.status || 500).json({
    success: false,
    message: isDev ? err.message : 'An internal server error occurred.',
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Portfolio REST API Server running on port ${PORT}`);
});

