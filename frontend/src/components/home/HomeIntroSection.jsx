import React, { forwardRef, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import {
  Award,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  MapPin,
  Phone,
  ArrowRight,
  Play,
  HeartHandshake,
  Activity,
  Maximize2,
  ZoomIn,
  Instagram,
  Clock,
  Zap,
  Info
} from 'lucide-react';
import { AnimatedWordReveal } from '../motion/AnimatedWordReveal';
import { PosterLightboxModal } from './PosterLightboxModal';
import { AnimatedPushpin } from './AnimatedPushpin';
import { ContinuousOpticalBackground } from './ContinuousOpticalBackground';
import { useLanguage } from '../../context/LanguageContext';
import { HomeCashlessTrustStrip } from './HomeCashlessTrustStrip';

export const HomeIntroSection = forwardRef((props, forwardedRef) => {
  const { t } = useLanguage();
  const localRef = useRef(null);
  const sectionRef = forwardedRef || localRef;
  const [isPosterModalOpen, setIsPosterModalOpen] = useState(false);

  // Scroll tracking for the doctors showcase
  const doctorsRef = useRef(null);
  const { scrollYProgress: doctorsScroll } = useScroll({
    target: doctorsRef,
    offset: ['start end', 'center 50%'],
  });

  // Header: appears smoothly
  const headerY = useTransform(doctorsScroll, [0, 1], [-30, 0]);
  const headerOpacity = useTransform(doctorsScroll, [0, 0.6], [1, 1]);

  // Dr. Vatsal's card: smooth, stable arrival into position
  const vatsalRotate = useTransform(doctorsScroll, [0, 1], [2, 0]);
  const vatsalY = useTransform(doctorsScroll, [0, 1], [30, 0]);
  const vatsalOpacity = useTransform(doctorsScroll, [0, 0.6], [1, 1]);

  // Dr. Heli's card: smooth, stable arrival into position
  const heliRotate = useTransform(doctorsScroll, [0, 1], [-2, 0]);
  const heliY = useTransform(doctorsScroll, [0, 1], [30, 0]);
  const heliOpacity = useTransform(doctorsScroll, [0, 0.6], [1, 1]);

  // Scroll tracking for Clinical Expertise
  const expertiseRef = useRef(null);
  const { scrollYProgress: expertiseScroll } = useScroll({
    target: expertiseRef,
    offset: ['start 85%', 'center 50%'],
  });

  const expertiseHeaderY = useTransform(expertiseScroll, [0, 1], [-20, 0]);
  const expertiseHeaderOpacity = useTransform(expertiseScroll, [0, 0.6], [1, 1]);

  // Card 1 (Top-Left: Robotic Knee)
  const card1X = useTransform(expertiseScroll, [0, 1], [15, 0]);
  const card1Y = useTransform(expertiseScroll, [0, 1], [20, 0]);
  const card1Scale = useTransform(expertiseScroll, [0, 1], [1.2, 1]);
  const card1Opacity = useTransform(expertiseScroll, [0, 0.6], [1, 1]);

  // Card 2 (Top-Right: Total & Partial)
  const card2X = useTransform(expertiseScroll, [0, 1], [-180, 0]);
  const card2Y = useTransform(expertiseScroll, [0, 1], [20, 0]);
  const card2Scale = useTransform(expertiseScroll, [0, 1], [0.95, 1]);
  const card2Opacity = useTransform(expertiseScroll, [0, 0.6], [1, 1]);

  // Card 3 (Bottom-Left: Sports Medicine)
  const card3X = useTransform(expertiseScroll, [0, 1], [15, 0]);
  const card3Y = useTransform(expertiseScroll, [0, 1], [90, 0]);
  const card3Scale = useTransform(expertiseScroll, [0, 1], [0.95, 1]);
  const card3Opacity = useTransform(expertiseScroll, [0, 0.6], [1, 1]);

  // Card 4 (Bottom-Right: Rapid Recovery)
  const card4X = useTransform(expertiseScroll, [0, 1], [180, 0]);
  const card4Y = useTransform(expertiseScroll, [0, 1], [20, 0]);
  const card4Scale = useTransform(expertiseScroll, [0, 1], [0.95, 1]);
  const card4Opacity = useTransform(expertiseScroll, [0, 0.6], [1, 1]);

  // Scroll tracking for Knee Camp Section (Idea A: Poster reveal + details slide in)
  const campRef = useRef(null);
  const isCampInView = useInView(campRef, { amount: 0.35, once: true });
  const [isPosterImpacted, setIsPosterImpacted] = useState(false);

  const { scrollYProgress: campScroll } = useScroll({
    target: campRef,
    offset: ['start 90%', 'center 50%'],
  });

  // Poster reveal: slides up smoothly with subtle paper tilt into place
  const posterY = useTransform(campScroll, [0, 1], [60, 0]);
  const posterRotate = useTransform(campScroll, [0, 1], [-3, 0]);
  const posterScale = useTransform(campScroll, [0, 1], [0.94, 1]);
  const posterOpacity = useTransform(campScroll, [0, 0.8], [1, 1]);

  // Editorial details reveal from right
  const campDetailsX = useTransform(campScroll, [0, 1], [40, 0]);
  const campDetailsOpacity = useTransform(campScroll, [0, 0.8], [1, 1]);

  // Continuous background scroll tracking bridging Clinical Expertise -> Knee Camp -> Cashless Trust Strip
  const bridgeRef = useRef(null);
  const { scrollYProgress: bridgeScroll } = useScroll({
    target: bridgeRef,
    offset: ['start end', 'end start'],
  });

  return (
    <section
      id="hospital-intro"
      ref={sectionRef}
      className="relative w-full bg-[#f8fafc] border-t border-slate-200/90 select-none pt-0 pb-0 scroll-mt-20 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-10 sm:space-y-14">


        {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
            CONTINUOUS ZONE: CLINICAL EXPERTISE -> FREE KNEE CAMP -> CASHLESS STRIP
            (Bridged by Translucent Blue Kinetic Optical Geometry on Scroll)
        â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
        <div
          ref={bridgeRef}
          className="relative -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 pt-2 pb-8 sm:pb-12 bg-gradient-to-b from-[#082242] via-[#071A32] to-[#041021] text-white space-y-10 sm:space-y-14 rounded-3xl overflow-hidden shadow-2xl border border-sky-500/20"
        >
          {/* Static gradient backdrop (animated optical layer removed for performance) */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.08),transparent_60%)]" />
          <div className="absolute inset-0 pointer-events-none opacity-[0.06]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

          {/* 1. CLINICAL EXPERTISE (Asymmetric Rich Image Grid - Center Expand) */}
          <div ref={expertiseRef} className="relative z-10 space-y-5">
            <motion.div
              style={{ y: expertiseHeaderY, opacity: expertiseHeaderOpacity }}
              className="space-y-1.5 max-w-2xl will-change-transform"
            >
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {t('Evidence-Based Surgical & Joint Reconstruction', 'साक्ष्य-आधारित सर्जिकल और जॉइंट रिकंस्ट्रक्शन')}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 font-light">
                {t(
                  'Each procedure is backed by British Royal College governance, computer-assisted navigation, and proven rapid recovery protocols.',
                  'प्रत्येक प्रक्रिया ब्रिटिश रॉयल कॉलेज मानकों, कंप्यूटर-असिस्टेड नेविगेशन और त्वरित रिकवरी प्रोटोकॉल पर आधारित है।'
                )}
              </p>
            </motion.div>

            {/* Asymmetric 4-Card Composition (Center Expand / Magnetic Clasp) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
              {[
                { img: "/images/surgeries/robotic-knee.webp", name: t("Robotic Knee Replacement", "रोबोटिक घुटना प्रत्यारोपण"), style: { scale: card1Scale, opacity: card1Opacity } },
                { img: "/images/surgeries/knee-replacement.webp", name: t("Total & Partial Replacement", "संपूर्ण एवं आंशिक प्रत्यारोपण"), style: { x: card2X, opacity: card2Opacity } },
                { img: "/images/surgeries/acl-surgery.webp", name: t("Sports Medicine & Arthroscopy", "स्पोर्ट्स मेडिसिन एवं आर्थ्रोस्कोपी"), style: { y: card3Y, opacity: card3Opacity } },
                { img: "/images/surgeries/happy-knee-walk.webp", name: t("Rapid Recovery & Discharge", "त्वरित रिकवरी एवं डिस्चार्ज"), style: { x: card4X, opacity: card4Opacity } },
              ].map((c) => (
                <motion.div
                  key={c.name}
                  style={c.style}
                  className="relative aspect-square sm:aspect-[4/5] w-full overflow-hidden bg-slate-900 will-change-transform"
                >
                  <img src={c.img} alt={c.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover select-none" />
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 z-10 p-3">
                    <h3 className="text-xs sm:text-sm font-bold text-white leading-tight drop-shadow">{c.name}</h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
            MONTHLY FREE KNEE CHECK-UP CAMPAIGN (Official Poster & Animated Pushpin)
        â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â• */}
          <div ref={campRef} className="relative z-10 bg-[#0c2647] border border-amber-400/30 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden snap-start">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

              {/* Left: Poster revealed in two triangular halves on scroll */}
              <div className="lg:col-span-5 relative flex flex-col items-center">
                <div
                  onClick={() => setIsPosterModalOpen(true)}
                  className="relative w-full max-w-[220px] cursor-pointer rounded-2xl overflow-hidden group"
                  title="Click to view full-size poster"
                >
                  <motion.div
                    initial={{ clipPath: 'polygon(-2% -2%, 102% -2%, -2% 102%)', x: -40, opacity: 0 }}
                    whileInView={{ clipPath: 'polygon(-2% -2%, 102% -2%, -2% 102%)', x: 0, opacity: 1 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 z-10 pointer-events-none"
                  >
                    <img src="/images/khetan-knee-camp-poster-general.webp" alt="Free Knee Camp Poster" className="w-full h-full object-cover select-none" />
                  </motion.div>
                  <motion.div
                    initial={{ clipPath: 'polygon(102% 102%, 102% -2%, -2% 102%)', x: 40, opacity: 0 }}
                    whileInView={{ clipPath: 'polygon(102% 102%, 102% -2%, -2% 102%)', x: 0, opacity: 1 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 z-10 pointer-events-none"
                  >
                    <img src="/images/khetan-knee-camp-poster-general.webp" alt="Free Knee Camp Poster" className="w-full h-full object-cover select-none" />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: false, amount: 0.4 }}
                    transition={{ duration: 0.3, delay: 0.75 }}
                    className="absolute inset-0 z-20 pointer-events-none"
                  >
                    <img src="/images/khetan-knee-camp-poster-general.webp" alt="Free Knee Camp Poster" className="w-full h-full object-cover select-none group-hover:scale-[1.02] transition-transform duration-300" />
                  </motion.div>
                  <div className="relative aspect-[3/4] w-full bg-transparent" />
                </div>
                <button
                  type="button"
                  onClick={() => setIsPosterModalOpen(true)}
                  className="mt-2 text-[11px] font-medium text-amber-300 hover:text-amber-200 underline underline-offset-2 transition-colors cursor-pointer"
                >
                  {t('Click poster to view full size', 'पूरा आकार देखने के लिए पोस्टर पर क्लिक करें')}
                </button>
                <div className="w-full max-w-[220px] mt-2.5 p-3 rounded-xl bg-[#091f3a] border border-amber-400/40 flex items-center justify-between text-xs font-mono font-bold text-slate-200">
                  <span className="inline-flex items-center gap-1.5 text-amber-300">
                    <Calendar className="w-4 h-4 text-amber-400" />
                    <span>Every Month</span>
                  </span>
                  <span className="text-slate-300">10:00 AM - 1:00 PM</span>
                </div>
              </div>

              {/* Right: Only the free examination points */}
              <motion.div
                style={{ x: campDetailsX, opacity: campDetailsOpacity }}
                className="lg:col-span-7 space-y-4 will-change-transform"
              >
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
                  Free Monthly Knee Check-up
                </h2>
                <div className="space-y-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wide text-white flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>Included Free Examinations:</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {["Free OPD Consultation", "Bone Health", "Nerve Check", "Blood Sugar Screening", "Blood Pressure Check", "Uric Acid Evaluation"].map((pt) => (
                      <div key={pt} className="p-2.5 rounded-xl bg-[#081d38]/90 border border-sky-500/25 text-xs font-semibold text-slate-100">&bull; {pt}</div>
                    ))}
                  </div>
                </div>
                <div className="pt-2">
                  <a href="tel:9161995550" className="px-6 py-3 rounded-full bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400 transition-colors shadow-md inline-flex items-center gap-2 cursor-pointer">
                    <Phone className="w-3.5 h-3.5 text-slate-950" />
                    <span>Call to Register: 9161995550</span>
                  </a>
                </div>
              </motion.div>

            </div>
          </div>

        </div>

      </div>

      {/* Lightbox Modal for Original Poster */}
      <PosterLightboxModal
        isOpen={isPosterModalOpen}
        onClose={() => setIsPosterModalOpen(false)}
        imageSrc="/images/khetan-knee-camp-poster-general.webp"
      />
    </section>
  );
});

HomeIntroSection.displayName = 'HomeIntroSection';

export default HomeIntroSection;
