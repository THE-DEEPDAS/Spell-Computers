const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const dns = require('dns');
const connectDB = require('./config/database');
const productRoutes = require('./routes/products');

dns.setServers(['8.8.8.8', '1.1.1.1']);

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Simple test route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Spell Computers API is running'
  });
});

// Add products route
app.use('/api/products', productRoutes);

// Add other routes
app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', require('./routes/users'));
app.use('/api/contact', require('./routes/contact'));

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Spell Computers Bilimora API',
    version: '1.0.0'
  });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(async () => {
    await productRoutes.seedProductsIfEmpty();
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
