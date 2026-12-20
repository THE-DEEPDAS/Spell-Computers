const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const dns = require('dns');

// Load environment variables before importing routes that read process.env
dotenv.config();
dns.setServers(['8.8.8.8', '1.1.1.1']);

const connectDB = require('./config/database');
const productRoutes = require('./routes/products');
const { ensureSingleAdminFromEnv } = require('./utils/adminBootstrap');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve uploaded product images
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'OK',
    message: 'Spell Computers API is running'
  });
});

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', require('./routes/users'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/payments', require('./routes/payments'));

// Root endpoint
app.get('/', (_req, res) => {
  res.json({
    message: 'Welcome to Spell Computers Bilimora API',
    version: '1.0.0'
  });
});

// Error handler (including multer upload errors)
app.use((err, _req, res, _next) => {
  console.error('Server error:', err.message);
  res.status(err.status || 400).json({
    success: false,
    message: err.message || 'Internal server error'
  });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(async () => {
    await productRoutes.seedProductsIfEmpty();
    await ensureSingleAdminFromEnv();
    app.listen(PORT, () => {
      console.log(`🚀 Spell Computers Backend running on port ${PORT}`);
      console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server because MongoDB connection failed:', error.message);
    process.exit(1);
  });
