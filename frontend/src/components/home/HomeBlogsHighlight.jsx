import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, BookOpen, Clock, ArrowUpRight } from 'lucide-react';
import { allBlogs } from '../../data/clinicContent';
import { OrthoBoneBackground } from './OrthoBoneBackground';
import { useLanguage } from '../../context/LanguageContext';

const cleanExcerpt = (excerpt = '', title = '') => {
  const trimmed = excerpt.trim();
  if (title && trimmed.toLowerCase().startsWith(title.toLowerCase())) {
    return trimmed.slice(title.length).trim();
  }
  return trimmed;
};

const CLEAN_GUIDE_IMAGES = {
  3627: '/images/blogs/hip-recovery-home.jpg',
  3610: '/images/blogs/choose-knee-doctor.jpg',
  3591: '/images/blogs/robotic-ortho-surgery.jpg',
  3570: '/images/blogs/find-ortho-surgeon.jpg',
  3554: '/images/blogs/robotic-knee-india.jpg',
};

const getGuideImage = (guide) =>
  CLEAN_GUIDE_IMAGES[guide?.id] || guide?.featuredImage || '/images/dr-vatsal-rehab.webp';

export const HomeBlogsHighlight = () => {
  const { t, isHindi } = useLanguage();
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const featuredGuides = allBlogs
    .filter((b) => !/lower back pain/i.test(b.title || ''))
    .slice(0, 5);

  useEffect(() => {
    if (isPaused || featuredGuides.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featuredGuides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, featuredGuides.length]);

  const activeGuide = featuredGuides[activeIndex] || featuredGuides[0];
  if (!activeGuide) return null;

  const activeTitle = isHindi ? activeGuide.titleHi || activeGuide.title : activeGuide.title;
  const activeExcerpt = cleanExcerpt(activeGuide.excerpt, activeGuide.title);

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + featuredGuides.length) % featuredGuides.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % featuredGuides.length);

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-full flex flex-col justify-between lg:justify-center bg-gradient-to-br from-blue-50/50 via-white to-sky-50/90 py-4 sm:py-8 select-none overflow-hidden"
    >
      <OrthoBoneBackground variant="blogs" />

      <div className="relative z-10 max-w-7xl mx-auto w-full h-full lg:h-auto flex flex-col justify-between lg:justify-center px-4 sm:px-6 lg:px-8 gap-3 sm:gap-5">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 shrink-0">
          <div className="space-y-1 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-sky-700">
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                {t(
                  `Clinical Journal • ${allBlogs.length} Published Guides`,
                  `क्लिनिकल जर्नल • ${allBlogs.length} प्रकाशित गाइड`
                )}
              </span>
            </div>
            <h2 className="text-xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-tight">
              {t('Patient Recovery & Joint Health Guides', 'रोगी रिकवरी और जॉइंट हेल्थ गाइड')}
            </h2>
            <p className="hidden sm:block text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
              {t(
                'Clear, evidence-backed advice authored by Dr. Vatsal Khetan to help you understand robotic knee surgery, home recovery, and joint preservation.',
                'रोबोटिक घुटना सर्जरी, घर पर रिकवरी और जोड़ों की सुरक्षा को समझने के लिए डॉ. वत्सल खेतान द्वारा लिखित स्पष्ट, प्रमाणित सलाह।'
              )}
            </p>
          </div>

          <Link
            to="/blogs"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-900 bg-white text-slate-900 text-xs font-bold hover:bg-[#08284d] hover:text-white hover:border-[#08284d] transition-all duration-300 shadow-xs group self-start sm:self-auto shrink-0 cursor-pointer"
          >
            <span>{t('Explore All Patient Guides', 'सभी रोगी गाइड देखें')}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Dynamic Asymmetric Editorial Stage */}
        <div className="flex-1 lg:flex-none min-h-0 flex flex-col lg:grid lg:grid-cols-12 gap-3 lg:gap-6 items-stretch">
          {/* Left / Mobile Main Stage: Interactive Spotlight Reader */}
          <motion.div
            className="flex-1 lg:col-span-7 flex min-h-0"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) handleNext();
              else if (info.offset.x > 50) handlePrev();
            }}
          >
            <Link
              to="/blogs"
              className="relative w-full h-full rounded-3xl overflow-hidden bg-slate-950 border border-slate-900/15 shadow-2xl group flex flex-col justify-end min-h-[280px] sm:min-h-[360px] lg:min-h-[410px]"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGuide.id || activeIndex}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0"
                >
                  <img
                    src={getGuideImage(activeGuide)}
                    alt={activeTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/images/dr-vatsal-rehab.webp';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-slate-950/10" />
                </motion.div>
              </AnimatePresence>

              {/* Top Editorial Tag */}
              <div className="relative z-10 p-5 sm:p-7 flex flex-col justify-between h-full">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/95 text-[#08284d] text-[11px] font-mono font-bold tracking-wider uppercase shadow-sm">
                    {activeGuide.category || 'Orthopaedics'}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-900/75 backdrop-blur-md text-slate-200 text-[11px] font-mono border border-white/15">
                    0{activeIndex + 1} / 0{featuredGuides.length}
                  </span>
                </div>

                {/* Bottom Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`text-${activeGuide.id || activeIndex}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-2.5 mt-auto pt-16"
                  >
                    <div className="flex items-center gap-3 text-[11px] font-mono text-sky-300">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {activeGuide.readTime || '4 min read'}
                      </span>
                      {activeGuide.date && <span>&bull; {activeGuide.date}</span>}
                    </div>

                    <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug group-hover:text-sky-300 transition-colors line-clamp-2">
                      {activeTitle}
                    </h3>

                    {activeExcerpt && (
                      <p className="line-clamp-2 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                        {activeExcerpt}
                      </p>
                    )}

                    <div className="pt-1 inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 group-hover:text-amber-200">
                      <span>{t('Read Full Patient Guide', 'पूरा रोगी गाइड पढ़ें')}</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </Link>
          </motion.div>

          {/* Mobile: Clean Bottom Deck Controls (Prev/Next + Dots + All Guides) */}
          <div className="lg:hidden shrink-0 flex items-center justify-between gap-2 pt-1 pr-14">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous guide"
                className="w-9 h-9 rounded-full bg-white border border-slate-300 text-slate-800 flex items-center justify-center shadow-xs active:scale-95 transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 px-1">
                {featuredGuides.map((g, idx) => (
                  <button
                    key={`dot-${g.id || idx}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Guide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex ? 'w-6 bg-[#08284d]' : 'w-2 bg-slate-300'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next guide"
                className="w-9 h-9 rounded-full bg-white border border-slate-300 text-slate-800 flex items-center justify-center shadow-xs active:scale-95 transition cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <Link
              to="/blogs"
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#08284d] text-white text-[11px] font-bold shadow-sm shrink-0"
            >
              <span>{t('All Guides', 'सभी गाइड')}</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          {/* Desktop: Interactive Vertical Editorial Index (5 Cols) */}
          <div className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-3xl p-4 shadow-xl">
            <div className="px-2 pb-2 mb-1 border-b border-slate-100 flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-slate-500 font-bold">
              <span>{t('Select Guide to Preview', 'प्रीव्यू के लिए गाइड चुनें')}</span>
              <span>{t('Live Index', 'लाइव इंडेक्स')}</span>
            </div>

            <div className="flex-1 flex flex-col justify-between gap-1.5">
              {featuredGuides.map((guide, idx) => {
                const isActive = idx === activeIndex;
                const itemTitle = isHindi ? guide.titleHi || guide.title : guide.title;
                return (
                  <button
                    key={guide.id || idx}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative w-full text-left rounded-2xl p-2.5 sm:p-3 transition-colors flex items-center gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-[#08284d] text-white shadow-md'
                        : 'hover:bg-slate-100/90 text-slate-800'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeGuideIndicator"
                        className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-sky-400"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}

                    <span
                      className={`text-xs font-mono font-bold shrink-0 w-6 text-center ${
                        isActive ? 'text-sky-300' : 'text-slate-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>

                    <div className="w-14 h-10 rounded-lg overflow-hidden bg-slate-200 shrink-0">
                      <img
                        src={getGuideImage(guide)}
                        alt={itemTitle}
                        className="w-full h-full object-cover"
                        loading="lazy"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = '/images/dr-vatsal-rehab.webp';
                        }}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-xs sm:text-[13px] font-bold leading-snug line-clamp-2 ${
                          isActive ? 'text-white' : 'text-slate-900'
                        }`}
                      >
                        {itemTitle}
                      </div>
                      <div
                        className={`text-[10px] font-mono mt-0.5 ${
                          isActive ? 'text-sky-200' : 'text-slate-500'
                        }`}
                      >
                        {guide.readTime || '4 min read'}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeBlogsHighlight;
