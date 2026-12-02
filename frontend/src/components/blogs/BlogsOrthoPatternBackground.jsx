import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const OrthoIcon = ({ type }) => {
  switch (type) {
    case 'knee':
      return (
        <svg viewBox="0 0 64 64" className="w-1/2 h-1/2 stroke-current fill-none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10 L26 26 C26 30 34 30 34 26 L38 10" />
          <circle cx="41" cy="31" r="4.5" />
          <path d="M24 37 C24 33 36 33 36 37 L34 54 M26 54 L24 37" />
        </svg>
      );
    case 'spine':
      return (
        <svg viewBox="0 0 64 64" className="w-1/2 h-1/2 stroke-current fill-none" strokeWidth="2.2" strokeLinecap="round">
          {[14, 22, 30, 38, 46].map((y, idx) => (
            <g key={y}>
              <rect x={24 + (idx % 2) * 1.5} y={y} width="14" height="5" rx="2" />
              <path d={`M20 ${y + 2.5} L24 ${y + 2.5} M38 ${y + 2.5} L43 ${y + 2.5}`} />
            </g>
          ))}
        </svg>
      );
    case 'shoulder':
      return (
        <svg viewBox="0 0 64 64" className="w-1/2 h-1/2 stroke-current fill-none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="26" cy="26" r="7" />
          <path d="M22 32 L18 52 M29 32 L26 52" />
          <path d="M33 20 C42 18 48 24 46 36 C44 44 38 46 35 38 Z" />
        </svg>
      );
    case 'hip':
      return (
        <svg viewBox="0 0 64 64" className="w-1/2 h-1/2 stroke-current fill-none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 18 C12 28 18 36 26 34 L32 30 L38 34 C46 36 52 28 48 18 C42 16 36 20 32 22 C28 20 22 16 16 18 Z" />
          <circle cx="20" cy="36" r="4" />
          <path d="M18 40 L16 54" />
          <circle cx="44" cy="36" r="4" />
          <path d="M46 40 L48 54" />
        </svg>
      );
    case 'elbow':
      return (
        <svg viewBox="0 0 64 64" className="w-1/2 h-1/2 stroke-current fill-none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 12 L22 34 C22 40 28 42 32 42 L52 42" />
          <path d="M28 12 L28 34 L52 36" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-1/2 h-1/2 stroke-current fill-none" strokeWidth="2.2" strokeLinecap="round">
          <path d="M26 48 L26 24 M32 48 L32 20 M38 48 L38 24 M20 44 L20 30 M44 42 L44 30" />
          <rect x="22" y="46" width="20" height="7" rx="3" />
        </svg>
      );
  }
};

const MEDALLIONS = [
  { type: 'knee', top: '4%', left: '5%', size: 'w-24 h-24 sm:w-32 sm:h-32', layer: 1 },
  { type: 'shoulder', top: '9%', left: '84%', size: 'w-28 h-28 sm:w-36 sm:h-36', layer: 2 },
  { type: 'spine', top: '18%', left: '48%', size: 'w-20 h-20 sm:w-28 sm:h-28', layer: 1 },
  { type: 'hip', top: '27%', left: '10%', size: 'w-28 h-28 sm:w-40 sm:h-40', layer: 2 },
  { type: 'elbow', top: '34%', left: '78%', size: 'w-24 h-24 sm:w-32 sm:h-32', layer: 1 },
  { type: 'hand', top: '43%', left: '34%', size: 'w-20 h-20 sm:w-28 sm:h-28', layer: 2 },
  { type: 'knee', top: '52%', left: '86%', size: 'w-24 h-24 sm:w-34 sm:h-34', layer: 1 },
  { type: 'spine', top: '59%', left: '6%', size: 'w-24 h-24 sm:w-32 sm:h-32', layer: 2 },
  { type: 'shoulder', top: '67%', left: '54%', size: 'w-28 h-28 sm:w-36 sm:h-36', layer: 1 },
  { type: 'hip', top: '76%', left: '16%', size: 'w-28 h-28 sm:w-38 sm:h-38', layer: 2 },
  { type: 'elbow', top: '83%', left: '76%', size: 'w-24 h-24 sm:w-32 sm:h-32', layer: 1 },
  { type: 'hand', top: '91%', left: '42%', size: 'w-20 h-20 sm:w-28 sm:h-28', layer: 2 },
];

export const BlogsOrthoPatternBackground = () => {
  const { scrollYProgress } = useScroll();
  const yLayer1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const yLayer2 = useTransform(scrollYProgress, [0, 1], [0, 95]);
  const rotLayer1 = useTransform(scrollYProgress, [0, 1], [0, 18]);
  const rotLayer2 = useTransform(scrollYProgress, [0, 1], [0, -16]);

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
      aria-hidden="true"
    >
      {MEDALLIONS.map((m, idx) => (
        <motion.div
          key={`${m.type}-${idx}`}
          style={{
            top: m.top,
            left: m.left,
            y: m.layer === 1 ? yLayer1 : yLayer2,
            rotate: m.layer === 1 ? rotLayer1 : rotLayer2,
          }}
          className={`absolute ${m.size} rounded-full border-2 border-cyan-600/25 bg-cyan-500/[0.06] text-cyan-700/35 flex items-center justify-center shadow-[0_0_24px_rgba(6,182,212,0.08)] will-change-transform`}
        >
          <OrthoIcon type={m.type} />
        </motion.div>
      ))}
    </div>
  );
};

export default BlogsOrthoPatternBackground;
