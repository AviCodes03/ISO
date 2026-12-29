import { useEffect, useState } from 'react';

/**
 * Tracks whether the viewport has scrolled past a pixel threshold.
 * Uses a passive native scroll listener to remain compatible with GSAP ScrollTrigger.
 */
export function useScrolled(threshold = 40): boolean {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isScrolled;
}
