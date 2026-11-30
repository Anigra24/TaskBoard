
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();

const clientOrigin = process.env.CLIENT_URL;

if (!clientOrigin) {
  throw new Error('CLIENT_URL is not configured.');
}

app.use(
  cors({
    origin: clientOrigin,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

app.use(express.json({ limit: '10mb' }));

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'TaskBoard API is running.'
  });
});

app.use('/api/auth', authRoutes);

app.use((req, res, next) => {
  const error = new Error('API endpoint not found.');
  error.statusCode = 404;
  next(error);
});

app.use(errorMiddleware);

module.exports = app;
