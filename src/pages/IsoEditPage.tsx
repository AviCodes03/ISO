import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Expand } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_EDIT_GALLERY } from '@/data/isoEdit';
import { ParallaxFrame } from '@/components/ParallaxFrame';
import {
  CampaignLightbox,
  type LightboxSlide,
} from '@/components/CampaignLightbox';

/**
 * /the-iso-edit — Dedicated editorial campaign gallery.
 * Showcases adult (21+) high-fashion beauty portraits, shade studies, and still lifes
 * in an asymmetric layout with full-screen lightbox viewing.
 */
export function IsoEditPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const items = ISO_EDIT_GALLERY.items;

  const slides = useMemo<LightboxSlide[]>(
    () =>
      items.map((item) => ({
        id: item.id,
        image: item.image,
        alt: item.alt,
        eyebrow: `PLATE ${item.plate} · ${item.category}`,
        title: item.title,
      })),
    [items],
  );

  const renderTile = (index: number, aspectOverride?: string, parallax = 4) => {
    const item = items[index];
    if (!item) return null;

    const aspectClass =
      aspectOverride ?? (item.aspect === 'landscape' ? 'aspect-[16/9]' : 'aspect-[3/4]');

    return (
      <motion.figure
        key={item.id}
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 1, delay: (index % 3) * 0.05, ease: LUXURY_EASE }}
        className="group relative flex flex-col"
      >
        <button
          type="button"
          onClick={() => setLightboxIndex(index)}
          aria-label={`Open full-screen view: ${item.title}`}
          className="relative block w-full overflow-hidden text-left"
        >
          <ParallaxFrame
            offsetPercent={parallax}
            className={`w-full bg-iso-burgundy ${aspectClass}`}
          >
            <img
              src={item.image}
              alt={item.alt}
              loading={index < 2 ? 'eager' : 'lazy'}
              decoding="async"
              className={`h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
                item.objectPosition ?? 'object-center'
              }`}
            />
          </ParallaxFrame>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,rgba(20,5,10,0)_0%,rgba(20,5,10,0.62)_100%)]"
          />

          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 font-sans text-[0.5625rem] tracking-[0.26em] text-iso-ivory/85 uppercase"
          >
            {item.plate} · {item.category}
          </span>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center border border-iso-ivory/35 bg-iso-burgundy/40 text-iso-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
          >
            <Expand className="h-3.5 w-3.5" strokeWidth={1.35} />
          </span>

          <span className="pointer-events-none absolute bottom-4 left-4 font-display text-xl font-light italic text-iso-ivory sm:text-2xl">
            {item.title}
          </span>
        </button>
      </motion.figure>
    );
  };

  return (
    <main id="main-content" className="relative w-full bg-iso-burgundy text-iso-ivory">
      {/* Dark Editorial Gallery Intro */}
      <section className="relative w-full overflow-x-clip px-6 pt-32 pb-16 sm:px-10 sm:pt-40 sm:pb-20 lg:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(116,45,66,0.42)_0%,rgba(44,16,27,0)_65%)]"
        />

        <div className="relative z-10 mx-auto flex max-w-[1520px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-4">
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                className="h-px w-10 origin-left bg-iso-gold"
              />
              <span className="font-sans text-[0.6875rem] font-normal tracking-[0.3em] text-iso-gold uppercase">
                {ISO_EDIT_GALLERY.eyebrow}
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: LUXURY_EASE }}
              className="font-display text-[clamp(3.25rem,7vw,6.25rem)] font-light leading-[0.98] tracking-[-0.02em] text-iso-ivory"
            >
              {ISO_EDIT_GALLERY.headingLead}{' '}
              <span className="italic font-light text-iso-rose">
                {ISO_EDIT_GALLERY.headingAccent}
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: LUXURY_EASE }}
            className="max-w-[24rem] font-sans text-xs font-light tracking-[0.16em] leading-[1.9] text-iso-ivory/72 uppercase lg:mb-3"
          >
            {ISO_EDIT_GALLERY.intro}
          </motion.p>
        </div>
      </section>

      {/* Warm Ivory Asymmetric Editorial Gallery Canvas */}
      <section
        aria-label="Campaign photography gallery"
        className="relative w-full overflow-x-clip border-t border-iso-gold/30 bg-iso-ivory py-16 text-iso-burgundy sm:py-24 lg:py-28"
      >
        <div className="mx-auto flex max-w-[1520px] flex-col gap-8 px-6 sm:gap-10 sm:px-10 lg:gap-12 lg:px-14">
          {/* Row 1: Two Bold Dark Beauty Portraits */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">{renderTile(0, 'aspect-[3/4]', 4)}</div>
            <div className="lg:col-span-5 lg:col-start-8 lg:mt-20">
              {renderTile(1, 'aspect-[3/4]', 4.5)}
            </div>
          </div>

          {/* Row 2: Wide Silk & Lacquer Still Life */}
          <div className="w-full">{renderTile(2, 'aspect-[16/9]', 5)}</div>

          {/* Row 3: Soft Daylight Beauty Portraits */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5 lg:mt-16">
              {renderTile(3, 'aspect-[3/4]', 4.5)}
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              {renderTile(4, 'aspect-[3/4]', 4)}
            </div>
          </div>

          {/* Row 4: Portrait + Texture Study Pair */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">{renderTile(5, 'aspect-[3/4]', 3.5)}</div>
            <div className="lg:col-span-4 lg:mt-14">
              {renderTile(7, 'aspect-[3/4]', 4)}
            </div>
            <div className="sm:col-span-2 lg:col-span-4 lg:mt-4">
              {renderTile(8, 'aspect-[3/4]', 4)}
            </div>
          </div>

          {/* Row 5: Wide Campaign Plate */}
          <div className="w-full">{renderTile(6, 'aspect-[16/9]', 4.5)}</div>

          {/* Row 6: Founding Macro Application Study */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-9 lg:col-start-3">
              {renderTile(9, 'aspect-[16/9]', 4)}
            </div>
          </div>

          {/* Bottom Editorial Return Link */}
          <div className="mt-10 flex flex-col items-center border-t border-iso-burgundy/15 pt-16 text-center">
            <p className="font-display text-3xl font-light italic text-iso-burgundy sm:text-4xl">
              Explore the five shades behind the campaign.
            </p>
            <Link
              to="/#the-collection"
              className="group relative mt-8 inline-flex items-center gap-4 pb-2 font-sans text-[0.6875rem] font-medium tracking-[0.26em] text-iso-burgundy uppercase transition-colors duration-300 hover:text-iso-wine"
            >
              <span>Discover The Collection</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-iso-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
                strokeWidth={1.35}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-px bg-iso-burgundy/30"
              />
              <span
                aria-hidden="true"
                className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-iso-gold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
              />
            </Link>
          </div>
        </div>
      </section>

      <CampaignLightbox
        slides={slides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </main>
  );
}
