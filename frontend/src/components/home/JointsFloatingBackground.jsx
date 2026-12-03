import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Scattered circular joint medallions cropped from /images/joints-collage.webp
 * with smooth scroll-driven parallax movement.
 */
const JOINT_CROPS = {
  shoulder: { bgPos: '32% 24%', bgSize: '390%' },
  hip: { bgPos: '68% 24%', bgSize: '390%' },
  hand: { bgPos: '13% 63%', bgSize: '420%' },
  knee: { bgPos: '50% 62%', bgSize: '320%' },
  ankle: { bgPos: '86% 62%', bgSize: '420%' },
};

const LAYOUTS = {
  locations: [
    { joint: 'shoulder', className: 'top-[8%] left-[4%] w-24 h-24 sm:w-32 sm:h-32', yRange: [-28, 36], xRange: [-12, 16], rotate: [-6, 8] },
    { joint: 'hip', className: 'top-[38%] left-[44%] w-24 h-24 sm:w-32 sm:h-32', yRange: [-18, 24], xRange: [-8, 10], rotate: [-4, 6] },
    { joint: 'knee', className: 'top-[14%] right-[5%] w-28 h-28 sm:w-36 sm:h-36', yRange: [30, -34], xRange: [14, -14], rotate: [5, -7] },
    { joint: 'hand', className: 'bottom-[16%] left-[7%] w-20 h-20 sm:w-28 sm:h-28', yRange: [22, -26], xRange: [-10, 12], rotate: [-8, 6] },
    { joint: 'ankle', className: 'bottom-[12%] right-[8%] w-22 h-22 sm:w-28 sm:h-28', yRange: [-20, 28], xRange: [10, -12], rotate: [6, -6] },
  ],
  blogs: [
    { joint: 'hip', className: 'top-[10%] left-[5%] w-24 h-24 sm:w-32 sm:h-32', yRange: [-26, 32], xRange: [-14, 14], rotate: [5, -6] },
    { joint: 'hand', className: 'top-[40%] left-[44%] w-24 h-24 sm:w-32 sm:h-32', yRange: [20, -22], xRange: [8, -10], rotate: [-5, 5] },
    { joint: 'ankle', className: 'top-[16%] right-[6%] w-20 h-20 sm:w-28 sm:h-28', yRange: [28, -30], xRange: [12, -12], rotate: [-7, 7] },
    { joint: 'knee', className: 'bottom-[14%] left-[8%] w-28 h-28 sm:w-36 sm:h-36', yRange: [24, -28], xRange: [-10, 14], rotate: [-5, 8] },
    { joint: 'shoulder', className: 'bottom-[12%] right-[6%] w-24 h-24 sm:w-30 sm:h-30', yRange: [-24, 30], xRange: [12, -10], rotate: [7, -5] },
  ],
};

function FloatingJointDisc({ item, scrollYProgress }) {
  const crop = JOINT_CROPS[item.joint];
  const y = useTransform(scrollYProgress, [0, 1], item.yRange);
  const x = useTransform(scrollYProgress, [0, 1], item.xRange);
  const rotate = useTransform(scrollYProgress, [0, 1], item.rotate);

  return (
    <motion.div
      style={{
        y,
        x,
        rotate,
        backgroundImage: 'url(/images/joints-collage.webp)',
        backgroundPosition: crop.bgPos,
        backgroundSize: crop.bgSize,
        backgroundRepeat: 'no-repeat',
      }}
      className={`absolute rounded-full border-2 border-sky-400/80 shadow-xl opacity-50 sm:opacity-60 pointer-events-none select-none will-change-transform ${item.className}`}
      aria-hidden="true"
    />
  );
}

export default function JointsFloatingBackground({ targetRef, variant = 'locations' }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start'],
  });

  const items = LAYOUTS[variant] || LAYOUTS.locations;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {items.map((item, idx) => (
        <FloatingJointDisc key={`${variant}-${item.joint}-${idx}`} item={item} scrollYProgress={scrollYProgress} />
      ))}
      <div className="absolute inset-0 bg-[#08284d]/35 backdrop-blur-[3px]" />
    </div>
  );
}
