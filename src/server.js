require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');
const connectDatabase = require('./config/database');

async function start() {
  try {
    await connectDatabase(process.env.MONGODB_URI);
    const port = process.env.PORT || 3000;
    const server = app.listen(port, () => console.log('Library API running on port ' + port));
    server.on('error', async error => {
      console.error('Server error:', error.message);
      await mongoose.disconnect();
      process.exitCode = 1;
    });
    for (const signal of ['SIGINT', 'SIGTERM']) {
      process.once(signal, () => server.close(async () => {
        await mongoose.disconnect();
      }));
    }
  } catch (error) {
    console.error('Startup failed:', error.message);
    await mongoose.disconnect();
    process.exitCode = 1;
  }
}

start();
