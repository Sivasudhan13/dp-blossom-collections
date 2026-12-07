import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function LookbookSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const yCol1 = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const yCol2 = useTransform(scrollYProgress, [0, 1], [-25, 35]);

  return (
    <section
      id="lookbook"
      ref={ref}
      className="py-24 lg:py-32 bg-[#161210] text-[#FAF7F2] relative overflow-hidden"
    >
      {/* Subtle Radial Gold Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#C99E48]/8 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-[#E6C67A] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Editorial Lookbook
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium mt-3">
              Curated for the <span className="italic text-[#E6C67A]">Muhurtham</span> Hour
            </h2>
          </div>
          <p className="text-sm text-[#FAF7F2]/70 max-w-md leading-relaxed">
            Every tray is hand-assembled in small batches—balancing feather-light wearability
            with the unmistakable richness of traditional temple nakshi and pearl work.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-8 items-center">
          {/* Left Parallax Card */}
          <motion.div style={{ y: yCol1 }} className="md:col-span-5 space-y-6">
            <div className="rounded-3xl overflow-hidden border border-[#C99E48]/30 bg-[#241C18] shadow-2xl group">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="/images/products/pearl-veni-temple-trio.jpeg"
                  alt="Muthu Saram Pearl-Net Veni Trio"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#E6C67A]">
                  Muthu Saram &amp; Nakshi
                </span>
                <h3 className="font-serif text-2xl mt-1">
                  Cascading Pearl-Net Veni Trio
                </h3>
              </div>
            </div>
          </motion.div>

          {/* Center-Right Staggered Cards */}
          <motion.div style={{ y: yCol2 }} className="md:col-span-7 grid sm:grid-cols-2 gap-6">
            <div className="rounded-3xl overflow-hidden border border-[#C99E48]/30 bg-[#241C18] shadow-2xl group">
              <div className="aspect-square overflow-hidden">
                <img
                  src="/images/products/bridal-tray-collection.jpeg"
                  alt="Rajasi Royal Jada Tray Collection"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#E6C67A]">
                  Complete Trousseau
                </span>
                <h3 className="font-serif text-2xl mt-1">Rajasi 6-Piece Bridal Suite</h3>
              </div>
            </div>

            <div className="rounded-3xl overflow-hidden border border-[#C99E48]/30 bg-[#241C18] shadow-2xl group sm:mt-12">
              <div className="aspect-square overflow-hidden">
                <img
                  src="/images/products/lakshmi-jasmine-pin.jpeg"
                  alt="Malli Bud and Lakshmi Kemp Pin"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#E6C67A]">
                  Everyday Heritage
                </span>
                <h3 className="font-serif text-2xl mt-1">Malli Bud Lakshmi Pin</h3>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom 2-Piece Detail Row */}
        <div className="grid sm:grid-cols-2 gap-8 mt-10">
          <div className="rounded-3xl overflow-hidden border border-[#C99E48]/30 bg-[#241C18] shadow-2xl group flex flex-col sm:flex-row items-center">
            <div className="w-full sm:w-48 h-52 sm:h-full overflow-hidden shrink-0">
              <img
                src="/images/products/peacock-kemp-jhumka.jpeg"
                alt="Mayuri Kemp and Pearl Jhumka Gajra"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#E6C67A]">
                Signature Bridal
              </span>
              <h3 className="font-serif text-2xl mt-1">Mayuri Peacock Jhumka</h3>
              <p className="text-xs text-[#FAF7F2]/65 mt-2 leading-relaxed">
                Twin kemp peacock medallions crowned with layered ivory jasmine and a pearl-drop bell.
              </p>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden border border-[#C99E48]/30 bg-[#241C18] shadow-2xl group flex flex-col sm:flex-row items-center">
            <div className="w-full sm:w-48 h-52 sm:h-full overflow-hidden shrink-0">
              <img
                src="/images/products/lakshmi-kasu-blossom.jpeg"
                alt="Mahalakshmi Kasu Coin Blossom"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#E6C67A]">
                Heirloom Edit
              </span>
              <h3 className="font-serif text-2xl mt-1">Mahalakshmi Kasu Blossom</h3>
              <p className="text-xs text-[#FAF7F2]/65 mt-2 leading-relaxed">
                Embossed temple gold coins encircling a ruby-emerald kemp Goddess Lakshmi core.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
