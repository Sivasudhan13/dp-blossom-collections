import { seedProducts } from './seedProducts.js';

export const memoryProducts = seedProducts.map((p, idx) => ({
  _id: `mem-${idx + 1}`,
  ...p,
  createdAt: new Date().toISOString(),
}));

export const memoryOrders = [];
export const memoryConsultations = [];
