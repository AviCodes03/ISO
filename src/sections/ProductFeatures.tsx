import { useState } from 'react';
import { motion } from 'framer-motion';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_FORMULA } from '@/data/editorial';
import { ParallaxFrame } from '@/components/ParallaxFrame';

/**
 * Phase 2 — Section 2: THE ART OF COLOUR (Product Features)
 * Deep burgundy editorial composition pairing a macro product study with a typographic ledger.
 */
export function ProductFeatures() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="the-formula"
      aria-labelledby="formula-heading"
      className="relative w-full overflow-x-clip bg-iso-burgundy py-24 text-iso-ivory sm:py-32 lg:py-40 xl:py-44"
    >
      {/* Subtle atmospheric wine depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_24%_48%,rgba(116,45,66,0.32)_0%,rgba(44,16,27,0)_62%)]"
      />
      {/* Top metallic hairline transition from warm ivory section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-iso-gold/30"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-14 xl:gap-16">
        {/* Heading block: sits first on mobile, top-right on desktop */}
        <div className="flex flex-col items-start lg:col-span-6 lg:col-start-7 lg:row-start-1">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="mb-7 flex items-center gap-4 sm:mb-8"
          >
            <span aria-hidden="true" className="h-px w-8 bg-iso-gold/80 sm:w-10" />
            <span className="font-sans text-[0.6875rem] font-normal tracking-[0.3em] text-iso-gold uppercase">
              {ISO_FORMULA.eyebrow}
            </span>
          </motion.div>

          <motion.h2
            id="formula-heading"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, delay: 0.08, ease: LUXURY_EASE }}
            className="font-display text-[clamp(2.75rem,5.4vw,4.75rem)] font-light leading-[1.03] tracking-[-0.015em] text-iso-ivory"
          >
            <span className="block">{ISO_FORMULA.headingLead}</span>
            <span className="mt-1 block italic font-light text-iso-rose">
              {ISO_FORMULA.headingAccent}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, delay: 0.16, ease: LUXURY_EASE }}
            className="mt-7 max-w-[34rem] font-sans text-[0.9375rem] font-light leading-[1.8] text-iso-ivory/72 sm:mt-8 sm:text-base"
          >
            {ISO_FORMULA.intro}
          </motion.p>
        </div>

        {/* Left: Sculptural Macro Product Photograph (sticky on desktop across ledger rows) */}
        <motion.figure
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 1.15, delay: 0.1, ease: LUXURY_EASE }}
          className="relative w-full lg:sticky lg:top-28 lg:col-span-5 lg:row-span-2 lg:row-start-1"
        >
          <ParallaxFrame
            offsetPercent={4}
            className="aspect-[3/4] w-full border border-iso-ivory/10 bg-iso-burgundy"
          >
            {!imageError ? (
              <img
                src={ISO_FORMULA.image.src}
                alt={ISO_FORMULA.image.alt}
                onError={() => setImageError(true)}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.025]"
              />
            ) : (
              <div
                role="img"
                aria-label={`Product photograph placeholder — ${ISO_FORMULA.image.placeholderHint}`}
                className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_45%,rgba(116,45,66,0.52)_0%,rgba(44,16,27,0.98)_72%)] p-8 text-center"
              >
                <span className="h-px w-10 bg-iso-gold/80" aria-hidden="true" />
                <span className="mt-5 font-display text-2xl font-light italic text-iso-ivory/85">
                  Macro Product Plate
                </span>
                <span className="mt-2 font-sans text-[0.625rem] tracking-[0.22em] text-iso-gold/80 uppercase">
                  {ISO_FORMULA.image.placeholderHint}
                </span>
              </div>
            )}
          </ParallaxFrame>

          <figcaption className="mt-4 flex items-center justify-between border-t border-iso-ivory/12 pt-3 font-sans text-[0.625rem] font-normal tracking-[0.24em] text-iso-ivory/50 uppercase">
            <span>{ISO_FORMULA.image.caption}</span>
            <span className="text-iso-gold/80">01 — 04</span>
          </figcaption>
        </motion.figure>

        {/* Right: Editorial Formula Ledger (no boxed cards — pure typographic hierarchy & fine hairlines) */}
        <ol
          aria-label="Four signature qualities of the ISO formula"
          className="flex flex-col lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:mt-4"
        >
          {ISO_FORMULA.qualities.map((quality, idx) => (
            <motion.li
              key={quality.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.08,
                ease: LUXURY_EASE,
              }}
              className="group relative border-t border-iso-ivory/15 py-8 first:mt-2 last:border-b sm:py-10"
            >
              {/* Animated fine gold hairline accent on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-iso-gold/80 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-[4rem_1fr] sm:items-baseline sm:gap-6">
                <span className="font-display text-lg font-light tracking-[0.14em] text-iso-gold/90 sm:text-xl">
                  {quality.index}
                </span>

                <div className="flex flex-col">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <h3 className="font-display text-[clamp(1.75rem,2.8vw,2.35rem)] font-light leading-[1.1] tracking-[0.005em] text-iso-ivory transition-colors duration-300 group-hover:text-iso-gold">
                      {quality.title}
                    </h3>
                    <span className="font-sans text-[0.625rem] font-normal tracking-[0.24em] text-iso-rose/90 uppercase">
                      {quality.subtitle}
                    </span>
                  </div>

                  <p className="mt-3 max-w-[34rem] font-sans text-[0.9375rem] font-light leading-[1.78] text-iso-ivory/70">
                    {quality.description}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
