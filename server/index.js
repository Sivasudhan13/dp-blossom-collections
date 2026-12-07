import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import apiRoutes from './routes/api.js';
import adminRoutes from './routes/admin.js';
import Product from './models/Product.js';
import { seedProducts } from './data/seedProducts.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/dp_blossom_collections';

app.set('trust proxy', 1);

app.use(
  helmet({
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(compression());
const normalizeOrigin = (val) => {
  try {
    return new URL(val.trim()).origin;
  } catch {
    return val.trim();
  }
};

const allowedOrigins = [
  ...(process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',').map(normalizeOrigin) : []),
  ...(process.env.ADMIN_URL ? process.env.ADMIN_URL.split(',').map(normalizeOrigin) : []),
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5174',
  'http://localhost:5000',
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, true); // allow same-origin / custom domains cleanly
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));

// Static product images
app.use(
  '/images',
  express.static(path.join(__dirname, 'public', 'images'), {
    maxAge: '7d',
  })
);

// API Routes
app.use('/api', apiRoutes);
app.use('/api/admin', adminRoutes);

// API 404 handler
app.use('/api/*', (req, res) => {
  res.status(404).json({ message: `API route not found: ${req.originalUrl}` });
});

// Serve built Admin Dashboard at /admin
const adminDist = path.join(__dirname, '..', 'admin', 'dist');
if (fs.existsSync(adminDist)) {
  app.use('/admin', express.static(adminDist, { maxAge: '1d' }));
  app.get('/admin/*', (req, res) => {
    res.sendFile(path.join(adminDist, 'index.html'));
  });
}

// Serve built Client Storefront
const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist, { maxAge: '1d' }));
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

// Global error handler
app.use((err, req, res, _next) => {
  console.error('Unhandled server error:', err);
  res.status(err.status || 500).json({
    message: err.message || 'Internal server error',
  });
});

async function connectDatabase() {
  try {
    await mongoose.connect(MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
    console.log('MongoDB connected successfully.');
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(seedProducts);
      console.log(`Auto-seeded ${seedProducts.length} products into MongoDB.`);
    }
  } catch (err) {
    console.warn(
      'MongoDB not reachable right now — running with in-memory product & order fallback.',
      err.message
    );
  }
}

connectDatabase().finally(() => {
  app.listen(PORT, () => {
    console.log(`DP Blossom Collections API running at http://localhost:${PORT}`);
  });
});
