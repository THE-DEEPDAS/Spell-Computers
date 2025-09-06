const express = require('express');
const router = express.Router();

// Mock products data for development
const mockProducts = [
  {
    id: 'laptop-1',
    name: 'MacBook Air M2',
    brand: 'Apple',
    price: 114900,
    originalPrice: 119900,
    category: 'laptops',
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
    images: [
      'https://images.pexels.com/photos/18105/pexels-photo.jpg',
      'https://images.pexels.com/photos/7974/pexels-photo.jpg'
    ],
    specs: {
      processor: 'Apple M2 Chip',
      ram: '8GB Unified Memory',
      storage: '256GB SSD',
      display: '13.6-inch Liquid Retina',
      graphics: '8-core GPU',
      battery: 'Up to 18 hours',
      weight: '1.24 kg'
    },
    features: ['Touch ID', 'Backlit Keyboard', 'Force Touch Trackpad', 'Two Thunderbolt Ports'],
    inStock: true,
    rating: 4.8,
    reviews: 234,
    isFeatured: true
  },
  {
    id: 'laptop-2',
    name: 'Dell XPS 13 Plus',
    brand: 'Dell',
    price: 159900,
    originalPrice: 179900,
    category: 'laptops',
    image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg',
    images: [
      'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg',
      'https://images.pexels.com/photos/18105/pexels-photo.jpg'
    ],
    specs: {
      processor: 'Intel Core i7-12th Gen',
      ram: '16GB LPDDR5',
      storage: '512GB SSD',
      display: '13.4-inch OLED Touch',
      graphics: 'Intel Iris Xe',
      battery: 'Up to 12 hours',
      weight: '1.26 kg'
    },
    features: ['OLED Display', 'Thunderbolt 4', 'Wi-Fi 6E', 'Windows Hello'],
    inStock: true,
    rating: 4.6,
    reviews: 156,
    isFeatured: true
  }
];

// Get all products
router.get('/', async (req, res) => {
  try {
    const { category, search, sort, limit = 50 } = req.query;
    
    let products = [...mockProducts];
    
    // Filter by category
    if (category) {
      products = products.filter(product => product.category === category);
    }
    
    // Search functionality
    if (search) {
      const searchLower = search.toLowerCase();
      products = products.filter(product => 
        product.name.toLowerCase().includes(searchLower) ||
        product.brand.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower)
      );
    }
    
    // Sorting
    if (sort) {
      switch (sort) {
        case 'price-low':
          products.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          products.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          products.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          products.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
          break;
        default:
          products.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      }
    }
    
    // Limit results
    if (limit) {
      products = products.slice(0, parseInt(limit));
    }
    
    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
});

// Get featured products
router.get('/featured', async (req, res) => {
  try {
    const featuredProducts = mockProducts.filter(product => product.isFeatured).slice(0, 8);
    
    res.json({
      success: true,
      count: featuredProducts.length,
      data: featuredProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching featured products',
      error: error.message
    });
  }
});

// Get products by category
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const { sort, limit = 50 } = req.query;
    
    let products = mockProducts.filter(product => product.category === category);
    
    // Sorting
    if (sort) {
      switch (sort) {
        case 'price-low':
          products.sort((a, b) => a.price - b.price);
          break;
        case 'price-high':
          products.sort((a, b) => b.price - a.price);
          break;
        case 'rating':
          products.sort((a, b) => b.rating - a.rating);
          break;
        case 'newest':
          products.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
          break;
        default:
          products.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      }
    }
    
    // Limit results
    if (limit) {
      products = products.slice(0, parseInt(limit));
    }
    
    res.json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products by category',
      error: error.message
    });
  }
});

// Get product by ID (must be last to avoid catching other routes)
router.get('/:id', async (req, res) => {
  try {
    const product = mockProducts.find(p => p.id === req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message
    });
  }
});

module.exports = router;
