import React, { useEffect, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { X, Check, AlertTriangle, MessageCircle, ArrowUpRight } from 'lucide-react';
import {
  PROJECT_PREVIEW_POPUP_ENABLED,
  PROJECT_NAME,
  getPreviewDeadlineText,
  buildWhatsAppHref,
  ACTIVATE_WHATSAPP_MESSAGE,
  REQUEST_CHANGES_WHATSAPP_MESSAGE,
} from '../../config/previewPopupConfig';

const PROGRESS_STAGES = [
  {
    id: 'frontend',
    label: 'Frontend Website Preview',
    status: 'Ready',
    completed: true,
  },
  {
    id: 'enquiry',
    label: 'Enquiry System & Remaining Development',
    status: 'Not Started',
    completed: false,
  },
  {
    id: 'launch',
    label: 'Business Website Launch',
    status: 'Pending',
    completed: false,
  },
];

/**
 * Renders a real live iframe at the target virtual viewport dimensions,
 * uniformly scaled and centered inside the device screen without cropping.
 */
const ScaledIframeScreen = ({ src, title, virtualWidth, virtualHeight }) => {
  const containerRef = useRef(null);
  const [scale, setScale] = useState(0.2);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;

    const updateScale = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nextScale = Math.min(rect.width / virtualWidth, rect.height / virtualHeight);
        setScale(nextScale);
      }
    };

    updateScale();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateScale);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [virtualWidth, virtualHeight]);

  const scaledW = virtualWidth * scale;
  const scaledH = virtualHeight * scale;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden bg-white flex items-center justify-center"
    >
      <div
        className="relative shrink-0 overflow-hidden"
        style={{ width: `${scaledW}px`, height: `${scaledH}px` }}
      >
        <iframe
          src={src}
          title={title}
          tabIndex={-1}
          loading="eager"
          className="border-0 pointer-events-none select-none bg-white"
          style={{
            width: `${virtualWidth}px`,
            height: `${virtualHeight}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        />
      </div>
    </div>
  );
};

const DevicePreviews = ({ previewUrl }) => (
  <div className="w-full flex items-end justify-center gap-3 sm:gap-4 lg:gap-5">
    {/* Landscape Laptop Preview (1280x800 desktop viewport) */}
    <div className="flex flex-col items-center w-[192px] sm:w-[270px] lg:w-[295px] shrink-0">
      <div className="w-full aspect-[16/10] rounded-t-[8px] sm:rounded-t-[12px] bg-slate-900 p-[4px] sm:p-[6px] border border-slate-700 shadow-lg">
        <div className="w-full h-full rounded-[4px] sm:rounded-[6px] overflow-hidden bg-white">
          <ScaledIframeScreen
            src={previewUrl}
            title={`${PROJECT_NAME} Desktop Preview`}
            virtualWidth={1280}
            virtualHeight={800}
          />
        </div>
      </div>
      {/* Slim Laptop Base */}
      <div className="w-[108%] h-[5px] sm:h-[7px] rounded-b-full bg-gradient-to-b from-slate-600 to-slate-800 shadow-sm" />
      <span className="mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-500">
        Desktop
      </span>
    </div>

    {/* Portrait Generic Notch-Free Phone Preview (375x667 mobile viewport) */}
    <div className="flex flex-col items-center w-[68px] sm:w-[96px] lg:w-[106px] shrink-0">
      <div className="w-full aspect-[375/667] rounded-[10px] sm:rounded-[14px] bg-slate-900 p-[3px] sm:p-[5px] border border-slate-700 shadow-lg">
        <div className="w-full h-full rounded-[7px] sm:rounded-[9px] overflow-hidden bg-white">
          <ScaledIframeScreen
            src={previewUrl}
            title={`${PROJECT_NAME} Mobile Preview`}
            virtualWidth={375}
            virtualHeight={667}
          />
        </div>
      </div>
      <span className="mt-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-slate-500">
        Mobile
      </span>
    </div>
  </div>
);

const PreviewActivationDialog = ({ isOpen, onClose, previewUrl }) => {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);
  const deadlineText = getPreviewDeadlineText();

  const activateHref = buildWhatsAppHref(ACTIVATE_WHATSAPP_MESSAGE);
  const changesHref = buildWhatsAppHref(REQUEST_CHANGES_WHATSAPP_MESSAGE);

  // Lock background scroll and manage focus when open (preventScroll avoids jumping away from footer on close)
  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;
    const savedScrollY = window.scrollY;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 20);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (
        previousFocusRef.current &&
        previousFocusRef.current !== document.body &&
        typeof previousFocusRef.current.focus === 'function'
      ) {
        previousFocusRef.current.focus({ preventScroll: true });
      }
      if (Math.abs(window.scrollY - savedScrollY) > 4) {
        window.scrollTo({ top: savedScrollY, behavior: 'instant' });
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[250] flex items-center justify-center p-2 sm:p-4 lg:p-6 bg-slate-950/75 backdrop-blur-xs"
      style={{
        paddingTop: 'max(0.5rem, env(safe-area-inset-top))',
        paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))',
      }}
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="preview-popup-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[calc(100dvh-16px)] sm:max-h-[calc(100dvh-32px)] overflow-y-auto lg:overflow-hidden bg-white text-slate-900 rounded-2xl sm:rounded-3xl border border-slate-200 shadow-2xl flex flex-col"
      >
        {/* Compact Top Header */}
        <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 sm:px-6 sm:py-3.5 bg-[#08284d] text-white shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/logo.webp"
              alt={PROJECT_NAME}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-white/10 p-0.5 object-contain shrink-0"
            />
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-extrabold tracking-tight truncate">
                {PROJECT_NAME}
              </div>
              <div className="text-[10px] sm:text-[11px] text-sky-300 font-medium truncate">
                Client Website Preview &amp; Activation
              </div>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close website preview popup"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Main Body: Mobile compact stack (previews directly under header) | Desktop 2-col */}
        <div className="p-3 sm:p-5 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-6 items-center">
          {/* Previews Area (Top on Mobile, Left on Desktop) */}
          <div className="lg:col-span-6 rounded-xl sm:rounded-2xl bg-gradient-to-br from-sky-50 via-slate-50 to-blue-50/70 border border-slate-200/80 p-2.5 sm:p-4 lg:p-5 flex flex-col items-center justify-center">
            <DevicePreviews previewUrl={previewUrl} />
          </div>

          {/* Content, Tracker, Deadline & WhatsApp Actions (Bottom on Mobile, Right on Desktop) */}
          <div className="lg:col-span-6 flex flex-col gap-2.5 sm:gap-3.5">
            {/* Headline */}
            <div>
              <h2
                id="preview-popup-title"
                className="text-sm sm:text-lg lg:text-xl font-extrabold text-[#08284d] tracking-tight leading-snug"
              >
                Your Frontend Website Preview Is Ready
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 leading-snug">
                Review the desktop and mobile experience, then activate your project for remaining development and launch.
              </p>
            </div>

            {/* 3-Stage Project Progress Tracker */}
            <div
              aria-label="Project progress tracker"
              className="rounded-xl bg-slate-50 border border-slate-200/90 px-3 py-2 sm:px-3.5 sm:py-2.5 space-y-1.5 sm:space-y-2"
            >
              {PROGRESS_STAGES.map((stage, idx) => {
                const isLast = idx === PROGRESS_STAGES.length - 1;
                return (
                  <div key={stage.id} className="relative flex items-center justify-between gap-2">
                    {/* Vertical connector line */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className={`absolute left-[8px] top-[18px] w-[2px] h-[14px] sm:h-[16px] ${
                          stage.completed ? 'bg-emerald-500' : 'bg-rose-300'
                        }`}
                      />
                    )}

                    <div className="flex items-center gap-2 min-w-0">
                      {stage.completed ? (
                        <span className="w-[18px] h-[18px] rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="w-[18px] h-[18px] rounded-full bg-rose-100 border border-rose-300 flex items-center justify-center shrink-0">
                          <span className="w-2 h-2 rounded-full bg-rose-600" />
                        </span>
                      )}
                      <span className="text-[11px] sm:text-xs font-semibold text-slate-800 truncate">
                        {stage.label}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] sm:text-[11px] font-bold shrink-0 ${
                        stage.completed ? 'text-emerald-700' : 'text-rose-600'
                      }`}
                    >
                      {stage.status}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Separate Red Deadline Notice */}
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 sm:px-3.5 sm:py-2.5 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="text-[10px] sm:text-[11px] leading-snug text-rose-950">
                <div className="font-extrabold text-rose-700 uppercase tracking-wide">
                  PREVIEW DEADLINE: {deadlineText}
                </div>
                <p className="mt-0.5 text-rose-900">
                  If the 50% kickoff payment is not received by this date, the project owner will remove this website preview and its associated project data from project hosting storage. Continuing after removal may require a new project setup and fee.
                </p>
              </div>
            </div>

            {/* WhatsApp Actions */}
            <div className="flex flex-col gap-1.5 sm:gap-2 pt-0.5">
              <a
                href={activateHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-4 py-2.5 rounded-full bg-[#08284d] hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08284d] text-white text-xs sm:text-sm font-extrabold tracking-wide flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>ACTIVATE MY BUSINESS WEBSITE</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>

              <a
                href={changesHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-600 text-slate-800 border border-slate-300 text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>I&apos;d Like to Request Changes</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

/**
 * Shared public-route controller that watches the real footer element on the
 * current route, opens the preview popup when the footer starts entering the
 * viewport during downward scrolling, and re-arms when scrolled back above it.
 */
export const PreviewActivationController = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const armedRef = useRef(true);
  const hasScrolledDownRef = useRef(false);
  const lastScrollYRef = useRef(0);
  const lastDirectionRef = useRef('down');
  const isOpenRef = useRef(false);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  const searchParams = new URLSearchParams(location.search);
  const isPreviewIframe = searchParams.get('preview') === '1';
  const isAdminRoute = location.pathname.startsWith('/admin');
  const shouldDisable = !PROJECT_PREVIEW_POPUP_ENABLED || isPreviewIframe || isAdminRoute;

  const currentPreviewPath = isAdminRoute ? '/' : location.pathname || '/';
  const previewUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${currentPreviewPath}?preview=1`
      : `${currentPreviewPath}?preview=1`;

  const handleClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Reset trigger state cleanly on every route change
  useEffect(() => {
    setIsOpen(false);
    armedRef.current = true;
    hasScrolledDownRef.current = false;
    lastScrollYRef.current = typeof window !== 'undefined' ? window.scrollY : 0;
    lastDirectionRef.current = 'down';
  }, [location.pathname]);

  useEffect(() => {
    if (shouldDisable || typeof window === 'undefined') return undefined;

    let observer = null;
    let mutationObserver = null;
    let observedFooter = null;
    let retryTimer = null;

    const isAtBottomOfFooter = (footerEl) => {
      if (!footerEl) return false;
      const rect = footerEl.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const docHeight = document.documentElement.scrollHeight;
      const atPageBottom = window.scrollY + vh >= docHeight - 16;
      return rect.top < vh && (rect.bottom <= vh + 12 || atPageBottom);
    };

    const evaluateTrigger = (footerEl) => {
      if (!footerEl || isOpenRef.current) return;

      const inZone = isAtBottomOfFooter(footerEl);

      // Re-arm once the visitor scrolls upward until footer leaves trigger zone
      if (!inZone && lastDirectionRef.current === 'up') {
        armedRef.current = true;
        return;
      }

      if (
        inZone &&
        hasScrolledDownRef.current &&
        lastDirectionRef.current === 'down' &&
        armedRef.current
      ) {
        armedRef.current = false;
        setIsOpen(true);
      }
    };

    const attachToFooter = (footerEl) => {
      if (!footerEl || observedFooter === footerEl) return;
      observedFooter = footerEl;

      if (observer) observer.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (!entry.isIntersecting && lastDirectionRef.current === 'up') {
            armedRef.current = true;
          } else if (entry.isIntersecting) {
            evaluateTrigger(footerEl);
          }
        },
        { threshold: [0, 0.95, 1] }
      );
      observer.observe(footerEl);
    };

    const findAndAttachFooter = () => {
      const footerEl =
        document.getElementById('hospital-footer') || document.querySelector('footer');
      if (footerEl) {
        attachToFooter(footerEl);
        return true;
      }
      return false;
    };

    const handleScroll = () => {
      const currentY = window.scrollY || window.pageYOffset || 0;
      if (currentY > lastScrollYRef.current + 1) {
        lastDirectionRef.current = 'down';
        hasScrolledDownRef.current = true;
      } else if (currentY < lastScrollYRef.current - 1) {
        lastDirectionRef.current = 'up';
      }
      lastScrollYRef.current = currentY;

      const footerEl =
        observedFooter ||
        document.getElementById('hospital-footer') ||
        document.querySelector('footer');
      if (footerEl) {
        if (observedFooter !== footerEl) attachToFooter(footerEl);
        evaluateTrigger(footerEl);
      }
    };

    if (!findAndAttachFooter()) {
      retryTimer = setTimeout(findAndAttachFooter, 250);
    }

    mutationObserver = new MutationObserver(() => {
      const footerEl =
        document.getElementById('hospital-footer') || document.querySelector('footer');
      if (footerEl && footerEl !== observedFooter) {
        attachToFooter(footerEl);
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (retryTimer) clearTimeout(retryTimer);
      if (observer) observer.disconnect();
      if (mutationObserver) mutationObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [shouldDisable, location.pathname]);

  if (shouldDisable) return null;

  return (
    <PreviewActivationDialog
      isOpen={isOpen}
      onClose={handleClose}
      previewUrl={previewUrl}
    />
  );
};

export default PreviewActivationController;
