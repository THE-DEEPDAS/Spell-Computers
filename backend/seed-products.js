const dns = require('dns');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dns.setServers(['8.8.8.8', '1.1.1.1']);
dotenv.config();

const starterProducts = [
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
    isFeatured: true,
    isApproved: true,
    isListed: true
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
    isFeatured: true,
    isApproved: true,
    isListed: true
  },
  {
    id: 'desktop-1',
    name: 'HP OMEN 45L Gaming Desktop',
    brand: 'HP',
    price: 249900,
    originalPrice: 279900,
    category: 'desktops',
    image: 'https://images.pexels.com/photos/159204/computer-desk-white-cafe-159204.jpeg',
    images: [
      'https://images.pexels.com/photos/159204/computer-desk-white-cafe-159204.jpeg',
      'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg'
    ],
    specs: {
      processor: 'Intel Core i7-13700K',
      ram: '32GB DDR5',
      storage: '1TB NVMe SSD',
      graphics: 'NVIDIA RTX 4070',
      chassis: 'ATX Tower',
      cooling: 'Liquid Cooling'
    },
    features: ['RGB Lighting', 'High FPS Gaming', 'Wi-Fi 6', 'Upgrade Ready'],
    inStock: true,
    rating: 4.9,
    reviews: 128,
    isFeatured: true,
    isApproved: true,
    isListed: true
  },
  {
    id: 'printer-1',
    name: 'HP LaserJet Pro M404dn',
    brand: 'HP',
    price: 18990,
    originalPrice: 22990,
    category: 'printers',
    image: 'https://images.pexels.com/photos/4226269/pexels-photo-4226269.jpeg',
    images: [
      'https://images.pexels.com/photos/4226269/pexels-photo-4226269.jpeg',
      'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg'
    ],
    specs: {
      type: 'Laser Printer',
      printSpeed: '38 ppm',
      printResolution: '1200 x 1200 dpi',
      paperSize: 'A4, Legal, Letter',
      connectivity: 'USB, Ethernet'
    },
    features: ['Auto Duplex', 'Business Ready', 'Fast Output', 'Energy Efficient'],
    inStock: true,
    rating: 4.6,
    reviews: 145,
    isFeatured: false,
    isApproved: true,
    isListed: true
  },
  {
    id: 'accessory-1',
    name: 'Logitech MX Master 3S',
    brand: 'Logitech',
    price: 8990,
    originalPrice: 10990,
    category: 'accessories',
    image: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg',
    images: [
      'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg',
      'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg'
    ],
    specs: {
      type: 'Wireless Mouse',
      connectivity: 'Bluetooth / USB receiver',
      sensors: '8000 DPI',
      battery: 'Up to 70 days'
    },
    features: ['Silent Clicks', 'Multi-device Control', 'Ergonomic Shape', 'Quick Scroll'],
    inStock: true,
    rating: 4.7,
    reviews: 301,
    isFeatured: true,
    isApproved: true,
    isListed: true
  },
  {
    id: 'gaming-1',
    name: 'ASUS ROG Strix G15',
    brand: 'ASUS',
    price: 89990,
    originalPrice: 99990,
    category: 'gaming',
    image: 'https://images.pexels.com/photos/7974/pexels-photo.jpg',
    images: [
      'https://images.pexels.com/photos/7974/pexels-photo.jpg',
      'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg'
    ],
    specs: {
      processor: 'AMD Ryzen 7 5800H',
      ram: '16GB DDR4',
      storage: '1TB SSD',
      display: '15.6-inch FHD 144Hz',
      graphics: 'NVIDIA RTX 3060'
    },
    features: ['RGB Keyboard', '144Hz Display', 'Advanced Cooling', 'Gaming Optimized'],
    inStock: true,
    rating: 4.7,
    reviews: 167,
    isFeatured: true,
    isApproved: true,
    isListed: true
  },
  {
    id: 'networking-1',
    name: 'TP-Link Archer AX5400',
    brand: 'TP-Link',
    price: 12990,
    originalPrice: 14990,
    category: 'networking',
    image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg',
    images: [
      'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg',
      'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg'
    ],
    specs: {
      standard: 'Wi-Fi 6',
      speed: '5400 Mbps',
      ports: '1 x 10G WAN, 4 x Gigabit LAN',
      coverage: 'Up to 3000 sq ft'
    },
    features: ['Dual-Band', 'Mesh Ready', 'Secure Router', 'Smart Home Friendly'],
    inStock: true,
    rating: 4.5,
    reviews: 194,
    isFeatured: false,
    isApproved: true,
    isListed: true
  }
];

const Product = require('./src/models/Product');

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 20000
    });

    console.log('MongoDB connected successfully');

    const existing = await Product.find().lean();
    const existingIds = new Set(existing.map((p) => p.id));
    const missing = starterProducts.filter((p) => !existingIds.has(p.id));

    if (missing.length === 0) {
      console.log('Database already contains products');
      await mongoose.disconnect();
      return;
    }

    const docs = missing.map((p) => ({
      ...p,
      isApproved: p.isApproved !== false,
      isListed: p.isListed !== false,
      images: Array.isArray(p.images) && p.images.length ? p.images : [p.image],
      specs: p.specs || {},
      features: Array.isArray(p.features) ? p.features : []
    }));

    await Product.insertMany(docs);

    console.log(`Inserted ${docs.length} products`);
    const total = await Product.countDocuments();
    console.log('Total products now:', total);

    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
}

seedProducts();