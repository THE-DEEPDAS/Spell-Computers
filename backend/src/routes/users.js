const crypto = require('crypto');
const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const OtpToken = require('../models/OtpToken');
const { signToken, requireAuth } = require('../middleware/auth');
const { sendOtpEmail, isEmailConfigured } = require('../utils/mailer');

const router = express.Router();

const OTP_EXPIRY_MINUTES = 10;
const OTP_RESEND_COOLDOWN_SECONDS = 30;
const MAX_OTP_ATTEMPTS = 5;

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const generateOtp = () => String(crypto.randomInt(100000, 1000000));

const hashOtp = (otp) => {
  return crypto.createHash('sha256').update(String(otp)).digest('hex');
};

const timingSafeEqualHex = (a, b) => {
  try {
    const bufA = Buffer.from(a, 'hex');
    const bufB = Buffer.from(b, 'hex');
    if (bufA.length !== bufB.length) return false;
    return crypto.timingSafeEqual(bufA, bufB);
  } catch {
    return false;
  }
};

// Check if single admin has been configured (without exposing email)
router.get('/admin-status', async (_req, res) => {
  try {
    const adminExists = await User.exists({ role: 'admin' });
    res.json({
      success: true,
      data: {
        adminConfigured: Boolean(adminExists),
        emailConfigured: isEmailConfigured()
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Unable to check admin status', error: error.message });
  }
});

// Step 1 of Signup: Send email verification OTP
router.post('/send-signup-otp', async (req, res) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    const phone = String(req.body.phone || '').trim();

    if (name.length < 2) {
      return res.status(400).json({ success: false, message: 'Please enter your full name (at least 2 characters).' });
    }
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ success: false, message: 'Password must be at least 8 characters long.' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists. Please log in.' });
    }

    const existingOtp = await OtpToken.findOne({ email, purpose: 'signup' });
    if (existingOtp && existingOtp.resendAfter > new Date()) {
      const waitSeconds = Math.ceil((existingOtp.resendAfter.getTime() - Date.now()) / 1000);
      return res.status(429).json({
        success: false,
        message: `Please wait ${waitSeconds}s before requesting a new OTP.`,
        retryAfter: waitSeconds
      });
    }

    const otp = generateOtp();
    const otpHash = hashOtp(otp);
    const passwordHash = await bcrypt.hash(password, 10);
    const now = new Date();
    const expiresAt = new Date(now.getTime() + OTP_EXPIRY_MINUTES * 60 * 1000);
    const resendAfter = new Date(now.getTime() + OTP_RESEND_COOLDOWN_SECONDS * 1000);

    await OtpToken.findOneAndUpdate(
      { email, purpose: 'signup' },
      {
        email,
        purpose: 'signup',
        otpHash,
        attempts: 0,
        resendAfter,
        expiresAt,
        pendingUser: { name, passwordHash, phone }
      },
      { upsert: true, new: true }
    );

    const mailResult = await sendOtpEmail({ to: email, otp, purpose: 'signup' });
    const responsePayload = {
      success: true,
      message: mailResult.sent
        ? `A 6-digit verification code has been sent to ${email}.`
        : 'Email server is not configured. Check the backend console for the verification code.',
      data: {
        email,
        expiresInSeconds: OTP_EXPIRY_MINUTES * 60,
        resendAfterSeconds: OTP_RESEND_COOLDOWN_SECONDS,
        emailSent: mailResult.sent
      }
    };

    if (!mailResult.sent && process.env.NODE_ENV !== 'production') {
      responsePayload.data.devOtp = otp;
    }

    res.json(responsePayload);
  } catch (error) {
    console.error('send-signup-otp error:', error);
    res.status(500).json({ success: false, message: 'Failed to send verification code. Please try again.', error: error.message });
  }
});

// Step 2 of Signup: Verify email OTP & create user account
router.post('/verify-signup-otp', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const otp = String(req.body.otp || '').trim();

    if (!emailRegex.test(email) || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email and 6-digit OTP.' });
    }

    const tokenDoc = await OtpToken.findOne({ email, purpose: 'signup' });
    if (!tokenDoc || tokenDoc.expiresAt < new Date()) {
      return res.status(400).json({ success: false, message: 'OTP has expired or was not requested. Please request a new code.' });
    }

    if (tokenDoc.attempts >= MAX_OTP_ATTEMPTS) {
      await OtpToken.deleteOne({ _id: tokenDoc._id });
      return res.status(429).json({ success: false, message: 'Too many invalid attempts. Please request a new OTP.' });
    }

    if (!timingSafeEqualHex(hashOtp(otp), tokenDoc.otpHash)) {
      tokenDoc.attempts += 1;
      await tokenDoc.save();
      const remaining = Math.max(0, MAX_OTP_ATTEMPTS - tokenDoc.attempts);
      return res.status(400).json({
        success: false,
        message: `Invalid verification code. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      await OtpToken.deleteOne({ _id: tokenDoc._id });
      return res.status(409).json({ success: false, message: 'Account already exists. Please log in.' });
    }

    const user = await User.create({
      name: tokenDoc.pendingUser?.name || 'Customer',
      email,
      password: tokenDoc.pendingUser?.passwordHash,
      phone: tokenDoc.pendingUser?.phone || '',
      role: 'user',
      isEmailVerified: true
    });

    await OtpToken.deleteOne({ _id: tokenDoc._id });

    const token = signToken(user);
    res.status(201).json({
      success: true,
      message: 'Email verified and account created successfully!',
      data: {
        token,
        user: user.toSafeObject()
      }
    });
  } catch (error) {
    console.error('verify-signup-otp error:', error);
    res.status(500).json({ success: false, message: 'Error verifying OTP', error: error.message });
  }
});

// Block unverified direct registration
router.post('/register', (_req, res) => {
  res.status(400).json({
    success: false,
    message: 'Email OTP verification is required to sign up. Use /api/users/send-signup-otp and /api/users/verify-signup-otp.'
  });
});

// User / Admin login
router.post('/login', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!emailRegex.test(email) || !password) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email and password.' });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    if (!user.isEmailVerified && user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Please verify your email address before logging in.' });
    }

    const token = signToken(user);
    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: user.toSafeObject()
      }
    });
  } catch (error) {
    console.error('login error:', error);
    res.status(500).json({ success: false, message: 'Error during login', error: error.message });
  }
});

// Dedicated single-admin login endpoint
router.post('/admin/login', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');

    if (!emailRegex.test(email) || !password) {
      return res.status(400).json({ success: false, message: 'Please enter admin email and password.' });
    }

    const admin = await User.findOne({ role: 'admin' }).select('+password');
    if (!admin) {
      return res.status(503).json({
        success: false,
        message: 'Admin account is not set up yet. Run "node setup-admin.js <email> <password>" in the backend folder.'
      });
    }

    if (admin.email !== email) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid admin credentials.' });
    }

    const token = signToken(admin);
    res.json({
      success: true,
      message: 'Admin login successful',
      data: {
        token,
        user: admin.toSafeObject()
      }
    });
  } catch (error) {
    console.error('admin login error:', error);
    res.status(500).json({ success: false, message: 'Error during admin login', error: error.message });
  }
});

// Step 1 of Forgot Password (works for BOTH regular users AND the single admin)
router.post('/forgot-password', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    if (!emailRegex.test(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    const user = await User.findOne({ email });
    const genericMessage = 'If an account exists with this email, a 6-digit password reset OTP has been sent.';

    if (!user) {
      return res.json({
        success: true,
        message: genericMessage,
        data: {
          email,
          expiresInSeconds: OTP_EXPIRY_MINUTES * 60,
          resendAfterSeconds: OTP_RESEND_COOLDOWN_SECONDS
        }
      });
    }

    const existingOtp = await OtpToken.findOne({ email, purpose: 'password_reset' });
    if (existingOtp && existingOtp.resendAfter > new Date()) {
      const waitSeconds = Math.ceil((existingOtp.resendAfter.getTime() - Date.now()) / 1000);
      return res.status(429).json({
        success: false,
        message: `Please wait ${waitSeconds}s before requesting another reset code.`,
        retryAfter: waitSeconds
      });
    }

    const otp = generateOtp();
    const now = new Date();
    await OtpToken.findOneAndUpdate(
      { email, purpose: 'password_reset' },
      {
        email,
        purpose: 'password_reset',
        otpHash: hashOtp(otp),
        attempts: 0,
        resendAfter: new Date(now.getTime() + OTP_RESEND_COOLDOWN_SECONDS * 1000),
        expiresAt: new Date(now.getTime() + OTP_EXPIRY_MINUTES * 60 * 1000)
      },
      { upsert: true, new: true }
    );

    const mailResult = await sendOtpEmail({ to: email, otp, purpose: 'password_reset' });
    const payload = {
      success: true,
      message: mailResult.sent
        ? genericMessage
        : 'Email server is not configured. Check the backend console for the reset code.',
      data: {
        email,
        expiresInSeconds: OTP_EXPIRY_MINUTES * 60,
        resendAfterSeconds: OTP_RESEND_COOLDOWN_SECONDS,
        emailSent: mailResult.sent
      }
    };

    if (!mailResult.sent && process.env.NODE_ENV !== 'production') {
      payload.data.devOtp = otp;
    }

    res.json(payload);
  } catch (error) {
    console.error('forgot-password error:', error);
    res.status(500).json({ success: false, message: 'Failed to process password reset request.', error: error.message });
  }
});

// Step 2 of Forgot Password: Verify OTP & set new password (users & admin)
router.post('/reset-password', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const otp = String(req.body.otp || '').trim();
    const newPassword = String(req.body.newPassword || '');

    if (!emailRegex.test(email) || !/^\d{6}$/.test(otp)) {
      return res.status(400).json({ success: false, message: 'Please provide a valid email and 6-digit OTP.' });
    }
    if (newPassword.length < 8) {
      return res.status(400).json({ success: false, message: 'New password must be at least 8 characters long.' });
    }

    const tokenDoc = await OtpToken.findOne({ email, purpose: 'password_reset' });
    if (!tokenDoc || tokenDoc.expiresAt < new Date()) {
      return res.status(400).json({ success: false, message: 'Reset code has expired or was not requested. Please request a new one.' });
    }

    if (tokenDoc.attempts >= MAX_OTP_ATTEMPTS) {
      await OtpToken.deleteOne({ _id: tokenDoc._id });
      return res.status(429).json({ success: false, message: 'Too many invalid attempts. Please request a new reset code.' });
    }

    if (!timingSafeEqualHex(hashOtp(otp), tokenDoc.otpHash)) {
      tokenDoc.attempts += 1;
      await tokenDoc.save();
      const remaining = Math.max(0, MAX_OTP_ATTEMPTS - tokenDoc.attempts);
      return res.status(400).json({
        success: false,
        message: `Invalid reset code. ${remaining} attempt${remaining === 1 ? '' : 's'} remaining.`
      });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      await OtpToken.deleteOne({ _id: tokenDoc._id });
      return res.status(404).json({ success: false, message: 'Account not found.' });
    }

    user.password = await bcrypt.hash(newPassword, 12);
    user.isEmailVerified = true;
    await user.save();

    await OtpToken.deleteOne({ _id: tokenDoc._id });

    res.json({
      success: true,
      message: 'Password reset successfully! You can now log in with your new password.'
    });
  } catch (error) {
    console.error('reset-password error:', error);
    res.status(500).json({ success: false, message: 'Failed to reset password.', error: error.message });
  }
});

// Get authenticated user profile
router.get('/profile', requireAuth, async (req, res) => {
  res.json({
    success: true,
    message: 'Profile retrieved successfully',
    data: req.user.toSafeObject()
  });
});

// Update authenticated user profile
router.put('/profile', requireAuth, async (req, res) => {
  try {
    const allowedName = req.body.name !== undefined ? String(req.body.name).trim() : req.user.name;
    const allowedPhone = req.body.phone !== undefined ? String(req.body.phone).trim() : req.user.phone;
    const allowedAddress = req.body.address !== undefined ? String(req.body.address).trim() : req.user.address;

    if (allowedName.length < 2) {
      return res.status(400).json({ success: false, message: 'Name must be at least 2 characters long.' });
    }

    req.user.name = allowedName;
    req.user.phone = allowedPhone;
    req.user.address = allowedAddress;
    await req.user.save();

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: req.user.toSafeObject()
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating profile', error: error.message });
  }
});

// Change password while logged in (works for users & admin)
router.put('/change-password', requireAuth, async (req, res) => {
  try {
    const currentPassword = String(req.body.currentPassword || '');
    const newPassword = String(req.body.newPassword || '');

    if (!currentPassword || newPassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: 'Current password is required and new password must be at least 8 characters.'
      });
    }

    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Current password is incorrect.' });
    }

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    res.json({ success: true, message: 'Password changed successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error changing password', error: error.message });
  }
});

module.exports = router;
