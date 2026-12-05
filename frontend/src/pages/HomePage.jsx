import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HomeDoctorHero } from '../components/home/HomeDoctorHero';
import { HomeCarouselSection } from '../components/home/HomeCarouselSection';
import { HomeIntroSection } from '../components/home/HomeIntroSection';
import { HomeDoctorsShowcase } from '../components/home/HomeDoctorsShowcase';
import { HomeLocationsHighlight } from '../components/home/HomeLocationsHighlight';
import { HomeBlogsHighlight } from '../components/home/HomeBlogsHighlight';
import { DoctorVideoModal } from '../components/home/DoctorVideoModal';
import { HorizontalMarquee } from '../components/motion/HorizontalMarquee';
import { ScrollSplitTypography } from '../components/motion/ScrollSplitTypography';
import { PinRevealStack } from '../components/motion/PinRevealStack';
import { Footer } from '../components/layout/Footer';
import { useDesktopMandatorySnap } from '../utils/useDesktopMandatorySnap';

/**
 * 🏥 KHETAN HOSPITAL — MASTER HOMEPAGE FLOW
 * 
 * 1. Screen 1: Doctor-Focused Hero (Dr. Vatsal Khetan, FRCS Edinburgh, Doctor's Introduction)
 * 2. Precision Marquee Ticker: Continuous clinical excellence statements
 * 3. Screen 2: Interactive 3D Circular Surgical Carousel (6 surgical destinations)
 * 4. Kinetic Scroll-Linked Typography: Sub-millimeter robotic precision statement assembly
 * 5. Screen 3: Hospital Overview & Instagram Video Stories (Live compact Reels & 3 clinical pillars)
 * 6. Section 4: 100% Cashless Hospitalization & TPA Network Trust Strip
 * 7. Section 5: Hospital & Regional Outreach Centres (Gorakhpur, Deoria, Basti, Padrauna)
 * 8. Section 6: Patient Recovery & Joint Health Guides (Covered by Shutter Footer)
 * 9. Comprehensive Full-Screen Hospital Shutter Footer (Covers everything on scroll)
 */
export const HomePage = ({ onBookClick }) => {
  useDesktopMandatorySnap();
  const footerRef = useRef(null);
  const shutterContainerRef = useRef(null);
  const introRef = useRef(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [activeReelIndex, setActiveReelIndex] = useState(0);

  // Intro section: scroll-linked entrance (starts entering → fully in view)
  const { scrollYProgress: introScroll } = useScroll({
    target: introRef,
    offset: ['start end', 'start 0.35'],
  });
  const introY = useTransform(introScroll, [0, 1], [80, 0]);
  const introOpacity = useTransform(introScroll, [0, 1], [0, 1]);

  // Shutter scroll tracking: controls the depth recessing of blogs as shutter footer rises over it
  const { scrollYProgress: shutterScroll } = useScroll({
    target: shutterContainerRef,
    offset: ['start start', 'end end'],
  });

  const blogsScale = useTransform(shutterScroll, [0, 0.75], [1, 0.94]);
  const blogsOpacity = useTransform(shutterScroll, [0, 0.75], [1, 0.4]);
  const blogsY = useTransform(shutterScroll, [0, 0.75], [0, -35]);
  const footerY = useTransform(shutterScroll, [0.3, 0.85], ['100%', '0%']);

  const openVideoModal = (index = 0) => {
    setActiveReelIndex(index);
    setIsVideoModalOpen(true);
  };

  const scrollToFooter = () => {
    if (footerRef.current) {
      footerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToIntro = () => {
    document.getElementById('hospital-intro')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative w-full bg-white text-slate-900 select-none">
      {/* 1–4. PIN & REVEAL SHOWCASE SEQUENCE (each panel pins, next slides over) */}
      <PinRevealStack
        variants={['zoom', 'tilt', 'zoom']}
        panels={[
          <HomeDoctorHero
            key="hero"
            onBookClick={onBookClick}
            onWatchReelsClick={() => openVideoModal(0)}
          />,
          <HomeCarouselSection key="carousel" onNextClick={scrollToIntro} />,
          <HomeDoctorsShowcase
            key="doctors"
            onBookClick={onBookClick}
            onExpandModal={openVideoModal}
          />,
        ]}
      />

      {/* Scroll-split typography — always visible, no blank gap */}
      <div className="w-full snap-start">
        <ScrollSplitTypography
          key="type"
          line1={["SUB-MILLIMETER", "ROBOTIC", "PRECISION"]}
          line2={["UK", "ROYAL", "COLLEGE", "RIGOR"]}
          line3={["MOBILITY", "WITHIN", "24", "HOURS"]}
          caption="Bringing world-class sub-millimeter joint reconstruction, arthroscopy, and sports medicine directly to Gorakhpur and Eastern Uttar Pradesh."
        />
      </div>

      {/* 2. POLPHARMA-STYLE CONTINUOUS CLINICAL EXCELLENCE MARQUEE */}
      <HorizontalMarquee
        words={[
          "SUB-MILLIMETER ROBOTIC PRECISION",
          "UK ROYAL COLLEGE GOVERNANCE",
          "RAPID MOBILITY IN 24 HOURS",
          "ARTHROSCOPIC SPORTS RESTORATION",
          "SAME-DAY DISCHARGE PROTOCOL",
          "COMPREHENSIVE TRAUMA CARE"
        ]}
        theme="dark"
        direction="normal"
        className="border-y border-[#08284d]/20 bg-[#08284d]"
      />

      {/* 5. CLINICAL OVERVIEW, EXPERTISE, FREE KNEE CAMP & CASHLESS TRUST */}
      <div ref={introRef} className="snap-start">
        <HomeIntroSection
          onNextClick={scrollToFooter}
          onExpandModal={(idx) => openVideoModal(idx)}
        />
      </div>

      {/* 6. OUTREACH — normal scroll section */}
      <div className="snap-start">
        <HomeLocationsHighlight onBookClick={onBookClick} />
      </div>

      {/* 8 & 9. PATIENT GUIDES pinned + SHUTTER FOOTER rising to cover it */}
      <div ref={shutterContainerRef} className="relative w-full" style={{ height: '130vh' }}>
        <div aria-hidden="true" className="absolute top-0 inset-x-0 h-px snap-start pointer-events-none" />
        <div className="sticky top-[58px] sm:top-[72px] z-10 h-[calc(100dvh-58px)] sm:h-[calc(100vh-72px)] w-full overflow-hidden bg-white">
          <motion.div
            style={{ scale: blogsScale, opacity: blogsOpacity, y: blogsY, transformOrigin: 'center center' }}
            className="h-full w-full will-change-transform"
          >
            <HomeBlogsHighlight />
          </motion.div>
          <motion.div
            style={{ y: footerY }}
            className="absolute inset-x-0 bottom-0 z-20 w-full will-change-transform"
          >
            <Footer ref={footerRef} isShutter={true} onBookClick={onBookClick} />
          </motion.div>
        </div>
        <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-px snap-end pointer-events-none" />
      </div>

      {/* 10. FULLSCREEN HIGH-RES DOCTOR REEL MODAL */}
      <DoctorVideoModal
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
        initialIndex={activeReelIndex}
      />
    </div>
  );
};

export default HomePage;
