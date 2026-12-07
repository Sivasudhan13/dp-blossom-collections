import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClearCart,
}) {
  const [step, setStep] = useState('bag'); // 'bag' | 'checkout' | 'success'
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [orderResult, setOrderResult] = useState(null);

  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    eventDate: '',
    notes: '',
  });

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const apiBase = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${apiBase}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({
            productId: i._id || i.slug,
            name: i.name,
            price: i.price,
            quantity: i.quantity,
            image: i.image,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Order failed');
      setOrderResult(data.order);
      onClearCart();
      setStep('success');
    } catch (err) {
      setError(err.message || 'Could not place order. Please check your details.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setStep('bag');
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="drawer-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 z-[85] bg-[#161210]/65 backdrop-blur-sm"
          />
          <motion.aside
            key="drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 bottom-0 z-[90] w-full max-w-md bg-[#FAF7F2] shadow-2xl border-l border-[#C99E48]/30 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#1A1512]/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#8B1E32]" />
                <h3 className="font-serif text-2xl font-medium text-[#161210]">
                  {step === 'bag' && 'Your Bridal Bag'}
                  {step === 'checkout' && 'Delivery Details'}
                  {step === 'success' && 'Order Confirmed'}
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-9 h-9 rounded-full border border-[#1A1512]/15 flex items-center justify-center hover:bg-[#161210] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6">
              {step === 'bag' && (
                <>
                  {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-16">
                      <div className="w-16 h-16 rounded-full bg-[#F2EAE0] flex items-center justify-center mb-4">
                        <ShoppingBag className="w-7 h-7 text-[#C99E48]" />
                      </div>
                      <p className="font-serif text-2xl text-[#161210]">Your bag is empty</p>
                      <p className="text-xs text-[#6B5E55] mt-2 max-w-xs">
                        Explore our handcrafted jasmine &amp; temple kemp ornaments to begin your bridal curation.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {items.map((item) => (
                        <motion.div
                          layout
                          key={item.slug}
                          className="flex gap-4 p-3.5 rounded-2xl bg-[#F2EAE0]/70 border border-[#C99E48]/25"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-24 rounded-xl object-cover shrink-0"
                          />
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="font-serif text-lg font-medium text-[#161210] leading-tight">
                                {item.name}
                              </h4>
                              <p className="text-xs text-[#8B1E32] font-semibold mt-1">
                                ₹{item.price.toLocaleString('en-IN')}
                              </p>
                            </div>
                            <div className="flex items-center justify-between mt-3">
                              <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF7F2] border border-[#1A1512]/15 px-2 py-1">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.slug, item.quantity - 1)}
                                  className="p-1 hover:text-[#8B1E32] cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-xs font-semibold w-4 text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.slug, item.quantity + 1)}
                                  className="p-1 hover:text-[#8B1E32] cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemove(item.slug)}
                                className="text-[#6B5E55] hover:text-[#8B1E32] transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <form id="checkout-form" onSubmit={handleCheckout} className="space-y-4">
                  {error && (
                    <div className="p-3 rounded-xl bg-[#8B1E32]/10 border border-[#8B1E32]/30 text-xs text-[#8B1E32]">
                      {error}
                    </div>
                  )}
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#4A3F38] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      value={form.customerName}
                      onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                      placeholder="Divya Priya"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1512]/15 text-sm focus:outline-none focus:border-[#C99E48]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#4A3F38] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1512]/15 text-sm focus:outline-none focus:border-[#C99E48]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-[#4A3F38] mb-1.5">
                        Event Date
                      </label>
                      <input
                        type="date"
                        value={form.eventDate}
                        onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1512]/15 text-sm focus:outline-none focus:border-[#C99E48]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#4A3F38] mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="bride@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1512]/15 text-sm focus:outline-none focus:border-[#C99E48]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#4A3F38] mb-1.5">
                      Delivery Address *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Street, Apartment, Landmark"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1512]/15 text-sm focus:outline-none focus:border-[#C99E48]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#4A3F38] mb-1.5">
                      City &amp; Pincode *
                    </label>
                    <input
                      required
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      placeholder="Chennai - 600001"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1512]/15 text-sm focus:outline-none focus:border-[#C99E48]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#4A3F38] mb-1.5">
                      Styling Notes
                    </label>
                    <input
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="e.g. Match matte gold tone for Kanjeevaram"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1512]/15 text-sm focus:outline-none focus:border-[#C99E48]"
                    />
                  </div>
                </form>
              )}

              {step === 'success' && orderResult && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-[#1B4D3E]/15 text-[#1B4D3E] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-[#8B1E32] font-semibold">
                    Order Confirmed
                  </p>
                  <h4 className="font-serif text-3xl text-[#161210]">
                    Thank you, {orderResult.customerName}
                  </h4>
                  <p className="text-sm text-[#4A3F38]">
                    Your heirloom order{' '}
                    <span className="font-semibold text-[#161210]">
                      #{orderResult.orderNumber}
                    </span>{' '}
                    has been recorded. Our atelier will confirm dispatch details on{' '}
                    {orderResult.phone}.
                  </p>
                  <div className="p-4 rounded-2xl bg-[#F2EAE0] border border-[#C99E48]/30 text-sm">
                    Total Payable: <strong>₹{orderResult.totalAmount.toLocaleString('en-IN')}</strong>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && step === 'bag' && (
              <div className="p-6 border-t border-[#1A1512]/10 bg-[#FAF7F2] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#6B5E55]">
                    Subtotal
                  </span>
                  <span className="font-serif text-2xl font-semibold text-[#161210]">
                    ₹{subtotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-4 rounded-full bg-[#161210] text-[#FAF7F2] text-xs uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 hover:bg-[#8B1E32] transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4 text-[#E6C67A]" />
                </button>
              </div>
            )}

            {step === 'checkout' && (
              <div className="p-6 border-t border-[#1A1512]/10 bg-[#FAF7F2] flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-5 py-3.5 rounded-full border border-[#1A1512]/20 text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  disabled={submitting}
                  className="flex-1 py-3.5 rounded-full bg-[#8B1E32] text-white text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#6E1525] transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? 'Confirming...' : `Confirm • ₹${subtotal.toLocaleString('en-IN')}`}
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
