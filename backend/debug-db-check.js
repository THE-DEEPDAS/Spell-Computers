const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const Product = require('./src/models/Product');

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 15000 });
    const all = await Product.find().sort({ createdAt: -1 }).lean();
    console.log('COUNT', all.length);
    console.log(JSON.stringify(all.map((p) => ({ id: p.id, name: p.name, category: p.category, isApproved: p.isApproved, isListed: p.isListed })), null, 2));
    await mongoose.disconnect();
  } catch (err) {
    console.error('ERR', err.message);
    process.exit(1);
  }
})();
