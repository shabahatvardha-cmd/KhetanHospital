import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ChevronLeft, ChevronRight, ArrowRight, Activity, ShieldCheck, Clock, Crosshair } from 'lucide-react';
import { Footer } from '../components/layout/Footer';
import { Services3DBackground } from '../components/services/Services3DBackground';
import { useLanguage } from '../context/LanguageContext';
import { useDesktopMandatorySnap } from '../utils/useDesktopMandatorySnap';

const servicesList = [
  {
    index: '01',
    id: 'knee-replacement',
    name: 'Knee Replacement',
    tagline: 'Sub-millimeter robotic & computer-navigated joint reconstruction',
    detail: 'Precision-aligned total and partial knee arthroplasty preserving natural ligament balance for rapid 24-hour walking.',
    mobility: 'Walk within 24 hrs',
    approach: 'Robotic / Navigated',
    hospitalStay: '2–3 Days',
    protocol: ['3D Bone Mapping', 'Sub-0.5mm Alignment', '24h Guided Walk'],
    image: '/images/surgeries/knee-replacement.webp',
    route: '/services/knee-replacement',
  },
  {
    index: '02',
    id: 'knee-arthroscopy',
    name: 'Knee Arthroscopy',
    tagline: 'HD keyhole diagnosis, meniscus repair & cartilage preservation',
    detail: 'Minimally invasive fiber-optic knee repair through micro-incisions with minimal tissue trauma and fast return to daily life.',
    mobility: 'Same-day walking',
    approach: 'Keyhole Micro-Port',
    hospitalStay: 'Daycare / 24 hrs',
    protocol: ['MRI Joint Review', 'Keyhole Repair', 'Early Flexion Rehab'],
    image: '/images/surgeries/robotic-knee.webp',
    route: '/services/knee-replacement',
  },
  {
    index: '03',
    id: 'shoulder-arthroscopy',
    name: 'Shoulder Arthroscopy',
    tagline: 'Rotator cuff, Bankart & reverse shoulder reconstruction',
    detail: 'Targeted arthroscopic stabilization and joint replacement restoring overhead strength, range of motion, and pain-free sleep.',
    mobility: 'Gentle motion in 48h',
    approach: 'All-Arthroscopic',
    hospitalStay: '1–2 Days',
    protocol: ['Dynamic Assessment', 'Anchor Fixation', 'Pendulum Rehab'],
    image: '/images/surgeries/reverse-shoulder.webp',
    route: '/services/shoulder-replacement',
  },
  {
    index: '04',
    id: 'acl-surgery',
    name: 'ACL & Sports Ligament',
    tagline: 'Anatomic ligament reconstruction for athletes & active knees',
    detail: 'Evidence-based ACL, PCL, and multi-ligament reconstruction engineered for rotational stability and confident return to sport.',
    mobility: 'Crutch-free in 2 wks',
    approach: 'Anatomic Tunnel',
    hospitalStay: '1–2 Days',
    protocol: ['Graft Planning', 'Anatomic Fixation', 'Sport-Specific Rehab'],
    image: '/images/surgeries/acl-surgery.webp',
    route: '/services/acl-surgery',
  },
  {
    index: '05',
    id: 'hip-replacement',
    name: 'Hip Replacement',
    tagline: 'Dual-mobility & ceramic bearing total hip arthroplasty',
    detail: 'Low-wear ceramic and dual-mobility hip implants designed for deep flexion, leg-length accuracy, and lifelong durability.',
    mobility: 'Stand within 24 hrs',
    approach: 'Muscle-Sparing',
    hospitalStay: '2–3 Days',
    protocol: ['Pelvic Templating', 'Dual-Mobility Fit', '24h Gait Training'],
    image: '/images/surgeries/hip-ceramic-implant.webp',
    route: '/services/hip-replacement',
  },
  {
    index: '06',
    id: 'spine-surgery',
    name: 'Spine Surgery',
    tagline: 'Microscopic decompression & precision spinal stabilization',
    detail: 'Nerve-sparing lumbar and cervical decompression relieving sciatica, disc prolapse, and instability with rapid mobilization.',
    mobility: 'Walk within 24–48h',
    approach: 'Micro-Decompression',
    hospitalStay: '2–3 Days',
    protocol: ['Nerve Root Mapping', 'Micro-Stabilization', 'Core Posture Rehab'],
    image: '/images/surgeries/spine-stabilization.webp',
    route: '/services/spine-surgery',
  },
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
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

export const ServicesPage = ({ onBookClick }) => {
  useDesktopMandatorySnap();
  const { t } = useLanguage();
  const introSectionRef = useRef(null);
  const showcaseRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const { scrollYProgress: introScroll } = useScroll({
    target: introSectionRef,
    offset: ['start start', 'end start'],
  });

  const heroWordsScrollOpacity = useTransform(introScroll, [0, 0.65], [1, 0]);
  const heroWordsScrollY = useTransform(introScroll, [0, 0.65], [0, -25]);

  const scrollToShowcase = () => {
    if (showcaseRef.current) {
      const navOffset = window.innerWidth < 640 ? 58 : 72;
      const elementPosition = showcaseRef.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navOffset,
        behavior: 'smooth',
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
      <div aria-hidden="true" className="h-px snap-start pointer-events-none" />
      <section
        ref={introSectionRef}
        id="services-intro"
        className="sticky top-[58px] sm:top-[72px] z-0 w-full min-h-[calc(100dvh-58px)] sm:min-h-[calc(100vh-72px)] flex flex-col justify-between items-center py-6 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#08284d] text-center overflow-hidden shadow-md"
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

      {/* STAGE 1: SURGICAL COMMAND & RECOVERY BLUEPRINT */}
      <div aria-hidden="true" className="h-px snap-start pointer-events-none" />
      <section
        id="services-showcase"
        ref={showcaseRef}
        className="sticky top-[58px] sm:top-[72px] z-10 w-full min-h-[calc(100dvh-58px)] lg:h-[calc(100vh-72px)] flex flex-col justify-between py-4 sm:py-6 px-4 sm:px-8 lg:px-12 pb-6 sm:pb-8 rounded-t-[28px] sm:rounded-t-[44px] border-t-2 border-cyan-500/40 shadow-[0_-30px_70px_rgba(0,0,0,0.85)] bg-[#040c1a]/85 backdrop-blur-xl overflow-y-auto lg:overflow-hidden"
      >
        {/* Shutter Pull Handle */}
        <div className="relative z-10 w-full pb-2 flex justify-center select-none shrink-0">
          <div className="w-14 sm:w-16 h-1 rounded-full bg-slate-700/80 shadow-inner" />
        </div>

        {/* Architectural Grid & Spotlights */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 left-1/4 w-[460px] h-[460px] rounded-full bg-cyan-400/15 blur-[130px]" />
          <div className="absolute bottom-0 right-1/5 w-[420px] h-[420px] rounded-full bg-emerald-400/12 blur-[130px]" />
          <div
            className="absolute inset-0 opacity-[0.09]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(56, 189, 248, 0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.35) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full my-auto space-y-4">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-800/80 pb-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                <Crosshair className="w-3.5 h-3.5" />
                <span>{t('UK Royal College Surgical Standards', 'UK रॉयल कॉलेज सर्जिकल मानक')}</span>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight mt-0.5">
                {t('Specialized Orthopedic Procedures', 'विशेषज्ञ ऑर्थोपेडिक प्रक्रियाएं')}
              </h2>
            </div>

            {/* Stepper Controls */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous procedure"
                className="w-8 h-8 rounded-full border border-slate-700 bg-slate-900/90 hover:border-cyan-400 text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono font-bold text-cyan-300 px-2">
                {activeService.index} / 0{servicesList.length}
              </span>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next procedure"
                className="w-8 h-8 rounded-full border border-slate-700 bg-slate-900/90 hover:border-cyan-400 text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Horizontal Procedure Selector */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {servicesList.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`mob-${service.id}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`shrink-0 px-3.5 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-cyan-400 text-slate-950 border-cyan-400 shadow-sm'
                      : 'bg-slate-900/80 text-slate-300 border-slate-700'
                  }`}
                >
                  <span className="font-mono mr-1.5 opacity-75">{service.index}</span>
                  {service.name}
                </button>
              );
            })}
          </div>

          {/* Main 12-Col Surgical Index + Blueprint Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
            {/* Desktop Left: Numbered Surgical Index (5 Cols) */}
            <div className="hidden lg:flex lg:col-span-5 flex-col justify-between gap-2">
              {servicesList.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative w-full text-left px-4 py-3 rounded-2xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-slate-900/95 border-cyan-400/60 shadow-[0_10px_30px_-10px_rgba(34,211,238,0.25)]'
                        : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/70'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeServiceBar"
                        className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-cyan-400"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}

                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className={`text-xs font-mono font-bold mt-0.5 shrink-0 ${
                          isActive ? 'text-cyan-300' : 'text-slate-500'
                        }`}
                      >
                        {service.index}
                      </span>
                      <div className="min-w-0">
                        <div className={`text-sm font-bold tracking-tight ${isActive ? 'text-white' : 'text-slate-200'}`}>
                          {service.name}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate mt-0.5">
                          {service.tagline}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border ${
                        isActive
                          ? 'bg-cyan-400/15 text-cyan-300 border-cyan-400/30'
                          : 'bg-slate-800/80 text-slate-400 border-slate-700/70'
                      }`}
                    >
                      {service.mobility}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Interactive Surgical Blueprint Card (7 Cols) */}
            <div className="lg:col-span-7 flex">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="w-full rounded-3xl bg-slate-900/90 border border-slate-800 overflow-hidden shadow-2xl flex flex-col justify-between"
                >
                  {/* Visual Stage */}
                  <div className="relative h-52 sm:h-64 lg:h-60 w-full overflow-hidden bg-slate-950">
                    <img
                      src={activeService.image}
                      alt={activeService.name}
                      className="w-full h-full object-cover brightness-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/35 to-transparent" />

                    {/* Telemetry Specs Bar */}
                    <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-cyan-400/30 text-[11px] font-mono font-bold text-cyan-300">
                        {activeService.approach}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-emerald-400/30 text-[11px] font-mono font-bold text-emerald-300 inline-flex items-center gap-1.5">
                        <Activity className="w-3 h-3" />
                        {activeService.mobility}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 sm:left-6 sm:right-6">
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                        {activeService.name}
                      </h3>
                    </div>
                  </div>

                  {/* Clinical Details & 3-Step Protocol */}
                  <div className="p-4 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {activeService.detail}
                    </p>

                    {/* 3-Step Surgical Pathway */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-3">
                      {activeService.protocol.map((step, sIdx) => (
                        <div
                          key={step}
                          className="p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/90"
                        >
                          <div className="text-[10px] font-mono font-bold text-cyan-400">
                            STEP 0{sIdx + 1}
                          </div>
                          <div className="text-[11px] sm:text-xs font-semibold text-slate-100 mt-0.5 leading-snug">
                            {step}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Meta + CTAs */}
                    <div className="pt-2 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-cyan-400" />
                          Stay: <strong className="text-slate-200">{activeService.hospitalStay}</strong>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                          FRCS Protocol
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                          to={activeService.route}
                          className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs sm:text-sm transition-colors"
                        >
                          {t('Explore Procedure', 'प्रक्रिया देखें')}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                        {onBookClick && (
                          <button
                            type="button"
                            onClick={onBookClick}
                            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                          >
                            {t('Book Consultation', 'परामर्श बुक करें')}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* STAGE 2: FOOTER SHUTTER (Rises over Showcase) */}
      <div className="relative z-20 rounded-t-[32px] sm:rounded-t-[48px] overflow-hidden shadow-[0_-25px_50px_rgba(0,0,0,0.45)] snap-start">
        <Footer isShutter={true} onBookClick={onBookClick} />
      </div>
    </div>
  );
};

export default ServicesPage;
