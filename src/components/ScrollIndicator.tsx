import { motion } from 'framer-motion';
import { LUXURY_EASE } from '@/data/brand';

interface ScrollIndicatorProps {
  className?: string;
}

/**
 * Understated editorial scroll cue with a breathing vertical hairline.
 */
export function ScrollIndicator({ className = '' }: ScrollIndicatorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 1.05, ease: LUXURY_EASE }}
      className={`flex flex-col items-center gap-3 select-none ${className}`}
      aria-hidden="true"
    >
      <span className="font-sans text-[0.625rem] font-normal tracking-[0.34em] text-iso-ivory/60 uppercase">
        Scroll
      </span>
      <div className="relative h-12 w-px overflow-hidden bg-iso-ivory/20">
        <motion.span
          className="absolute inset-x-0 top-0 h-6 bg-iso-gold"
          initial={{ y: '-100%' }}
          animate={{ y: '210%' }}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            repeatDelay: 0.4,
            ease: LUXURY_EASE,
          }}
        />
      </div>
    </motion.div>
  );
}
