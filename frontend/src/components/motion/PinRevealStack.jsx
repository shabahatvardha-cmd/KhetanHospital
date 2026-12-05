import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * 🎞️ PinRevealStack — Premium scroll "pin & reveal" sequence
 *
 * Each panel pins to the viewport (native CSS sticky) while the NEXT panel
 * slides up and covers it. Every panel can have its OWN distinct entrance
 * animation (`variant`) so nothing feels repetitive:
 *
 *   • 'zoom'    → settles in from slightly enlarged + rounded (hero)
 *   • 'tilt'    → rises with a 3D rotateX tilt (services)
 *   • 'curtain' → clip-path curtain wipes up (typography)
 *   • 'slide'   → slides in from the left with fade
 *   • 'fade'    → soft cross-fade
 *
 * Safe everywhere: native `position: sticky` (all modern + iOS/Android),
 * no scroll-jacking, only transform/opacity/clip-path animate (GPU-friendly).
 */
const OUTGOING = { scale: [1, 0.92], opacity: [1, 1] };

const RevealPanel = ({ index, total, progress, variant = 'fade', children }) => {
  const denom = Math.max(total - 1, 1);
  // Window during which THIS panel rises over the previous one.
  const enterStart = Math.max(index - 1, 0) / denom;
  const enterEnd = index / denom;
  // Window during which the NEXT panel covers THIS one.
  const outStart = index / denom;
  const outEnd = (index + 1) / denom;
  const isFirst = index === 0;
  const isLast = index === total - 1;

  // ── Outgoing depth (recede + dim when covered) ──
  const outScale = useTransform(progress, [outStart, outEnd], OUTGOING.scale);
  const outOpacity = useTransform(progress, [outStart, outEnd], OUTGOING.opacity);

  // ── Incoming entrance (distinct per variant) ──
  const inScale = useTransform(progress, [enterStart, enterEnd], variant === 'zoom' ? [1.18, 1] : [0.96, 1]);
  const inOpacity = useTransform(progress, [enterStart, enterEnd], [1, 1]);
  const inY = useTransform(progress, [enterStart, enterEnd], variant === 'tilt' ? [80, 0] : [0, 0]);
  const inX = useTransform(progress, [enterStart, enterEnd], variant === 'slide' ? [-160, 0] : [0, 0]);
  const inRotateX = useTransform(progress, [enterStart, enterEnd], variant === 'tilt' ? [14, 0] : [0, 0]);
  const inClip = useTransform(
    progress,
    [enterStart, enterEnd],
    variant === 'curtain' ? ['inset(100% 0% 0% 0% round 48px)', 'inset(0% 0% 0% 0% round 0px)'] : ['inset(0% 0% 0% 0% round 0px)', 'inset(0% 0% 0% 0% round 0px)']
  );

  const entrance = isFirst
    ? undefined
    : {
        scale: inScale,
        opacity: inOpacity,
        y: inY,
        x: inX,
        rotateX: inRotateX,
        clipPath: inClip,
        transformOrigin: variant === 'tilt' ? 'center bottom' : 'center center',
      };

  const depth = isLast ? undefined : { scale: outScale, opacity: outOpacity };

  return (
    <div
      className="sticky top-[58px] sm:top-[72px] h-[calc(100dvh-58px)] sm:h-[calc(100vh-72px)] w-full overflow-hidden"
      style={{ zIndex: index + 1, perspective: 1200 }}
    >
      <motion.div
        style={{ ...depth, ...entrance }}
        className="h-full w-full will-change-transform [&>section]:h-full [&>div]:h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};

export const PinRevealStack = ({ panels, variants = [], className = '' }) => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Thin premium scroll-progress bar across the top of the sequence.
  const progressScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Non-sticky snap markers at exact panel reveal offsets (avoids sticky snap fighting) */}
      {panels.map((_, i) => (
        <div
          key={`snap-${i}`}
          aria-hidden="true"
          className="absolute inset-x-0 h-px snap-start pointer-events-none"
          style={{ top: `${(i * 100) / panels.length}%` }}
        />
      ))}
      <motion.div
        style={{ scaleX: progressScaleX, transformOrigin: 'left' }}
        className="fixed top-[58px] sm:top-[72px] left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 z-[60]"
      />
      {panels.map((panel, i) => (
        <RevealPanel
          key={i}
          index={i}
          total={panels.length}
          progress={scrollYProgress}
          variant={variants[i] || 'fade'}
        >
          {panel}
        </RevealPanel>
      ))}
    </div>
  );
};

export default PinRevealStack;