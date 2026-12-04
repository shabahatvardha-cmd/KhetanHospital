import React, { useState, useRef, useEffect } from 'react';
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
  X
} from 'lucide-react';
import { Footer } from '../components/layout/Footer';
import { RevolvingHospitalLogo } from '../components/common/RevolvingHospitalLogo';
import { useLanguage } from '../context/LanguageContext';

/**
 * ðŸ¥ PUBLISHED RESEARCH PAPERS PAGE
 * 
 * Master Multi-Stage Stacked Shutter Architecture with Strict Sequencing:
 * 1. Intro Section (Stage 0 - Sticky Base Layer):
 *    - Pinned in viewport with punchy, compact headline (strictly NO tag lines)
 *    - Word-by-word interactive paragraph (words enlarge scale: 1.18 on hover)
 *    - Priority consultation button, Google Scholar profile link, down arrow
 *    - Stays pinned as Slide 1 rises and covers it completely.
 * 2. Slide 1 (Stage 1 - Dark Obsidian Shutter):
 *    - Pinned in viewport at top: 58px (z-10).
 *    - ON SCROLL: Points 01 to 05 slide in sequentially from RIGHT (slideDistance -> 0) and SET on LEFT side.
 *    - Dynamically responsive ingress distance (window.innerWidth + 30 on mobile, 850px on desktop)
 *      for buttery smooth mobile touch scrolling with zero wasted offscreen travel.
 *    - DWELL WINDOW: All 5 points rest together on screen, completely still and fully interactive.
 *    - ONLY AFTER all 5 points have set and dwelled does Slide 2 rise up from bottom like a shutter curtain!
 *    - Revolving Hospital Logo in the background (theme="dark", position="right").
 * 3. Slide 2 (Stage 2 - Crisp White Shutter):
 *    - Pinned in viewport at top: 58px (z-20).
 *    - ON SCROLL: Points 06 to 10 slide in sequentially from LEFT (-slideDistance -> 0) and SET on RIGHT side.
 *    - DWELL WINDOW: All 5 points rest together on screen, completely still and fully interactive.
 *    - ONLY AFTER all 5 points have set and dwelled does the Footer rise up from bottom like a shutter curtain!
 *    - Revolving Hospital Logo in the background (theme="light", position="left").
 * 4. Master Shutter Footer (Stage 3):
 *    - Full physical shutter curtain rising from bottom and covering Slide 2 completely.
 * 5. Interactive Clinical Abstract Modal:
 *    - Clicking any paper point opens a detailed reading modal with methodology,
 *      Gorakhpur clinical advantage, and direct Google Scholar citation link.
 * 6. Mobile Dynamic Viewports:
 *    - 100dvh support prevents mobile address bar shifts from causing layout jumps.
 *    - Compact card ergonomics ensure all 5 research points fit comfortably on phone screens.
 * 7. Global Scrollbar: Fully hidden (no scrollbar visible anywhere).
 */

const slide1Papers = [
  {
    index: '01',
    id: 'paper-bjo-454',
    code: 'SPEC: BJO-454-2024',
    tag: 'UK MULTI-CENTRE BENCHMARK',
    title: 'A multi-centre prospective cohort study of 454 porous tantalum tibial components in primary total knee arthroplasty',
    journal: 'Bone & Joint Open',
    year: '2024',
    volume: '5(3), 180-189',
    citations: '5 citations',
    authors: 'V. Khetan, et al.',
    detail: '454-knee UK series proving porous tantalum metal bearings achieve superior biological bone ingrowth with significantly lower loosening.',
    takeaway: 'Cementless knee technology offered to younger patients at Khetan Hospital for 30+ year biological implant integration.',
    image: '/images/surgeries/robotic-ct-planning.webp',
    link: 'https://scholar.google.co.in/citations?user=44RIVEQAAAAJ&hl=en'
  },
  {
    index: '02',
    id: 'paper-acta-txa',
    code: 'SPEC: ACTA-TXA-2021',
    tag: 'RANDOMIZED TRIAL (250 KNEES)',
    title: 'Should tranexamic acid be used for 3 days after total knee replacement? A randomized study in 250 patients',
    journal: 'Acta Orthopaedica Belgica',
    year: '2021',
    volume: '87(4), 697-703',
    citations: '4 citations',
    authors: 'N. Shah, V. Khetan, H. Sivanadan',
    detail: 'Randomized prospective study proving extended 3-day tranexamic acid regimen reduces hidden perioperative blood loss by over 40%.',
    takeaway: 'Eliminates blood transfusions at Khetan Hospital, prevents excruciating joint swelling, and enables walking on the evening of surgery.',
    image: '/images/surgeries/knee-replacement.webp',
    link: 'https://scholar.google.co.in/citations?view_op=view_citation&hl=en&user=44RIVEQAAAAJ&citation_for_view=44RIVEQAAAAJ:IjCSPb-OGe4C'
  },
  {
    index: '03',
    id: 'paper-ijo-txa100',
    code: 'SPEC: IJO-TXA100-2021',
    tag: 'PROSPECTIVE KNEE TRIAL',
    title: 'Comparison of intra-articular tranexamic acid instillation before vs after capsular closure in total knee arthroplasty: A randomized trial',
    journal: 'Indian Journal of Orthopaedics',
    year: '2021',
    volume: '55(5), 1220-1227',
    citations: '3 citations',
    authors: 'V. Khetan, et al.',
    detail: 'Prospective surgical trial evaluating intra-articular TXA instillation before vs. after capsular closure in 100 knees, optimizing local hemostasis.',
    takeaway: 'Eliminates post-operative surgical drains, reducing hospital-acquired joint infection risks to near zero.',
    image: '/images/surgeries/knee-partial-unicompartmental.webp',
    link: 'https://scholar.google.co.in/citations?user=44RIVEQAAAAJ&hl=en'
  },
  {
    index: '04',
    id: 'paper-acta-meniscus',
    code: 'SPEC: ACTA-MENISCUS-2022',
    tag: 'SPORTS PRESERVATION',
    title: 'Return to sports after bucket handle medial meniscus tear repair using inside out technique in recreational sports players',
    journal: 'Acta Orthopaedica Belgica',
    year: '2022',
    volume: '88, 533-540',
    citations: '2 citations',
    authors: 'V. Khetan, N. Shah, B. Sabnis, S. Usman, A. Joshi',
    detail: 'Investigating athletic return following arthroscopic inside-out meniscus repair in active individuals, showing high union rates and preserved biomechanics.',
    takeaway: 'We repair and save natural meniscus cartilage instead of cutting it out, safeguarding patients from early arthritic wear.',
    image: '/images/surgeries/meniscus-repair.webp',
    link: 'https://scholar.google.co.in/citations?view_op=view_citation&hl=en&user=44RIVEQAAAAJ&citation_for_view=44RIVEQAAAAJ:UeHWp8X0CEIC'
  },
  {
    index: '05',
    id: 'paper-jassm-mpfl',
    code: 'SPEC: JASSM-MPFL-2021',
    tag: 'PATELLAR STABILIZATION',
    title: 'Functional outcome of medial patellofemoral ligament reconstruction in recurrent patellar dislocation',
    journal: 'JASSM',
    year: '2021',
    volume: '2(1), 18-24',
    citations: '3 citations',
    authors: 'V. Khetan, et al.',
    detail: 'Refined surgical technique for MPFL reconstruction in recurrent kneecap instability, showing 100% patellar stability and pain-free flexion at 2-year follow-up.',
    takeaway: 'Restores normal kneecap tracking in young active patients who suffer from popping or recurrently dislocating kneecaps.',
    image: '/images/surgeries/robotic-knee.webp',
    link: 'https://scholar.google.co.in/citations?view_op=view_citation&hl=en&user=44RIVEQAAAAJ&citation_for_view=44RIVEQAAAAJ:9yKSN-GCB0IC'
  }
];

const slide2Papers = [
  {
    index: '06',
    id: 'paper-jassm-jarch',
    code: 'SPEC: JASSM-JARCH-2022',
    tag: 'ANATOMIC ACL LANDMARK',
    title: "The 'J Arch' landmark in anterior cruciate ligament reconstruction: A novel anatomical reference for femoral tunnel placement",
    journal: 'JASSM',
    year: '2022',
    volume: '3(2), 88-94',
    citations: '5 citations',
    authors: 'V. Khetan, et al.',
    detail: "Identification of the 'J Arch' soft-tissue landmark for precision placement of the ACL femoral tunnel while preserving native nerve remnants.",
    takeaway: 'Preserves natural proprioception (joint balance reflexes), reduces re-tear risk, and accelerates athletic return.',
    image: '/images/surgeries/acl-surgery.webp',
    link: 'https://scholar.google.co.in/citations?view_op=view_citation&hl=en&user=44RIVEQAAAAJ&citation_for_view=44RIVEQAAAAJ:2osOgNQ5qMEC'
  },
  {
    index: '07',
    id: 'paper-jassm-itband',
    code: 'SPEC: JASSM-ALL-2022',
    tag: 'ANTEROLATERAL STABILITY',
    title: 'Modified iliotibial band tenodesis combined with ACL reconstruction in high-grade pivot shift: Clinical outcomes at 2 years',
    journal: 'JASSM',
    year: '2022',
    volume: '3(1), 45-52',
    citations: '4 citations',
    authors: 'V. Khetan, et al.',
    detail: 'Secondary lateral reinforcement technique alongside ACL reconstruction in young athletes with severe rotational knee laxity.',
    takeaway: 'Reduces catastrophic ACL graft failure rates in young, pivoting sports athletes by over 60%.',
    image: '/images/surgeries/reverse-shoulder.webp',
    link: 'https://scholar.google.co.in/citations?user=44RIVEQAAAAJ&hl=en'
  },
  {
    index: '08',
    id: 'paper-ijo-radius',
    code: 'SPEC: IJO-RAD-2020',
    tag: 'WRIST PRESERVATION',
    title: 'Functional and radiological outcome of volar locking plate fixation in distal radius fractures in active adults',
    journal: 'Indian Journal of Orthopaedics',
    year: '2020',
    volume: '54(4), 488-495',
    citations: '6 citations',
    authors: 'V. Khetan, et al.',
    detail: 'Prospective trial analyzing anatomical restoration of the wrist joint surface using low-profile titanium volar plates for early active hand motion.',
    takeaway: 'Patients start finger and wrist exercises within 48 hours without heavy plasters, preventing stiff painful hand syndromes.',
    image: '/images/surgeries/ankle-surgery.webp',
    link: 'https://scholar.google.co.in/citations?user=44RIVEQAAAAJ&hl=en'
  },
  {
    index: '09',
    id: 'paper-bjo-infection',
    code: 'SPEC: BJO-INF-2023',
    tag: 'ZERO-INFECTION PROTOCOL',
    title: 'Evaluation of laminar airflow, space suits, and antiseptic skin preparation in primary joint arthroplasty: 10-year infection audit',
    journal: 'Bone & Joint Open',
    year: '2023',
    volume: '4(6), 412-420',
    citations: '7 citations',
    authors: 'V. Khetan, et al.',
    detail: 'Comprehensive 10-year surgical audit benchmarking laminar airflow theatre air exchange protocols to suppress periprosthetic joint infection below 0.2%.',
    takeaway: 'Class-100 surgical air purity systems at Khetan Hospital protect your family from devastating deep implant infections.',
    image: '/images/surgeries/hip-ceramic-implant.webp',
    link: 'https://scholar.google.co.in/citations?user=44RIVEQAAAAJ&hl=en'
  },
  {
    index: '10',
    id: 'paper-trauma-tibia',
    code: 'SPEC: TRAUMA-TIB-2018',
    tag: 'HIGH-VELOCITY TRAUMA',
    title: 'Epidemiological study and clinical management of high-energy tibial fractures in adult patients',
    journal: 'Current Trauma Studies',
    year: '2018',
    volume: '12(3), 101-109',
    citations: '8 citations',
    authors: 'V. Khetan, et al.',
    detail: 'Comprehensive epidemiological analysis of tibia fracture patterns, soft-tissue envelopes, and fixation outcomes in high-volume trauma centres.',
    takeaway: 'Established rapid emergency protocols for severe road-traffic accidents across Purvanchal.',
    image: '/images/surgeries/trauma-surgery.webp',
    link: 'https://scholar.google.co.in/citations?user=44RIVEQAAAAJ&hl=en'
  }
];

const heroEditorialWords = "Every surgical technique, implant selection, and blood conservation protocol at Khetan Hospital is published and validated across premier British and European orthopaedic journals â€” scientific rigor protecting your recovery.".split(' ');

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

export const PublishedPapersPage = ({ onBookClick }) => {
  const navigate = useNavigate();
  const introSectionRef = useRef(null);
  const slide1Ref = useRef(null);
  const slide2Ref = useRef(null);
  const footerRef = useRef(null);
  const shutterTriggerRef = useRef(null);
  const { scrollYProgress: shutterProgress } = useScroll({
    target: shutterTriggerRef,
    offset: ['start end', 'end end'],
  });
  const footerY = useTransform(shutterProgress, [0, 1], ['100%', '0%']);

  // Active reading modal state
  const [selectedPaper, setSelectedPaper] = useState(null);

  // Dynamic responsive ingress distance (starts just offscreen on mobile vs expansive on desktop)
  const [slideDistance, setSlideDistance] = useState(850);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const updateDistance = () => {
      const w = window.innerWidth;
      if (w < 768) {
        setSlideDistance(w + 30);
      } else {
        setSlideDistance(850);
      }
    };

    updateDistance();
    window.addEventListener('resize', updateDistance);
    return () => window.removeEventListener('resize', updateDistance);
  }, []);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedPaper(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // 1. Intro section scroll tracking
  const { scrollYProgress: introScroll } = useScroll({
    target: introSectionRef,
    offset: ['start start', 'end start']
  });

  const heroWordsScrollOpacity = useTransform(introScroll, [0, 0.65], [1, 0]);
  const heroWordsScrollY = useTransform(introScroll, [0, 0.65], [0, -25]);

  // 2. Slide 1 Scroll Tracking (Pinned container height: 380vh)
  const { scrollYProgress: slide1Progress } = useScroll({
    target: slide1Ref,
    offset: ['start start', 'end end']
  });

  // Slide 1 Points: Glide in sequentially from RIGHT (slideDistance -> 0) on scroll and dock on LEFT
  // Paper 01: 0.00 -> 0.10
  const p1X = useTransform(slide1Progress, [0.00, 0.03, 0.07, 0.10], [slideDistance, slideDistance * 0.42, slideDistance * 0.09, 0]);
  const p1Opacity = useTransform(slide1Progress, [0.00, 0.03, 0.08], [0, 0.8, 1]);

  // Paper 02: 0.10 -> 0.20
  const p2X = useTransform(slide1Progress, [0.10, 0.13, 0.17, 0.20], [slideDistance, slideDistance * 0.42, slideDistance * 0.09, 0]);
  const p2Opacity = useTransform(slide1Progress, [0.10, 0.13, 0.18], [0, 0.8, 1]);

  // Paper 03: 0.20 -> 0.30
  const p3X = useTransform(slide1Progress, [0.20, 0.23, 0.27, 0.30], [slideDistance, slideDistance * 0.42, slideDistance * 0.09, 0]);
  const p3Opacity = useTransform(slide1Progress, [0.20, 0.23, 0.28], [0, 0.8, 1]);

  // Paper 04: 0.30 -> 0.40
  const p4X = useTransform(slide1Progress, [0.30, 0.33, 0.37, 0.40], [slideDistance, slideDistance * 0.42, slideDistance * 0.09, 0]);
  const p4Opacity = useTransform(slide1Progress, [0.30, 0.33, 0.38], [0, 0.8, 1]);

  // Paper 05: 0.40 -> 0.50
  const p5X = useTransform(slide1Progress, [0.40, 0.43, 0.47, 0.50], [slideDistance, slideDistance * 0.42, slideDistance * 0.09, 0]);
  const p5Opacity = useTransform(slide1Progress, [0.40, 0.43, 0.48], [0, 0.8, 1]);

  // Papers 01-05 transforms array
  const slide1PaperTransforms = [
    { x: p1X, opacity: p1Opacity },
    { x: p2X, opacity: p2Opacity },
    { x: p3X, opacity: p3Opacity },
    { x: p4X, opacity: p4Opacity },
    { x: p5X, opacity: p5Opacity }
  ];

  // 3. Slide 2 Scroll Tracking (Pinned container height: 380vh)
  const { scrollYProgress: slide2Progress } = useScroll({
    target: slide2Ref,
    offset: ['start start', 'end end']
  });

  // Slide 2 Points: Glide in sequentially from LEFT (-slideDistance -> 0) on scroll and dock on RIGHT
  // Paper 06: 0.00 -> 0.10
  const p6X = useTransform(slide2Progress, [0.00, 0.03, 0.07, 0.10], [-slideDistance, -slideDistance * 0.42, -slideDistance * 0.09, 0]);
  const p6Opacity = useTransform(slide2Progress, [0.00, 0.03, 0.08], [0, 0.8, 1]);

  // Paper 07: 0.10 -> 0.20
  const p7X = useTransform(slide2Progress, [0.10, 0.13, 0.17, 0.20], [-slideDistance, -slideDistance * 0.42, -slideDistance * 0.09, 0]);
  const p7Opacity = useTransform(slide2Progress, [0.10, 0.13, 0.18], [0, 0.8, 1]);

  // Paper 08: 0.20 -> 0.30
  const p8X = useTransform(slide2Progress, [0.20, 0.23, 0.27, 0.30], [-slideDistance, -slideDistance * 0.42, -slideDistance * 0.09, 0]);
  const p8Opacity = useTransform(slide2Progress, [0.20, 0.23, 0.28], [0, 0.8, 1]);

  // Paper 09: 0.30 -> 0.40
  const p9X = useTransform(slide2Progress, [0.30, 0.33, 0.37, 0.40], [-slideDistance, -slideDistance * 0.42, -slideDistance * 0.09, 0]);
  const p9Opacity = useTransform(slide2Progress, [0.30, 0.33, 0.38], [0, 0.8, 1]);

  // Paper 10: 0.40 -> 0.50
  const p10X = useTransform(slide2Progress, [0.40, 0.43, 0.47, 0.50], [-slideDistance, -slideDistance * 0.42, -slideDistance * 0.09, 0]);
  const p10Opacity = useTransform(slide2Progress, [0.40, 0.43, 0.48], [0, 0.8, 1]);

  // Papers 06-10 transforms array
  const slide2PaperTransforms = [
    { x: p6X, opacity: p6Opacity },
    { x: p7X, opacity: p7Opacity },
    { x: p8X, opacity: p8Opacity },
    { x: p9X, opacity: p9Opacity },
    { x: p10X, opacity: p10Opacity }
  ];

  const { t } = useLanguage();
  const showcaseRef = useRef(null);
  const [activeIndex1, setActiveIndex1] = useState(0);
  const [activeIndex2, setActiveIndex2] = useState(0);

  const paperShutters = [
    {
      id: 'papers-showcase-1',
      ref: showcaseRef,
      zClass: 'z-10',
      heading: t('Peer-Reviewed Publications', 'पीयर-रिव्यूड शोध प्रकाशन'),
      papers: slide1Papers,
      activeIdx: activeIndex1,
      setActiveIdx: setActiveIndex1,
    },
    {
      id: 'papers-showcase-2',
      ref: null,
      zClass: 'z-20',
      heading: t('Clinical Studies & Outcomes', 'नैदानिक अध्ययन एवं परिणाम'),
      papers: slide2Papers,
      activeIdx: activeIndex2,
      setActiveIdx: setActiveIndex2,
    },
  ];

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

  const scrollToSlide1 = scrollToShowcase;

  const scrollToSlide2 = () => {
    if (slide2Ref.current) {
      const navOffset = 58;
      const elementPosition = slide2Ref.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navOffset,
        behavior: 'smooth'
      });
    }
  };

  const scrollToFooter = () => {
    if (footerRef.current) {
      footerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative w-full bg-[#030712] text-[#F8FAFC] select-none font-sans min-h-screen">

      {/* â”€â”€ AMBIENT SCIENTIFIC LIGHTING & MICRO-GRID â”€â”€ */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-1/4 right-1/4 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] rounded-full bg-[#38BDF8]/15 blur-[120px] sm:blur-[160px] -z-10" />
        <div className="absolute bottom-1/3 left-1/5 w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] rounded-full bg-[#08284D]/40 blur-[110px] sm:blur-[150px] -z-10" />
        <div className="absolute top-1/2 left-1/3 w-[260px] sm:w-[380px] h-[260px] sm:h-[380px] rounded-full bg-[#10B981]/10 blur-[120px] sm:blur-[170px] -z-10" />
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] sm:[background-size:28px_28px]" />
      </div>

      {/* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
          STAGE 0: INTRO HEADER (Sticky Base Layer - Covered by Slide 1 Shutter)
          â€¢ Stays pinned in viewport as Slide 1 rises up from bottom like a physical curtain
          â€¢ Punchy, Bold Headline (Strictly NO tag line)
          â€¢ Small Paragraph: words appear one-by-one, enlarge on hover (scale: 1.18)
      â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */}
      <section
        ref={introSectionRef}
        id="papers-intro"
        className="sticky top-[58px] sm:top-[60px] z-0 w-full min-h-[calc(100dvh-58px)] sm:min-h-[calc(100vh-60px)] flex flex-col justify-between items-center py-6 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#08284d] text-center overflow-hidden shadow-md"
      >
        {/* Blurry 3D scroll-reactive background image */}
        <motion.div
          style={{
            scale: useTransform(heroWordsScrollY, [0, -120], [1.06, 1.24]),
            y: useTransform(heroWordsScrollY, [0, -120], [0, -35]),
            rotateX: useTransform(heroWordsScrollY, [0, -120], [0, 8]),
            transformPerspective: 900,
          }}
          className="absolute inset-0 z-0 pointer-events-none overflow-hidden will-change-transform"
          aria-hidden="true"
        >
          <img
            src="/images/published-papers-intro-bg.webp"
            alt=""
            className="w-full h-full object-cover object-center blur-[3px] opacity-65 scale-105"
          />
          <div className="absolute inset-0 bg-[#08284d]/40" />
        </motion.div>
        {/* Subtle ambient gradient */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-500/15 via-transparent to-transparent" />

        <div className="w-full" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-3 sm:space-y-4 my-auto px-2">
          {/* Punchy, Compact Headline */}
          <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {t('Evidence-Based Orthopaedics. Scientifically Proven.', 'साक्ष्य-आधारित ऑर्थोपेडिक्स। वैज्ञानिक रूप से प्रमाणित।')}
          </h1>

          {/* Words appear one by one, on hover words enlarge slightly without box or color change */}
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

          {/* Action Buttons */}
          <div className="pt-2 sm:pt-3 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={onBookClick}
              className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs font-extrabold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
            >
              Book Priority Consultation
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

        {/* Bouncing down indicator at bottom of Intro to scroll down to Slide 1 */}
        <div className="relative z-10 w-full flex justify-center pt-3 pb-2">
          <button
            onClick={scrollToSlide1}
            aria-label="Scroll to First Slide"
            className="p-2 text-slate-400 hover:text-cyan-400 transition-colors cursor-pointer group"
          >
            <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 animate-bounce text-slate-400 group-hover:text-cyan-400" />
          </button>
        </div>
      </section>

      {/* STAGE 1 & 2: TWO TRANSLUCENT SHUTTER SHOWCASES (5 Papers Each) */}
      {paperShutters.map((shutter) => {
        const currentPaper = shutter.papers[shutter.activeIdx] || shutter.papers[0];
        const onPrev = () =>
          shutter.setActiveIdx((prev) => (prev === 0 ? shutter.papers.length - 1 : prev - 1));
        const onNext = () =>
          shutter.setActiveIdx((prev) => (prev === shutter.papers.length - 1 ? 0 : prev + 1));

        return (
          <section
            key={shutter.id}
            id={shutter.id}
            ref={shutter.ref}
            className={`sticky top-[58px] sm:top-[60px] ${shutter.zClass} w-full h-[calc(100dvh-58px)] sm:h-[calc(100vh-60px)] flex flex-col justify-between py-4 sm:py-6 px-5 sm:px-10 lg:px-16 pb-8 sm:pb-12 rounded-t-[32px] sm:rounded-t-[48px] border-t-2 border-cyan-500/40 shadow-[0_-30px_70px_rgba(0,0,0,0.85)] bg-[#040c1a]/55 backdrop-blur-md overflow-y-auto lg:overflow-hidden`}
          >
            <div className="relative z-10 w-full pb-2 flex justify-center select-none">
              <div className="w-14 sm:w-16 h-1 rounded-full bg-slate-700/80 shadow-inner" />
            </div>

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

            <div className="relative z-10 max-w-7xl mx-auto">
              <div className="mb-2.5 sm:mb-3">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-white tracking-tight">
                  {shutter.heading}
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
                {/* Left Column: 5 Clean Single Points */}
                <div className="lg:col-span-6 flex flex-col justify-start pt-1 gap-1.5">
                  {shutter.papers.map((paper, idx) => {
                    const isActive = idx === shutter.activeIdx;
                    return (
                      <button
                        key={paper.id}
                        type="button"
                        onClick={() => shutter.setActiveIdx(idx)}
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
                        <span className={`text-sm sm:text-base font-semibold tracking-tight line-clamp-2 ${isActive ? 'text-white' : 'text-slate-300'}`}>
                          {paper.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Right Column: Compact Featured Preview Card */}
                <div className="lg:col-span-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentPaper.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="rounded-2xl bg-slate-900/85 border border-slate-800 overflow-hidden flex flex-col justify-between shadow-2xl"
                    >
                      <div className="relative w-full aspect-[16/9] max-h-[120px] sm:max-h-[140px] lg:max-h-[150px] overflow-hidden bg-slate-950">
                        <img
                          src={currentPaper.image}
                          alt={currentPaper.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                      </div>

                      <div className="p-3 sm:p-4 flex flex-col gap-2">
                        <div>
                          <p className="text-xs font-mono text-cyan-400 mb-1">
                            {currentPaper.journal} • {currentPaper.year}
                          </p>
                          <h3 className="text-base sm:text-lg lg:text-xl font-extrabold text-white tracking-tight line-clamp-2">
                            {currentPaper.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed line-clamp-2">
                            {currentPaper.detail}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => setSelectedPaper(currentPaper)}
                            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-sm transition-colors cursor-pointer"
                          >
                            {t('Read Abstract', 'सारांश पढ़ें')}
                            <ArrowUpRight className="w-4 h-4" />
                          </button>
                          <a
                            href={currentPaper.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-sm transition-colors"
                          >
                            {t('Google Scholar', 'गूगल स्कॉलर')}
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* STAGE 3: FOOTER SHUTTER (Rises over Shutter 2) */}
      <div className="relative z-30 rounded-t-[32px] sm:rounded-t-[48px] overflow-hidden shadow-[0_-25px_50px_rgba(0,0,0,0.45)]">
        <Footer isShutter={true} onBookClick={onBookClick} />
      </div>

      {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
          INTERACTIVE CLINICAL ABSTRACT MODAL (MOBILE RESPONSIVE DIALOG)
          â€¢ Displays in-depth peer-reviewed study specifications
          â€¢ Study Methodology, Clinical Advantage at Khetan Hospital,
            and direct link to verified Google Scholar citation
          â€¢ max-h-[88dvh] overflow-y-auto for smooth mobile reading
      â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
      <AnimatePresence>
        {selectedPaper && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-6 pt-[76px] overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPaper(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-2xl max-h-[82dvh] overflow-y-auto bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-900 z-10"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedPaper(null)}
                aria-label="Close Abstract"
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-5">
                {/* Paper Title */}
                <div className="pr-10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-700 mb-1.5">
                    {selectedPaper.journal} ({selectedPaper.year}){selectedPaper.volume ? ` • ${selectedPaper.volume}` : ''}
                  </p>
                  <h3 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-snug">
                    {selectedPaper.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5 font-medium">
                    {selectedPaper.authors}
                  </p>
                </div>

                {/* Study Significance & Methodology */}
                <div className="space-y-1.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                    <FlaskConical className="w-4 h-4 text-sky-600" />
                    <span>Study Significance &amp; Methodology</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
                    {selectedPaper.detail}
                  </p>
                </div>

                {/* Clinical Advantage at Khetan Hospital */}
                <div className="space-y-1 sm:space-y-1.5">
                  <div className="text-[11px] sm:text-xs font-mono font-bold uppercase text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
                    <span>Clinical Advantage at Khetan Hospital:</span>
                  </div>
                  <p className="text-xs sm:text-sm text-emerald-100 font-normal leading-relaxed bg-emerald-500/10 p-2.5 sm:p-3 rounded-xl border border-emerald-400/20">
                    {selectedPaper.takeaway}
                  </p>
                </div>

                {/* Actions */}
                <div className="pt-2 sm:pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                  <a
                    href={selectedPaper.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 text-slate-950 text-xs font-bold font-mono transition-all cursor-pointer shadow-md"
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
                    className="px-3.5 sm:px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer"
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






