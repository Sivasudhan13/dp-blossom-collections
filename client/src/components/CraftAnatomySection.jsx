import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Layers, Gem, Flower2, ShieldCheck } from 'lucide-react';

const HOTSPOTS = [
  {
    id: 'jasmine',
    title: 'Layered Matte-Ivory Jasmine Petals',
    tag: 'Layer 01 • Botanical Crown',
    x: '22%',
    y: '34%',
    icon: Flower2,
    detail:
      'Double-tiered sculptural white jasmine petals hand-stitched to mimic fresh Madurai Malli blooms—retaining their crisp ivory silhouette from Muhurtham to Reception.',
  },
  {
    id: 'kasu',
    title: 'Embossed Lakshmi Kasu Gold Coins',
    tag: 'Layer 02 • Temple Heritage',
    x: '68%',
    y: '28%',
    icon: Layers,
    detail:
      'Eight scalloped 22k matte-gold plated temple coins engraved with traditional relief motifs, forming a radiant sunburst halo.',
  },
  {
    id: 'kemp',
    title: 'Cabochon Ruby & Emerald Kemp',
    tag: 'Layer 03 • Stone Setting',
    x: '56%',
    y: '54%',
    icon: Gem,
    detail:
      'Teardrop crimson kemp stones paired with an inner ring of deep forest-emerald square cabochons for authentic South Indian bridal contrast.',
  },
  {
    id: 'lakshmi',
    title: 'Raised Nakshi Goddess Lakshmi Core',
    tag: 'Layer 04 • Sacred Centerpiece',
    x: '41%',
    y: '36%',
    icon: ShieldCheck,
    detail:
      'Intricately cast antique-finish Goddess Lakshmi medallion seated on a lotus—symbolizing grace, prosperity, and auspicious beginnings.',
  },
];

export default function CraftAnatomySection() {
  const [activeId, setActiveId] = useState('lakshmi');
  const activeSpot = HOTSPOTS.find((h) => h.id === activeId) || HOTSPOTS[0];

  return (
    <section id="anatomy" className="py-24 lg:py-32 bg-[#F2EAE0]/65 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-14">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#8B1E32] font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C99E48]" />
            Interactive Macro Study
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl font-medium text-[#161210] mt-3 leading-tight"
          >
            Anatomy of an <span className="italic text-[#8B1E32]">Heirloom</span> Blossom
          </motion.h2>
          <p className="mt-4 text-[#4A3F38] text-base leading-relaxed">
            Tap or hover any gold marker on our Mahalakshmi Kasu Blossom to inspect the four
            artisanal layers that compose every DP Blossom piece.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Interactive Hotspot Image */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl overflow-hidden shadow-[0_28px_70px_rgba(22,18,16,0.16)] border border-[#C99E48]/40 bg-[#161210] aspect-[4/3]"
              data-cursor="INSPECT"
            >
              <img
                src="/images/products/lakshmi-kasu-blossom.jpeg"
                alt="Mahalakshmi Kasu Coin Blossom Craftsmanship"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161210]/55 via-transparent to-transparent pointer-events-none" />

              {HOTSPOTS.map((spot) => {
                const isActive = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    onMouseEnter={() => setActiveId(spot.id)}
                    style={{ left: spot.x, top: spot.y }}
                    aria-label={spot.title}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none cursor-pointer z-20"
                  >
                    {/* Pulse Ring */}
                    <span
                      className={`absolute inset-0 rounded-full animate-ping ${
                        isActive ? 'bg-[#E6C67A]/70' : 'bg-white/40'
                      }`}
                    />
                    <span
                      className={`relative flex items-center justify-center w-9 h-9 rounded-full border-2 transition-all duration-300 shadow-lg ${
                        isActive
                          ? 'bg-[#8B1E32] border-[#E6C67A] text-white scale-115'
                          : 'bg-[#161210]/85 border-[#C99E48] text-[#E6C67A] hover:scale-110'
                      }`}
                    >
                      <span className="w-2 h-2 rounded-full bg-current" />
                    </span>
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-5 space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpot.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="p-8 rounded-3xl bg-[#FAF7F2] border border-[#C99E48]/40 shadow-[0_18px_50px_rgba(22,18,16,0.08)]"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#161210] text-[#E6C67A] flex items-center justify-center">
                    <activeSpot.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.22em] font-semibold text-[#8B1E32]">
                    {activeSpot.tag}
                  </span>
                </div>
                <h3 className="font-serif text-3xl font-medium text-[#161210] leading-snug">
                  {activeSpot.title}
                </h3>
                <p className="mt-4 text-[#4A3F38] leading-relaxed text-sm sm:text-base">
                  {activeSpot.detail}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Layer Selector List */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {HOTSPOTS.map((spot) => {
                const active = spot.id === activeId;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    className={`text-left px-4 py-3 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      active
                        ? 'bg-[#161210] text-[#FAF7F2] border-[#161210] shadow-md'
                        : 'bg-[#FAF7F2]/70 text-[#1A1512] border-[#1A1512]/10 hover:border-[#C99E48]'
                    }`}
                  >
                    <span
                      className={`block text-[10px] uppercase tracking-[0.18em] ${
                        active ? 'text-[#E6C67A]' : 'text-[#8B1E32]'
                      }`}
                    >
                      {spot.tag.split('•')[0]}
                    </span>
                    <span className="block font-serif text-base font-medium mt-0.5 truncate">
                      {spot.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
