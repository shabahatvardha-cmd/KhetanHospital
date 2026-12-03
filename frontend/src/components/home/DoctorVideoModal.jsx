import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Instagram, Play, Sparkles, Award } from 'lucide-react';
import { DOCTOR_REELS, INSTAGRAM_PROFILE } from '../../data/doctorReels';

export const DoctorVideoModal = ({ isOpen, onClose, initialIndex = 0 }) => {
  const [activeIndex, setActiveIndex] = React.useState(initialIndex);

  useEffect(() => {
    setActiveIndex(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentReel = DOCTOR_REELS[activeIndex] || DOCTOR_REELS[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        />

        {/* Minimal Modal Window: Video + 2 Video Switcher + Profile Link + Close */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-[360px] z-10 my-auto flex flex-col items-center gap-2.5"
        >
          {/* Top Controls: 2 Video Links + Profile Link + Close */}
          <div className="w-full flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-1 min-w-0">
              {DOCTOR_REELS.map((reel, idx) => (
                <button
                  key={reel.id}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex-1 py-1.5 px-2.5 rounded-full text-[11px] font-bold transition-all text-center truncate cursor-pointer ${
                    activeIndex === idx
                      ? 'bg-amber-400 text-slate-950 shadow-md'
                      : 'bg-white/15 text-white hover:bg-white/25 backdrop-blur-md'
                  }`}
                >
                  {idx === 0 ? '1. Why Knee Surgeon' : '2. DAA Technique'}
                </button>
              ))}
            </div>

            <a
              href={INSTAGRAM_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              title={INSTAGRAM_PROFILE.handle}
              className="p-2 rounded-full bg-white/15 hover:bg-rose-500 text-white backdrop-blur-md transition-colors shrink-0"
            >
              <Instagram className="w-4 h-4" />
            </a>

            <button
              onClick={onClose}
              aria-label="Close video player"
              className="p-2 rounded-full bg-white/15 hover:bg-rose-600 text-white backdrop-blur-md transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Clean Video Player Frame */}
          <div className="relative w-full h-[420px] sm:h-[480px] max-h-[75vh] rounded-2xl overflow-hidden bg-black shadow-2xl">
            <iframe
              key={currentReel.id}
              src={currentReel.embedUrl}
              className="w-full h-full border-0 select-none"
              frameBorder="0"
              scrolling="no"
              allowTransparency="true"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              title={currentReel.title}
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default DoctorVideoModal;
