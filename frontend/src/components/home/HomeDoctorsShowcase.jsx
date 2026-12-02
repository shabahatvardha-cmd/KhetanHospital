import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Instagram } from 'lucide-react';
import DoctorsShowcase3DBackground from './DoctorsShowcase3DBackground';

/**
 * 🩺 HomeDoctorsShowcase — compact pinned "Meet Our Doctors" stage.
 * Each card = full image on top, then only the doctor's name + Book button.
 * Designed to fit one screen (zoom reveal) without clipping under the navbar.
 */
const DoctorCard = ({ name, subtitle, image, fallback, accent, onBookClick }) => (
  <div className="group relative h-full max-h-[340px] sm:max-h-[380px] w-full max-w-[260px] sm:max-w-[280px] mx-auto rounded-2xl overflow-hidden bg-slate-900 shadow-xl flex flex-col">
    <img
      src={image}
      alt={name}
      onError={(e) => { e.target.onerror = null; e.target.src = fallback; }}
      className="absolute inset-0 w-full h-full object-contain object-top select-none"
      loading="eager"
    />
    {/* Bottom gradient so text stays readable over the bright image */}
    <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />
    <div className="relative z-10 mt-auto p-4 sm:p-5 space-y-2.5 text-center">
      <div>
        <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-none drop-shadow">{name}</h3>
        <p className={`text-[11px] sm:text-xs font-bold mt-1 ${accent}`}>{subtitle}</p>
      </div>
      <button
        type="button"
        onClick={() => onBookClick && onBookClick()}
        className="w-full px-5 py-2.5 rounded-full bg-[#08284d] hover:bg-sky-600 text-white text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
      >
        <span>Book Consultation</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
  </div>
);

export const HomeDoctorsShowcase = ({ onBookClick, onExpandModal }) => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 0.3'],
  });
  const leftX = useTransform(scrollYProgress, [0, 1], ['-120%', '0%']);
  const rightX = useTransform(scrollYProgress, [0, 1], ['120%', '0%']);
  const cardsOpacity = useTransform(scrollYProgress, [0, 0.15, 1], [0, 1, 1]);
  return (
    <section ref={sectionRef} className="relative w-full h-full bg-gradient-to-b from-sky-100 via-blue-100 to-sky-50 flex flex-col justify-center pt-4 sm:pt-6 pb-6 px-4 sm:px-6 lg:px-8 select-none overflow-hidden">
      <DoctorsShowcase3DBackground className="z-0" />
      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col h-full justify-center gap-4 sm:gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 shrink-0">
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#08284d] tracking-tight leading-tight">
              Meet Our Hospital Doctors &amp; Specialist Team
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-light max-w-2xl">
              Led by <strong className="text-slate-900 font-semibold">Dr. Vatsal Khetan</strong> and <strong className="text-slate-900 font-semibold">Dr. Heli Khetan</strong>.
            </p>
          </div>
          {onExpandModal && (
            <button
              type="button"
              onClick={() => onExpandModal(0)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border-2 border-slate-900 text-slate-800 text-xs font-bold hover:bg-[#08284d] hover:text-white transition-all group cursor-pointer self-start sm:self-auto shrink-0"
            >
              <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center p-[1px]">
                <Instagram className="w-3 h-3 text-white" />
              </div>
              <span>Doctor's Introduction</span>
              <Play className="w-3 h-3 text-sky-500 fill-current ml-1" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 max-w-3xl mx-auto w-full flex-1 min-h-0">
          <motion.div className="min-h-0" style={{ x: leftX, opacity: cardsOpacity }}>
            <DoctorCard
              name="Dr. Vatsal Khetan"
              subtitle="Knee & Joint Replacement Specialist"
              image="/images/dr-vatsal-camp.webp"
              fallback="/images/dr-vatsal-hero.webp"
              accent="text-sky-300"
              onBookClick={onBookClick}
            />
          </motion.div>
          <motion.div className="min-h-0" style={{ x: rightX, opacity: cardsOpacity }}>
            <DoctorCard
              name="Dr. Heli Khetan"
              subtitle="Arthritis & Pain Specialist"
              image="/images/dr-heli-khetan.webp"
              fallback="/images/dr-heli-khetan.webp"
              accent="text-emerald-300"
              onBookClick={onBookClick}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeDoctorsShowcase;