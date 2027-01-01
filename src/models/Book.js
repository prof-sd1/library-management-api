const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 200 },
  author: { type: String, required: true, trim: true, maxlength: 150 },
  isbn: {
    type: String, required: true, unique: true,
    set: value => typeof value === 'string' ? value.replace(/[\s-]/g, '').toUpperCase() : value,
    match: [/^(?:\d{9}[\dX]|\d{13})$/, 'ISBN must contain 10 or 13 characters']
  },
  publishedYear: {
    type: Number, required: true, min: 1, max: new Date().getFullYear(),
    validate: { validator: Number.isInteger, message: 'Published year must be an integer' }
  },
  availability: { type: Boolean, default: true, required: true }
}, { timestamps: true, versionKey: false });

module.exports = mongoose.model('Book', bookSchema);
