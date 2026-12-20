const crypto = require('crypto');
const express = require('express');
const router = express.Router();

let Razorpay;
let razorpay = null;

try {
  Razorpay = require('razorpay');
  if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
  }
} catch (_error) {
  // Razorpay package optional when running COD / offline mode
}

// Create payment order
router.post('/create-order', async (req, res) => {
  try {
    if (!razorpay) {
      return res.status(503).json({
        success: false,
        message: 'Online payment gateway is not configured. Please use Cash on Delivery.',
        error: 'RAZORPAY_NOT_CONFIGURED'
      });
    }

    const { amount, currency = 'INR', receipt } = req.body;
    if (!amount || !receipt) {
      return res.status(400).json({ success: false, message: 'Amount and receipt are required' });
    }

    const order = await razorpay.orders.create({
      amount: Math.round(Number(amount) * 100),
      currency,
      receipt,
      payment_capture: 1
    });

    res.json({
      success: true,
      message: 'Payment order created successfully',
      data: {
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        receipt: order.receipt,
        keyId: process.env.RAZORPAY_KEY_ID
      }
    });
  } catch (error) {
    console.error('Payment order creation error:', error);
    res.status(500).json({ success: false, message: 'Error creating payment order', error: error.message });
  }
});

// Verify payment signature using HMAC-SHA256
router.post('/verify-payment', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Payment verification parameters are required' });
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) {
      return res.status(503).json({ success: false, message: 'Payment gateway secret not configured.' });
    }

    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Invalid payment signature.' });
    }

    res.json({
      success: true,
      message: 'Payment verified successfully',
      data: { orderId: razorpay_order_id, paymentId: razorpay_payment_id }
    });
  } catch (error) {
    console.error('Payment verification error:', error);
    res.status(500).json({ success: false, message: 'Error verifying payment', error: error.message });
  }
});

// Get available payment methods
router.get('/methods', (_req, res) => {
  res.json({
    success: true,
    data: [
      {
        id: 'cod',
        name: 'Cash / UPI on Delivery',
        description: 'Pay when your order is delivered or at our Bilimora store',
        enabled: true
      },
      {
        id: 'razorpay',
        name: 'Online Payment (Razorpay)',
        description: 'Credit/Debit Cards, UPI, Net Banking',
        enabled: Boolean(razorpay)
      }
    ]
  });
});

module.exports = router;
