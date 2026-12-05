import React, { useState, useRef, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  ExternalLink,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  FlaskConical,
  CheckCircle2,
  BookOpen,
  Award,
  X,
} from 'lucide-react';
import { Footer } from '../components/layout/Footer';
import { OrthoBoneBackground } from '../components/home/OrthoBoneBackground';
import { useLanguage } from '../context/LanguageContext';
import { useDesktopMandatorySnap } from '../utils/useDesktopMandatorySnap';
import { publishedPapers as verifiedPapers } from '../data/clinicContent';

const PAPER_META = [
  {
    id: 'paper-calcaneus-2019',
    category: 'Trauma & Fixation',
    code: 'NJOT-2019',
    tag: 'FRACTURE RECONSTRUCTION',
    takeaway: 'Guides precise anatomical heel-bone reconstruction at Khetan Hospital to restore pain-free walking and prevent subtalar arthritis.',
    image: '/images/papers/calcaneus-fracture.webp',
  },
  {
    id: 'paper-txa-3day-2021',
    category: 'Knee & Arthroplasty',
    code: 'AOB-TXA-2021',
    tag: 'RANDOMIZED TRIAL (250 KNEES)',
    takeaway: 'Eliminates blood transfusions at Khetan Hospital, prevents severe joint swelling, and enables walking on the evening of surgery.',
    image: '/images/papers/txa-knee-lab.webp',
  },
  {
    id: 'paper-meniscus-2022',
    category: 'Sports & Ligament',
    code: 'AOB-MEN-2022',
    tag: 'SPORTS PRESERVATION',
    takeaway: 'We repair and save natural meniscus cartilage instead of cutting it out, safeguarding patients from early arthritic wear.',
    image: '/images/papers/meniscus-arthroscopy.webp',
  },
  {
    id: 'paper-mpfl-2021',
    category: 'Sports & Ligament',
    code: 'JASSM-MPFL-2021',
    tag: 'PATELLAR STABILIZATION',
    takeaway: 'Restores normal kneecap tracking in young active patients who suffer from popping or recurrently dislocating kneecaps.',
    image: '/images/papers/mpfl-patella.webp',
  },
  {
    id: 'paper-tantalum-454-2024',
    category: 'Knee & Arthroplasty',
    code: 'BJO-454-2024',
    tag: 'UK MULTI-CENTRE (454 KNEES)',
    takeaway: 'Cementless porous tantalum knee technology offered to younger patients at Khetan Hospital for 30+ year biological implant integration.',
    image: '/images/papers/tantalum-knee-implant.webp',
  },
  {
    id: 'paper-jarch-acl-2022',
    category: 'Sports & Ligament',
    code: 'JASSM-JARCH-2022',
    tag: 'ANATOMIC ACL LANDMARK',
    takeaway: 'Preserves natural proprioception (joint balance reflexes), reduces ACL re-tear risk, and accelerates athletic return.',
    image: '/images/papers/meniscus-arthroscopy.webp',
  },
  {
    id: 'paper-hybrid-femur-2022',
    category: 'Trauma & Fixation',
    code: 'JOST-FEM-2022',
    tag: 'COMPLEX SALVAGE TRAUMA',
    takeaway: 'Provides proven limb-salvage fixation strategies for failed or non-united complex thigh-bone fractures.',
    image: '/images/papers/tantalum-knee-implant.webp',
  },
  {
    id: 'paper-itb-avulsion-2021',
    category: 'Sports & Ligament',
    code: 'JASSM-ITB-2021',
    tag: 'SPORTS MEDICINE CASE',
    takeaway: 'Ensures accurate MRI diagnosis and targeted repair of rare lateral knee tendon avulsion injuries in athletes.',
    image: '/images/papers/itb-avulsion-knee.webp',
  },
  {
    id: 'paper-txa-100-2021',
    category: 'Knee & Arthroplasty',
    code: 'IJO-TXA100-2021',
    tag: 'PROSPECTIVE KNEE TRIAL',
    takeaway: 'Minimizes post-operative bleeding and eliminates surgical drains, keeping hospital-acquired joint infection risk near zero.',
    image: '/images/papers/txa-knee-lab.webp',
  },
  {
    id: 'paper-tibia-epi-2018',
    category: 'Trauma & Fixation',
    code: 'CTS-TIB-2018',
    tag: 'TRAUMA EPIDEMIOLOGY',
    takeaway: 'Established rapid emergency triage and fixation protocols for high-velocity road-traffic leg fractures across Purvanchal.',
    image: '/images/papers/calcaneus-fracture.webp',
  },
];

const allPapers = verifiedPapers.map((paper, idx) => {
  const meta = PAPER_META[idx] || {};
  return {
    ...paper,
    index: String(idx + 1).padStart(2, '0'),
    id: meta.id || `paper-${idx + 1}`,
    category: meta.category || 'Orthopaedics',
    code: meta.code || `STUDY-${idx + 1}`,
    tag: meta.tag || paper.citations || 'PEER-REVIEWED',
    detail: paper.summary,
    takeaway: meta.takeaway || paper.summary,
    image: meta.image || '/images/papers/tantalum-knee-implant.webp',
  };
});

const CATEGORIES = ['All', 'Knee & Arthroplasty', 'Sports & Ligament', 'Trauma & Fixation'];

const heroEditorialWords =
  'Every surgical technique, implant selection, and blood conservation protocol at Khetan Hospital is published and validated across premier British and European orthopaedic journals — scientific rigor protecting your recovery.'.split(' ');

const heroWordsContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.032, delayChildren: 0.15 },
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

export const PublishedPapersPage = ({ onBookClick }) => {
  useDesktopMandatorySnap();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const introSectionRef = useRef(null);
  const archiveRef = useRef(null);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedPaper, setSelectedPaper] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  const filteredPapers = useMemo(() => {
    if (selectedCategory === 'All') return allPapers;
    return allPapers.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    setActiveIdx(0);
  }, [selectedCategory]);

  const currentPaper = filteredPapers[activeIdx] || filteredPapers[0];

  const { scrollYProgress: introScroll } = useScroll({
    target: introSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroWordsScrollOpacity = useTransform(introScroll, [0, 0.65], [1, 0]);
  const heroWordsScrollY = useTransform(introScroll, [0, 0.65], [0, -25]);

  const scrollToArchive = () => {
    if (archiveRef.current) {
      const navOffset = window.innerWidth < 640 ? 58 : 72;
      const elementPosition = archiveRef.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementPosition - navOffset, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? filteredPapers.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === filteredPapers.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative w-full bg-[#030712] text-[#F8FAFC] select-none font-sans min-h-screen">
      {/* STAGE 0: INTRO HERO */}
      <div aria-hidden="true" className="h-px snap-start pointer-events-none" />
      <section
        ref={introSectionRef}
        id="papers-intro"
        className="sticky top-[58px] sm:top-[72px] z-0 w-full min-h-[calc(100dvh-58px)] sm:min-h-[calc(100vh-72px)] flex flex-col justify-between items-center py-6 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#08284d] text-center overflow-hidden shadow-md"
      >
        <OrthoBoneBackground variant="locations" theme="dark" />
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-500/15 via-transparent to-transparent" />

        <div className="w-full" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-3 sm:space-y-4 my-auto px-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-300">
            <Award className="w-3.5 h-3.5" />
            <span>{t('10 Peer-Reviewed Orthopaedic Studies', '10 पीयर-रिव्यूड ऑर्थोपेडिक शोध पत्र')}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {t('Evidence-Based Orthopaedics. Scientifically Proven.', 'साक्ष्य-आधारित ऑर्थोपेडिक्स। वैज्ञानिक रूप से प्रमाणित।')}
          </h1>

          <motion.div
            style={{ y: heroWordsScrollY, opacity: heroWordsScrollOpacity }}
            className="will-change-transform pt-1 sm:pt-2"
          >
            <motion.p
              variants={heroWordsContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.2 }}
              className="text-xs sm:text-sm lg:text-base text-sky-100 font-medium leading-relaxed tracking-tight max-w-2xl mx-auto flex flex-wrap justify-center gap-x-1.5 gap-y-1 select-text"
            >
              {heroEditorialWords.map((word, idx) => (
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

          <div className="pt-2 sm:pt-3 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onBookClick}
              className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
            >
              {t('Book Priority Consultation', 'परामर्श बुक करें')}
            </button>

            <a
              href="https://scholar.google.co.in/citations?user=44RIVEQAAAAJ&hl=en"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-mono font-bold text-white hover:text-sky-200 bg-white/10 hover:bg-white/20 border border-white/20 transition-all cursor-pointer"
            >
              <span>Google Scholar Profile</span>
              <ExternalLink className="w-3.5 h-3.5 text-sky-300" />
            </a>

            <button
              type="button"
              onClick={() => {
                navigate('/memorable-moments');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs font-mono font-bold text-sky-200/80 hover:text-white transition-all cursor-pointer"
            >
              <span>12 UK Milestones</span>
            </button>
          </div>
        </div>

        <div className="relative z-10 w-full flex justify-center pt-3 pb-2">
          <button
            onClick={scrollToArchive}
            aria-label="Scroll to Research Archive"
            className="p-2 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer group"
          >
            <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 animate-bounce text-slate-400 group-hover:text-cyan-400" />
          </button>
        </div>
      </section>

      {/* STAGE 1: UNIFIED INTERACTIVE RESEARCH ARCHIVE */}
      <div aria-hidden="true" className="h-px snap-start pointer-events-none" />
      <section
        id="papers-archive"
        ref={archiveRef}
        className="sticky top-[58px] sm:top-[72px] z-10 w-full min-h-[calc(100dvh-58px)] lg:h-[calc(100vh-72px)] flex flex-col justify-between py-4 sm:py-5 px-4 sm:px-8 lg:px-12 pb-6 rounded-t-[28px] sm:rounded-t-[44px] border-t-2 border-cyan-500/40 shadow-[0_-30px_70px_rgba(0,0,0,0.85)] bg-[#040c1a]/95 backdrop-blur-xl overflow-y-auto lg:overflow-hidden"
      >
        <OrthoBoneBackground variant="blogs" theme="dark" />

        <div className="relative z-10 w-full pb-1.5 flex justify-center select-none shrink-0">
          <div className="w-14 sm:w-16 h-1 rounded-full bg-slate-700/80 shadow-inner" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full my-auto space-y-3.5">
          {/* Header + Category Filter + Stepper */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-cyan-400">
                <BookOpen className="w-3.5 h-3.5" />
                <span>{t('Published Medical Research Archive', 'प्रकाशित चिकित्सा अनुसंधान संग्रह')}</span>
              </div>
              <h2 className="text-lg sm:text-2xl font-extrabold text-white tracking-tight mt-0.5">
                {t('Peer-Reviewed Studies & Patient Benefits', 'पीयर-रिव्यूड अध्ययन और रोगी लाभ')}
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2">
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer border ${
                        isActive
                          ? 'bg-cyan-400 text-slate-950 border-cyan-400'
                          : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:border-slate-500'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1.5 pl-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous paper"
                  className="w-8 h-8 rounded-full border border-slate-700 bg-slate-900/90 hover:border-cyan-400 text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono font-bold text-cyan-300 px-1.5">
                  {String(activeIdx + 1).padStart(2, '0')} / {String(filteredPapers.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next paper"
                  className="w-8 h-8 rounded-full border border-slate-700 bg-slate-900/90 hover:border-cyan-400 text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Horizontal Numbered Paper Selector */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {filteredPapers.map((paper, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={`mob-${paper.id}`}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-mono font-bold border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-cyan-400 text-slate-950 border-cyan-400'
                      : 'bg-slate-900/80 text-slate-300 border-slate-700'
                  }`}
                >
                  #{paper.index} &bull; {paper.journal.split(' ')[0]} ({paper.year})
                </button>
              );
            })}
          </div>

          {/* 12-Col Split: Scrollable Citation Index + Interactive Study Dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
            {/* Desktop Left: Scrollable Citation Index (5 Cols) */}
            <div className="hidden lg:flex lg:col-span-5 flex-col gap-2 max-h-[calc(100vh-250px)] overflow-y-auto pr-1">
              {filteredPapers.map((paper, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={paper.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`relative w-full text-left px-3.5 py-2.5 rounded-2xl border transition-colors flex items-start gap-3 cursor-pointer shrink-0 ${
                      isActive
                        ? 'bg-slate-900/95 border-cyan-400/60 shadow-[0_8px_24px_-8px_rgba(34,211,238,0.25)]'
                        : 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/70'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activePaperBar"
                        className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-cyan-400"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}

                    <span className={`text-xs font-mono font-bold mt-0.5 shrink-0 ${isActive ? 'text-cyan-300' : 'text-slate-500'}`}>
                      {paper.index}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className={`text-xs font-bold leading-snug line-clamp-2 ${isActive ? 'text-white' : 'text-slate-200'}`}>
                        {paper.title}
                      </div>
                      <div className="flex items-center justify-between gap-2 mt-1 text-[10px] font-mono text-slate-400">
                        <span className="truncate">{paper.journal} &bull; {paper.year}</span>
                        <span className="text-emerald-400 shrink-0">{paper.citations}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Interactive Study Dossier (7 Cols) */}
            {currentPaper && (
              <div className="lg:col-span-7 flex">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPaper.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="w-full rounded-3xl bg-slate-900/95 border border-slate-800 overflow-hidden shadow-2xl flex flex-col justify-between"
                  >
                    {/* Visual Header */}
                    <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-slate-950">
                      <img
                        src={currentPaper.image}
                        alt={currentPaper.title}
                        className="w-full h-full object-cover brightness-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/45 to-transparent" />

                      <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-cyan-400/30 text-[10px] font-mono font-bold text-cyan-300">
                          {currentPaper.code}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-emerald-400/30 text-[10px] font-mono font-bold text-emerald-300">
                          {currentPaper.tag}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-4 right-4 sm:left-6 sm:right-6">
                        <p className="text-[11px] font-mono text-cyan-300 font-bold">
                          {currentPaper.journal} &bull; {currentPaper.year} &bull; Vol {currentPaper.volume}
                        </p>
                      </div>
                    </div>

                    {/* Study Summary & Patient Benefit */}
                    <div className="p-4 sm:p-6 space-y-3.5 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <h3 className="text-base sm:text-xl font-extrabold text-white leading-snug line-clamp-2">
                          {currentPaper.title}
                        </h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {currentPaper.detail}
                        </p>
                      </div>

                      {/* Clear Patient Benefit Box */}
                      <div className="p-3 sm:p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-400/25 space-y-1">
                        <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{t('How This Helps Patients at Khetan Hospital', 'खेतान हॉस्पिटल में रोगियों को इसका लाभ')}</span>
                        </div>
                        <p className="text-xs text-emerald-100 leading-relaxed">
                          {currentPaper.takeaway}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
                        <span className="text-[11px] font-mono text-slate-400">
                          {currentPaper.authors} &bull; <strong className="text-slate-200">{currentPaper.citations}</strong>
                        </span>

                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setSelectedPaper(currentPaper)}
                            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                          >
                            {t('Read Abstract', 'सारांश पढ़ें')}
                            <ArrowUpRight className="w-4 h-4" />
                          </button>
                          <a
                            href={currentPaper.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-xs sm:text-sm transition-colors"
                          >
                            {t('Google Scholar', 'गूगल स्कॉलर')}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* STAGE 2: FOOTER SHUTTER */}
      <div className="relative z-20 rounded-t-[32px] sm:rounded-t-[48px] overflow-hidden shadow-[0_-25px_50px_rgba(0,0,0,0.45)] snap-start">
        <Footer isShutter={true} onBookClick={onBookClick} />
      </div>

      {/* INTERACTIVE CLINICAL ABSTRACT MODAL */}
      <AnimatePresence>
        {selectedPaper && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 pt-[76px] overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPaper(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-2xl max-h-[82dvh] overflow-y-auto bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-900 z-10"
            >
              <button
                type="button"
                onClick={() => setSelectedPaper(null)}
                aria-label="Close Abstract"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-5">
                <div className="pr-10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 mb-1.5">
                    {selectedPaper.journal} ({selectedPaper.year}){selectedPaper.volume ? ` • ${selectedPaper.volume}` : ''}
                  </p>
                  <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
                    {selectedPaper.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5 font-medium">
                    {selectedPaper.authors} &bull; {selectedPaper.citations}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <FlaskConical className="w-4 h-4 text-sky-600" />
                    <span>Study Significance &amp; Methodology</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
                    {selectedPaper.detail}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Clinical Advantage at Khetan Hospital</span>
                  </div>
                  <p className="text-sm text-emerald-950 leading-relaxed bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200">
                    {selectedPaper.takeaway}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={selectedPaper.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition-all cursor-pointer shadow-sm"
                  >
                    <span>Read Full Citation on Google Scholar</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPaper(null);
                      if (onBookClick) onBookClick();
                    }}
                    className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all cursor-pointer"
                  >
                    Consult Dr. Vatsal Khetan
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PublishedPapersPage;
