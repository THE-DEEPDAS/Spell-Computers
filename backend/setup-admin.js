/**
 * One-time CLI helper to set or update the SINGLE admin account for Spell Computers.
 * Usage:
 *   node setup-admin.js <email> <password> [name]
 *
 * If an admin already exists, this script updates that single admin's credentials
 * (there can only ever be one admin in the database).
 */
require('dotenv').config();
const dns = require('dns');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const connectDB = require('./src/config/database');
const User = require('./src/models/User');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const run = async () => {
  const email = (process.argv[2] || process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.argv[3] || process.env.ADMIN_PASSWORD || '';
  const name = (process.argv[4] || process.env.ADMIN_NAME || 'Spell Admin').trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    console.error('Usage: node setup-admin.js <admin-email> <password> [name]');
    process.exit(1);
  }
  if (password.length < 8) {
    console.error('Error: Admin password must be at least 8 characters long.');
    process.exit(1);
  }

  await connectDB();

  const passwordHash = await bcrypt.hash(password, 12);
  const existingAdmin = await User.findOne({ role: 'admin' });

  if (existingAdmin) {
    // Check if target email belongs to a separate non-admin user
    if (existingAdmin.email !== email) {
      const conflict = await User.findOne({ email });
      if (conflict) {
        console.error(`Error: Email ${email} is already used by a regular user account.`);
        await mongoose.disconnect();
        process.exit(1);
      }
    }
    existingAdmin.email = email;
    existingAdmin.password = passwordHash;
    existingAdmin.name = name;
    existingAdmin.isEmailVerified = true;
    await existingAdmin.save();
    console.log(`Updated the single admin account: ${existingAdmin.email}`);
  } else {
    const existingByEmail = await User.findOne({ email });
    if (existingByEmail) {
      existingByEmail.role = 'admin';
      existingByEmail.password = passwordHash;
      existingByEmail.name = name;
      existingByEmail.isEmailVerified = true;
      await existingByEmail.save();
      console.log(`Promoted existing account to the single admin: ${existingByEmail.email}`);
    } else {
      await User.create({
        name,
        email,
        password: passwordHash,
        role: 'admin',
        isEmailVerified: true
      });
      console.log(`Created the single admin account: ${email}`);
    }
  }

  await mongoose.disconnect();
  process.exit(0);
};

run().catch((err) => {
  console.error('Failed to configure admin:', err.message);
  process.exit(1);
});
