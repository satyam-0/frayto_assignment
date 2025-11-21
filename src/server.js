require('dotenv').config();
const http = require('http');
const mongoose = require('mongoose');
const app = require('./app');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sessions_db';

(async () => {
  try {
    await mongoose.connect(MONGO_URI);
    logger.info('Mongo connected');
    const server = http.createServer(app);
    server.listen(PORT, () => logger.info(`Server listening on ${PORT}`));

    const shutdown = () => {
      logger.info('Shutting down');
      server.close(() => {
        mongoose.connection.close(false, () => process.exit(0));
      });
    };
    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);
  } catch (err) {
    console.error('Mongo connection failed', err);
    process.exit(1);
  }
})();