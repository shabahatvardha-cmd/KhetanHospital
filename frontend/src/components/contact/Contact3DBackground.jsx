import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Full-bleed scroll-movable background for ContactPage intro
 * using /images/contact-intro-bg.webp with smooth 3D zoom & tilt on scroll.
 */
export default function Contact3DBackground({ className = '' }) {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 600], [1.04, 1.22]);
  const y = useTransform(scrollY, [0, 600], [0, -45]);
  const rotateX = useTransform(scrollY, [0, 600], [0, 6]);

  return (
    <motion.div
      style={{ scale, y, rotateX, transformPerspective: 1000 }}
      className={`absolute inset-0 pointer-events-none overflow-hidden will-change-transform ${className}`}
      aria-hidden="true"
    >
      <img
        src="/images/contact-intro-bg.webp"
        alt=""
        className="w-full h-full object-cover object-center"
      />
    </motion.div>
  );
}
