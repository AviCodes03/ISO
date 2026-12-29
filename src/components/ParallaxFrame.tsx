import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  /** Maximum vertical travel percentage (e.g. 5 means -5% to +5%) */
  offsetPercent?: number;
}

/**
 * Controlled, restrained scroll-linked parallax container using Framer Motion.
 * Scales inner media slightly so image edges never separate from the frame.
 * Automatically disabled when the user prefers reduced motion.
 */
export function ParallaxFrame({
  children,
  className = '',
  offsetPercent = 4.5,
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`-${offsetPercent}%`, `${offsetPercent}%`],
  );

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {prefersReduced ? (
        <div className="h-full w-full">{children}</div>
      ) : (
        <motion.div
          style={{ y, scale: 1.1 }}
          className="h-full w-full will-change-transform"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
