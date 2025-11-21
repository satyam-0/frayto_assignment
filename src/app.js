const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const logger = require('./utils/logger');

const sessionRoutes = require('./routes/sessions.routes');
const { errorHandler } = require('./middlewares/error.middleware');

const app = express();
app.use(helmet());
app.use(compression());
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('combined', { stream: logger.stream }));

const apiLimiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60000,
  max: Number(process.env.RATE_LIMIT_MAX) || 200,
});
app.use('/api/', apiLimiter);

app.use('/api/v1/sessions', sessionRoutes);

app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));
app.get('/ready', (req, res) => {
  const mongoose = require('mongoose');
  return mongoose.connection.readyState === 1 ? res.status(200).json({ status: 'ready' }) : res.status(503).json({ status: 'not_ready' });
});

app.use(errorHandler);

module.exports = app;