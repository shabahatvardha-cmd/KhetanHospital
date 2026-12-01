import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const RoboticSurgeryBackground = ({ className = '' }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -20]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {/* Background operating theatre image */}
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero-bg.webp')", filter: 'blur(4px)', transform: 'scale(1.06)' }}
        />
      </motion.div>
      {/* Navy overlay */}
      <div className="absolute inset-0 bg-[#0a1626]/45" />
      {/* Radial vignette */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(10,22,38,0.7) 100%)' }} />
      {/* Faint knee X-ray style outline watermark */}
      <div className="absolute inset-0 flex items-center justify-end pr-8 opacity-[0.08]">
        <svg width="260" height="420" viewBox="0 0 260 420" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M130 20 C 90 60, 80 120, 95 180 C 110 240, 100 300, 130 400" stroke="#7dd3fc" strokeWidth="2" />
          <path d="M130 20 C 170 60, 180 120, 165 180 C 150 240, 160 300, 130 400" stroke="#7dd3fc" strokeWidth="2" />
          <circle cx="130" cy="180" r="40" stroke="#7dd3fc" strokeWidth="1.5" />
          <path d="M95 180 L 165 180" stroke="#7dd3fc" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 60% 50%, rgba(56,189,248,0.18) 0%, transparent 45%)' }} />
    </div>
  );
};

export default RoboticSurgeryBackground;
