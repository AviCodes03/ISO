import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_CAMPAIGN } from '@/data/campaign';
import { ParallaxFrame } from '@/components/ParallaxFrame';
import { CampaignLightbox, type LightboxSlide } from '@/components/CampaignLightbox';

/**
 * Interactive six-plate luxury beauty campaign gallery.
 * Showcases all four shade model portraits, silk & lacquer still life, and application portrait.
 * Every photograph opens in the full-screen CampaignLightbox with Next/Previous & Escape controls.
 */
export function Campaign() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [p1, p2, p3, p4, p5, p6] = ISO_CAMPAIGN.plates;

  const slides = useMemo<LightboxSlide[]>(
    () =>
      ISO_CAMPAIGN.plates.map((plate) => ({
        id: plate.id,
        image: plate.image,
        alt: plate.alt,
        eyebrow: plate.plateNumber,
        title: plate.title,
        caption: plate.caption,
      })),
    [],
  );

  const renderPlate = (
    plate: (typeof ISO_CAMPAIGN.plates)[number],
    index: number,
    aspectClass: string,
    objectClass = 'object-top',
    parallaxOffset = 4,
  ) => (
    <motion.figure
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 1.05, delay: (index % 3) * 0.06, ease: LUXURY_EASE }}
      className="group relative flex flex-col"
    >
      <button
        type="button"
        onClick={() => setLightboxIndex(index)}
        aria-label={`Open full-screen view: ${plate.title}`}
        className="relative block w-full overflow-hidden text-left"
      >
        <ParallaxFrame
          offsetPercent={parallaxOffset}
          className={`w-full bg-iso-burgundy ${aspectClass}`}
        >
          <img
            src={plate.image}
            alt={plate.alt}
            loading="lazy"
            decoding="async"
            className={`h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${objectClass}`}
          />
        </ParallaxFrame>

        {/* Minimal luxury bottom scrim + expand hint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,rgba(24,7,14,0)_0%,rgba(24,7,14,0.58)_100%)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-4 font-sans text-[0.5625rem] tracking-[0.26em] text-iso-ivory/85 uppercase"
        >
          {plate.plateNumber}
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center border border-iso-ivory/35 bg-iso-burgundy/40 text-iso-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" strokeWidth={1.35} />
        </span>
        <span className="pointer-events-none absolute bottom-4 left-4 font-display text-xl font-light italic text-iso-ivory sm:text-2xl">
          {plate.title}
        </span>
      </button>
    </motion.figure>
  );

  return (
    <section
      id="the-campaign"
      aria-labelledby="campaign-heading"
      className="relative w-full overflow-x-clip bg-iso-ivory py-24 text-iso-burgundy sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-iso-gold/30"
      />

      <div className="mx-auto flex w-full max-w-[1520px] flex-col px-6 sm:px-10 lg:px-14">
        {/* Minimal Editorial Heading Band */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="h-px w-10 origin-left bg-iso-gold"
              />
              <span className="font-sans text-[0.6875rem] font-medium tracking-[0.3em] text-iso-wine uppercase">
                {ISO_CAMPAIGN.eyebrow}
              </span>
            </div>

            <h2
              id="campaign-heading"
              className="font-display text-[clamp(2.85rem,5.8vw,5.15rem)] font-light leading-[1.01] tracking-[-0.015em] text-iso-burgundy"
            >
              {ISO_CAMPAIGN.headingLead}{' '}
              <span className="italic font-light text-iso-wine">
                {ISO_CAMPAIGN.headingAccent}
              </span>
            </h2>
          </div>

          <p className="font-sans text-[0.6875rem] font-light tracking-[0.18em] text-iso-burgundy/62 uppercase lg:mb-2">
            {ISO_CAMPAIGN.intro} · Click to inspect
          </p>
        </div>

        {/* Asymmetric Editorial Gallery Row 1: Two Bold Dark Portraits + Wide Silk Still Life */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-7">
          <div className="lg:col-span-4">{renderPlate(p1, 0, 'aspect-[3/4]', 'object-top', 4)}</div>
          <div className="lg:col-span-4 lg:mt-14">
            {renderPlate(p2, 1, 'aspect-[3/4]', 'object-top', 5)}
          </div>
          <div className="sm:col-span-2 lg:col-span-4 lg:mt-4">
            {renderPlate(p6, 5, 'aspect-[3/4]', 'object-top', 3.5)}
          </div>
        </div>

        {/* Sweeping Full-Width Landscape Feature Plate */}
        <div className="mt-6 lg:mt-10">
          {renderPlate(p3, 2, 'aspect-[16/9]', 'object-center', 5)}
        </div>

        {/* Asymmetric Editorial Gallery Row 2: Soft Ivory Shade Portraits */}
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-10 lg:grid-cols-12 lg:gap-7">
          <div className="lg:col-span-5 lg:col-start-2">
            {renderPlate(p4, 3, 'aspect-[3/4]', 'object-top', 4.5)}
          </div>
          <div className="lg:col-span-5 lg:mt-16">
            {renderPlate(p5, 4, 'aspect-[3/4]', 'object-top', 4.5)}
          </div>
        </div>
      </div>

      <CampaignLightbox
        slides={slides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </section>
  );
}
