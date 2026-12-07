import express from 'express';
import crypto from 'crypto';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Consultation from '../models/Consultation.js';
import {
  memoryProducts,
  memoryOrders,
  memoryConsultations,
} from '../data/memoryStore.js';

const router = express.Router();

const ADMIN_PASSCODE = process.env.ADMIN_PASSCODE || 'dpblossom2026';
const ADMIN_SECRET = process.env.ADMIN_SECRET || 'dp-blossom-atelier-secret-key-2026';
const isDbConnected = () => mongoose.connection.readyState === 1;

function signToken(payload) {
  const data = Buffer.from(
    JSON.stringify({ ...payload, exp: Date.now() + 1000 * 60 * 60 * 24 })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', ADMIN_SECRET)
    .update(data)
    .digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token) {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.');
  const expected = crypto
    .createHmac('sha256', ADMIN_SECRET)
    .update(data)
    .digest('base64url');
  if (sig !== expected) return null;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (parsed.exp && Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ message: 'Unauthorized. Please sign in again.' });
  }
  req.admin = payload;
  next();
}

// Admin Login
router.post('/login', (req, res) => {
  const { passcode } = req.body;
  if (passcode === ADMIN_PASSCODE) {
    const token = signToken({ role: 'admin', name: 'DP Blossom Atelier' });
    return res.json({
      success: true,
      token,
      admin: { name: 'DP Blossom Atelier', role: 'Creative Director' },
    });
  }
  return res.status(401).json({ success: false, message: 'Invalid atelier passcode.' });
});

router.use(requireAdmin);

// Dashboard Overview Stats
router.get('/stats', async (req, res) => {
  try {
    if (!isDbConnected()) {
      const totalRevenue = memoryOrders.reduce(
        (sum, o) => sum + (o.totalAmount || 0),
        0
      );
      const pendingConsultations = memoryConsultations.filter(
        (c) => c.status === 'Pending' || !c.status
      ).length;
      return res.json({
        totalRevenue,
        totalOrders: memoryOrders.length,
        totalProducts: memoryProducts.length,
        totalConsultations: memoryConsultations.length,
        pendingConsultations,
        recentOrders: [...memoryOrders].reverse().slice(0, 5),
        source: 'in-memory',
      });
    }

    const [productsCount, orders, consultations] = await Promise.all([
      Product.countDocuments(),
      Order.find().sort({ createdAt: -1 }).lean(),
      Consultation.find().sort({ createdAt: -1 }).lean(),
    ]);

    const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const pendingConsultations = consultations.filter(
      (c) => c.status === 'Pending'
    ).length;

    res.json({
      totalRevenue,
      totalOrders: orders.length,
      totalProducts: productsCount,
      totalConsultations: consultations.length,
      pendingConsultations,
      recentOrders: orders.slice(0, 5),
      source: 'mongodb',
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load stats', error: err.message });
  }
});

// Products CRUD
router.get('/products', async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.json({ products: [...memoryProducts].reverse(), source: 'in-memory' });
    }
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    res.json({ products, source: 'mongodb' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load products', error: err.message });
  }
});

router.post('/products', async (req, res) => {
  try {
    const {
      name,
      subtitle,
      category,
      price,
      originalPrice,
      description,
      craftStory,
      materials,
      dimensions,
      image,
      badge,
      inStock,
      featured,
    } = req.body;

    if (!name || !category || !price || !description || !image) {
      return res.status(400).json({
        message: 'Name, category, price, description, and image are required.',
      });
    }

    const slug =
      req.body.slug ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
        '-' +
        Date.now().toString().slice(-4);

    const parsedMaterials = Array.isArray(materials)
      ? materials
      : typeof materials === 'string' && materials.trim()
      ? materials.split(',').map((m) => m.trim())
      : [];

    const payload = {
      name,
      slug,
      subtitle: subtitle || '',
      category,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      description,
      craftStory: craftStory || '',
      materials: parsedMaterials,
      dimensions: dimensions || '',
      image,
      gallery: [image],
      badge: badge || '',
      inStock: inStock !== undefined ? Boolean(inStock) : true,
      featured: Boolean(featured),
    };

    if (!isDbConnected()) {
      const created = {
        _id: `mem-${Date.now()}`,
        ...payload,
        createdAt: new Date().toISOString(),
      };
      memoryProducts.push(created);
      return res.status(201).json({ product: created, source: 'in-memory' });
    }

    const product = await Product.create(payload);
    res.status(201).json({ product, source: 'mongodb' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create product', error: err.message });
  }
});

router.put('/products/:id', async (req, res) => {
  try {
    const updates = { ...req.body };
    if (updates.price !== undefined) updates.price = Number(updates.price);
    if (updates.originalPrice !== undefined && updates.originalPrice !== '') {
      updates.originalPrice = Number(updates.originalPrice);
    }
    if (typeof updates.materials === 'string') {
      updates.materials = updates.materials
        .split(',')
        .map((m) => m.trim())
        .filter(Boolean);
    }

    if (!isDbConnected()) {
      const idx = memoryProducts.findIndex((p) => p._id === req.params.id);
      if (idx === -1) return res.status(404).json({ message: 'Product not found' });
      memoryProducts[idx] = { ...memoryProducts[idx], ...updates };
      return res.json({ product: memoryProducts[idx], source: 'in-memory' });
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updates, {
      new: true,
    }).lean();

    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ product, source: 'mongodb' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update product', error: err.message });
  }
});

router.delete('/products/:id', async (req, res) => {
  try {
    if (!isDbConnected()) {
      const idx = memoryProducts.findIndex((p) => p._id === req.params.id);
      if (idx === -1) return res.status(404).json({ message: 'Product not found' });
      memoryProducts.splice(idx, 1);
      return res.json({ success: true, id: req.params.id, source: 'in-memory' });
    }

    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.json({ success: true, id: req.params.id, source: 'mongodb' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete product', error: err.message });
  }
});

// Orders Management
router.get('/orders', async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.json({ orders: [...memoryOrders].reverse(), source: 'in-memory' });
    }
    const orders = await Order.find().sort({ createdAt: -1 }).lean();
    res.json({ orders, source: 'mongodb' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch orders', error: err.message });
  }
});

router.patch('/orders/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!isDbConnected()) {
      const idx = memoryOrders.findIndex((o) => o._id === req.params.id);
      if (idx === -1) return res.status(404).json({ message: 'Order not found' });
      memoryOrders[idx] = { ...memoryOrders[idx], status };
      return res.json({ order: memoryOrders[idx], source: 'in-memory' });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).lean();
    if (!order) return res.status(404).json({ message: 'Order not found' });
    res.json({ order, source: 'mongodb' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update order status', error: err.message });
  }
});

// Consultations Management
router.get('/consultations', async (req, res) => {
  try {
    if (!isDbConnected()) {
      return res.json({
        consultations: [...memoryConsultations].reverse(),
        source: 'in-memory',
      });
    }
    const consultations = await Consultation.find().sort({ createdAt: -1 }).lean();
    res.json({ consultations, source: 'mongodb' });
  } catch (err) {
    res
      .status(500)
      .json({ message: 'Failed to fetch consultations', error: err.message });
  }
});

router.patch('/consultations/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!isDbConnected()) {
      const idx = memoryConsultations.findIndex((c) => c._id === req.params.id);
      if (idx === -1) return res.status(404).json({ message: 'Consultation not found' });
      memoryConsultations[idx] = { ...memoryConsultations[idx], status };
      return res.json({ consultation: memoryConsultations[idx], source: 'in-memory' });
    }

    const consultation = await Consultation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).lean();
    if (!consultation) {
      return res.status(404).json({ message: 'Consultation not found' });
    }
    res.json({ consultation, source: 'mongodb' });
  } catch (err) {
    res
      .status(500)
      .json({ message: 'Failed to update consultation status', error: err.message });
  }
});

export default router;
