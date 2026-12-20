const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { requireAuth, optionalAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

const generateOrderId = () => `SPELL-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

// Admin: Get all orders
router.get('/', requireAdmin, async (_req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching orders', error: error.message });
  }
});

// Authenticated user: Get own orders
router.get('/my-orders', requireAuth, async (req, res) => {
  try {
    const orders = await Order.find({
      $or: [
        { user: req.user._id },
        { 'customerInfo.email': req.user.email }
      ]
    }).sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: orders.length, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching your orders', error: error.message });
  }
});

// Create new order (works for logged-in users and guests; recomputes totals from DB)
router.post('/', optionalAuth, async (req, res) => {
  try {
    const { customerInfo, items, paymentMethod = 'cod', paymentId = '', razorpayOrderId = '' } = req.body;

    if (!customerInfo || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Customer info and cart items are required.' });
    }

    const required = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'pincode'];
    const missing = required.filter(field => !String(customerInfo[field] || '').trim());
    if (missing.length > 0) {
      return res.status(400).json({ success: false, message: `Missing required fields: ${missing.join(', ')}` });
    }

    // Look up authoritative prices from database
    const productIds = items.map(item => String(item.productId || item.id));
    const dbProducts = await Product.find({ id: { $in: productIds } }).lean();
    const productMap = new Map(dbProducts.map(p => [p.id, p]));

    const normalizedItems = [];
    let subtotal = 0;

    for (const item of items) {
      const pid = String(item.productId || item.id);
      const qty = Math.max(1, parseInt(item.quantity, 10) || 1);
      const dbProduct = productMap.get(pid);

      const price = dbProduct ? dbProduct.price : Math.max(0, Number(item.price) || 0);
      const name = dbProduct ? dbProduct.name : String(item.name || 'Product');
      const brand = dbProduct ? dbProduct.brand : String(item.brand || '');
      const image = dbProduct ? dbProduct.image : String(item.image || '');

      subtotal += price * qty;
      normalizedItems.push({ productId: pid, name, brand, price, quantity: qty, image });
    }

    const shipping = subtotal >= 25000 ? 0 : 500;
    const total = subtotal + shipping;
    const paymentStatus = paymentMethod === 'razorpay' && paymentId ? 'paid' : 'pending';

    const order = await Order.create({
      orderId: generateOrderId(),
      user: req.user ? req.user._id : null,
      customerInfo,
      items: normalizedItems,
      subtotal,
      shipping,
      total,
      paymentMethod: ['razorpay', 'cod'].includes(paymentMethod) ? paymentMethod : 'cod',
      paymentStatus,
      paymentId: String(paymentId || ''),
      razorpayOrderId: String(razorpayOrderId || ''),
      status: paymentStatus === 'paid' ? 'confirmed' : 'pending'
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      data: order.toObject()
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ success: false, message: 'Error creating order', error: error.message });
  }
});

// Get single order (owner or admin)
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const order = await Order.findOne({ orderId: req.params.id }).lean();
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    const isOwner =
      (order.user && order.user.toString() === req.user._id.toString()) ||
      order.customerInfo?.email === req.user.email;

    if (!isOwner && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching order', error: error.message });
  }
});

// Admin: Update order status
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const allowedStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
    const allowedPaymentStatuses = ['pending', 'paid', 'failed'];

    const updates = {};
    if (req.body.status && allowedStatuses.includes(req.body.status)) {
      updates.status = req.body.status;
    }
    if (req.body.paymentStatus && allowedPaymentStatuses.includes(req.body.paymentStatus)) {
      updates.paymentStatus = req.body.paymentStatus;
    }

    const order = await Order.findOneAndUpdate(
      { orderId: req.params.id },
      updates,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.json({ success: true, message: 'Order updated successfully', data: order.toObject() });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating order', error: error.message });
  }
});

module.exports = router;
