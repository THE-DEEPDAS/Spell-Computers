const path = require('path');
const fs = require('fs');
const express = require('express');
const multer = require('multer');
const Product = require('../models/Product');
const { requireAdmin, optionalAuth } = require('../middleware/auth');

const router = express.Router();

const ALLOWED_CATEGORIES = ['laptops', 'printers', 'accessories', 'desktops', 'gaming', 'networking'];

// Configure local disk image uploads as a concrete alternative/fallback to Cloudinary
const uploadsDir = path.join(__dirname, '..', '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadsDir),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.jpg';
    const safeExt = ['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext) ? ext : '.jpg';
    cb(null, `product-${Date.now()}-${Math.round(Math.random() * 1e6)}${safeExt}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: Number(process.env.MAX_FILE_SIZE) || 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

const starterProducts = [
  {
    id: 'laptop-1',
    name: 'MacBook Air M2',
    brand: 'Apple',
    price: 114900,
    originalPrice: 119900,
    category: 'laptops',
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
    images: ['https://images.pexels.com/photos/18105/pexels-photo.jpg', 'https://images.pexels.com/photos/7974/pexels-photo.jpg'],
    specs: { processor: 'Apple M2 Chip', ram: '8GB Unified Memory', storage: '256GB SSD', display: '13.6-inch Liquid Retina', graphics: '8-core GPU', battery: 'Up to 18 hours', weight: '1.24 kg' },
    features: ['Touch ID', 'Backlit Keyboard', 'Force Touch Trackpad', 'Two Thunderbolt Ports'],
    description: 'Thin, fanless Apple Silicon laptop ideal for productivity, design, and all-day battery life.',
    warranty: '1 Year Apple India Warranty',
    stockQuantity: 10,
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
    images: ['https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg', 'https://images.pexels.com/photos/18105/pexels-photo.jpg'],
    specs: { processor: 'Intel Core i7-12th Gen', ram: '16GB LPDDR5', storage: '512GB SSD', display: '13.4-inch OLED Touch', graphics: 'Intel Iris Xe', battery: 'Up to 12 hours', weight: '1.26 kg' },
    features: ['OLED Display', 'Thunderbolt 4', 'Wi-Fi 6E', 'Windows Hello'],
    description: 'Precision-crafted ultrabook featuring a vibrant OLED touchscreen and sleek edge-to-edge keyboard.',
    warranty: '1 Year Dell Onsite Warranty',
    stockQuantity: 6,
    inStock: true,
    rating: 4.6,
    reviews: 156,
    isFeatured: true,
    isApproved: true,
    isListed: true
  },
  {
    id: 'laptop-3',
    name: 'HP Pavilion 15',
    brand: 'HP',
    price: 67990,
    originalPrice: 74990,
    category: 'laptops',
    image: 'https://images.pexels.com/photos/7974/pexels-photo.jpg',
    images: ['https://images.pexels.com/photos/7974/pexels-photo.jpg', 'https://images.pexels.com/photos/18105/pexels-photo.jpg'],
    specs: { processor: 'AMD Ryzen 5 5600H', ram: '8GB DDR4', storage: '512GB SSD', display: '15.6-inch FHD IPS', graphics: 'NVIDIA GTX 1650', battery: 'Up to 8 hours' },
    features: ['Gaming Keyboard', 'Fast Charging', 'Dual Speakers', 'Multiple Ports'],
    description: 'Versatile 15.6-inch laptop great for students, creators, and casual gaming.',
    warranty: '1 Year HP Warranty',
    stockQuantity: 12,
    inStock: true,
    rating: 4.4,
    reviews: 89,
    isFeatured: false,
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
    images: ['https://images.pexels.com/photos/159204/computer-desk-white-cafe-159204.jpeg', 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg'],
    specs: { processor: 'Intel Core i7-13700K', ram: '32GB DDR5', storage: '1TB NVMe SSD', graphics: 'NVIDIA RTX 4070', chassis: 'ATX Tower', cooling: 'Liquid Cooling' },
    features: ['RGB Lighting', 'High FPS Gaming', 'Wi-Fi 6', 'Upgrade Ready'],
    description: 'High-performance liquid-cooled gaming desktop engineered for 4K gaming and heavy creative workloads.',
    warranty: '1 Year HP Onsite Warranty',
    stockQuantity: 4,
    inStock: true,
    rating: 4.9,
    reviews: 128,
    isFeatured: true,
    isApproved: true,
    isListed: true
  },
  {
    id: 'desktop-2',
    name: 'Lenovo Legion Tower 5',
    brand: 'Lenovo',
    price: 199900,
    originalPrice: 229900,
    category: 'desktops',
    image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg',
    images: ['https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg', 'https://images.pexels.com/photos/159204/computer-desk-white-cafe-159204.jpeg'],
    specs: { processor: 'AMD Ryzen 7 7700', ram: '16GB DDR5', storage: '1TB SSD', graphics: 'RTX 4060', cooling: 'Air Cooling' },
    features: ['Balanced Performance', 'Expandable Storage', 'Quiet Cooling', 'Modern Design'],
    description: 'Quiet, easily upgradeable desktop built for reliable gaming and multitasking.',
    warranty: '1 Year Lenovo Warranty',
    stockQuantity: 5,
    inStock: true,
    rating: 4.8,
    reviews: 112,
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
    images: ['https://images.pexels.com/photos/4226269/pexels-photo-4226269.jpeg', 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg'],
    specs: { type: 'Laser Printer', printSpeed: '38 ppm', printResolution: '1200 x 1200 dpi', paperSize: 'A4, Legal, Letter', connectivity: 'USB, Ethernet' },
    features: ['Auto Duplex', 'Business Ready', 'Fast Output', 'Energy Efficient'],
    description: 'Fast monochrome laser printer with automatic two-sided printing for busy offices.',
    warranty: '1 Year HP Warranty',
    stockQuantity: 9,
    inStock: true,
    rating: 4.6,
    reviews: 145,
    isFeatured: false,
    isApproved: true,
    isListed: true
  },
  {
    id: 'printer-2',
    name: 'Canon PIXMA G3020',
    brand: 'Canon',
    price: 14990,
    originalPrice: 17990,
    category: 'printers',
    image: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg',
    images: ['https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg', 'https://images.pexels.com/photos/4226269/pexels-photo-4226269.jpeg'],
    specs: { type: 'Inkjet All-in-One', printSpeed: '9.1 ipm (Color)', printResolution: '4800 x 1200 dpi', paperSize: 'A4, Letter, Legal', connectivity: 'USB, Wi-Fi' },
    features: ['Refillable Ink Tanks', 'Wireless Printing', 'Scan & Copy', 'Borderless Printing'],
    description: 'Cost-effective Wi-Fi ink tank printer for home offices and students.',
    warranty: '1 Year Canon Warranty',
    stockQuantity: 15,
    inStock: true,
    rating: 4.4,
    reviews: 203,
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
    images: ['https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg', 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg'],
    specs: { type: 'Wireless Mouse', connectivity: 'Bluetooth / USB receiver', sensors: '8000 DPI', battery: 'Up to 70 days' },
    features: ['Silent Clicks', 'Multi-device Control', 'Ergonomic Shape', 'Quick Scroll'],
    description: 'Flagship ergonomic mouse with quiet clicks and ultra-fast MagSpeed scrolling.',
    warranty: '1 Year Logitech Warranty',
    stockQuantity: 20,
    inStock: true,
    rating: 4.7,
    reviews: 301,
    isFeatured: true,
    isApproved: true,
    isListed: true
  },
  {
    id: 'accessory-2',
    name: 'Mechanical Keyboard Pro',
    brand: 'Redragon',
    price: 5590,
    originalPrice: 6990,
    category: 'accessories',
    image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg',
    images: ['https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg', 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg'],
    specs: { type: 'Mechanical Keyboard', layout: 'Full Size', switch: 'Blue Switch', backlight: 'RGB' },
    features: ['Hot-Swap Keys', 'Gaming Layout', 'Durable Build', 'Programmable Macros'],
    description: 'Tactile full-size RGB mechanical keyboard with hot-swappable switches.',
    warranty: '1 Year Brand Warranty',
    stockQuantity: 18,
    inStock: true,
    rating: 4.5,
    reviews: 219,
    isFeatured: false,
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
    images: ['https://images.pexels.com/photos/7974/pexels-photo.jpg', 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg'],
    specs: { processor: 'AMD Ryzen 7 5800H', ram: '16GB DDR4', storage: '1TB SSD', display: '15.6-inch FHD 144Hz', graphics: 'NVIDIA RTX 3060' },
    features: ['RGB Keyboard', '144Hz Display', 'Advanced Cooling', 'Gaming Optimized'],
    description: 'Competitive esports gaming laptop with 144Hz display and RTX 3060 graphics.',
    warranty: '1 Year ASUS Warranty',
    stockQuantity: 7,
    inStock: true,
    rating: 4.7,
    reviews: 167,
    isFeatured: true,
    isApproved: true,
    isListed: true
  },
  {
    id: 'gaming-2',
    name: 'MSI GF63 Thin',
    brand: 'MSI',
    price: 74990,
    originalPrice: 82990,
    category: 'gaming',
    image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg',
    images: ['https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg', 'https://images.pexels.com/photos/7974/pexels-photo.jpg'],
    specs: { processor: 'Intel Core i5-12450H', ram: '16GB DDR4', storage: '512GB SSD', display: '15.6-inch FHD 144Hz', graphics: 'NVIDIA GTX 1650' },
    features: ['Thin Profile', 'High Refresh Display', 'Cooling Boost', 'Fast Boot'],
    description: 'Lightweight 15.6-inch gaming laptop built for portability and solid 1080p performance.',
    warranty: '1 Year MSI Warranty',
    stockQuantity: 8,
    inStock: true,
    rating: 4.5,
    reviews: 142,
    isFeatured: false,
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
    images: ['https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg', 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg'],
    specs: { standard: 'Wi-Fi 6', speed: '5400 Mbps', ports: '1 x 10G WAN, 4 x Gigabit LAN', coverage: 'Up to 3000 sq ft' },
    features: ['Dual-Band', 'Mesh Ready', 'Secure Router', 'Smart Home Friendly'],
    description: 'High-speed dual-band Wi-Fi 6 router designed for homes and small offices.',
    warranty: '3 Years TP-Link Warranty',
    stockQuantity: 14,
    inStock: true,
    rating: 4.5,
    reviews: 194,
    isFeatured: false,
    isApproved: true,
    isListed: true
  },
  {
    id: 'networking-2',
    name: 'NETGEAR Nighthawk RAX70',
    brand: 'NETGEAR',
    price: 15990,
    originalPrice: 18990,
    category: 'networking',
    image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg',
    images: ['https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg', 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg'],
    specs: { standard: 'Wi-Fi 6', speed: '7200 Mbps', ports: '1 x 10G WAN, 4 x Gigabit LAN', coverage: 'Up to 3500 sq ft' },
    features: ['Beamforming', 'Parental Controls', 'USB Port', 'Easy Setup'],
    description: 'Tri-band Wi-Fi 6 router delivering ultra-low latency for gaming and 4K streaming.',
    warranty: '1 Year NETGEAR Warranty',
    stockQuantity: 11,
    inStock: true,
    rating: 4.6,
    reviews: 177,
    isFeatured: true,
    isApproved: true,
    isListed: true
  }
];

const normalizeProduct = (payload = {}) => {
  const images = Array.isArray(payload.images)
    ? payload.images.map(item => String(item).trim()).filter(Boolean)
    : [];

  const image = String(payload.image || images[0] || '').trim() || 'https://images.pexels.com/photos/18105/pexels-photo.jpg';
  const normalizedImages = images.length ? Array.from(new Set([image, ...images])) : [image];

  const specs = payload.specs && typeof payload.specs === 'object' && !Array.isArray(payload.specs)
    ? payload.specs
    : {};

  const features = Array.isArray(payload.features)
    ? payload.features.map(item => String(item).trim()).filter(Boolean)
    : String(payload.features || '')
        .split(',')
        .map(item => item.trim())
        .filter(Boolean);

  const rawCategory = String(payload.category || 'laptops').trim().toLowerCase();
  const category = ALLOWED_CATEGORIES.includes(rawCategory) ? rawCategory : 'laptops';

  const price = Math.max(0, Number(payload.price) || 0);
  const originalPrice = Math.max(price, Number(payload.originalPrice) || price);
  const stockQuantity = Math.max(0, parseInt(payload.stockQuantity ?? 0, 10) || 0);
  const rating = Math.min(5, Math.max(0, Number(payload.rating ?? 4.5) || 0));
  const reviews = Math.max(0, parseInt(payload.reviews ?? 0, 10) || 0);

  return {
    id: payload.id ? String(payload.id).trim() : `product-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    name: String(payload.name || '').trim(),
    brand: String(payload.brand || '').trim(),
    price,
    originalPrice,
    category,
    image,
    images: normalizedImages,
    specs,
    features,
    description: String(payload.description || '').trim(),
    warranty: String(payload.warranty || '1 Year').trim(),
    stockQuantity,
    inStock: payload.inStock !== undefined ? Boolean(payload.inStock) : stockQuantity > 0,
    rating,
    reviews,
    isFeatured: Boolean(payload.isFeatured),
    isApproved: payload.isApproved !== undefined ? Boolean(payload.isApproved) : true,
    isListed: payload.isListed !== undefined ? Boolean(payload.isListed) : true
  };
};

const applyFilters = (products, req) => {
  const { category, search, sort, limit = 100, includeUnlisted } = req.query;
  const isAdmin = req.user?.role === 'admin';
  const showUnlisted = isAdmin && (includeUnlisted === 'true' || includeUnlisted === '1');

  let result = [...products].filter(product => product.isApproved !== false);

  if (!showUnlisted) {
    result = result.filter(product => product.isListed !== false);
  }

  if (category && category !== 'all') {
    result = result.filter(product => product.category === String(category).trim().toLowerCase());
  }

  if (search) {
    const searchLower = String(search).trim().toLowerCase();
    result = result.filter(product =>
      String(product.name || '').toLowerCase().includes(searchLower) ||
      String(product.brand || '').toLowerCase().includes(searchLower) ||
      String(product.category || '').toLowerCase().includes(searchLower) ||
      String(product.description || '').toLowerCase().includes(searchLower)
    );
  }

  if (sort) {
    switch (sort) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    }
  }

  if (limit) {
    result = result.slice(0, parseInt(limit, 10));
  }

  return result;
};

// Seed ONLY when the products collection is completely empty (so deleted items stay deleted!)
const seedProductsIfEmpty = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(starterProducts);
      console.log(`Seeded ${starterProducts.length} starter products into empty database.`);
    }
  } catch (error) {
    console.error('Failed to seed default products:', error.message);
  }
};

// Admin image upload endpoint (saves to /uploads)
router.post('/upload-image', requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No image file provided.' });
  }
  const baseUrl = `${req.protocol}://${req.get('host')}`;
  const url = `${baseUrl}/uploads/${req.file.filename}`;
  res.json({ success: true, message: 'Image uploaded successfully', data: { url } });
});

// Public GET all products (includeUnlisted honored only for authenticated admin)
router.get('/', optionalAuth, async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    const filteredProducts = applyFilters(products, req);
    res.json({ success: true, count: filteredProducts.length, data: filteredProducts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching products', error: error.message });
  }
});

router.get('/featured', async (_req, res) => {
  try {
    const featuredProducts = await Product.find({
      isFeatured: true,
      isApproved: { $ne: false },
      isListed: { $ne: false }
    })
      .sort({ createdAt: -1 })
      .limit(8)
      .lean();

    res.json({ success: true, count: featuredProducts.length, data: featuredProducts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching featured products', error: error.message });
  }
});

router.get('/category/:category', optionalAuth, async (req, res) => {
  try {
    const { category } = req.params;
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    const temp = { ...req, user: req.user, query: { ...req.query, category } };
    const result = applyFilters(products, temp);
    res.json({ success: true, count: result.length, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching products by category', error: error.message });
  }
});

// Admin-only create
router.post('/', requireAdmin, async (req, res) => {
  try {
    const product = normalizeProduct(req.body);
    if (!product.name || !product.brand) {
      return res.status(400).json({ success: false, message: 'Product name and brand are required.' });
    }
    const createdProduct = await Product.create(product);
    res.status(201).json({ success: true, message: 'Product created successfully', data: createdProduct.toObject() });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error creating product', error: error.message });
  }
});

// Admin-only update
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const existingProduct = await Product.findOne({ id: req.params.id });
    if (!existingProduct) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const updatedData = normalizeProduct({
      ...existingProduct.toObject(),
      ...req.body,
      id: existingProduct.id
    });

    if (!updatedData.name || !updatedData.brand) {
      return res.status(400).json({ success: false, message: 'Product name and brand are required.' });
    }

    const product = await Product.findOneAndUpdate(
      { id: req.params.id },
      updatedData,
      { new: true, runValidators: true }
    );

    res.json({ success: true, message: 'Product updated successfully', data: product.toObject() });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error updating product', error: error.message });
  }
});

// Admin-only listing toggle
router.patch('/:id/listing', requireAdmin, async (req, res) => {
  try {
    const product = await Product.findOne({ id: req.params.id });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    product.isListed = req.body.isListed !== undefined ? Boolean(req.body.isListed) : !product.isListed;
    await product.save();

    res.json({
      success: true,
      message: product.isListed ? 'Product listed on storefront' : 'Product delisted from storefront',
      data: product.toObject()
    });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error updating listing', error: error.message });
  }
});

// Admin-only delete
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await Product.findOneAndDelete({ id: req.params.id });
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, message: 'Product deleted successfully' });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error deleting product', error: error.message });
  }
});

// Public single product detail
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const isAdmin = req.user?.role === 'admin';
    const query = { id: req.params.id, isApproved: { $ne: false } };
    if (!isAdmin) {
      query.isListed = { $ne: false };
    }
    const product = await Product.findOne(query).lean();
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching product', error: error.message });
  }
});

module.exports = router;
module.exports.seedProductsIfEmpty = seedProductsIfEmpty;
