import express from 'express';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import Consultation from '../models/Consultation.js';
import { seedProducts } from '../data/seedProducts.js';

const router = express.Router();

// In-memory fallback store if MongoDB is offline
const memoryOrders = [];
const memoryConsultations = [];
const memoryProducts = seedProducts.map((p, idx) => ({
  _id: `mem-${idx + 1}`,
  ...p,
}));

const isDbConnected = () => mongoose.connection.readyState === 1;

// Health Check
router.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    brand: 'DP Blossom Collections',
    dbStatus: isDbConnected() ? 'connected' : 'in-memory-fallback',
    timestamp: new Date().toISOString(),
  });
});

// GET /api/products
router.get('/products', async (req, res) => {
  try {
    const { category, search, featured, sort } = req.query;

    if (!isDbConnected()) {
      let filtered = [...memoryProducts];
      if (category && category !== 'All') {
        filtered = filtered.filter((p) => p.category === category);
      }
      if (featured === 'true') {
        filtered = filtered.filter((p) => p.featured);
      }
      if (search) {
        const q = search.toLowerCase();
        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
      }
      if (sort === 'price-asc') filtered.sort((a, b) => a.price - b.price);
      if (sort === 'price-desc') filtered.sort((a, b) => b.price - a.price);
      return res.json({ products: filtered, source: 'in-memory' });
    }

    const query = {};
    if (category && category !== 'All') query.category = category;
    if (featured === 'true') query.featured = true;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } },
      ];
    }

    let sortObj = { featured: -1, createdAt: 1 };
    if (sort === 'price-asc') sortObj = { price: 1 };
    if (sort === 'price-desc') sortObj = { price: -1 };

    const products = await Product.find(query).sort(sortObj).lean();
    res.json({ products, source: 'mongodb' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products', error: err.message });
  }
});

// GET /api/products/:slug
router.get('/products/:slug', async (req, res) => {
  try {
    if (!isDbConnected()) {
      const product = memoryProducts.find((p) => p.slug === req.params.slug);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      return res.json({ product });
    }
    const product = await Product.findOne({ slug: req.params.slug }).lean();
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json({ product });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch product', error: err.message });
  }
});

// POST /api/orders
router.post('/orders', async (req, res) => {
  try {
    const { customerName, phone, email, address, city, eventDate, notes, items } =
      req.body;

    if (!customerName || !phone || !address || !city || !items?.length) {
      return res.status(400).json({
        message: 'Please provide customer name, phone, address, city, and at least one item.',
      });
    }

    const totalAmount = items.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity),
      0
    );
    const orderNumber = `DPB-${Date.now().toString().slice(-6)}-${Math.floor(
      100 + Math.random() * 900
    )}`;

    const orderPayload = {
      orderNumber,
      customerName,
      phone,
      email: email || '',
      address,
      city,
      eventDate: eventDate || '',
      notes: notes || '',
      items,
      totalAmount,
      status: 'Confirmed',
    };

    if (!isDbConnected()) {
      const memOrder = { _id: `ord-${Date.now()}`, ...orderPayload, createdAt: new Date() };
      memoryOrders.push(memOrder);
      return res.status(201).json({ order: memOrder, source: 'in-memory' });
    }

    const order = await Order.create(orderPayload);
    res.status(201).json({ order, source: 'mongodb' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to place order', error: err.message });
  }
});

// POST /api/consultations
router.post('/consultations', async (req, res) => {
  try {
    const { name, phone, email, ceremonyType, eventDate, message } = req.body;
    if (!name || !phone) {
      return res.status(400).json({ message: 'Name and phone number are required.' });
    }

    const payload = {
      name,
      phone,
      email: email || '',
      ceremonyType: ceremonyType || 'Muhurtham Bridal Jada',
      eventDate: eventDate || '',
      message: message || '',
    };

    if (!isDbConnected()) {
      const memConsult = { _id: `con-${Date.now()}`, ...payload, createdAt: new Date() };
      memoryConsultations.push(memConsult);
      return res.status(201).json({ consultation: memConsult, source: 'in-memory' });
    }

    const consultation = await Consultation.create(payload);
    res.status(201).json({ consultation, source: 'mongodb' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to submit consultation', error: err.message });
  }
});

export default router;
