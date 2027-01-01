const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 150 },
  email: {
    type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 254,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Enter a valid email address']
  },
  phone: {
    type: String, required: true, trim: true,
    match: [/^\+?[\d ()-]{7,25}$/, 'Enter a valid phone number'],
    validate: {
      validator: value => { const count = value.replace(/\D/g, '').length; return count >= 7 && count <= 15; },
      message: 'Phone number must contain 7 to 15 digits'
    }
  }
}, { timestamps: true, versionKey: false });

module.exports = mongoose.model('Member', memberSchema);
