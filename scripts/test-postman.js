const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const newman = require('newman');
const app = require('../src/app');
const connectDatabase = require('../src/config/database');

async function main() {
  let mongo;
  let server;
  try {
    // Use an isolated temporary database, never the normal library database.
    const dbName = 'library_api_test_' + Date.now();
    let uri = process.env.TEST_MONGODB_URI;
    if (!uri) {
      mongo = await MongoMemoryServer.create({ instance: { dbName, args: ['--nounixsocket', '--setParameter', 'diagnosticDataCollectionEnabled=false'] } });
      uri = mongo.getUri(dbName);
    }
    // An explicitly supplied test URI must point to a dedicated test database.
    await connectDatabase(uri);
    server = await new Promise(resolve => {
      const listening = app.listen(0, '127.0.0.1', () => resolve(listening));
    });
    const summary = await new Promise((resolve, reject) => {
      newman.run({
        collection: require('../postman/Library_API.postman_collection.json'),
        envVar: [{ key: 'baseUrl', value: 'http://127.0.0.1:' + server.address().port }],
        reporters: ['cli']
      }, (error, result) => error ? reject(error) : resolve(result));
    });
    if (summary.run.failures.length) process.exitCode = 1;
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    if (server) await new Promise(resolve => server.close(resolve));
    await mongoose.disconnect();
    if (mongo) await mongo.stop();
  }
}

main();
