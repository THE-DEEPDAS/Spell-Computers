const express = require('express');
const ContactMessage = require('../models/ContactMessage');
const NewsletterSubscriber = require('../models/NewsletterSubscriber');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Submit contact form
router.post('/', async (req, res) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const phone = String(req.body.phone || '').trim();
    const subject = String(req.body.subject || 'General Inquiry').trim();
    const message = String(req.body.message || '').trim();

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
    }
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    const doc = await ContactMessage.create({ name, email, phone, subject, message });

    res.status(201).json({
      success: true,
      message: 'Thank you for contacting us! Our team will get back to you soon.',
      data: doc.toObject()
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error submitting contact form', error: error.message });
  }
});

// Admin: Get all contact submissions
router.get('/', requireAdmin, async (_req, res) => {
  try {
    const messages = await ContactMessage.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: messages.length, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching contact submissions', error: error.message });
  }
});

// Admin: Update contact status
router.patch('/:id', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    if (!['new', 'read', 'resolved'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const updated = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Message not found' });
    }

    res.json({ success: true, message: 'Status updated', data: updated.toObject() });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating status', error: error.message });
  }
});

// Subscribe to newsletter
router.post('/newsletter', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    const existing = await NewsletterSubscriber.findOne({ email });
    if (existing) {
      return res.json({
        success: true,
        message: 'You are already subscribed to our newsletter!',
        data: existing.toObject()
      });
    }

    const subscriber = await NewsletterSubscriber.create({ email });
    res.status(201).json({
      success: true,
      message: 'Successfully subscribed to Spell Computers newsletter!',
      data: subscriber.toObject()
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error subscribing to newsletter', error: error.message });
  }
});

// Admin: Get all newsletter subscribers
router.get('/newsletter', requireAdmin, async (_req, res) => {
  try {
    const subscribers = await NewsletterSubscriber.find().sort({ createdAt: -1 }).lean();
    res.json({ success: true, count: subscribers.length, data: subscribers });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching subscribers', error: error.message });
  }
});

module.exports = router;
