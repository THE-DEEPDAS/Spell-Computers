const mongoose = require('mongoose');

const otpTokenSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    index: true
  },
  purpose: {
    type: String,
    required: true,
    enum: ['signup', 'password_reset'],
    index: true
  },
  otpHash: {
    type: String,
    required: true
  },
  attempts: {
    type: Number,
    default: 0
  },
  resendAfter: {
    type: Date,
    required: true
  },
  pendingUser: {
    name: { type: String, trim: true },
    passwordHash: { type: String },
    phone: { type: String, trim: true, default: '' }
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expires: 0 }
  }
}, {
  timestamps: true
});

otpTokenSchema.index({ email: 1, purpose: 1 }, { unique: true });

module.exports = mongoose.model('OtpToken', otpTokenSchema);
