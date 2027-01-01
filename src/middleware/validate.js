const mongoose = require('mongoose');

// Reject unexpected fields and coercion (such as "false" as a boolean).
const bookFields = {
  title: 'string',
  author: 'string',
  isbn: 'string',
  publishedYear: 'number',
  availability: 'boolean'
};
const memberFields = { name: 'string', email: 'string', phone: 'string' };

function validateBody(fields, required) {
  return (req, res, next) => {
    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body) || !Object.keys(body).length) {
      return res.status(400).json({ error: 'Provide a non-empty JSON object' });
    }
    if (req.method === 'POST') {
      for (const key of required) {
        if (!Object.hasOwn(body, key)) {
          return res.status(400).json({ error: key + ' is required' });
        }
      }
    }
    for (const [key, value] of Object.entries(body)) {
      if (!Object.hasOwn(fields, key)) {
        return res.status(400).json({ error: 'Unknown field: ' + key });
      }
      if (typeof value !== fields[key] ||
          (typeof value === 'string' && !value.trim()) ||
          (typeof value === 'number' && !Number.isFinite(value))) {
        return res.status(400).json({ error: key + ' must be a valid ' + fields[key] });
      }
    }
    next();
  };
}

function validateId(req, res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    return res.status(400).json({ error: 'Invalid record ID' });
  }
  next();
}

module.exports = {
  validateId,
  validateBook: validateBody(bookFields, ['title', 'author', 'isbn', 'publishedYear']),
  validateMember: validateBody(memberFields, ['name', 'email', 'phone'])
};
