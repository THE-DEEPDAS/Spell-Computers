const express = require('express');
const router = express.Router();

// Submit contact form
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    
    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required'
      });
    }
    
    // Placeholder for contact form submission
    // In production, you would save this to database or send email
    
    res.json({
      success: true,
      message: 'Contact form submitted successfully',
      data: {
        id: 'contact-123',
        name,
        email,
        phone,
        message,
        submittedAt: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error submitting contact form',
      error: error.message
    });
  }
});

// Get all contact submissions (admin only)
router.get('/', async (req, res) => {
  try {
    // Placeholder for getting contact submissions
    res.json({
      success: true,
      message: 'Contact submissions retrieved successfully',
      data: []
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching contact submissions',
      error: error.message
    });
  }
});

module.exports = router;
