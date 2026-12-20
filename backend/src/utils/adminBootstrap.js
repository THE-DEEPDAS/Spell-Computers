const bcrypt = require('bcryptjs');
const User = require('../models/User');

/**
 * Ensures the single admin account exists if ADMIN_EMAIL and ADMIN_PASSWORD
 * are provided in environment variables.
 * Never creates a second admin account.
 */
const ensureSingleAdminFromEnv = async () => {
  const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || '';
  const adminName = (process.env.ADMIN_NAME || 'Spell Admin').trim();

  const existingAdmin = await User.findOne({ role: 'admin' });
  if (existingAdmin) {
    return { configured: true, email: existingAdmin.email, created: false };
  }

  if (!adminEmail || !adminPassword) {
    console.warn('No admin account exists yet. Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env or run: node setup-admin.js');
    return { configured: false, created: false };
  }

  if (adminPassword.length < 8) {
    console.warn('ADMIN_PASSWORD must be at least 8 characters long. Admin account not created.');
    return { configured: false, created: false };
  }

  const passwordHash = await bcrypt.hash(adminPassword, 12);
  const existingByEmail = await User.findOne({ email: adminEmail });

  if (existingByEmail) {
    existingByEmail.role = 'admin';
    existingByEmail.password = passwordHash;
    existingByEmail.name = adminName || existingByEmail.name;
    existingByEmail.isEmailVerified = true;
    await existingByEmail.save();
    console.log(`Promoted single admin account: ${existingByEmail.email}`);
    return { configured: true, email: existingByEmail.email, created: true };
  }

  const created = await User.create({
    name: adminName,
    email: adminEmail,
    password: passwordHash,
    role: 'admin',
    isEmailVerified: true
  });
  console.log(`Created single admin account: ${created.email}`);
  return { configured: true, email: created.email, created: true };
};

module.exports = { ensureSingleAdminFromEnv };
