import React from 'react';
import { motion } from 'framer-motion';

/**
 * Unmistakable orthopedic bone, knee-joint & spine X-ray blueprint background.
 * Uses soft semi-transparent bone fills + crisp clinical outlines so visitors
 * immediately recognize an orthopedic/bone specialist while keeping cards readable.
 */
export const OrthoBoneBackground = ({ variant = 'locations', theme = 'light' }) => {
  const isBlogs = variant === 'blogs';
  const isDark = theme === 'dark';

  const primaryStroke = isDark ? '#38bdf8' : '#0284c7';
  const secondaryStroke = isDark ? '#7dd3fc' : '#0ea5e9';
  const accentStroke = isDark ? '#34d399' : '#10b981';
  const boneFill = isDark ? '#38bdf8' : '#0284c7';
  const boneFillOpacity = isDark ? 0.08 : 0.07;
  const strokeOpacity = isDark ? 0.42 : 0.36;

  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Soft Ambient Medical Glows */}
      <div
        className={`absolute -top-24 ${isBlogs ? '-right-24' : '-left-24'} ${isDark ? 'bg-cyan-400/18' : 'bg-sky-200/40'} w-96 h-96 rounded-full blur-3xl`}
      />
      <div
        className={`absolute -bottom-24 ${isBlogs ? '-left-24' : '-right-24'} ${isDark ? 'bg-emerald-400/12' : 'bg-emerald-200/25'} w-96 h-96 rounded-full blur-3xl`}
      />

      <svg
        className={`w-full h-full ${isDark ? 'opacity-85' : 'opacity-90'}`}
        viewBox="0 0 1440 560"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <radialGradient id={`orthoGlow-${variant}-${theme}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={primaryStroke} stopOpacity="0.22" />
            <stop offset="100%" stopColor={primaryStroke} stopOpacity="0" />
          </radialGradient>
          <pattern id={`orthoGrid-${variant}-${theme}`} width="36" height="36" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.05" fill={secondaryStroke} fillOpacity={isDark ? '0.2' : '0.16'} />
          </pattern>
        </defs>

        {/* Precision Clinical Dot Grid */}
        <rect width="1440" height="560" fill={`url(#orthoGrid-${variant}-${theme})`} />

        {/* 1. LEFT/RIGHT: Anatomical Knee Joint X-Ray (Femur + Patella + Tibia + Fibula) */}
        <g transform={isBlogs ? 'translate(1080, 55)' : 'translate(90, 55)'}>
          <circle cx="130" cy="225" r="165" fill={`url(#orthoGlow-${variant}-${theme})`} />
          <circle
            cx="130"
            cy="225"
            r="130"
            stroke={secondaryStroke}
            strokeOpacity={0.2}
            strokeWidth="1.4"
            strokeDasharray="6 6"
          />

          {/* Distal Femur (Upper Leg Bone with Condyles) */}
          <path
            d="M100 28 C104 92, 95 142, 78 174 C66 196, 86 218, 114 210 C123 207, 137 207, 146 210 C174 218, 194 196, 182 174 C165 142, 156 92, 160 28 Z"
            fill={boneFill}
            fillOpacity={boneFillOpacity}
            stroke={primaryStroke}
            strokeOpacity={strokeOpacity}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Proximal Tibia (Shin Bone Plateau + Shaft) */}
          <path
            d="M78 242 C84 228, 176 228, 182 242 C184 264, 162 292, 158 415 L102 415 C98 292, 76 264, 78 242 Z"
            fill={boneFill}
            fillOpacity={boneFillOpacity}
            stroke={primaryStroke}
            strokeOpacity={strokeOpacity}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Fibula (Outer Lower Leg Bone) */}
          <path
            d="M182 266 C194 266, 198 282, 192 298 L186 410 L170 410 L176 296 C172 280, 174 266, 182 266 Z"
            fill={boneFill}
            fillOpacity={boneFillOpacity * 0.8}
            stroke={secondaryStroke}
            strokeOpacity={strokeOpacity * 0.85}
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Patella (Kneecap) + Pulsing Joint Precision Target */}
          <ellipse
            cx="130"
            cy="222"
            rx="16"
            ry="20"
            fill={boneFill}
            fillOpacity={boneFillOpacity * 1.4}
            stroke={accentStroke}
            strokeOpacity={strokeOpacity * 1.1}
            strokeWidth="2.2"
          />
          <motion.circle
            cx="130"
            cy="222"
            r="28"
            stroke={accentStroke}
            strokeOpacity="0.45"
            strokeWidth="1.6"
            animate={{ scale: [1, 1.35, 1], opacity: [0.55, 0.12, 0.55] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '130px 222px' }}
          />
        </g>

        {/* 2. OPPOSITE SIDE: Iconic Long Bone (Femur/Humerus) Silhouette */}
        <g transform={isBlogs ? 'translate(85, 110) rotate(-24 140 160)' : 'translate(1070, 95) rotate(24 140 160)'}>
          <motion.g
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Classic Bone Shape (Rounded Condyles Top & Bottom) */}
            <path
              d="M122 60 C102 60, 90 42, 98 24 C106 8, 130 10, 140 24 C150 10, 174 8, 182 24 C190 42, 178 60, 158 60 L156 260 C176 260, 188 278, 180 296 C172 312, 150 310, 140 296 C130 310, 108 312, 100 296 C92 278, 104 260, 124 260 Z"
              fill={boneFill}
              fillOpacity={boneFillOpacity}
              stroke={primaryStroke}
              strokeOpacity={strokeOpacity}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {/* Inner Marrow Cavity Line */}
            <line
              x1="140"
              y1="82"
              x2="140"
              y2="238"
              stroke={secondaryStroke}
              strokeOpacity={strokeOpacity * 0.65}
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />
          </motion.g>
        </g>

        {/* 3. CENTER-BACK: Subtle Stacked Vertebrae (Spine) Segment */}
        <g transform={isBlogs ? 'translate(660, 28)' : 'translate(660, 355)'}>
          {[0, 34, 68, 102].map((yOffset, i) => (
            <g key={yOffset} transform={`translate(0, ${yOffset})`}>
              <rect
                x="34"
                y="0"
                width="52"
                height="22"
                rx="7"
                fill={boneFill}
                fillOpacity={boneFillOpacity * 0.9}
                stroke={i === 1 ? accentStroke : secondaryStroke}
                strokeOpacity={strokeOpacity * 0.75}
                strokeWidth="1.8"
              />
              {/* Transverse Processes */}
              <path
                d="M34 11 L14 7 M86 11 L106 7"
                stroke={secondaryStroke}
                strokeOpacity={strokeOpacity * 0.65}
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};

export default OrthoBoneBackground;
