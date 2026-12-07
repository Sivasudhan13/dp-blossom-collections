import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save } from 'lucide-react';
import { API_BASE, parseJsonSafe } from '../config';

const PRESET_IMAGES = [
  { label: 'Peacock Jhumka', path: '/images/products/peacock-kemp-jhumka.jpeg' },
  { label: 'Lakshmi Kasu', path: '/images/products/lakshmi-kasu-blossom.jpeg' },
  { label: 'Malli Lakshmi Pin', path: '/images/products/lakshmi-jasmine-pin.jpeg' },
  { label: 'Pearl Veni Trio', path: '/images/products/pearl-veni-temple-trio.jpeg' },
  { label: 'Bridal Tray Suite', path: '/images/products/bridal-tray-collection.jpeg' },
];

const CATEGORIES = [
  'Bridal Jhumka',
  'Kasu Blossom',
  'Kemp Hairpins',
  'Pearl Veni',
  'Curated Sets',
];

export default function ProductFormModal({ isOpen, initialProduct, onClose, onSaved }) {
  const [form, setForm] = useState({
    name: '',
    subtitle: '',
    category: 'Bridal Jhumka',
    price: '',
    originalPrice: '',
    description: '',
    materials: '',
    dimensions: '',
    badge: '',
    image: PRESET_IMAGES[0].path,
    inStock: true,
    featured: true,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialProduct) {
      setForm({
        name: initialProduct.name || '',
        subtitle: initialProduct.subtitle || '',
        category: initialProduct.category || 'Bridal Jhumka',
        price: initialProduct.price || '',
        originalPrice: initialProduct.originalPrice || '',
        description: initialProduct.description || '',
        materials: Array.isArray(initialProduct.materials)
          ? initialProduct.materials.join(', ')
          : '',
        dimensions: initialProduct.dimensions || '',
        badge: initialProduct.badge || '',
        image: initialProduct.image || PRESET_IMAGES[0].path,
        inStock: initialProduct.inStock !== false,
        featured: Boolean(initialProduct.featured),
      });
    } else {
      setForm({
        name: '',
        subtitle: '',
        category: 'Bridal Jhumka',
        price: '',
        originalPrice: '',
        description: '',
        materials: '',
        dimensions: '',
        badge: 'New Arrival',
        image: PRESET_IMAGES[0].path,
        inStock: true,
        featured: true,
      });
    }
    setError('');
  }, [initialProduct, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const isEdit = Boolean(initialProduct?._id);
      const url = isEdit
        ? `${API_BASE}/api/admin/products/${initialProduct._id}`
        : `${API_BASE}/api/admin/products`;
      const method = isEdit ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('dp_admin_token') || ''}`,
        },
        body: JSON.stringify(form),
      });
      const data = await parseJsonSafe(res);
      if (!res.ok) throw new Error(data.message || 'Save failed');
      onSaved(data.product, isEdit);
      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-2xl rounded-3xl bg-[#1B1512] border border-[#C99E48]/35 p-6 sm:p-8 shadow-2xl"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-3xl text-[#FAF7F2]">
              {initialProduct ? 'Edit Creation' : 'Add New Creation'}
            </h3>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-[#8B1E32]/20 border border-[#8B1E32]/50 text-xs text-[#FFB4C2]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#E6C67A] mb-1">
                  Product Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#120E0C] border border-white/15 text-sm focus:outline-none focus:border-[#C99E48]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#E6C67A] mb-1">
                  Category *
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#120E0C] border border-white/15 text-sm focus:outline-none focus:border-[#C99E48]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#E6C67A] mb-1">
                  Price (₹) *
                </label>
                <input
                  type="number"
                  required
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#120E0C] border border-white/15 text-sm focus:outline-none focus:border-[#C99E48]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#E6C67A] mb-1">
                  Original Price (₹)
                </label>
                <input
                  type="number"
                  value={form.originalPrice}
                  onChange={(e) => setForm({ ...form, originalPrice: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#120E0C] border border-white/15 text-sm focus:outline-none focus:border-[#C99E48]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#E6C67A] mb-1">
                  Badge
                </label>
                <input
                  value={form.badge}
                  onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  placeholder="Signature Bridal"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#120E0C] border border-white/15 text-sm focus:outline-none focus:border-[#C99E48]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#E6C67A] mb-1.5">
                Select Product Image *
              </label>
              <div className="grid grid-cols-5 gap-2 mb-2">
                {PRESET_IMAGES.map((img) => (
                  <button
                    key={img.path}
                    type="button"
                    onClick={() => setForm({ ...form, image: img.path })}
                    className={`rounded-xl overflow-hidden border-2 p-0.5 transition cursor-pointer ${
                      form.image === img.path
                        ? 'border-[#E6C67A] scale-105'
                        : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.path}
                      alt={img.label}
                      className="w-full h-14 object-cover rounded-lg"
                    />
                  </button>
                ))}
              </div>
              <input
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="/images/products/..."
                className="w-full px-3.5 py-2 rounded-xl bg-[#120E0C] border border-white/15 text-xs focus:outline-none focus:border-[#C99E48]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-wider text-[#E6C67A] mb-1">
                Description *
              </label>
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#120E0C] border border-white/15 text-sm focus:outline-none focus:border-[#C99E48]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#E6C67A] mb-1">
                  Materials (comma-separated)
                </label>
                <input
                  value={form.materials}
                  onChange={(e) => setForm({ ...form, materials: e.target.value })}
                  placeholder="Jasmine Petals, Kemp Stones"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#120E0C] border border-white/15 text-sm focus:outline-none focus:border-[#C99E48]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-[#E6C67A] mb-1">
                  Dimensions
                </label>
                <input
                  value={form.dimensions}
                  onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                  placeholder="Diameter 10.5 cm"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#120E0C] border border-white/15 text-sm focus:outline-none focus:border-[#C99E48]"
                />
              </div>
            </div>

            <div className="flex items-center gap-6 pt-1">
              <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.inStock}
                  onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
                  className="accent-[#C99E48]"
                />
                In Stock
              </label>
              <label className="inline-flex items-center gap-2 text-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="accent-[#C99E48]"
                />
                Featured in Collection
              </label>
            </div>

            <div className="pt-4 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-white/15 text-xs uppercase tracking-wider cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#C99E48] to-[#E6C67A] text-[#120E0C] text-xs uppercase tracking-wider font-bold flex items-center gap-2 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Creation'}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
