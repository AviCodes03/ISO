import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ISO_BRAND, LUXURY_EASE } from '@/data/brand';
import { ScrollIndicator } from '@/components/ScrollIndicator';

/**
 * Full-screen luxury editorial campaign hero.
 * Opens directly onto the campaign photograph with balanced typography and whitespace.
 */
export function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="top"
      aria-label="ISO campaign hero"
      className="relative flex min-h-svh w-full flex-col justify-end overflow-hidden bg-iso-burgundy text-iso-ivory lg:justify-center"
    >
      {/* Full-bleed Campaign Photograph Layer */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {!imageError ? (
          <motion.img
            src={ISO_BRAND.heroImage.src}
            alt={ISO_BRAND.heroImage.alt}
            onError={() => setImageError(true)}
            initial={{ opacity: 0, scale: 1.055 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: LUXURY_EASE }}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-[69%_18%] sm:object-[66%_22%] lg:object-center"
          />
        ) : (
          /* Refined fallback surface if campaign photograph is missing */
          <div
            role="img"
            aria-label="Campaign photograph placeholder — supply public/images/iso-hero-campaign.jpg"
            className="relative h-full w-full bg-[radial-gradient(ellipse_at_72%_45%,rgba(116,45,66,0.65)_0%,rgba(44,16,27,0.98)_65%)]"
          >
            <div className="absolute right-8 bottom-24 hidden max-w-[16rem] border-l border-iso-gold/50 pl-4 text-right font-sans text-[0.625rem] tracking-[0.2em] text-iso-ivory/50 uppercase lg:block">
              Campaign visual slot — public/images/iso-hero-campaign.jpg
            </div>
          </div>
        )}

        {/* Editorial lighting scrims for crisp ivory typography legibility */}
        {/* Desktop: delicate left-side deep burgundy feather so typography sits cleanly in negative space */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(44,16,27,0.72)_0%,rgba(44,16,27,0.42)_30%,rgba(44,16,27,0.06)_56%,rgba(44,16,27,0.12)_100%)] lg:block"
        />
        {/* Mobile & portrait tablet: bottom-up deep burgundy vignette preserving the upper crop on lips & lipstick */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(44,16,27,0.48)_0%,rgba(44,16,27,0.02)_26%,rgba(44,16,27,0.14)_48%,rgba(44,16,27,0.76)_74%,rgba(44,16,27,0.94)_100%)] lg:hidden"
        />
        {/* Top vignette to integrate the transparent navigation bar seamlessly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(44,16,27,0.58)_0%,rgba(44,16,27,0)_100%)]"
        />
      </div>

      {/* Editorial Typography & CTA */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1600px] flex-col items-start px-6 pt-32 pb-32 sm:px-10 sm:pb-36 lg:py-28 lg:px-14">
        <div className="flex max-w-xl flex-col items-start">
          {/* Quiet campaign eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: LUXURY_EASE }}
            className="mb-5 flex items-center gap-4 sm:mb-7"
          >
            <span aria-hidden="true" className="h-px w-8 bg-iso-gold/80 sm:w-10" />
            <span className="font-sans text-[0.625rem] font-normal tracking-[0.3em] text-iso-gold uppercase sm:text-[0.6875rem]">
              {ISO_BRAND.heroEyebrow}
            </span>
          </motion.div>

          {/* Towering ISO editorial wordmark */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: '28%' }}
              animate={{ opacity: 1, y: '0%' }}
              transition={{ duration: 1.15, delay: 0.42, ease: LUXURY_EASE }}
              className="font-display text-[clamp(4.75rem,17vw,11.5rem)] font-light leading-[0.88] tracking-[0.18em] text-iso-ivory select-none"
            >
              {ISO_BRAND.name}
            </motion.h1>
          </div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.64, ease: LUXURY_EASE }}
            className="mt-5 font-sans text-xs font-light tracking-[0.34em] text-iso-ivory/90 uppercase sm:mt-7 sm:text-[0.8125rem]"
          >
            {ISO_BRAND.tagline}
          </motion.p>

          {/* Refined editorial CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.82, ease: LUXURY_EASE }}
            className="mt-9 sm:mt-12"
          >
            <a
              href={ISO_BRAND.ctaHref}
              className="group relative inline-flex items-center gap-4 pb-2.5 font-sans text-[0.6875rem] font-medium tracking-[0.26em] text-iso-ivory uppercase transition-colors duration-300 hover:text-iso-gold focus-visible:text-iso-gold sm:text-xs"
            >
              <span>{ISO_BRAND.ctaLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-iso-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
                strokeWidth={1.35}
                aria-hidden="true"
              />
              {/* Resting hairline */}
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-px bg-iso-ivory/30"
              />
              {/* Expanding metallic gold hover hairline */}
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-iso-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <ScrollIndicator className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 sm:bottom-9" />
    </section>
  );
}
