import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_FINAL_STATEMENT } from '@/data/campaign';
import { ParallaxFrame } from '@/components/ParallaxFrame';

/**
 * Phase 6 — Section 2: FINAL STATEMENT
 * Deep burgundy editorial crescendo with monumental typography, studio product plate,
 * and refined CTA navigating smoothly back to #the-collection.
 */
export function FinalStatement() {
  return (
    <section
      id="final-statement"
      aria-labelledby="final-statement-heading"
      className="relative w-full overflow-x-clip bg-iso-burgundy py-28 text-iso-ivory sm:py-36 lg:py-44"
    >
      {/* Subtle layered wine & rose spotlight wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(116,45,66,0.44)_0%,rgba(44,16,27,0)_64%),radial-gradient(ellipse_at_50%_100%,rgba(198,164,106,0.08)_0%,rgba(44,16,27,0)_52%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-iso-gold/30"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] grid-cols-1 items-center gap-16 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14 xl:gap-16">
        {/* Left: Monumental Closing Statement */}
        <div className="flex flex-col items-start lg:col-span-7">
          <div className="mb-8 flex items-center gap-4">
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
              className="h-px w-10 origin-left bg-iso-gold"
            />
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: 0.08, ease: LUXURY_EASE }}
              className="font-sans text-[0.6875rem] font-normal tracking-[0.3em] text-iso-gold uppercase"
            >
              {ISO_FINAL_STATEMENT.eyebrow}
            </motion.span>
          </div>

          <motion.h2
            id="final-statement-heading"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.15, delay: 0.1, ease: LUXURY_EASE }}
            className="font-display text-[clamp(2.85rem,6vw,5.5rem)] font-light leading-[1.03] tracking-[-0.015em] text-iso-ivory"
          >
            <span className="block">{ISO_FINAL_STATEMENT.statementLead}</span>
            <span className="mt-1.5 block italic font-light text-iso-rose">
              {ISO_FINAL_STATEMENT.statementAccent}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, delay: 0.2, ease: LUXURY_EASE }}
            className="mt-8 max-w-[33rem] font-sans text-[0.9375rem] font-light leading-[1.86] text-iso-ivory/76 sm:mt-10 sm:text-base"
          >
            {ISO_FINAL_STATEMENT.supportingCopy}
          </motion.p>

          {/* Refined editorial hairline CTA -> #the-collection */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.95, delay: 0.3, ease: LUXURY_EASE }}
            className="mt-11 sm:mt-14"
          >
            <Link
              to="/#the-collection"
              className="group relative inline-flex items-center gap-4 pb-2.5 font-sans text-[0.6875rem] font-medium tracking-[0.26em] text-iso-ivory uppercase transition-colors duration-300 hover:text-iso-gold focus-visible:text-iso-gold sm:text-xs"
            >
              <span>{ISO_FINAL_STATEMENT.ctaLabel}</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-iso-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
                strokeWidth={1.35}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-px bg-iso-ivory/30"
              />
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-iso-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
            </Link>
          </motion.div>
        </div>

        {/* Right: Prominent Editorial Product Photograph */}
        <motion.figure
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, delay: 0.14, ease: LUXURY_EASE }}
          className="relative mx-auto w-full max-w-[30rem] lg:col-span-5 lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -bottom-3 hidden h-full w-full border border-iso-gold/30 sm:-right-4 sm:-bottom-4 md:block"
          />
          <ParallaxFrame
            offsetPercent={4}
            className="aspect-[3/4] w-full border border-iso-ivory/12 bg-iso-burgundy"
          >
            <img
              src={ISO_FINAL_STATEMENT.image.src}
              alt={ISO_FINAL_STATEMENT.image.alt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.025]"
            />
          </ParallaxFrame>
          <figcaption className="mt-4 flex items-center justify-between border-t border-iso-ivory/12 pt-3 font-sans text-[0.625rem] font-normal tracking-[0.24em] text-iso-ivory/55 uppercase">
            <span>{ISO_FINAL_STATEMENT.image.caption}</span>
            <span className="text-iso-gold">ISO</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
