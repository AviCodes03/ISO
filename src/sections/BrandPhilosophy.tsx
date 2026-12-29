import { useState } from 'react';
import { motion } from 'framer-motion';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_PHILOSOPHY } from '@/data/editorial';
import { ParallaxFrame } from '@/components/ParallaxFrame';

/**
 * Phase 2 — Section 1: THE BRAND (Brand Philosophy)
 * Warm ivory editorial canvas with asymmetric layout and restrained reveal choreography.
 */
export function BrandPhilosophy() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="the-brand"
      aria-labelledby="philosophy-heading"
      className="relative w-full overflow-x-clip bg-iso-ivory py-24 text-iso-burgundy sm:py-32 lg:py-40 xl:py-44"
    >
      {/* Subtle top hairline transition from the deep burgundy Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-iso-gold/30"
      />

      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14 xl:gap-16">
        {/* Left: Asymmetric Editorial Copy */}
        <div className="flex flex-col items-start lg:col-span-5 xl:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="mb-6 flex items-center gap-4 sm:mb-8"
          >
            <span aria-hidden="true" className="h-px w-8 bg-iso-gold sm:w-10" />
            <span className="font-sans text-[0.6875rem] font-medium tracking-[0.3em] text-iso-wine uppercase">
              {ISO_PHILOSOPHY.eyebrow}
            </span>
          </motion.div>

          <motion.h2
            id="philosophy-heading"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, delay: 0.08, ease: LUXURY_EASE }}
            className="font-display text-[clamp(2.75rem,5.2vw,4.65rem)] font-light leading-[1.03] tracking-[-0.015em] text-iso-burgundy"
          >
            <span className="block">{ISO_PHILOSOPHY.headingLead}</span>
            <span className="mt-1 block italic font-light text-iso-wine">
              {ISO_PHILOSOPHY.headingAccent}
            </span>
          </motion.h2>

          {/* Italic supporting line */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.16, ease: LUXURY_EASE }}
            className="mt-6 font-display text-2xl font-light italic tracking-[0.01em] text-iso-wine/90 sm:mt-7 sm:text-[1.65rem]"
          >
            {ISO_PHILOSOPHY.supportingLine}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, delay: 0.22, ease: LUXURY_EASE }}
            className="mt-6 flex max-w-[31rem] flex-col gap-4 sm:mt-7"
          >
            {ISO_PHILOSOPHY.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="font-sans text-[0.9375rem] font-light leading-[1.82] text-iso-burgundy/80 sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Closing editorial line */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.3, ease: LUXURY_EASE }}
            className="mt-9 border-l border-iso-gold pl-5 sm:mt-11"
          >
            <p className="font-display text-xl font-normal italic tracking-[0.01em] text-iso-burgundy sm:text-[1.375rem]">
              {ISO_PHILOSOPHY.pullLine}
            </p>
          </motion.div>
        </div>

        {/* Right: Large Model Campaign Photograph */}
        <motion.figure
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.15, delay: 0.12, ease: LUXURY_EASE }}
          className="relative w-full lg:col-span-6 lg:col-start-7"
        >
          {/* Delicate offset architectural hairline frame (desktop accent) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -bottom-3 hidden h-full w-full border border-iso-gold/35 sm:-right-4 sm:-bottom-4 md:block"
          />

          <ParallaxFrame offsetPercent={2.5} className="aspect-square w-full bg-iso-burgundy">
            {!imageError ? (
              <img
                src={ISO_PHILOSOPHY.image.src}
                alt={ISO_PHILOSOPHY.image.alt}
                onError={() => setImageError(true)}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-[50%_22%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02]"
              />
            ) : (
              <div
                role="img"
                aria-label={`Editorial image placeholder — ${ISO_PHILOSOPHY.image.placeholderHint}`}
                className="flex h-full w-full flex-col items-center justify-center border border-iso-burgundy/15 bg-[linear-gradient(155deg,#EFE5DA_0%,#E6D7C9_55%,#DEC9B9_100%)] p-8 text-center"
              >
                <span className="h-px w-10 bg-iso-gold" aria-hidden="true" />
                <span className="mt-5 font-display text-2xl font-light italic text-iso-burgundy/80">
                  Editorial Campaign Plate
                </span>
                <span className="mt-2 font-sans text-[0.625rem] tracking-[0.22em] text-iso-wine/80 uppercase">
                  {ISO_PHILOSOPHY.image.placeholderHint}
                </span>
              </div>
            )}
          </ParallaxFrame>

          <figcaption className="mt-4 flex items-center justify-between border-t border-iso-burgundy/12 pt-3 font-sans text-[0.625rem] font-normal tracking-[0.24em] text-iso-burgundy/55 uppercase">
            <span>{ISO_PHILOSOPHY.image.caption}</span>
            <span className="text-iso-gold">ISO</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
