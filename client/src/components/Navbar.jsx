import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ShoppingBag, Sparkles, Menu, X } from 'lucide-react';

export default function Navbar({ cartCount, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Collection', href: '#collection' },
    { label: 'Craft Anatomy', href: '#anatomy' },
    { label: 'Bridal Lookbook', href: '#lookbook' },
    { label: 'Bespoke Styling', href: '#consultation' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#FAF7F2]/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(26,21,18,0.06)] py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none"
          data-cursor="HOME"
        >
          <div className="w-10 h-10 rounded-full border border-[#C99E48]/60 bg-[#161210] flex items-center justify-center text-[#E6C67A] font-serif text-lg tracking-wider group-hover:scale-105 transition-transform duration-300">
            DP
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-xl sm:text-2xl font-semibold tracking-[0.12em] uppercase text-[#161210]">
              DP Blossom
            </span>
            <span className="block text-[9px] tracking-[0.35em] uppercase text-[#8B1E32] font-medium">
              Collections
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-xs uppercase tracking-[0.2em] font-medium text-[#1A1512]/80 hover:text-[#8B1E32] transition-colors py-1 group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#C99E48] to-[#8B1E32] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <a
            href="#consultation"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C99E48]/50 text-[11px] uppercase tracking-[0.18em] font-medium text-[#1A1512] hover:bg-[#161210] hover:text-[#E6C67A] transition-all duration-300"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C99E48]" />
            Bridal Consult
          </a>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenCart}
            data-cursor="BAG"
            className="relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#161210] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-medium shadow-md hover:bg-[#2A211D] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#E6C67A]" />
            <span className="hidden sm:inline">Bag</span>
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="ml-0.5 min-w-5 h-5 px-1.5 rounded-full bg-[#8B1E32] text-white text-[10px] font-semibold flex items-center justify-center"
              >
                {cartCount}
              </motion.span>
            )}
          </motion.button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-full border border-[#1A1512]/15 text-[#1A1512]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#FAF7F2]/95 backdrop-blur-xl border-b border-[#C99E48]/20 px-6 py-5 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm uppercase tracking-[0.2em] font-medium text-[#1A1512] py-1"
            >
              {link.label}
            </a>
          ))}
        </motion.div>
      )}

      {/* Scroll Progress Gold Thread */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#8B1E32] via-[#C99E48] to-[#E6C67A]"
      />
    </header>
  );
}
