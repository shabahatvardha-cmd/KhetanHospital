import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Download, ExternalLink, Calendar, MapPin, Phone } from 'lucide-react';

export const PosterLightboxModal = ({ isOpen, onClose, imageSrc = '/images/khetan-knee-camp-poster-general.webp' }) => {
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

  return createPortal(
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Dark Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-md transition-opacity"
        />

        {/* Modal Card: Only Image + Close Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-10 max-w-2xl w-full flex items-center justify-center"
        >
          <div className="relative">
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute -top-3 -right-3 z-20 p-2 rounded-full bg-slate-900/95 hover:bg-rose-600 text-white border border-white/20 shadow-xl transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={imageSrc}
              alt="Khetan Hospital Monthly Free Knee Camp Poster"
              className="max-w-full max-h-[88vh] w-auto object-contain rounded-2xl shadow-2xl select-none border border-white/15"
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>,
    document.body
  );
};

export default PosterLightboxModal;
