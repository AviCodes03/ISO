import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let isConfigured = false;

/**
 * Shared motion tokens for ISO's cinematic choreography.
 * Uses native browser scrolling with GSAP ScrollTrigger scrub (no Lenis).
 */
export const ISO_MOTION = {
  ease: {
    luxury: 'power3.out',
    editorial: 'power2.inOut',
    reveal: 'expo.out',
  },
  duration: {
    short: 0.45,
    medium: 0.9,
    long: 1.4,
  },
  scrub: {
    /** Slight smoothing for continuous scroll-linked choreography */
    smooth: 1,
    /** Tighter response for precision mechanical elements (cap/bullet) */
    tight: 0.5,
  },
} as const;

/**
 * Register GSAP plugins and apply global defaults once per session.
 */
export function configureScrollTrigger(): void {
  if (isConfigured || typeof window === 'undefined') {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.defaults({
    ease: ISO_MOTION.ease.luxury,
    duration: ISO_MOTION.duration.medium,
  });

  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load,resize',
  });

  isConfigured = true;
}

/**
 * Utility to check whether the user prefers reduced motion.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export { gsap, ScrollTrigger };
