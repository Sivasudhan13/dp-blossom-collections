import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Sparkles, ArrowRight } from 'lucide-react';

export default function LoginGate({ onLogin }) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const apiBase = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${apiBase}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(
          `Server returned non-JSON response (HTTP ${res.status}). Ensure backend is running.`
        );
      }
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Invalid passcode');
      }
      localStorage.setItem('dp_admin_token', data.token);
      onLogin(data.admin);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#120E0C] px-4 relative overflow-hidden">
      <div className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#C99E48]/12 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#8B1E32]/15 blur-[120px]" />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md rounded-3xl bg-[#1B1512] border border-[#C99E48]/35 p-8 sm:p-10 shadow-2xl relative z-10"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-full bg-[#120E0C] border border-[#C99E48] flex items-center justify-center font-serif text-xl text-[#E6C67A]">
            DP
          </div>
          <div>
            <p className="font-serif text-2xl tracking-wider uppercase text-[#FAF7F2]">
              DP Blossom
            </p>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#E6C67A]">
              Atelier Admin Portal
            </p>
          </div>
        </div>

        <h1 className="font-serif text-3xl text-[#FAF7F2] mb-2">Welcome Back</h1>
        <p className="text-xs text-[#FAF7F2]/60 mb-6">
          Enter your atelier passcode to manage collections, bridal orders, and consultations.
        </p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-[#8B1E32]/20 border border-[#8B1E32]/50 text-xs text-[#FFB4C2]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-[0.2em] text-[#E6C67A] mb-2">
              Atelier Passcode
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#C99E48] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode..."
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[#120E0C] border border-[#C99E48]/30 text-sm text-[#FAF7F2] focus:outline-none focus:border-[#E6C67A]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#C99E48] to-[#E6C67A] text-[#120E0C] text-xs uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2 hover:brightness-110 transition cursor-pointer"
          >
            {loading ? 'Verifying...' : 'Enter Atelier Dashboard'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
          <span className="text-[11px] text-[#FAF7F2]/50 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#C99E48]" />
            Default: <code className="text-[#E6C67A]">dpblossom2026</code>
          </span>
          <button
            type="button"
            onClick={() => setPasscode('dpblossom2026')}
            className="text-[11px] uppercase tracking-wider text-[#E6C67A] hover:underline cursor-pointer"
          >
            Auto-fill
          </button>
        </div>
      </motion.div>
    </div>
  );
}
