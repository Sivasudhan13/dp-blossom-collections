import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CheckCircle2, Send } from 'lucide-react';

export default function ConsultationSection() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    ceremonyType: 'Muhurtham Bridal Jada',
    eventDate: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const apiBase = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${apiBase}/api/consultations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.message || 'Submission failed');
      }
      setSubmitted(true);
      setForm({
        name: '',
        phone: '',
        email: '',
        ceremonyType: 'Muhurtham Bridal Jada',
        eventDate: '',
        message: '',
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="consultation" className="py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="rounded-[36px] bg-gradient-to-br from-[#161210] via-[#221A16] to-[#161210] text-[#FAF7F2] p-8 sm:p-12 lg:p-16 border border-[#C99E48]/35 shadow-[0_30px_80px_rgba(22,18,16,0.22)] grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#E6C67A] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Bespoke Atelier Service
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-tight">
              Customise Your <span className="italic text-[#E6C67A]">Bridal Jada</span>
            </h2>
            <p className="text-sm sm:text-base text-[#FAF7F2]/75 leading-relaxed">
              Planning a Kanjeevaram Muhurtham, Bharatanatyam Arangetram, or Reception look?
              Share your saree palette and ceremony date—our stylists will curate a matching
              kemp, pearl, and jasmine ensemble.
            </p>
            <div className="pt-4 space-y-2 text-xs text-[#E6C67A]/90 tracking-wider uppercase">
              <p>• Custom Pearl &amp; Kemp Stone Combinations</p>
              <p>• Pan-India &amp; Worldwide Bridal Dispatch</p>
              <p>• Direct WhatsApp Video Preview Before Shipping</p>
            </div>

            {/* Related Bridal Atelier Preview Images */}
            <div className="pt-4 flex items-center gap-4">
              <div className="w-24 h-24 rounded-2xl overflow-hidden border border-[#C99E48]/50 shadow-lg shrink-0">
                <img
                  src="/images/products/bridal-tray-collection.jpeg"
                  alt="Custom Bridal Tray Curation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-24 h-24 rounded-2xl overflow-hidden border border-[#C99E48]/50 shadow-lg shrink-0">
                <img
                  src="/images/products/pearl-veni-temple-trio.jpeg"
                  alt="Pearl Veni & Temple Jhumka Styling"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-[#FAF7F2]/65 leading-relaxed">
                Curated trays matched to your Kanjeevaram silk &amp; temple jewelry.
              </p>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-8 rounded-3xl bg-[#FAF7F2]/10 border border-[#C99E48]/40 text-center space-y-4"
              >
                <CheckCircle2 className="w-12 h-12 text-[#E6C67A] mx-auto" />
                <h3 className="font-serif text-3xl">Consultation Request Received</h3>
                <p className="text-sm text-[#FAF7F2]/80 max-w-md mx-auto">
                  Our bridal styling specialist will reach out to you shortly with curated
                  tray options and video previews.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full border border-[#E6C67A]/60 text-xs uppercase tracking-[0.2em] text-[#E6C67A] hover:bg-[#E6C67A] hover:text-[#161210] transition-colors cursor-pointer"
                >
                  Send Another Request
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-6 sm:p-8 rounded-3xl bg-[#FAF7F2] text-[#161210] space-y-4 shadow-xl"
              >
                {error && (
                  <p className="text-xs text-[#8B1E32] bg-[#8B1E32]/10 p-3 rounded-xl">
                    {error}
                  </p>
                )}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#4A3F38] mb-1.5">
                      Your Name *
                    </label>
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Ananya Krishnan"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1512]/15 text-sm focus:outline-none focus:border-[#C99E48]"
                    />
                  </div>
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
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#4A3F38] mb-1.5">
                      Ceremony Type
                    </label>
                    <select
                      value={form.ceremonyType}
                      onChange={(e) => setForm({ ...form, ceremonyType: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1512]/15 text-sm focus:outline-none focus:border-[#C99E48]"
                    >
                      <option>Muhurtham Bridal Jada</option>
                      <option>Reception / Sangeet Bun</option>
                      <option>Bharatanatyam / Classical Dance</option>
                      <option>Full 6-Piece Trousseau Box</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#4A3F38] mb-1.5">
                      Ceremony Date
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
                    Saree Color &amp; Preferences
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your saree shade, hair length, or favorite Lakshmi/Peacock motifs..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#1A1512]/15 text-sm focus:outline-none focus:border-[#C99E48]"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-full bg-[#161210] text-[#FAF7F2] text-xs uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 hover:bg-[#8B1E32] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#E6C67A]" />
                  {submitting ? 'Sending Request...' : 'Request Bridal Consultation'}
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
