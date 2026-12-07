import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 360, mass: 0.45 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only enable on fine-pointer desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target.closest('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') : '');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  const isExpanded = Boolean(label);

  return (
    <motion.div
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: isExpanded ? 76 : 22,
        height: isExpanded ? 76 : 22,
        backgroundColor: isExpanded
          ? 'rgba(201, 158, 72, 0.92)'
          : 'rgba(201, 158, 72, 0.08)',
        borderColor: isExpanded ? 'rgba(201, 158, 72, 1)' : 'rgba(201, 158, 72, 0.6)',
      }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:flex items-center justify-center rounded-full border backdrop-blur-[1px]"
    >
      {isExpanded && (
        <motion.span
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#161210]"
        >
          {label}
        </motion.span>
      )}
    </motion.div>
  );
}
