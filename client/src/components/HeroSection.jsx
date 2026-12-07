import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { ArrowDownRight, Sparkles, Award } from 'lucide-react';

export default function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const yImageMain = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const yImageFloat = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  // Subtle 3D mouse parallax on hero visual
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), {
    stiffness: 120,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), {
    stiffness: 120,
    damping: 20,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const resetMouse = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const headlineLines = ['Sacred Jasmine.', 'Temple Gold.', 'Bridal Grace.'];

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetMouse}
      className="relative min-h-screen pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden flex items-center"
    >
      {/* Ambient Radial Aura */}
      <div className="pointer-events-none absolute -top-32 -right-32 w-[540px] h-[540px] rounded-full bg-[#C99E48]/12 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#8B1E32]/8 blur-[100px]" />

      {/* Floating Jasmine Petal Particles */}
      {[
        { top: '16%', left: '8%', delay: 0, dur: 9 },
        { top: '72%', left: '44%', delay: 1.5, dur: 11 },
        { top: '24%', right: '6%', delay: 0.8, dur: 10 },
      ].map((petal, i) => (
        <motion.div
          key={i}
          style={{ top: petal.top, left: petal.left, right: petal.right }}
          animate={{
            y: [0, -22, 0],
            rotate: [0, 14, -8, 0],
            opacity: [0.35, 0.7, 0.35],
          }}
          transition={{
            duration: petal.dur,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute hidden md:block"
        >
          <svg width="26" height="36" viewBox="0 0 26 36" fill="none">
            <path
              d="M13 2C19 10 23 19 13 34C3 19 7 10 13 2Z"
              fill="#FFFFFF"
              stroke="#C99E48"
              strokeWidth="0.7"
              strokeOpacity="0.45"
            />
          </svg>
        </motion.div>
      ))}

      <motion.div
        style={{ opacity: opacityHero }}
        className="max-w-7xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center"
      >
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F2EAE0] border border-[#C99E48]/40 text-[11px] uppercase tracking-[0.25em] text-[#8B1E32] font-semibold mb-7"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C99E48]" />
            Handcrafted South Indian Hair Couture
          </motion.div>

          <h1 className="font-serif text-5xl sm:text-6xl xl:text-[4.6rem] leading-[1.03] font-medium text-[#161210] tracking-tight">
            {headlineLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className={`block ${i === 1 ? 'italic text-gold-shimmer' : ''}`}
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{
                    duration: 0.9,
                    delay: 0.25 + i * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 text-base sm:text-lg text-[#4A3F38] max-w-xl leading-relaxed"
          >
            Discover heirloom <span className="font-medium text-[#161210]">Lakshmi Kemp medallions</span>,
            sculpted ivory <span className="font-medium text-[#161210]">Malli jasmine blossoms</span>, and
            cascading <span className="font-medium text-[#161210]">Muthu pearl jhumkas</span>—crafted for
            Muhurtham brides, classical dancers, and timeless celebrations.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#collection"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              data-cursor="SHOP"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#161210] text-[#FAF7F2] text-xs uppercase tracking-[0.22em] font-semibold shadow-[0_14px_34px_rgba(22,18,16,0.22)] hover:bg-[#8B1E32] transition-colors duration-300"
            >
              Explore Collection
              <ArrowDownRight className="w-4 h-4 text-[#E6C67A] group-hover:rotate-[-45deg] transition-transform duration-300" />
            </motion.a>

            <a
              href="#anatomy"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-[#1A1512]/20 text-xs uppercase tracking-[0.2em] font-semibold text-[#161210] hover:border-[#C99E48] hover:bg-[#F2EAE0]/60 transition-all duration-300"
            >
              Inspect Craftsmanship
            </a>
          </motion.div>

          {/* Heritage Metrics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.05 }}
            className="mt-12 pt-8 border-t border-[#1A1512]/10 grid grid-cols-3 gap-6 max-w-lg"
          >
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#161210]">22K</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B5E55] mt-1">
                Matte Temple Gold
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#8B1E32]">Kemp</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B5E55] mt-1">
                Ruby &amp; Emerald
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#161210]">100%</p>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B5E55] mt-1">
                Hand-Woven Malli
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right 3D Parallax Showcase */}
        <div
          className="lg:col-span-6 relative flex items-center justify-center"
          style={{ perspective: 1200 }}
        >
          <motion.div
            style={{ rotateX, rotateY, y: yImageMain }}
            className="relative w-full max-w-[460px]"
          >
            {/* Gold Arch Frame */}
            <div className="relative rounded-t-[240px] rounded-b-[28px] p-3 bg-gradient-to-b from-[#C99E48]/50 via-[#E6C67A]/25 to-[#8B1E32]/30 shadow-[0_30px_80px_rgba(22,18,16,0.18)]">
              <div className="relative overflow-hidden rounded-t-[230px] rounded-b-[20px] bg-[#161210] aspect-[4/5]">
                <motion.img
                  src="/images/products/peacock-kemp-jhumka.jpeg"
                  alt="Mayuri Kemp and Pearl Jhumka Gajra"
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161210]/70 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-[#FAF7F2]">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#E6C67A]">
                    Signature Creation
                  </span>
                  <p className="font-serif text-2xl mt-0.5">
                    Mayuri Peacock Jhumka Gajra
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Macro Secondary Card */}
            <motion.div
              style={{ y: yImageFloat }}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -left-10 bottom-12 w-44 rounded-2xl p-2 bg-[#FAF7F2]/95 backdrop-blur-md shadow-[0_20px_50px_rgba(22,18,16,0.18)] border border-[#C99E48]/40"
            >
              <div className="overflow-hidden rounded-xl aspect-square">
                <img
                  src="/images/products/lakshmi-kasu-blossom.jpeg"
                  alt="Mahalakshmi Kasu Blossom"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2 px-1 pb-1">
                <p className="font-serif text-sm font-semibold text-[#161210] leading-tight">
                  Lakshmi Kasu Blossom
                </p>
                <p className="text-[10px] text-[#8B1E32] font-medium mt-0.5">
                  ₹1,850 • Heirloom Edit
                </p>
              </div>
            </motion.div>

            {/* Floating Seal */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="hidden sm:flex absolute -right-5 top-16 w-24 h-24 rounded-full bg-[#161210] border border-[#C99E48] text-[#E6C67A] items-center justify-center shadow-xl"
            >
              <div className="text-center">
                <Award className="w-5 h-5 mx-auto mb-1" />
                <span className="block text-[8px] uppercase tracking-[0.22em] leading-tight">
                  Artisan
                  <br />
                  Crafted
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
