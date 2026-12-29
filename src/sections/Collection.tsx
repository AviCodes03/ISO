import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Expand, Plus } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_COLLECTION, formatINR } from '@/data/collection';
import { useCart } from '@/hooks/useCart';
import { LiveLipstickPreview } from '@/components/LiveLipstickPreview';
import { MagneticTiltFrame } from '@/components/MagneticTiltFrame';
import { CampaignLightbox, type LightboxSlide } from '@/components/CampaignLightbox';

/**
 * THE COLLECTION ("Find Your Signature.")
 * Visual product-to-model campaign experience pairing each shade's high-fashion portrait
 * with its pixel-identical studio lipstick photograph, followed by the complete Five Editions edit.
 */
export function Collection() {
  const { addStandardItem, openCustomModal } = useCart();
  const [selectedId, setSelectedId] = useState<string>(ISO_COLLECTION.shades[0].id);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const activeShade =
    ISO_COLLECTION.shades.find((shade) => shade.id === selectedId) ??
    ISO_COLLECTION.shades[0];

  const { customEdit } = ISO_COLLECTION;

  // Build lightbox slides pairing every shade's model portrait + product plate
  const lightboxSlides = useMemo<LightboxSlide[]>(
    () =>
      ISO_COLLECTION.shades.flatMap((shade) => [
        {
          id: `${shade.id}-model`,
          image: shade.modelImage,
          alt: shade.modelAlt,
          eyebrow: `NO. ${shade.index} · CAMPAIGN PORTRAIT`,
          title: shade.name,
          caption: `${shade.shadeLabel} — ${formatINR(shade.price)}`,
        },
        {
          id: `${shade.id}-product`,
          image: shade.image,
          alt: shade.alt,
          eyebrow: `NO. ${shade.index} · STUDIO PRODUCT`,
          title: shade.name,
          caption: `${shade.finish} · ${shade.swatchHex}`,
        },
      ]),
    [],
  );

  const openShadeInLightbox = (shadeId: string, mode: 'model' | 'product') => {
    const idx = lightboxSlides.findIndex((slide) => slide.id === `${shadeId}-${mode}`);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="the-collection"
      aria-labelledby="collection-heading"
      className="relative w-full overflow-x-clip bg-iso-ivory py-20 text-iso-burgundy sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-iso-gold/30"
      />

      {/* Part 1: Dual Model-to-Product Interactive Campaign Stage */}
      <div className="mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14">
        {/* Compact Editorial Header + Swatch Strip */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="flex flex-col items-start lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, ease: LUXURY_EASE }}
              className="mb-5 flex items-center gap-4"
            >
              <span aria-hidden="true" className="h-px w-8 bg-iso-gold sm:w-10" />
              <span className="font-sans text-[0.6875rem] font-medium tracking-[0.3em] text-iso-wine uppercase">
                {ISO_COLLECTION.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              id="collection-heading"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1, delay: 0.06, ease: LUXURY_EASE }}
              className="font-display text-[clamp(2.75rem,5.4vw,4.75rem)] font-light leading-[1.01] tracking-[-0.015em] text-iso-burgundy"
            >
              {ISO_COLLECTION.headingLead}{' '}
              <span className="italic font-light text-iso-wine">
                {ISO_COLLECTION.headingAccent}
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, delay: 0.14, ease: LUXURY_EASE }}
            className="max-w-[26rem] font-sans text-xs font-light tracking-[0.12em] leading-[1.8] text-iso-burgundy/68 uppercase lg:col-span-5 lg:col-start-8 lg:mb-2 lg:justify-self-end"
          >
            {ISO_COLLECTION.intro}
          </motion.p>
        </div>

        {/* Visual Paired Stage: Model Portrait (Left) + Studio Lipstick Product (Center) + Selector (Right) */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12 lg:items-stretch lg:gap-6 xl:gap-8">
          {/* LEFT: Large Model Campaign Portrait wearing the selected shade */}
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.05, ease: LUXURY_EASE }}
            className="group relative lg:col-span-5"
          >
            <MagneticTiltFrame maxTilt={1.8} className="h-full w-full">
              <button
                type="button"
                onClick={() => openShadeInLightbox(activeShade.id, 'model')}
                aria-label={`Inspect full-screen campaign portrait of ${activeShade.name}`}
                className="relative block aspect-[3/4] w-full overflow-hidden border border-iso-burgundy/10 bg-iso-burgundy text-left"
              >
                {ISO_COLLECTION.shades.map((shade) => {
                  const isSelected = shade.id === activeShade.id;
                  return (
                    <motion.img
                      key={`${shade.id}-model`}
                      src={shade.modelImage}
                      alt={shade.modelAlt}
                      aria-hidden={!isSelected}
                      initial={false}
                      animate={{
                        opacity: isSelected ? 1 : 0,
                        scale: isSelected ? 1 : 1.03,
                      }}
                      transition={{
                        opacity: { duration: 0.6, ease: LUXURY_EASE },
                        scale: { duration: 1.0, ease: LUXURY_EASE },
                      }}
                      loading="eager"
                      decoding="async"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
                    />
                  );
                })}

                {/* Minimal photographic label overlay */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-[linear-gradient(180deg,rgba(24,7,14,0)_0%,rgba(24,7,14,0.62)_100%)]" />
                <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2.5 font-sans text-[0.5625rem] tracking-[0.26em] text-iso-ivory/90 uppercase sm:top-5 sm:left-5">
                  <span className="h-px w-5 bg-iso-gold" aria-hidden="true" />
                  <span>On Lips · {activeShade.index}</span>
                </div>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center border border-iso-ivory/30 bg-iso-burgundy/40 text-iso-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" strokeWidth={1.35} />
                </span>
                <div className="pointer-events-none absolute bottom-4 left-4 sm:bottom-5 sm:left-5">
                  <span className="font-display text-2xl font-light italic text-iso-ivory sm:text-[1.75rem]">
                    {activeShade.name}
                  </span>
                </div>
              </button>
            </MagneticTiltFrame>
          </motion.figure>

          {/* CENTER: Matching Pixel-Identical Studio Lipstick Close-Up */}
          <motion.figure
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 1.05, delay: 0.08, ease: LUXURY_EASE }}
            className="group relative lg:col-span-3"
          >
            <MagneticTiltFrame maxTilt={2.2} className="w-full">
              <button
                type="button"
                onClick={() => openShadeInLightbox(activeShade.id, 'product')}
                aria-label={`Inspect studio product photograph of ${activeShade.name}`}
                className="relative block aspect-[3/4] w-full overflow-hidden border border-iso-burgundy/12 bg-iso-burgundy text-left lg:aspect-[3/4.6]"
              >
                {ISO_COLLECTION.shades.map((shade) => {
                  const isSelected = shade.id === activeShade.id;
                  return (
                    <motion.img
                      key={`${shade.id}-product`}
                      src={shade.image}
                      alt={shade.alt}
                      aria-hidden={!isSelected}
                      initial={false}
                      animate={{
                        opacity: isSelected ? 1 : 0,
                        scale: isSelected ? 1 : 1.025,
                      }}
                      transition={{
                        opacity: { duration: 0.55, ease: LUXURY_EASE },
                        scale: { duration: 0.9, ease: LUXURY_EASE },
                      }}
                      loading="eager"
                      decoding="async"
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                    />
                  );
                })}

                <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 font-sans text-[0.5625rem] tracking-[0.26em] text-iso-ivory/80 uppercase">
                  <span className="h-px w-4 bg-iso-gold/80" aria-hidden="true" />
                  <span>{activeShade.swatchHex}</span>
                </div>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center border border-iso-ivory/30 bg-iso-burgundy/40 text-iso-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" strokeWidth={1.35} />
                </span>
              </button>
            </MagneticTiltFrame>

            <figcaption className="mt-3 flex items-center justify-between font-sans text-[0.625rem] tracking-[0.22em] text-iso-burgundy/60 uppercase">
              <span>{activeShade.finish}</span>
              <span className="text-iso-wine">{formatINR(activeShade.price)}</span>
            </figcaption>
          </motion.figure>

          {/* RIGHT: Sleek Shade Swatch Ledger + Instant Add to Bag */}
          <div className="flex flex-col justify-between lg:col-span-4 lg:pl-2">
            <div
              role="radiogroup"
              aria-label="Select an ISO lipstick shade"
              className="flex flex-col"
            >
              {ISO_COLLECTION.shades.map((shade) => {
                const isSelected = shade.id === activeShade.id;
                return (
                  <button
                    key={shade.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedId(shade.id)}
                    className={`group relative flex w-full items-center gap-4 border-t border-iso-burgundy/15 py-4 text-left transition-colors duration-300 last:border-b sm:py-5 ${
                      isSelected
                        ? 'text-iso-burgundy'
                        : 'text-iso-burgundy/60 hover:text-iso-burgundy'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="active-shade-rule"
                        transition={{ duration: 0.45, ease: LUXURY_EASE }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-iso-gold"
                      />
                    )}

                    <span
                      className={`relative h-9 w-9 shrink-0 transition-transform duration-300 ${
                        isSelected
                          ? 'ring-1 ring-iso-burgundy ring-offset-2 ring-offset-iso-ivory'
                          : 'group-hover:scale-105'
                      }`}
                      style={{ backgroundColor: shade.swatchHex }}
                      aria-hidden="true"
                    />

                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span
                        className={`font-display text-[1.45rem] leading-[1.1] transition-all duration-300 sm:text-[1.6rem] ${
                          isSelected ? 'font-normal italic text-iso-burgundy' : 'font-light'
                        }`}
                      >
                        {shade.name}
                      </span>
                      <span className="font-sans text-[0.625rem] tracking-[0.2em] text-iso-burgundy/52 uppercase">
                        {shade.shadeLabel}
                      </span>
                    </span>

                    <span className="shrink-0 font-sans text-xs font-normal tracking-[0.04em] text-iso-burgundy/80">
                      {formatINR(shade.price)}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Shade Minimal Action Block */}
            <div className="mt-8 border-l border-iso-gold pl-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeShade.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  aria-live="polite"
                  className="flex flex-col items-start"
                >
                  <p className="font-display text-xl font-light italic leading-snug text-iso-burgundy">
                    {activeShade.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => addStandardItem(activeShade.id)}
                    className="mt-6 inline-flex h-12 w-full items-center justify-center gap-3 border border-iso-burgundy bg-iso-burgundy px-6 font-sans text-[0.625rem] font-medium tracking-[0.24em] text-iso-ivory uppercase transition-colors duration-300 hover:border-iso-wine hover:bg-iso-wine"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>Add To Bag — {formatINR(activeShade.price)}</span>
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Complete Five-Product Luxury Shopping Edit (with Hover Product <-> Model Swap) */}
      <div
        id="the-collection-edit"
        className="mx-auto mt-24 w-full max-w-[1520px] border-t border-iso-burgundy/15 px-6 pt-20 sm:mt-28 sm:px-10 sm:pt-24 lg:px-14"
      >
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-wine uppercase">
                {ISO_COLLECTION.editEyebrow}
              </span>
            </div>
            <h3 className="font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-light leading-[1.06] text-iso-burgundy">
              {ISO_COLLECTION.editHeading}
            </h3>
          </div>

          <p className="font-sans text-[0.6875rem] font-light tracking-[0.16em] text-iso-burgundy/62 uppercase">
            {ISO_COLLECTION.editIntro}
          </p>
        </div>

        {/* Row 1: Products 01, 02, 03 */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
          {ISO_COLLECTION.shades.slice(0, 3).map((product, idx) => {
            const isHovered = hoveredCardId === product.id;
            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.85, delay: idx * 0.06, ease: LUXURY_EASE }}
                onMouseEnter={() => setHoveredCardId(product.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className="group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(product.id);
                    openShadeInLightbox(product.id, isHovered ? 'model' : 'product');
                  }}
                  aria-label={`View ${product.name} campaign gallery`}
                  className="relative aspect-[3/4] w-full overflow-hidden border border-iso-burgundy/10 bg-iso-burgundy text-left"
                >
                  {/* Default Studio Product Photograph */}
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHovered ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
                    }`}
                  />
                  {/* Hover Reveal: Matching Shade Model Campaign Portrait */}
                  <img
                    src={product.modelImage}
                    alt={product.modelAlt}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHovered ? 'scale-[1.03] opacity-100' : 'scale-100 opacity-0'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 left-4 font-sans text-[0.625rem] tracking-[0.26em] text-iso-ivory/90"
                  >
                    {product.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 bottom-4 font-sans text-[0.5625rem] tracking-[0.24em] text-iso-ivory/90 uppercase"
                  >
                    {isHovered ? 'On Lips' : 'Studio'}
                  </span>
                </button>

                <div className="flex flex-1 flex-col border-b border-iso-burgundy/15 pt-5 pb-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-display text-2xl font-normal leading-tight text-iso-burgundy">
                      {product.name}
                    </h4>
                    <span className="shrink-0 font-sans text-sm font-normal tracking-[0.04em] text-iso-burgundy">
                      {formatINR(product.price)}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-2.5 font-sans text-[0.6875rem] font-light tracking-[0.14em] text-iso-burgundy/65 uppercase">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 border border-iso-burgundy/20"
                      style={{ backgroundColor: product.swatchHex }}
                    />
                    <span>{product.shadeLabel}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => addStandardItem(product.id)}
                    className="mt-5 inline-flex h-11 w-full items-center justify-center border border-iso-burgundy/80 bg-transparent font-sans text-[0.625rem] font-medium tracking-[0.24em] text-iso-burgundy uppercase transition-colors duration-300 hover:border-iso-burgundy hover:bg-iso-burgundy hover:text-iso-ivory"
                  >
                    Add To Bag
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Row 2: Product 04 (Crimson Muse) + Featured 05 (The Custom Edit) */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 lg:mt-16 lg:grid-cols-12 lg:gap-x-10">
          {(() => {
            const crimson = ISO_COLLECTION.shades[3];
            const isHovered = hoveredCardId === crimson.id;
            return (
              <motion.article
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.85, ease: LUXURY_EASE }}
                onMouseEnter={() => setHoveredCardId(crimson.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className="group flex flex-col lg:col-span-4"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(crimson.id);
                    openShadeInLightbox(crimson.id, isHovered ? 'model' : 'product');
                  }}
                  aria-label={`View ${crimson.name} campaign gallery`}
                  className="relative aspect-[3/4] w-full overflow-hidden border border-iso-burgundy/10 bg-iso-burgundy text-left"
                >
                  <img
                    src={crimson.image}
                    alt={crimson.alt}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHovered ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
                    }`}
                  />
                  <img
                    src={crimson.modelImage}
                    alt={crimson.modelAlt}
                    loading="lazy"
                    decoding="async"
                    className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHovered ? 'scale-[1.03] opacity-100' : 'scale-100 opacity-0'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 left-4 font-sans text-[0.625rem] tracking-[0.26em] text-iso-ivory/90"
                  >
                    {crimson.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 bottom-4 font-sans text-[0.5625rem] tracking-[0.24em] text-iso-ivory/90 uppercase"
                  >
                    {isHovered ? 'On Lips' : 'Studio'}
                  </span>
                </button>

                <div className="flex flex-1 flex-col border-b border-iso-burgundy/15 pt-5 pb-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="font-display text-2xl font-normal leading-tight text-iso-burgundy">
                      {crimson.name}
                    </h4>
                    <span className="shrink-0 font-sans text-sm font-normal tracking-[0.04em] text-iso-burgundy">
                      {formatINR(crimson.price)}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-2.5 font-sans text-[0.6875rem] font-light tracking-[0.14em] text-iso-burgundy/65 uppercase">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 border border-iso-burgundy/20"
                      style={{ backgroundColor: crimson.swatchHex }}
                    />
                    <span>{crimson.shadeLabel}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => addStandardItem(crimson.id)}
                    className="mt-5 inline-flex h-11 w-full items-center justify-center border border-iso-burgundy/80 bg-transparent font-sans text-[0.625rem] font-medium tracking-[0.24em] text-iso-burgundy uppercase transition-colors duration-300 hover:border-iso-burgundy hover:bg-iso-burgundy hover:text-iso-ivory"
                  >
                    Add To Bag
                  </button>
                </div>
              </motion.article>
            );
          })()}

          {/* 05. The Custom Edit — Bespoke Atelier Panel */}
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.95, delay: 0.08, ease: LUXURY_EASE }}
            className="relative grid grid-cols-1 overflow-hidden border border-iso-gold/30 bg-iso-burgundy text-iso-ivory sm:grid-cols-12 lg:col-span-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_26%_52%,rgba(116,45,66,0.48)_0%,rgba(44,16,27,0)_64%)]"
            />

            <div className="relative flex min-h-[20rem] items-center justify-center px-8 py-12 sm:col-span-5 sm:py-10">
              <span
                aria-hidden="true"
                className="absolute top-5 left-5 font-sans text-[0.625rem] tracking-[0.26em] text-iso-gold/90"
              >
                {customEdit.index}
              </span>
              <MagneticTiltFrame maxTilt={3.5} className="w-[120px] sm:w-[138px] xl:w-[152px]">
                <LiveLipstickPreview
                  hex={customEdit.defaultHex}
                  alt={customEdit.alt}
                />
              </MagneticTiltFrame>
            </div>

            <div className="relative z-10 flex flex-col justify-between border-t border-iso-ivory/10 px-7 py-9 sm:col-span-7 sm:border-t-0 sm:border-l sm:px-10 sm:py-12">
              <div>
                <div className="mb-4 flex items-center gap-3 font-sans text-[0.625rem] font-normal tracking-[0.28em] text-iso-gold uppercase">
                  <span aria-hidden="true" className="h-px w-6 bg-iso-gold/80" />
                  <span>Bespoke Edition</span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h4 className="font-display text-3xl font-light leading-[1.08] text-iso-ivory sm:text-4xl">
                    {customEdit.name}
                  </h4>
                  <span className="font-sans text-base font-normal tracking-[0.04em] text-iso-gold">
                    {formatINR(customEdit.price)}
                  </span>
                </div>

                <p className="mt-2 font-sans text-[0.6875rem] font-normal tracking-[0.2em] text-iso-rose uppercase">
                  {customEdit.shadeLabel}
                </p>

                <div className="mt-8 flex items-center gap-2" aria-hidden="true">
                  {['#8E444D', '#6C182D', '#966858', '#9E1624', '#5B2340', '#C47D83'].map(
                    (hex) => (
                      <span
                        key={hex}
                        className="h-5 w-5 border border-iso-ivory/25"
                        style={{ backgroundColor: hex }}
                      />
                    ),
                  )}
                </div>
              </div>

              <div className="mt-10">
                <button
                  type="button"
                  onClick={openCustomModal}
                  className="group inline-flex h-12 w-full items-center justify-center gap-3 border border-iso-gold/80 bg-transparent px-7 font-sans text-[0.6875rem] font-medium tracking-[0.24em] text-iso-ivory uppercase transition-colors duration-300 hover:bg-iso-gold hover:text-iso-burgundy sm:w-auto"
                >
                  <span>Customise Shade</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={1.35}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Full-screen lightbox for Collection portraits & studio products */}
      <CampaignLightbox
        slides={lightboxSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </section>
  );
}
