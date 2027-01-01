const express = require('express');
const bookRoutes = require('./routes/books');
const memberRoutes = require('./routes/members');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(express.json({ limit: '100kb' }));

app.get('/', (req, res) => {
  res.json({ message: 'Library Management System API', endpoints: ['/api/books', '/api/members'] });
});
app.use('/api/books', bookRoutes);
app.use('/api/members', memberRoutes);
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use(errorHandler);

module.exports = app;
