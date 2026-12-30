import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from '@/animations/gsapConfig';

/**
 * Coordinates scroll position across route changes and hash navigation
 * (including direct URL loads and cross-page links to /#the-collection).
 */
export function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1);
      // Defer slightly so target route sections finish mounting before scrolling
      const timer = window.setTimeout(() => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        ScrollTrigger.refresh();
      }, 80);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 60);
    return () => window.clearTimeout(refreshTimer);
  }, [pathname, hash]);

  return null;
}
