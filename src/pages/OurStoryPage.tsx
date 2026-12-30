import { motion } from 'framer-motion';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_INSPIRATION, ISO_MEANING } from '@/data/ourStoryPage';
import { ISO_STORY } from '@/data/story';
import { BrandPhilosophy } from '@/sections/BrandPhilosophy';
import { ProductFeatures } from '@/sections/ProductFeatures';
import { FinalStatement } from '@/sections/FinalStatement';
import { ParallaxFrame } from '@/components/ParallaxFrame';

/**
 * /our-story — Complete dedicated editorial brand story page.
 * Flow:
 *   1. Introductory editorial hero (wide wine & ivory campaign plate)
 *   2. Brand Philosophy (preserved verbatim with supplied model portrait)
 *   3. The Meaning Behind ISO (I · S · O typographic triptych)
 *   4. Brand Inspiration (texture, light & lacquer study)
 *   5. A Study in Burgundy (six-panel campaign collage)
 *   6. Final Statement + link back to The Collection
 */
export function OurStoryPage() {
  return (
    <main id="main-content" className="relative w-full bg-iso-burgundy text-iso-ivory">
      {/* 1. Introductory Editorial Hero */}
      <section
        id="our-story"
        aria-labelledby="our-story-page-heading"
        className="relative w-full overflow-x-clip bg-iso-burgundy px-6 pt-32 pb-20 sm:px-10 sm:pt-40 sm:pb-28 lg:px-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(116,45,66,0.44)_0%,rgba(44,16,27,0)_62%)]"
        />

        <div className="relative z-10 mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-6 flex items-center gap-4">
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.85, ease: LUXURY_EASE }}
                  className="h-px w-10 origin-left bg-iso-gold"
                />
                <span className="font-sans text-[0.6875rem] font-normal tracking-[0.3em] text-iso-gold uppercase">
                  {ISO_STORY.eyebrow}
                </span>
              </div>

              <motion.h1
                id="our-story-page-heading"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.05, ease: LUXURY_EASE }}
                className="font-display text-[clamp(3.15rem,6.8vw,6rem)] font-light leading-[0.99] tracking-[-0.02em] text-iso-ivory"
              >
                {ISO_STORY.headingLead}{' '}
                <span className="italic font-light text-iso-rose">
                  {ISO_STORY.headingAccent}
                </span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.16, ease: LUXURY_EASE }}
              className="max-w-[24rem] border-l border-iso-ivory/20 pl-5 font-sans text-xs font-light tracking-[0.14em] leading-[1.9] text-iso-ivory/74 uppercase lg:col-span-4 lg:mb-3 lg:justify-self-end"
            >
              “{ISO_STORY.manifesto.quote}”
            </motion.p>
          </div>

          {/* Sweeping 16:9 Campaign Plate */}
          <motion.figure
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.15, delay: 0.12, ease: LUXURY_EASE }}
            className="mt-12 w-full sm:mt-16"
          >
            <ParallaxFrame
              offsetPercent={4}
              className="aspect-[4/3] w-full border border-iso-ivory/10 bg-iso-burgundy sm:aspect-[16/9]"
            >
              <img
                src={ISO_STORY.image.src}
                alt={ISO_STORY.image.alt}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover object-[68%_22%] sm:object-center"
              />
            </ParallaxFrame>
            <figcaption className="mt-4 flex items-center justify-between border-t border-iso-ivory/12 pt-3 font-sans text-[0.625rem] tracking-[0.24em] text-iso-ivory/50 uppercase">
              <span>{ISO_STORY.image.caption}</span>
              <span className="text-iso-gold/85">{ISO_STORY.image.archiveTag}</span>
            </figcaption>
          </motion.figure>
        </div>
      </section>

      {/* 2. Brand Philosophy (preserved verbatim) */}
      <BrandPhilosophy />

      {/* 3. The Meaning Behind ISO */}
      <section
        aria-labelledby="meaning-heading"
        className="relative w-full overflow-x-clip bg-iso-burgundy py-24 text-iso-ivory sm:py-32 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-iso-gold/30"
        />

        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <div className="mb-6 flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-8 bg-iso-gold/80" />
              <span className="font-sans text-[0.6875rem] tracking-[0.3em] text-iso-gold uppercase">
                {ISO_MEANING.eyebrow}
              </span>
            </div>

            <h2
              id="meaning-heading"
              className="font-display text-[clamp(2.65rem,5vw,4.5rem)] font-light leading-[1.03] text-iso-ivory"
            >
              {ISO_MEANING.headingLead}{' '}
              <span className="italic font-light text-iso-rose">
                {ISO_MEANING.headingAccent}
              </span>
            </h2>

            <p className="mt-6 font-sans text-[0.9375rem] font-light leading-[1.82] text-iso-ivory/74 sm:text-base">
              {ISO_MEANING.intro}
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-12 border-t border-iso-ivory/15 pt-12 md:grid-cols-3 md:gap-10">
            {ISO_MEANING.letters.map((item, idx) => (
              <motion.div
                key={item.letter}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.85, delay: idx * 0.1, ease: LUXURY_EASE }}
                className="flex flex-col items-start"
              >
                <span className="font-display text-7xl font-light leading-none text-iso-gold/90 sm:text-8xl">
                  {item.letter}
                </span>
                <h3 className="mt-4 font-display text-3xl font-light italic text-iso-ivory">
                  {item.word}
                </h3>
                <p className="mt-3 max-w-[20rem] font-sans text-sm font-light leading-[1.78] text-iso-ivory/72">
                  {item.note}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Brand Inspiration */}
      <section
        aria-labelledby="inspiration-heading"
        className="relative w-full overflow-x-clip bg-iso-ivory py-24 text-iso-burgundy sm:py-32 lg:py-36"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-iso-gold/30"
        />

        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          <motion.figure
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.05, ease: LUXURY_EASE }}
            className="lg:col-span-5"
          >
            <ParallaxFrame offsetPercent={3.5} className="aspect-[3/4] w-full bg-iso-burgundy/5">
              <img
                src={ISO_INSPIRATION.image.src}
                alt={ISO_INSPIRATION.image.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </ParallaxFrame>
            <figcaption className="mt-4 flex items-center justify-between border-t border-iso-burgundy/15 pt-3 font-sans text-[0.625rem] tracking-[0.24em] text-iso-burgundy/55 uppercase">
              <span>{ISO_INSPIRATION.image.caption}</span>
              <span className="text-iso-gold">ISO</span>
            </figcaption>
          </motion.figure>

          <div className="flex flex-col items-start lg:col-span-6 lg:col-start-7">
            <div className="mb-6 flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
              <span className="font-sans text-[0.6875rem] font-medium tracking-[0.3em] text-iso-wine uppercase">
                {ISO_INSPIRATION.eyebrow}
              </span>
            </div>

            <h2
              id="inspiration-heading"
              className="font-display text-[clamp(2.65rem,5vw,4.5rem)] font-light leading-[1.03] text-iso-burgundy"
            >
              {ISO_INSPIRATION.headingLead}{' '}
              <span className="italic font-light text-iso-wine">
                {ISO_INSPIRATION.headingAccent}
              </span>
            </h2>

            <div className="mt-8 flex max-w-[32rem] flex-col gap-5">
              {ISO_INSPIRATION.copy.map((line) => (
                <p
                  key={line}
                  className="font-sans text-[0.9375rem] font-light leading-[1.82] text-iso-burgundy/80 sm:text-base"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Six-Panel Burgundy Campaign Collage (preserved verbatim) */}
      <ProductFeatures />

      {/* 6. Closing Statement & Link Back to The Collection */}
      <FinalStatement />
    </main>
  );
}
