import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Play, Instagram, Award, Stethoscope, Clock, ShieldCheck } from 'lucide-react';
import DoctorsShowcase3DBackground from './DoctorsShowcase3DBackground';
import { useLanguage } from '../../context/LanguageContext';

/**
 * 🩺 HomeDoctorsShowcase — balanced "Meet Our Doctors" stage.
 * Uses wide split-layout doctor cards + verified clinical trust strip
 * so the viewport feels cohesive and purposeful without clutter.
 */
const DoctorCard = ({
  name,
  subtitle,
  degrees,
  focusPoints,
  timing,
  image,
  fallback,
  accentBadge,
  onBookClick,
  bookLabel,
}) => (
  <div className="group relative w-full rounded-3xl overflow-hidden bg-white/95 backdrop-blur-md border border-sky-200/80 shadow-[0_20px_50px_-15px_rgba(8,40,77,0.18)] hover:shadow-[0_24px_60px_-12px_rgba(8,40,77,0.28)] transition-all duration-300 flex flex-col sm:grid sm:grid-cols-12">
    {/* Mobile Top Row: 3:4 Portrait + Primary Info Side-by-Side (zero empty spacing, fits phone screen) */}
    <div className="grid grid-cols-12 sm:contents">
      {/* 3:4 Portrait */}
      <div className="col-span-5 sm:col-span-5 relative aspect-[3/4] w-full sm:h-full overflow-hidden bg-slate-900">
        <img
          src={image}
          alt={name}
          onError={(e) => { e.target.onerror = null; e.target.src = fallback; }}
          className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 select-none"
          loading="eager"
        />
      </div>

      {/* Mobile-only Header Info beside 3:4 Portrait */}
      <div className="col-span-7 sm:hidden p-3.5 flex flex-col justify-center gap-2">
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide self-start ${accentBadge}`}>
          <Stethoscope className="w-2.5 h-2.5 shrink-0" />
          <span className="line-clamp-1">{subtitle}</span>
        </span>
        <div>
          <h3 className="text-lg font-black text-[#08284d] tracking-tight leading-tight">
            {name}
          </h3>
          <p className="text-[11px] text-slate-600 font-medium mt-1 leading-snug">
            {degrees}
          </p>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium pt-0.5">
          <Clock className="w-3 h-3 text-sky-600 shrink-0" />
          <span className="leading-tight">{timing}</span>
        </div>
      </div>
    </div>

    {/* Details Panel (Desktop full panel / Mobile bottom highlights + CTA) */}
    <div className="sm:col-span-7 p-4 sm:p-6 flex flex-col justify-between gap-3 sm:gap-4 border-t border-slate-100 sm:border-t-0">
      <div className="space-y-2.5">
        <span className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide ${accentBadge}`}>
          <Stethoscope className="w-3 h-3" />
          {subtitle}
        </span>

        <div className="hidden sm:block">
          <h3 className="text-xl sm:text-2xl font-black text-[#08284d] tracking-tight leading-tight">
            {name}
          </h3>
          <p className="text-xs text-slate-600 font-medium mt-1 leading-relaxed">
            {degrees}
          </p>
        </div>

        <ul className="space-y-1.5 sm:pt-1">
          {focusPoints.map((point) => (
            <li key={point} className="flex items-center gap-2 text-xs text-slate-700">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-3 pt-2 border-t border-slate-100">
        <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
          <Clock className="w-3.5 h-3.5 text-sky-600 shrink-0" />
          <span>{timing}</span>
        </div>

        <button
          type="button"
          onClick={() => onBookClick && onBookClick()}
          className="w-full px-5 py-2.5 rounded-full bg-[#08284d] hover:bg-sky-600 text-white text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>{bookLabel}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  </div>
);

export const HomeDoctorsShowcase = ({ onBookClick, onExpandModal }) => {
  const { t } = useLanguage();
  const bookLabel = t('Book Consultation', 'परामर्श बुक करें');
  const [mobileActiveDoc, setMobileActiveDoc] = useState(0);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start 0.3'],
  });
  const leftX = useTransform(scrollYProgress, [0, 1], ['-120%', '0%']);
  const rightX = useTransform(scrollYProgress, [0, 1], ['120%', '0%']);
  const cardsOpacity = useTransform(scrollYProgress, [0, 0.15, 1], [0, 1, 1]);

  const trustHighlights = [
    { value: '12+ Years', label: t('Orthopedic Excellence', 'ऑर्थोपेडिक अनुभव') },
    { value: '1,500+', label: t('Knee Replacements', 'नी रिप्लेसमेंट') },
    { value: '10,000+', label: t('Successful Surgeries', 'सफल सर्जरी') },
    { value: 'FRCS (UK)', label: t('Royal College Governance', 'रॉयल कॉलेज मानक') },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-full bg-gradient-to-b from-sky-100 via-blue-100 to-sky-50 flex flex-col justify-center py-4 sm:py-8 px-4 sm:px-6 lg:px-8 select-none overflow-hidden"
    >
      <DoctorsShowcase3DBackground className="z-0" />
      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col justify-center gap-3.5 sm:gap-7">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-3 shrink-0">
          <div className="space-y-0.5 sm:space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-sky-700">
              <Award className="w-3.5 h-3.5" />
              <span>{t('Senior Surgical Leadership', 'वरिष्ठ सर्जिकल नेतृत्व')}</span>
            </div>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-[#08284d] tracking-tight leading-tight">
              {t('Meet Our Hospital Doctors & Specialist Team', 'हमारे अस्पताल के डॉक्टर्स और विशेषज्ञ टीम से मिलें')}
            </h2>
            <p className="hidden sm:block text-xs sm:text-sm text-slate-600 font-light max-w-2xl">
              {t('Led by', 'नेतृत्वकर्ता:')}{' '}
              <strong className="text-slate-900 font-semibold">{t('Dr. Vatsal Khetan', 'डॉ. वत्सल खेतान')}</strong>{' '}
              {t('and', 'और')}{' '}
              <strong className="text-slate-900 font-semibold">{t('Dr. Heli Khetan', 'डॉ. हेली खेतान')}</strong>.
            </p>
          </div>
          {onExpandModal && (
            <button
              type="button"
              onClick={() => onExpandModal(0)}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border-2 border-slate-900 text-slate-800 text-xs font-bold hover:bg-[#08284d] hover:text-white transition-all group cursor-pointer self-start sm:self-auto shrink-0 shadow-sm"
            >
              <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center p-[1px]">
                <Instagram className="w-3 h-3 text-white" />
              </div>
              <span>Doctor's Introduction</span>
              <Play className="w-3 h-3 text-sky-500 fill-current ml-1" />
            </button>
          )}
        </div>

        {/* Mobile Doctor Switcher Tabs (prevents vertical overflow on phone screens) */}
        <div className="lg:hidden flex items-center gap-2 shrink-0">
          {['Dr. Vatsal Khetan', 'Dr. Heli Khetan'].map((docName, idx) => (
            <button
              key={docName}
              type="button"
              onClick={() => setMobileActiveDoc(idx)}
              className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                mobileActiveDoc === idx
                  ? 'bg-[#08284d] text-white border-[#08284d] shadow-sm'
                  : 'bg-white/90 text-slate-700 border-sky-200'
              }`}
            >
              {docName}
            </button>
          ))}
        </div>

        {/* Mobile Active Doctor Card */}
        <div className="lg:hidden w-full">
          {mobileActiveDoc === 0 ? (
            <DoctorCard
              name="Dr. Vatsal Khetan"
              subtitle={t('Knee & Joint Replacement Specialist', 'नी और जॉइंट रिप्लेसमेंट विशेषज्ञ')}
              degrees="MBBS, MS (Ortho), MRCS & FRCS (Edinburgh), M.Ch. (UK)"
              focusPoints={[
                t('Robotic Knee & Hip Arthroplasty', 'रोबोटिक नी और हिप आर्थ्रोप्लास्टी'),
                t('Arthroscopy & Sports Ligament Reconstruction', 'आर्थ्रोस्कोपी और स्पोर्ट्स लिगामेंट सर्जरी'),
                t('Complex Trauma & Revision Joint Care', 'जटिल ट्रॉमा और रिवीजन जॉइंट केयर'),
              ]}
              timing={t('OPD: Mon – Sat, 9:00 AM – 8:00 PM', 'OPD: सोम – शनि, सुबह 9:00 – रात 8:00')}
              image="/images/dr-vatsal-camp.webp"
              fallback="/images/dr-vatsal-hero.webp"
              accentBadge="bg-sky-50 text-sky-700 border border-sky-200"
              onBookClick={onBookClick}
              bookLabel={bookLabel}
            />
          ) : (
            <DoctorCard
              name="Dr. Heli Khetan"
              subtitle={t('Arthritis & Pain Specialist', 'गठिया और दर्द प्रबंधन विशेषज्ञ')}
              degrees={t('Rheumatology, Joint Preservation & Pain Management', 'रूमेटोलॉजी, जॉइंट प्रिजर्वेशन और दर्द प्रबंधन')}
              focusPoints={[
                t('Early Osteoarthritis & Inflammatory Arthritis', 'प्रारंभिक ऑस्टियोआर्थराइटिस और गठिया इलाज'),
                t('Non-Surgical Joint Pain & Rehab Protocols', 'नॉन-सर्जिकल जॉइंट पेन और रिहैब प्रोटोकॉल'),
                t('Post-Operative Mobility & Recovery Care', 'सर्जरी के बाद रिकवरी और मोबिलिटी केयर'),
              ]}
              timing={t('OPD: Mon – Sat, By Appointment', 'OPD: सोम – शनि, अपॉइंटमेंट द्वारा')}
              image="/images/dr-heli-khetan.webp"
              fallback="/images/dr-heli-khetan.webp"
              accentBadge="bg-emerald-50 text-emerald-700 border border-emerald-200"
              onBookClick={onBookClick}
              bookLabel={bookLabel}
            />
          )}
        </div>

        {/* Desktop Wide Split Doctor Cards */}
        <div className="hidden lg:grid grid-cols-2 gap-7 w-full">
          <motion.div className="min-h-0" style={{ x: leftX, opacity: cardsOpacity }}>
            <DoctorCard
              name="Dr. Vatsal Khetan"
              subtitle={t('Knee & Joint Replacement Specialist', 'नी और जॉइंट रिप्लेसमेंट विशेषज्ञ')}
              degrees="MBBS, MS (Ortho), MRCS & FRCS (Edinburgh), M.Ch. (UK)"
              focusPoints={[
                t('Robotic Knee & Hip Arthroplasty', 'रोबोटिक नी और हिप आर्थ्रोप्लास्टी'),
                t('Arthroscopy & Sports Ligament Reconstruction', 'आर्थ्रोस्कोपी और स्पोर्ट्स लिगामेंट सर्जरी'),
                t('Complex Trauma & Revision Joint Care', 'जटिल ट्रॉमा और रिवीजन जॉइंट केयर'),
              ]}
              timing={t('OPD: Mon – Sat, 9:00 AM – 8:00 PM', 'OPD: सोम – शनि, सुबह 9:00 – रात 8:00')}
              image="/images/dr-vatsal-camp.webp"
              fallback="/images/dr-vatsal-hero.webp"
              accentBadge="bg-sky-50 text-sky-700 border border-sky-200"
              onBookClick={onBookClick}
              bookLabel={bookLabel}
            />
          </motion.div>
          <motion.div className="min-h-0" style={{ x: rightX, opacity: cardsOpacity }}>
            <DoctorCard
              name="Dr. Heli Khetan"
              subtitle={t('Arthritis & Pain Specialist', 'गठिया और दर्द प्रबंधन विशेषज्ञ')}
              degrees={t('Rheumatology, Joint Preservation & Pain Management', 'रूमेटोलॉजी, जॉइंट प्रिजर्वेशन और दर्द प्रबंधन')}
              focusPoints={[
                t('Early Osteoarthritis & Inflammatory Arthritis', 'प्रारंभिक ऑस्टियोआर्थराइटिस और गठिया इलाज'),
                t('Non-Surgical Joint Pain & Rehab Protocols', 'नॉन-सर्जिकल जॉइंट पेन और रिहैब प्रोटोकॉल'),
                t('Post-Operative Mobility & Recovery Care', 'सर्जरी के बाद रिकवरी और मोबिलिटी केयर'),
              ]}
              timing={t('OPD: Mon – Sat, By Appointment', 'OPD: सोम – शनि, अपॉइंटमेंट द्वारा')}
              image="/images/dr-heli-khetan.webp"
              fallback="/images/dr-heli-khetan.webp"
              accentBadge="bg-emerald-50 text-emerald-700 border border-emerald-200"
              onBookClick={onBookClick}
              bookLabel={bookLabel}
            />
          </motion.div>
        </div>

        {/* Verified Clinical Trust Strip */}
        <div className="hidden sm:grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 shrink-0">
          {trustHighlights.map((item) => (
            <div
              key={item.value}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/80 backdrop-blur-sm border border-sky-200/70 shadow-sm"
            >
              <ShieldCheck className="w-5 h-5 text-sky-600 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-extrabold text-[#08284d] leading-none">
                  {item.value}
                </div>
                <div className="text-[11px] text-slate-600 font-medium truncate mt-1">
                  {item.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeDoctorsShowcase;
