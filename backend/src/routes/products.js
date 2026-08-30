const express = require('express');
const Product = require('../models/Product');
const router = express.Router();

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
  const normalizedImages = images.length ? images : [image];
  const specs = payload.specs && typeof payload.specs === 'object' ? payload.specs : {};
  const features = Array.isArray(payload.features)
    ? payload.features.map(item => String(item).trim()).filter(Boolean)
    : String(payload.features || '')
        .split(',')
        .map(item => item.trim())
        .filter(Boolean);

  return {
    id: payload.id || `product-${Date.now()}`,
    name: String(payload.name || 'New Product').trim(),
    brand: String(payload.brand || 'Brand').trim(),
    price: Number(payload.price || 0),
    originalPrice: Number(payload.originalPrice || payload.price || 0),
    category: String(payload.category || 'laptops').trim().toLowerCase(),
    image,
    images: normalizedImages,
    specs,
    features,
    inStock: payload.inStock !== undefined ? Boolean(payload.inStock) : true,
    rating: Number(payload.rating || 4.5),
    reviews: Number(payload.reviews || 0),
    isFeatured: Boolean(payload.isFeatured),
    isApproved: payload.isApproved !== undefined ? Boolean(payload.isApproved) : true,
    isListed: payload.isListed !== undefined ? Boolean(payload.isListed) : true
  };
};

const applyFilters = (products, req) => {
  const { category, search, sort, limit = 50, includeUnlisted } = req.query;
  let result = [...products].filter(product => product.isApproved !== false);

  if (!includeUnlisted) {
    result = result.filter(product => product.isListed !== false);
  }

  if (category) {
    result = result.filter(product => product.category === String(category).trim().toLowerCase());
  }

  if (search) {
    const searchLower = String(search).trim().toLowerCase();
    result = result.filter(product =>
      product.name.toLowerCase().includes(searchLower) ||
      product.brand.toLowerCase().includes(searchLower) ||
      product.category.toLowerCase().includes(searchLower)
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

const seedProductsIfEmpty = async () => {
  try {
    const existingProducts = await Product.find().sort({ createdAt: -1 }).lean();
    const existingIds = new Set(existingProducts.map(product => product.id));
    const missingProducts = starterProducts.filter(product => !existingIds.has(product.id));

    if (existingProducts.length < starterProducts.length || missingProducts.length > 0) {
      const productsToInsert = missingProducts.map(product => ({
        ...product,
        isApproved: product.isApproved !== false,
        isListed: product.isListed !== false,
        images: Array.isArray(product.images) && product.images.length ? product.images : [product.image],
        specs: product.specs || {},
        features: Array.isArray(product.features) ? product.features : []
      }));

      if (productsToInsert.length > 0) {
        const createdProducts = await Product.insertMany(productsToInsert);
        return [...existingProducts, ...createdProducts.map(product => product.toObject ? product.toObject() : product)];
      }
    }

    return existingProducts;
  } catch (error) {
    console.error('Failed to seed default products:', error.message);
    return [];
  }
};

router.get('/', async (req, res) => {
  try {
    const products = await seedProductsIfEmpty();
    const filteredProducts = applyFilters(products, req);
    res.json({ success: true, count: filteredProducts.length, data: filteredProducts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching products', error: error.message });
  }
});

router.get('/featured', async (req, res) => {
  try {
    const baseProducts = await seedProductsIfEmpty();
    const featuredProducts = baseProducts.filter(product => product.isFeatured && product.isApproved !== false && product.isListed !== false).slice(0, 8);
    res.json({ success: true, count: featuredProducts.length, data: featuredProducts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching featured products', error: error.message });
  }
});

router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const temp = { ...req, query: { ...req.query, category } };
    const baseProducts = await seedProductsIfEmpty();
    const result = applyFilters(baseProducts, temp);
    res.json({ success: true, count: result.length, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching products by category', error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const product = normalizeProduct(req.body);
    const createdProduct = await Product.create(product);
    res.status(201).json({ success: true, message: 'Product created successfully', data: createdProduct.toObject() });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error creating product', error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const existingProduct = await Product.findOne({ id: req.params.id });
    if (!existingProduct) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const updatedProduct = normalizeProduct({ ...existingProduct.toObject(), ...req.body, id: existingProduct.id });
    const product = await Product.findOneAndUpdate({ id: req.params.id }, updatedProduct, { new: true, runValidators: true });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.json({ success: true, message: 'Product updated successfully', data: product.toObject() });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error updating product', error: error.message });
  }
});

router.patch('/:id/listing', async (req, res) => {
  try {
    const product = await Product.findOne({ id: req.params.id });
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    product.isListed = req.body.isListed !== undefined ? Boolean(req.body.isListed) : !product.isListed;
    await product.save();

    res.json({ success: true, message: 'Listing updated successfully', data: product.toObject() });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error updating listing', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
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

router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findOne({ id: req.params.id, isApproved: { $ne: false } }).lean();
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
