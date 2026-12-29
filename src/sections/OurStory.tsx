import { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_STORY } from '@/data/story';
import { ParallaxFrame } from '@/components/ParallaxFrame';
import { CampaignLightbox } from '@/components/CampaignLightbox';

/**
 * Phase 5 — OUR STORY ("Every Colour Has a Story.")
 * Deep wine-burgundy editorial monograph featuring a wide 16:9 campaign plate,
 * manifesto pull quote, and asymmetric brand storytelling.
 */
export function OurStory() {
  const [imageError, setImageError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="relative w-full overflow-x-clip bg-iso-burgundy py-24 text-iso-ivory sm:py-32 lg:py-40 xl:py-44"
    >
      {/* Subtle layered wine atmospheric wash for visual depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_36%,rgba(116,45,66,0.42)_0%,rgba(44,16,27,0)_62%),radial-gradient(ellipse_at_12%_88%,rgba(196,125,131,0.08)_0%,rgba(44,16,27,0)_52%)]"
      />
      {/* Top fine gold hairline transition from warm ivory Collection section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-iso-gold/30"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col px-6 sm:px-10 lg:px-14">
        {/* Top Editorial Heading Band */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="flex flex-col items-start lg:col-span-8">
            <div className="mb-7 flex items-center gap-4 sm:mb-8">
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
                {ISO_STORY.eyebrow}
              </motion.span>
            </div>

            <motion.h2
              id="our-story-heading"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.05, delay: 0.1, ease: LUXURY_EASE }}
              className="font-display text-[clamp(2.85rem,6vw,5.4rem)] font-light leading-[1.0] tracking-[-0.015em] text-iso-ivory"
            >
              <span className="block">{ISO_STORY.headingLead}</span>
              <span className="mt-1 block italic font-light text-iso-rose">
                {ISO_STORY.headingAccent}
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, delay: 0.22, ease: LUXURY_EASE }}
            className="max-w-[22rem] border-l border-iso-ivory/20 pl-5 font-sans text-xs font-light tracking-[0.14em] leading-[1.9] text-iso-ivory/70 uppercase lg:col-span-4 lg:mb-2 lg:justify-self-end"
          >
            An intimate study of expression, restraint, and the freedom to define your own signature.
          </motion.p>
        </div>

        {/* Wide Cinematic 16:9 Campaign Photograph (parallax + click to expand) */}
        <motion.figure
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1.2, delay: 0.12, ease: LUXURY_EASE }}
          className="group mt-14 w-full sm:mt-18 lg:mt-20"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-screen view of Our Story campaign portrait"
            className="relative block w-full overflow-hidden border border-iso-ivory/10 bg-iso-burgundy text-left"
          >
            <ParallaxFrame offsetPercent={4.5} className="aspect-[4/3] w-full sm:aspect-[16/9]">
              {!imageError ? (
                <img
                  src={ISO_STORY.image.src}
                  alt={ISO_STORY.image.alt}
                  onError={() => setImageError(true)}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[68%_22%] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02] sm:object-center"
                />
              ) : (
                <div
                  role="img"
                  aria-label={`Campaign photograph placeholder — ${ISO_STORY.image.placeholderHint}`}
                  className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_68%_40%,rgba(116,45,66,0.55)_0%,rgba(44,16,27,0.98)_70%)] p-8 text-center"
                >
                  <span className="h-px w-12 bg-iso-gold/80" aria-hidden="true" />
                  <span className="mt-5 font-display text-3xl font-light italic text-iso-ivory/85">
                    Campaign Plate — Our Story
                  </span>
                  <span className="mt-2 font-sans text-[0.625rem] tracking-[0.22em] text-iso-gold/80 uppercase">
                    {ISO_STORY.image.placeholderHint}
                  </span>
                </div>
              )}
            </ParallaxFrame>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,rgba(44,16,27,0)_0%,rgba(44,16,27,0.38)_100%)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-5 bottom-5 inline-flex h-9 w-9 items-center justify-center border border-iso-ivory/35 bg-iso-burgundy/40 text-iso-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
            >
              <Expand className="h-3.5 w-3.5" strokeWidth={1.35} />
            </span>
          </button>

          <figcaption className="mt-4 flex items-center justify-between gap-4 border-t border-iso-ivory/12 pt-3 font-sans text-[0.625rem] font-normal tracking-[0.24em] text-iso-ivory/50 uppercase">
            <span>{ISO_STORY.image.caption}</span>
            <span className="text-iso-gold/85">{ISO_STORY.image.archiveTag}</span>
          </figcaption>
        </motion.figure>

        {/* Asymmetric Manifesto Pull Quote + Brand Storytelling Copy */}
        <div className="mt-16 grid grid-cols-1 gap-14 sm:mt-20 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          {/* Left: Sculptural Manifesto Pull Quote */}
          <blockquote className="relative flex flex-col items-start pl-6 sm:pl-8 lg:col-span-5">
            <motion.span
              aria-hidden="true"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.05, ease: LUXURY_EASE }}
              className="absolute inset-y-1 left-0 w-px origin-top bg-iso-gold"
            />

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, delay: 0.1, ease: LUXURY_EASE }}
              className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-light italic leading-[1.28] tracking-[-0.005em] text-iso-ivory"
            >
              “{ISO_STORY.manifesto.quote}”
            </motion.p>

            <motion.footer
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.85, delay: 0.24, ease: LUXURY_EASE }}
              className="mt-7 flex items-center gap-3 font-sans text-[0.625rem] font-normal tracking-[0.28em] text-iso-gold/90 uppercase"
            >
              <span aria-hidden="true" className="h-px w-6 bg-iso-gold/70" />
              <span>{ISO_STORY.manifesto.attribution}</span>
            </motion.footer>
          </blockquote>

          {/* Right: Editorial Narrative + Three Hairline House Pillars */}
          <div className="flex flex-col lg:col-span-6 lg:col-start-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.95, delay: 0.12, ease: LUXURY_EASE }}
              className="flex max-w-[36rem] flex-col gap-6"
            >
              {ISO_STORY.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-sans text-[0.9375rem] font-light leading-[1.86] text-iso-ivory/78 sm:text-base"
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* Hairline-separated house ethos index (no card boxes) */}
            <div className="mt-12 grid grid-cols-1 gap-8 border-t border-iso-ivory/15 pt-9 sm:grid-cols-3 sm:gap-6 sm:pt-10">
              {ISO_STORY.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.16 + idx * 0.08,
                    ease: LUXURY_EASE,
                  }}
                  className="flex flex-col gap-2"
                >
                  <span className="font-sans text-[0.625rem] font-medium tracking-[0.26em] text-iso-gold uppercase">
                    {pillar.label}
                  </span>
                  <p className="font-sans text-[0.8125rem] font-light leading-[1.72] text-iso-ivory/68">
                    {pillar.note}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CampaignLightbox
        slides={[
          {
            id: 'our-story-plate',
            image: ISO_STORY.image.src,
            alt: ISO_STORY.image.alt,
            eyebrow: ISO_STORY.eyebrow,
            title: `${ISO_STORY.headingLead} ${ISO_STORY.headingAccent}`,
            caption: ISO_STORY.image.caption,
          },
        ]}
        activeIndex={lightboxOpen ? 0 : null}
        onClose={() => setLightboxOpen(false)}
        onNavigate={() => {}}
      />
    </section>
  );
}
