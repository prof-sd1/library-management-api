const mongoose = require('mongoose');
const Book = require('../models/Book');
const Member = require('../models/Member');

async function connectDatabase(uri) {
  if (!uri) throw new Error('MONGODB_URI is missing. Copy .env.example to .env.');
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  // Ensure the unique indexes exist before accepting requests.
  await Promise.all([Book.init(), Member.init()]);
}

module.exports = connectDatabase;
