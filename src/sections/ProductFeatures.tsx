import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_ART_OF_COLOUR } from '@/data/editorial';

/**
 * THE ART OF COLOUR (replaces the former two-column Product Features layout).
 * Preserves section id="the-formula" and showcases the supplied six-panel
 * luxury burgundy campaign collage edge-to-edge without cropping any panel.
 */
export function ProductFeatures() {
  return (
    <section
      id="the-formula"
      aria-labelledby="formula-heading"
      className="relative w-full overflow-x-clip bg-iso-burgundy py-24 text-iso-ivory sm:py-32 lg:py-36 xl:py-40"
    >
      {/* Subtle atmospheric wine depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_52%,rgba(116,45,66,0.3)_0%,rgba(44,16,27,0)_64%)]"
      />
      {/* Top antique-gold hairline transition from Brand Philosophy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-iso-gold/30"
      />

      <div className="relative z-10 flex w-full flex-col items-center">
        {/* TOP — Centered Editorial Heading */}
        <header className="mx-auto flex max-w-3xl flex-col items-center px-6 text-center sm:px-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="mb-6 flex items-center gap-4"
          >
            <span aria-hidden="true" className="h-px w-8 bg-iso-gold/80" />
            <span className="font-sans text-[0.6875rem] font-normal tracking-[0.3em] text-iso-gold uppercase">
              {ISO_ART_OF_COLOUR.eyebrow}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-iso-gold/80" />
          </motion.div>

          <motion.h2
            id="formula-heading"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.05, delay: 0.08, ease: LUXURY_EASE }}
            className="font-display text-[clamp(2.85rem,6vw,5.25rem)] font-light leading-[1.02] tracking-[-0.015em] text-iso-ivory"
          >
            {ISO_ART_OF_COLOUR.headingLead}{' '}
            <span className="italic font-light text-iso-rose">
              {ISO_ART_OF_COLOUR.headingAccent}
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, delay: 0.16, ease: LUXURY_EASE }}
            className="mt-5 font-sans text-[0.6875rem] font-light tracking-[0.34em] text-iso-ivory/75 uppercase sm:text-xs"
          >
            {ISO_ART_OF_COLOUR.supportingLine}
          </motion.p>
        </header>

        {/* CENTRE — Full Six-Panel Landscape Campaign Collage (uncropped 1672:941) */}
        <motion.figure
          initial={{ opacity: 0, y: 24, scale: 0.99 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.15, delay: 0.1, ease: LUXURY_EASE }}
          className="mx-auto mt-12 w-full max-w-[1600px] px-4 sm:mt-16 sm:px-8 lg:mt-20 lg:px-12"
        >
          <div className="relative w-full overflow-hidden border border-iso-ivory/10 bg-[#1A080F]">
            <img
              src={ISO_ART_OF_COLOUR.image.src}
              alt={ISO_ART_OF_COLOUR.image.alt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.012]"
            />
          </div>
        </motion.figure>

        {/* BOTTOM — Centered Editorial Statement & Minimal CTA */}
        <div className="mx-auto mt-14 flex max-w-2xl flex-col items-center px-6 text-center sm:mt-18 sm:px-10 lg:mt-20">
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="mb-8 h-px w-14 origin-center bg-iso-gold/80"
          />

          <motion.h3
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.95, delay: 0.08, ease: LUXURY_EASE }}
            className="font-display text-[clamp(2rem,4vw,3.15rem)] font-light italic leading-[1.14] text-iso-ivory"
          >
            {ISO_ART_OF_COLOUR.statementHeading}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, delay: 0.16, ease: LUXURY_EASE }}
            className="mt-5 max-w-[34rem] font-sans text-[0.9375rem] font-light leading-[1.82] text-iso-ivory/75 sm:text-base"
          >
            {ISO_ART_OF_COLOUR.statementCopy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, delay: 0.24, ease: LUXURY_EASE }}
            className="mt-9 sm:mt-11"
          >
            <Link
              to="/#the-collection"
              className="group relative inline-flex items-center gap-4 pb-2 font-sans text-[0.6875rem] font-medium tracking-[0.26em] text-iso-ivory uppercase transition-colors duration-300 hover:text-iso-gold focus-visible:text-iso-gold sm:text-xs"
            >
              <span>{ISO_ART_OF_COLOUR.ctaLabel}</span>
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
      </div>
    </section>
  );
}
