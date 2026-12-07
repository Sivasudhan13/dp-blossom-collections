import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.9, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#161210] text-[#FAF7F2]"
        >
          {/* Animated Jasmine Mandala SVG */}
          <div className="relative flex items-center justify-center mb-8">
            <motion.svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              fill="none"
              className="text-[#C99E48]"
              initial={{ rotate: -20, scale: 0.85 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.circle
                cx="60"
                cy="60"
                r="52"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.5 }}
                transition={{ duration: 1.2, ease: 'easeInOut' }}
              />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => (
                <motion.path
                  key={angle}
                  d="M60 14 C68 30, 68 44, 60 56 C52 44, 52 30, 60 14 Z"
                  stroke="currentColor"
                  strokeWidth="1"
                  fill="rgba(201, 158, 72, 0.08)"
                  transform={`rotate(${angle} 60 60)`}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.1 + idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              ))}
              <motion.circle
                cx="60"
                cy="60"
                r="8"
                fill="#8B1E32"
                stroke="#C99E48"
                strokeWidth="1.5"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.55, type: 'spring', stiffness: 220, damping: 16 }}
              />
            </motion.svg>
          </div>

          <div className="overflow-hidden">
            <motion.p
              initial={{ y: '100%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-3xl md:text-4xl tracking-[0.22em] uppercase text-[#FAF7F2]"
            >
              DP Blossom
            </motion.p>
          </div>

          <div className="overflow-hidden mt-2">
            <motion.p
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 0.7 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] tracking-[0.45em] uppercase text-[#E6C67A]"
            >
              Temple &amp; Jasmine Couture
            </motion.p>
          </div>

          {/* Gold progress hairline */}
          <div className="w-48 h-[1px] bg-white/10 mt-8 overflow-hidden rounded-full">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full bg-gradient-to-r from-[#8B1E32] via-[#E6C67A] to-[#C99E48]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
