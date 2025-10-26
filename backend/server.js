// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

// Global error handlers to make startup/runtime errors easier to diagnose
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Rejection:', err);
});
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
  // exit after logging so the developer can see the stack
  process.exit(1);
});
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static folder for images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect to MongoDB if URI provided. In dev, allow server to start without DB
// so frontend (web) can be tested against request/response behavior.
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.error('❌ MongoDB connection error:', err));
} else {
  console.warn('Warning: MONGODB_URI not set — skipping MongoDB connection (dev mode)');
}

// Routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const restaurantRoutes = require('./routes/restaurants');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const cartRoutes = require('./routes/cart');
const publicRoutes = require('./routes/public');

// Main routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/restaurants', restaurantRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api', publicRoutes);

// Return JSON for unknown /api routes so frontend (web) doesn't receive HTML error pages.
// Use '/api' prefix here (not '/api/*') because path-to-regexp used by Express
// doesn't accept the literal '*' token in this position and will throw a
// PathError. Placing this middleware after the real /api routes ensures it's
// only reached when no other /api route matched.
app.use('/api', (req, res) => {
  res.status(404).json({ status: "0", message: 'API endpoint not found' });
});

// Root route
app.get('/', (req, res) => {
  res.send('✅ Food Delivery API is running');
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
