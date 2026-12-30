import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import skillRoutes from './routes/skillRoutes.js';
import educationRoutes from './routes/educationRoutes.js';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

const DEFAULT_DEV_ORIGINS = ['http://localhost:5173', 'http://127.0.0.1:5173'];

const normalizeOrigin = (url) => String(url || '').trim().replace(/\/+$/, '');

const envOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean);

const allowedOrigins = new Set([...DEFAULT_DEV_ORIGINS, ...envOrigins]);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no Origin header (e.g. curl, browser address bar, health checks).
      if (!origin) {
        return callback(null, true);
      }
      if (allowedOrigins.has(normalizeOrigin(origin))) {
        return callback(null, true);
      }
      const err = new Error(`CORS blocked origin: ${origin}`);
      err.statusCode = 403;
      return callback(err);
    },
    credentials: true,
  })
);
app.use(express.json());

// Root API index
app.get('/', (_req, res) => {
  res.json({
    service: 'win-portfolio-server',
    status: 'running',
    dbConnected: mongoose.connection.readyState === 1,
    endpoints: [
      '/api/health',
      '/api/profile',
      '/api/projects',
      '/api/skills',
      '/api/education',
      '/api/auth/login',
    ],
  });
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'win-portfolio-server',
    dbConnected: mongoose.connection.readyState === 1,
  });
});

// REST API routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/education', educationRoutes);

// 404 & centralized error handlers
app.use(notFoundHandler);
app.use(errorHandler);

const startServer = async () => {
  if (!MONGO_URI) {
    console.error('Error: MONGO_URI is not set in server/.env. Copy .env.example to .env and configure it.');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');

    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

startServer();
