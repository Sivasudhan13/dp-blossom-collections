import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Gem,
  ShoppingBag,
  Sparkles,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  ExternalLink,
  RefreshCw,
  IndianRupee,
  Package,
  CalendarHeart,
} from 'lucide-react';
import LoginGate from './components/LoginGate';
import ProductFormModal from './components/ProductFormModal';
import { API_BASE, parseJsonSafe } from './config';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Gem },
  { id: 'orders', label: 'Orders', icon: ShoppingBag },
  { id: 'consultations', label: 'Consultations', icon: CalendarHeart },
];

export default function App() {
  const [authed, setAuthed] = useState(
    () => Boolean(localStorage.getItem('dp_admin_token'))
  );
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    pendingConsultations: 0,
    recentOrders: [],
  });
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const authHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${localStorage.getItem('dp_admin_token') || ''}`,
  });

  const handleLogout = useCallback(() => {
    localStorage.removeItem('dp_admin_token');
    setAuthed(false);
  }, []);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const headers = {
        Authorization: `Bearer ${localStorage.getItem('dp_admin_token') || ''}`,
      };
      const [sRes, pRes, oRes, cRes] = await Promise.all([
        fetch(`${API_BASE}/api/admin/stats`, { headers }),
        fetch(`${API_BASE}/api/admin/products`, { headers }),
        fetch(`${API_BASE}/api/admin/orders`, { headers }),
        fetch(`${API_BASE}/api/admin/consultations`, { headers }),
      ]);
      if (sRes.status === 401) {
        handleLogout();
        return;
      }
      const [sData, pData, oData, cData] = await Promise.all([
        parseJsonSafe(sRes),
        parseJsonSafe(pRes),
        parseJsonSafe(oRes),
        parseJsonSafe(cRes),
      ]);
      setStats(sData);
      setProducts(pData.products || []);
      setOrders(oData.orders || []);
      setConsultations(cData.consultations || []);
    } catch (err) {
      console.error('Failed to sync admin data:', err);
    } finally {
      setLoading(false);
    }
  }, [handleLogout]);

  useEffect(() => {
    if (authed) fetchAll();
  }, [authed, fetchAll]);

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Remove this creation from the catalog?')) return;
    const res = await fetch(`${API_BASE}/api/admin/products/${id}`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (!res.ok) {
      const err = await parseJsonSafe(res).catch(() => ({}));
      alert(err.message || 'Failed to delete product');
      return;
    }
    fetchAll();
  };

  const handleOrderStatus = async (id, status) => {
    const res = await fetch(`${API_BASE}/api/admin/orders/${id}/status`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      const err = await parseJsonSafe(res).catch(() => ({}));
      alert(err.message || 'Failed to update order status');
      return;
    }
    fetchAll();
  };

  const handleConsultStatus = async (id, status) => {
    const res = await fetch(`${API_BASE}/api/admin/consultations/${id}/status`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      const err = await parseJsonSafe(res).catch(() => ({}));
      alert(err.message || 'Failed to update consultation status');
      return;
    }
    fetchAll();
  };

  if (!authed) {
    return <LoginGate onLogin={() => setAuthed(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#120E0C] text-[#FAF7F2] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-68 bg-[#181310] border-b lg:border-b-0 lg:border-r border-[#C99E48]/25 p-5 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center gap-3 pb-6 border-b border-white/10">
            <div className="w-10 h-10 rounded-full bg-[#120E0C] border border-[#C99E48] flex items-center justify-center font-serif text-lg text-[#E6C67A]">
              DP
            </div>
            <div>
              <p className="font-serif text-xl tracking-wider uppercase">DP Blossom</p>
              <p className="text-[10px] uppercase tracking-[0.25em] text-[#E6C67A]">
                Atelier Admin
              </p>
            </div>
          </div>

          <nav className="mt-6 flex lg:flex-col gap-2 overflow-x-auto">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-3 px-4 py-3 rounded-2xl text-xs uppercase tracking-[0.16em] font-medium transition-colors cursor-pointer shrink-0 ${
                    active ? 'text-[#120E0C]' : 'text-[#FAF7F2]/70 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="adminTabPill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#C99E48] to-[#E6C67A] -z-0"
                    />
                  )}
                  <Icon className="w-4 h-4 relative z-10" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:flex flex-col gap-2 pt-6 border-t border-white/10">
          <a
            href="https://dp-blossom-collections.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-[#E6C67A] transition-colors"
          >
            <span>View Live Storefront</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs text-[#FAF7F2]/60 hover:text-[#FFB4C2] transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
          <p className="px-4 pt-2 text-[10px] uppercase tracking-[0.22em] text-[#FAF7F2]/40">
            Developed by <span className="text-[#E6C67A]">INMY</span>
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.25em] text-[#E6C67A]">
              <Sparkles className="w-3 h-3" />
              {stats.source === 'in-memory'
                ? 'In-Memory Mode (Set MONGODB_URI on Render for persistent DB)'
                : 'MongoDB Atlas Live Sync'}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl capitalize mt-1">
              {activeTab}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={fetchAll}
              className="px-4 py-2.5 rounded-full border border-white/15 text-xs uppercase tracking-wider flex items-center gap-2 hover:border-[#C99E48] transition cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
            {activeTab === 'products' && (
              <button
                type="button"
                onClick={() => {
                  setEditingProduct(null);
                  setModalOpen(true);
                }}
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#C99E48] to-[#E6C67A] text-[#120E0C] text-xs uppercase tracking-wider font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add Product
              </button>
            )}
          </div>
        </div>

        {/* Tab Views */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-8"
            >
              <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
                {[
                  {
                    label: 'Total Revenue',
                    value: `₹${(stats.totalRevenue || 0).toLocaleString('en-IN')}`,
                    icon: IndianRupee,
                  },
                  {
                    label: 'Bridal Orders',
                    value: stats.totalOrders || 0,
                    icon: ShoppingBag,
                  },
                  {
                    label: 'Catalog Creations',
                    value: stats.totalProducts || 0,
                    icon: Package,
                  },
                  {
                    label: 'Pending Consultations',
                    value: stats.pendingConsultations || 0,
                    icon: CalendarHeart,
                  },
                ].map((kpi, idx) => (
                  <motion.div
                    key={kpi.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.06 }}
                    className="p-6 rounded-3xl bg-[#1B1512] border border-[#C99E48]/25"
                  >
                    <div className="flex items-center justify-between text-[#E6C67A] mb-3">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#FAF7F2]/60">
                        {kpi.label}
                      </span>
                      <kpi.icon className="w-5 h-5" />
                    </div>
                    <p className="font-serif text-3xl font-semibold">{kpi.value}</p>
                  </motion.div>
                ))}
              </div>

              {/* Recent Orders */}
              <div className="rounded-3xl bg-[#1B1512] border border-[#C99E48]/25 p-6">
                <h2 className="font-serif text-2xl mb-4">Recent Orders</h2>
                {orders.length === 0 ? (
                  <p className="text-sm text-[#FAF7F2]/50">No orders placed yet.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="text-[11px] uppercase tracking-wider text-[#E6C67A] border-b border-white/10">
                        <tr>
                          <th className="py-3 pr-4">Order #</th>
                          <th className="py-3 pr-4">Customer</th>
                          <th className="py-3 pr-4">City</th>
                          <th className="py-3 pr-4">Total</th>
                          <th className="py-3">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {orders.slice(0, 6).map((o) => (
                          <tr key={o._id}>
                            <td className="py-3 pr-4 font-mono text-xs text-[#E6C67A]">
                              {o.orderNumber}
                            </td>
                            <td className="py-3 pr-4">{o.customerName}</td>
                            <td className="py-3 pr-4 text-[#FAF7F2]/70">{o.city}</td>
                            <td className="py-3 pr-4 font-semibold">
                              ₹{o.totalAmount?.toLocaleString('en-IN')}
                            </td>
                            <td className="py-3">
                              <span className="px-3 py-1 rounded-full text-[11px] bg-[#C99E48]/20 text-[#E6C67A]">
                                {o.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              {products.map((p) => (
                <div
                  key={p._id}
                  className="rounded-3xl bg-[#1B1512] border border-[#C99E48]/25 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#120E0C] relative overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover"
                    />
                    {p.badge && (
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#120E0C]/85 border border-[#C99E48]/50 text-[10px] uppercase tracking-wider text-[#E6C67A]">
                        {p.badge}
                      </span>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#E6C67A]">
                        {p.category}
                      </span>
                      <h3 className="font-serif text-2xl mt-1">{p.name}</h3>
                      <p className="text-xs text-[#FAF7F2]/60 mt-1 line-clamp-2">
                        {p.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="font-serif text-xl text-[#E6C67A]">
                        ₹{p.price?.toLocaleString('en-IN')}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProduct(p);
                            setModalOpen(true);
                          }}
                          className="p-2 rounded-full bg-white/5 hover:bg-[#C99E48] hover:text-[#120E0C] transition cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p._id)}
                          className="p-2 rounded-full bg-white/5 hover:bg-[#8B1E32] text-white transition cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'orders' && (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="space-y-4"
            >
              {orders.length === 0 ? (
                <div className="p-10 rounded-3xl bg-[#1B1512] border border-[#C99E48]/25 text-center text-sm text-[#FAF7F2]/60">
                  No orders found yet. Orders placed on the storefront will appear here.
                </div>
              ) : (
                orders.map((o) => (
                <div
                  key={o._id}
                  className="p-6 rounded-3xl bg-[#1B1512] border border-[#C99E48]/25 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#E6C67A]">
                        #{o.orderNumber}
                      </span>
                      <span className="text-xs text-[#FAF7F2]/50">
                        {new Date(o.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl">{o.customerName}</h3>
                    <p className="text-xs text-[#FAF7F2]/70">
                      {o.phone} • {o.address}, {o.city}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {o.items?.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full bg-[#120E0C] border border-white/10 text-xs"
                        >
                          {item.name} × {item.quantity}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className="block text-[10px] uppercase tracking-wider text-[#FAF7F2]/50">
                        Total
                      </span>
                      <span className="font-serif text-2xl text-[#E6C67A]">
                        ₹{o.totalAmount?.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <select
                      value={o.status}
                      onChange={(e) => handleOrderStatus(o._id, e.target.value)}
                      className="px-4 py-2.5 rounded-xl bg-[#120E0C] border border-[#C99E48]/40 text-xs text-[#FAF7F2] focus:outline-none cursor-pointer"
                    >
                      <option>Confirmed</option>
                      <option>Crafting</option>
                      <option>Dispatched</option>
                      <option>Delivered</option>
                    </select>
                  </div>
                </div>
              ))
              )}
            </motion.div>
          )}

          {activeTab === 'consultations' && (
            <motion.div
              key="consultations"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="grid md:grid-cols-2 gap-5"
            >
              {consultations.map((c) => (
                <div
                  key={c._id}
                  className="p-6 rounded-3xl bg-[#1B1512] border border-[#C99E48]/25 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-wider text-[#E6C67A]">
                        {c.ceremonyType}
                      </span>
                      <select
                        value={c.status}
                        onChange={(e) => handleConsultStatus(c._id, e.target.value)}
                        className="px-3 py-1 rounded-full bg-[#120E0C] border border-[#C99E48]/40 text-xs cursor-pointer"
                      >
                        <option>Pending</option>
                        <option>Contacted</option>
                        <option>Booked</option>
                        <option>Completed</option>
                      </select>
                    </div>
                    <h3 className="font-serif text-2xl mt-2">{c.name}</h3>
                    <p className="text-xs text-[#FAF7F2]/70 mt-1">
                      {c.phone} {c.eventDate ? `• Event: ${c.eventDate}` : ''}
                    </p>
                    {c.message && (
                      <p className="mt-3 text-xs text-[#FAF7F2]/80 bg-[#120E0C] p-3 rounded-xl border border-white/5">
                        {c.message}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <ProductFormModal
        isOpen={modalOpen}
        initialProduct={editingProduct}
        onClose={() => setModalOpen(false)}
        onSaved={() => fetchAll()}
      />
    </div>
  );
}
