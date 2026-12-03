import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ShieldCheck,
  Play,
  ArrowRight,
  ArrowUpRight,
  ChevronDown
} from 'lucide-react';
import { clinicInfo } from '../../data/clinicContent';
import { doctorImages } from '../../data/imageConfig';
import { TiltSpotlightCard } from '../motion/TiltSpotlightCard';
import { AnimatedCounter } from '../motion/AnimatedCounter';
import RoboticSurgeryBackground from './RoboticSurgeryBackground';

export const HomeDoctorHero = ({ onBookClick, onWatchReelsClick }) => {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start']
  });

  const leftScrollX = useTransform(scrollYProgress, [0, 1], [0, -40]);
  const leftScrollOpacity = useTransform(scrollYProgress, [0.75, 1], [1, 0.15]);

  const photoScrollX = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const photoScrollOpacity = useTransform(scrollYProgress, [0.75, 1], [1, 0.15]);

  const bottomScrollY = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const bottomScrollOpacity = useTransform(scrollYProgress, [0.75, 1], [1, 0.15]);

  const scrollToNext = () => {
    document.getElementById('hospital-marquee-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={heroRef}
      className="relative w-full h-full bg-[#020813] text-[#F8FAFC] flex flex-col justify-center gap-3 pt-3 sm:pt-5 pb-2 select-none overflow-hidden font-sans border-b border-white/10"
    >
      <RoboticSurgeryBackground className="z-0" />
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 my-auto flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center text-center lg:text-left">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-400/40 text-[10.5px] sm:text-xs font-mono text-cyan-300">
              <span className="font-semibold tracking-wider uppercase">FRCS (Edinburgh)</span>
            </div>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight bg-gradient-to-r from-red-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent"
            >
              Dr. Vatsal Khetan
            </motion.div>
            <p className="text-sm sm:text-base font-mono text-slate-300">
              MBBS • MS (Ortho) • MRCS • M.Ch Knee (UK)
            </p>
            <p className="text-sm sm:text-base font-semibold text-cyan-300">
              Best Orthopaedic & Robotic Joint Care
            </p>
          </div>

          <div className="flex flex-col items-center lg:-translate-x-8 xl:-translate-x-10">
            <motion.div
              animate={{ y: [0, -5, 0], scale: [1, 1.015, 1] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img
                src={doctorImages.hero}
                alt="Dr. Vatsal Khetan"
                style={{ WebkitMaskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)', maskImage: 'linear-gradient(to bottom, black 78%, transparent 100%)' }}
                className="w-auto h-auto max-h-[230px] sm:max-h-[280px] lg:max-h-[350px] xl:max-h-[370px] object-contain drop-shadow-[0_20px_35px_rgba(56,189,248,0.25)] select-none pointer-events-none"
                loading="eager"
              />
            </motion.div>
            <button
              type="button"
              onClick={() => onBookClick && onBookClick()}
              className="mt-0 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-cyan-400 to-sky-500 hover:from-cyan-300 hover:to-sky-400 text-slate-950 text-xs sm:text-sm font-bold tracking-wide shadow-lg shadow-cyan-500/25 transition-all cursor-pointer"
            >
              Book Priority Consultation
            </button>
          </div>

          <div className="relative space-y-3 lg:text-right">
            <div className="pointer-events-none absolute -inset-6 bg-[radial-gradient(ellipse_at_center,rgba(2,8,19,0.68)_0%,transparent_75%)]" />
            <div className="relative space-y-3 [text-shadow:0_2px_12px_rgba(2,8,19,1),0_0_24px_rgba(2,8,19,0.95)]">
              <p className="text-base sm:text-lg font-bold text-white">
                UK Royal College surgical governance, sub-millimeter robotic precision, and arthroscopic joint restoration in Gorakhpur.
              </p>
              <p className="text-sm sm:text-base font-bold text-cyan-100">
                IOC Dip Sports Med (Switzerland)
              </p>
              <p className="text-sm sm:text-base font-semibold text-cyan-200">
                Precision Knee Surgery & Robotic Joint Excellence
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center pt-1 pb-1 shrink-0 z-10">
        <button
          onClick={scrollToNext}
          aria-label="Scroll to Next Section"
          className="p-1 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer group"
        >
          <ChevronDown className="w-5 h-5 animate-bounce text-slate-400 group-hover:text-cyan-400" />
        </button>
      </div>
    </section>
  );
};

export default HomeDoctorHero;
