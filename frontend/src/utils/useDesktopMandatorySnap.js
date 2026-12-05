import { useEffect } from 'react';

/**
 * Enables strict desktop section-by-section scroll snapping (y mandatory)
 * on pages where each section fits within a single viewport.
 */
export function useDesktopMandatorySnap() {
  useEffect(() => {
    document.documentElement.classList.add('snap-mandatory-desktop');
    return () => {
      document.documentElement.classList.remove('snap-mandatory-desktop');
    };
  }, []);
}
