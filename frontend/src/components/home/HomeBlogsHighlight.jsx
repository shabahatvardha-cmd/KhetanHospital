import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { allBlogs } from '../../data/clinicContent';
import JointsFloatingBackground from './JointsFloatingBackground';
import { useLanguage } from '../../context/LanguageContext';

export const HomeBlogsHighlight = () => {
  const { t, isHindi } = useLanguage();
  const sectionRef = useRef(null);
  // Select 3 featured patient guides
  const featuredGuides = allBlogs
    .filter((b) => !/lower back pain/i.test(b.title || ''))
    .slice(0, 2);

  return (
    <section ref={sectionRef} className="relative w-full h-full flex flex-col justify-center bg-white py-6 sm:py-10 select-none overflow-hidden">
      <JointsFloatingBackground targetRef={sectionRef} variant="blogs" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight">
              {t('Patient Recovery & Joint Health Guides', 'रोगी रिकवरी और जॉइंट हेल्थ गाइड')}
            </h2>
            <p className="text-xs sm:text-sm text-slate-950 leading-relaxed font-bold">
              {t(
                'Clear, evidence-backed advice authored by Dr. Vatsal Khetan to help you understand robotic knee surgery, home recovery, and joint preservation.',
                'रोबोटिक घुटना सर्जरी, घर पर रिकवरी और जोड़ों की सुरक्षा को समझने के लिए डॉ. वत्सल खेतान द्वारा लिखित स्पष्ट, प्रमाणित सलाह।'
              )}
            </p>
          </div>

          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 bg-white text-slate-800 text-xs font-bold hover:bg-[#08284d] hover:text-white hover:border-[#08284d] transition-all duration-300 shadow-2xs group self-start sm:self-auto cursor-pointer"
          >
            <span>{t('Explore All Patient Guides', 'सभी रोगी गाइड देखें')}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3-Column Editorial Grid - Catchy Up & Down Myntra Rhythm */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start pb-0 max-w-4xl mx-auto">
          {featuredGuides.map((guide, idx) => {
            const isDown = idx === 1; // Middle card shifted down in Myntra rhythm
            return (
              <motion.div key={guide.id || idx} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }} className="transition-all duration-300">
                <Link
                  to="/blogs"
                  className="bg-white border border-slate-900 shadow-xs hover:shadow-xl hover:-translate-y-1 hover:border-sky-600 transition-all duration-300 flex flex-col group cursor-pointer p-0 h-full"
                >
                  {/* Full-bleed sharp thumbnail */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={guide.featuredImage || '/images/dr-vatsal-rehab.webp'}
                      alt={guide.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none"
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/images/dr-vatsal-rehab.webp';
                      }}
                    />
                  </div>

                  {/* Single-line heading only */}
                  <div className="p-2.5">
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-sky-600 transition-colors leading-snug line-clamp-1">
                      {isHindi
                        ? (guide.titleHi || (idx === 0 ? 'रोबोटिक घुटना प्रत्यारोपण: संपूर्ण रोगी गाइड' : '24 घंटों के भीतर गतिशीलता: त्वरित रिकवरी प्रोटोकॉल'))
                        : guide.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default HomeBlogsHighlight;


