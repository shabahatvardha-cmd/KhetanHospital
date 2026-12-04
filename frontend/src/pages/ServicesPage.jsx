import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Footer } from '../components/layout/Footer';
import { Services3DBackground } from '../components/services/Services3DBackground';
import { useLanguage } from '../context/LanguageContext';

const servicesList = [
  { index: '01', id: 'knee-replacement', name: 'Knee Replacement', detail: 'Expert knee replacement care for pain-free mobility.', image: '/images/surgeries/knee-replacement.webp', route: '/services/knee-replacement' },
  { index: '02', id: 'knee-arthroscopy', name: 'Knee Arthroscopy', detail: 'Advanced knee arthroscopy for precise diagnosis.', image: '/images/surgeries/robotic-knee.webp', route: '/services/knee-replacement' },
  { index: '03', id: 'shoulder-arthroscopy', name: 'Shoulder Arthroscopy', detail: 'Innovative shoulder arthroscopy and repair.', image: '/images/surgeries/reverse-shoulder.webp', route: '/services/shoulder-replacement' },
  { index: '04', id: 'acl-surgery', name: 'ACL & Sports Ligament', detail: 'ACL reconstruction for sports ligament injuries.', image: '/images/surgeries/acl-surgery.webp', route: '/services/acl-surgery' },
  { index: '05', id: 'hip-replacement', name: 'Hip Replacement', detail: 'Comprehensive hip replacement for mobility.', image: '/images/surgeries/hip-ceramic-implant.webp', route: '/services/hip-replacement' },
  { index: '06', id: 'spine-surgery', name: 'Spine Surgery', detail: 'Advanced spine surgery for spinal function.', image: '/images/surgeries/spine-stabilization.webp', route: '/services/spine-surgery' }
];

const servicesEditorialWords = "From sub-millimeter robotic knee replacements and keyhole joint arthroscopy to complex spine stabilization - every surgical procedure is governed by UK Royal College standards for rapid 24-hour walking and lifelong joint preservation.".split(' ');

const heroWordsContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.032,
      delayChildren: 0.15,
    },
  },
};

const heroWordItem = {
  hidden: {
    opacity: 0,
    y: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const ServicesPage = ({ onBookClick }) => {
  const { t } = useLanguage();
  const introSectionRef = useRef(null);
  const showcaseRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const { scrollYProgress: introScroll } = useScroll({
    target: introSectionRef,
    offset: ['start start', 'end start']
  });

  const heroWordsScrollOpacity = useTransform(introScroll, [0, 0.65], [1, 0]);
  const heroWordsScrollY = useTransform(introScroll, [0, 0.65], [0, -25]);

  const scrollToShowcase = () => {
    if (showcaseRef.current) {
      const navOffset = 60;
      const elementPosition = showcaseRef.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navOffset,
        behavior: 'smooth'
      });
    }
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? servicesList.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === servicesList.length - 1 ? 0 : prev + 1));
  };

  const activeService = servicesList[activeIndex];

  return (
    <div className="relative w-full bg-[#030712] text-[#F8FAFC] select-none font-sans min-h-screen">

      {/* Ambient Scientific Lighting & Micro-Grid */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 right-1/4 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-[#38BDF8]/15 blur-[120px] sm:blur-[160px] -z-10" />
        <div className="absolute bottom-1/3 left-1/5 w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] rounded-full bg-[#08284D]/40 blur-[110px] sm:blur-[150px] -z-10" />
        <div className="absolute top-1/2 left-1/3 w-[260px] sm:w-[380px] h-[260px] sm:h-[380px] rounded-full bg-[#10B981]/10 blur-[120px] sm:blur-[170px] -z-10" />
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] sm:[background-size:28px_28px]" />
      </div>

      {/* STAGE 0: SERVICES INTRO HEADER (Sticky Base Layer) */}
      <section
        ref={introSectionRef}
        id="services-intro"
        className="sticky top-[58px] sm:top-[60px] z-0 w-full min-h-[calc(100dvh-58px)] sm:min-h-[calc(100vh-60px)] flex flex-col justify-between items-center py-6 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#08284d] text-center overflow-hidden shadow-md"
      >
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-500/15 via-transparent to-transparent" />
        <Services3DBackground />

        <div className="w-full" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-3 sm:space-y-4 my-auto px-2">
          <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {t('Precision surgical care for lifelong joint mobility.', 'जीवनभर की जोड़ों की गतिशीलता के लिए सटीक सर्जिकल देखभाल।')}
          </h1>

          <motion.div
            style={{ y: heroWordsScrollY, opacity: heroWordsScrollOpacity }}
            className="will-change-transform pt-2"
          >
            <motion.p
              variants={heroWordsContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              className="text-xs sm:text-sm lg:text-base text-sky-100 font-medium leading-relaxed tracking-tight max-w-2xl mx-auto flex flex-wrap justify-center gap-x-1.5 gap-y-1 select-text"
            >
              {servicesEditorialWords.map((word, idx) => (
                <motion.span
                  key={idx}
                  variants={heroWordItem}
                  whileHover={{ scale: 1.18, transition: { duration: 0.18, ease: 'easeOut' } }}
                  className="inline-block text-sky-100 font-medium cursor-pointer will-change-transform origin-center hover:text-cyan-300"
                >
                  {word}
                </motion.span>
              ))}
            </motion.p>
          </motion.div>
        </div>

        <div className="relative z-10 w-full flex justify-center pt-3 pb-2">
          <button
            onClick={scrollToShowcase}
            aria-label="Scroll to Surgical Specialties"
            className="p-2 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer group"
          >
            <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 animate-bounce text-slate-400 group-hover:text-cyan-400" />
          </button>
        </div>
      </section>

      {/* STAGE 1: INTERACTIVE SPLIT SHOWCASE (Rises as Translucent Shutter over Intro, Sticky for Footer) */}
      <section
        id="services-showcase"
        ref={showcaseRef}
        className="sticky top-[58px] sm:top-[60px] z-10 w-full h-[calc(100dvh-58px)] sm:h-[calc(100vh-60px)] flex flex-col justify-between py-4 sm:py-6 px-5 sm:px-10 lg:px-16 pb-8 sm:pb-12 rounded-t-[32px] sm:rounded-t-[48px] border-t-2 border-cyan-500/40 shadow-[0_-30px_70px_rgba(0,0,0,0.85)] bg-[#040c1a]/55 backdrop-blur-md overflow-y-auto lg:overflow-hidden"
      >
        {/* Shutter Pull Handle */}
        <div className="relative z-10 w-full pb-2 flex justify-center select-none">
          <div className="w-14 sm:w-16 h-1 rounded-full bg-slate-700/80 shadow-inner" />
        </div>
        {/* Distinct Showcase Background: Visible Cyan/Emerald Spotlights + Architectural Grid */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-20 left-1/4 w-[480px] h-[480px] rounded-full bg-cyan-400/20 blur-[120px]" />
          <div className="absolute bottom-0 right-1/5 w-[440px] h-[440px] rounded-full bg-emerald-400/15 blur-[130px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-sky-500/10 blur-[150px]" />
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage: 'linear-gradient(to right, rgba(56, 189, 248, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.35) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full my-auto">
          <div className="mb-3 sm:mb-4">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-white tracking-tight">
              {t('Specialized Orthopedic Procedures', 'विशेषज्ञ ऑर्थोपेडिक प्रक्रियाएं')}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
            {/* Left Column: Clean Single Points */}
            <div className="lg:col-span-6 flex flex-col justify-start pt-1 gap-1.5">
              {servicesList.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left py-2 px-2 transition-all duration-200 flex items-center gap-3 cursor-pointer ${
                      isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 transition-all duration-200 ${
                        isActive
                          ? 'bg-cyan-400 scale-125 shadow-[0_0_10px_rgba(34,211,238,0.8)]'
                          : 'bg-slate-600'
                      }`}
                    />
                    <span className={`text-base sm:text-lg font-semibold tracking-tight ${isActive ? 'text-white' : 'text-slate-300'}`}>
                      {service.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Compact Featured Preview Card */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="rounded-2xl bg-slate-900/85 border border-slate-800 overflow-hidden flex flex-col justify-between shadow-2xl"
                >
                  <div className="relative w-full aspect-[16/9] max-h-[140px] sm:max-h-[165px] lg:max-h-[180px] overflow-hidden bg-slate-950">
                    <img
                      src={activeService.image}
                      alt={activeService.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                  </div>

                  <div className="p-3 sm:p-4 flex flex-col gap-2">
                    <div>
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-white tracking-tight">
                        {activeService.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                        {activeService.detail}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        to={activeService.route}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-sm transition-colors"
                      >
                        {t('Explore Procedure', 'प्रक्रिया देखें')}
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      {onBookClick && (
                        <button
                          type="button"
                          onClick={onBookClick}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-sm transition-colors cursor-pointer"
                        >
                          {t('Book Consultation', 'परामर्श बुक करें')}
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 2: FOOTER SHUTTER (Rises over Showcase) */}
      <div className="relative z-20 rounded-t-[32px] sm:rounded-t-[48px] overflow-hidden shadow-[0_-25px_50px_rgba(0,0,0,0.45)]">
        <Footer isShutter={true} onBookClick={onBookClick} />
      </div>
    </div>
  );
};

export default ServicesPage;
