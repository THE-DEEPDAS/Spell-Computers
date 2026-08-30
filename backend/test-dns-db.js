const dns = require('dns');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

console.log('Testing DNS override and MongoDB connection...');
console.log('DNS servers:', dns.getServers());

mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 20000,
  dbName: 'spell-computers'
})
  .then(() => {
    console.log('MongoDB connected successfully');
    return mongoose.connection.db.listCollections().toArray();
  })
  .then((collections) => {
    console.log('Collections:', collections.map(c => c.name));
    process.exit(0);
  })
  .catch((error) => {
    console.error('MongoDB connection failed:');
    console.error(error.message);
    process.exit(1);
  });
