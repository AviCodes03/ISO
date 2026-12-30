import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Expand, Pipette, ShoppingBag } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import {
  ISO_COLLECTION,
  ISO_CUSTOM_SWATCHES,
  ISO_PRODUCTS,
  formatINR,
  normalizeHex,
} from '@/data/collection';
import {
  ISO_PRODUCT_DETAILS,
  getProductDetailBySlug,
} from '@/data/productDetails';
import { useCart } from '@/hooks/useCart';
import { LiveLipstickPreview } from '@/components/LiveLipstickPreview';
import { CampaignLightbox, type LightboxSlide } from '@/components/CampaignLightbox';

/**
 * Reusable luxury product detail page driving all five routes:
 *   /product/signature-burgundy
 *   /product/velvet-rose
 *   /product/nude-poetry
 *   /product/crimson-muse
 *   /product/custom-edit
 */
export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const detail = getProductDetailBySlug(slug);

  const product = useMemo(
    () =>
      detail ? ISO_PRODUCTS.find((entry) => entry.id === detail.productId) : undefined,
    [detail],
  );

  const { addStandardItem, addCustomItem, openCustomModal } = useCart();

  // Gallery active index (for The Custom Edit, index -1 renders the live bespoke lipstick preview)
  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Embedded Custom Shade Studio state (for /product/custom-edit)
  const [selectedHex, setSelectedHex] = useState<string>(
    ISO_COLLECTION.customEdit.defaultHex,
  );
  const [selectedSwatchName, setSelectedSwatchName] = useState<string>('Cherry Wine');
  const [customName, setCustomName] = useState<string>('');

  // Reset gallery state whenever navigating between sibling product routes
  useEffect(() => {
    setActiveMediaIndex(detail?.isCustom ? -1 : 0);
    setLightboxIndex(null);
  }, [detail?.slug, detail?.isCustom]);

  // Update document title for SEO / browser tab polish
  useEffect(() => {
    if (product) {
      document.title = `${product.name} — ISO`;
    }
    return () => {
      document.title = 'ISO — Colour That Speaks.';
    };
  }, [product]);

  // Build lightbox slides for "The Shade In Real Life" campaign gallery
  const realLifeSlides = useMemo<LightboxSlide[]>(() => {
    if (!detail || !product) {
      return [];
    }
    return detail.realLife.frames.map((frame, i) => ({
      id: `${detail.slug}-frame-${i}`,
      image: frame.src,
      alt: frame.alt,
      eyebrow: `${detail.isCustom ? 'BESPOKE' : `NO. ${detail.index}`} · ${frame.eyebrow}`,
      title: product.name,
      caption: frame.caption,
    }));
  }, [detail, product]);

  // Graceful redirect if an invalid product slug is visited directly
  if (!detail || !product) {
    return <Navigate to="/#the-collection-edit" replace />;
  }

  const isCustom = Boolean(product.isCustom);
  const standardSwatchHex = !product.isCustom ? product.swatchHex : selectedHex;
  const resolvedCustomName = customName.trim() || selectedSwatchName;

  const handleSelectSwatch = (name: string, hex: string) => {
    const normalized = normalizeHex(hex) ?? ISO_COLLECTION.customEdit.defaultHex;
    setSelectedHex(normalized);
    setSelectedSwatchName(name);
    setCustomName('');
    setActiveMediaIndex(-1);
  };

  const handlePickerChange = (rawHex: string) => {
    const normalized = normalizeHex(rawHex);
    if (!normalized) {
      return;
    }
    setSelectedHex(normalized);
    const matched = ISO_CUSTOM_SWATCHES.find(
      (sw) => sw.hex.toUpperCase() === normalized,
    );
    setSelectedSwatchName(matched ? matched.name : 'Custom Shade');
    setActiveMediaIndex(-1);
  };

  const handlePrimaryAdd = () => {
    if (product.isCustom) {
      addCustomItem(selectedHex, resolvedCustomName, true);
    } else {
      addStandardItem(product.id, true);
    }
  };

  const otherEditions = ISO_PRODUCT_DETAILS.filter((entry) => entry.slug !== detail.slug);
  const activeGalleryImage =
    activeMediaIndex >= 0 ? detail.gallery[activeMediaIndex] : undefined;

  return (
    <main id="main-content" className="w-full overflow-x-clip bg-iso-ivory text-iso-burgundy">
      {/* SECTION 1 — PRODUCT INTRODUCTION (Warm Ivory) */}
      <section
        aria-labelledby="product-detail-heading"
        className="mx-auto w-full max-w-[1520px] px-6 pt-28 pb-20 sm:px-10 sm:pt-32 sm:pb-24 lg:px-14 lg:pt-36 lg:pb-28"
      >
        {/* Minimal Breadcrumb Row */}
        <div className="mb-10 flex items-center justify-between gap-4 border-b border-iso-burgundy/12 pb-5">
          <Link
            to="/#the-collection-edit"
            className="group inline-flex items-center gap-2.5 font-sans text-[0.625rem] font-medium tracking-[0.26em] text-iso-burgundy/70 uppercase transition-colors duration-300 hover:text-iso-wine"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 text-iso-gold transition-transform duration-300 group-hover:-translate-x-1"
              strokeWidth={1.35}
              aria-hidden="true"
            />
            <span>Six Signature Shades</span>
          </Link>

          <span className="font-sans text-[0.625rem] font-normal tracking-[0.28em] text-iso-wine uppercase">
            {isCustom ? 'Bespoke Edition' : `Shade ${detail.index} / 06`}
          </span>
        </div>

        {/* Asymmetric Editorial Introduction */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14 xl:gap-20">
          {/* LEFT: Large Product Photography Gallery */}
          <div className="flex flex-col lg:col-span-6 xl:col-span-7">
            <div className="relative aspect-[3/4] w-full overflow-hidden border border-iso-burgundy/10 bg-iso-burgundy sm:aspect-[4/4.2] lg:aspect-[4/4.6]">
              <AnimatePresence mode="wait">
                {activeMediaIndex === -1 && isCustom ? (
                  <motion.div
                    key="custom-live-stage"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.01 }}
                    transition={{ duration: 0.5, ease: LUXURY_EASE }}
                    className="relative flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(ellipse_at_50%_46%,rgba(116,45,66,0.52)_0%,rgba(44,16,27,1)_72%)] px-8 py-14 text-iso-ivory"
                  >
                    <span className="mb-7 font-sans text-[0.625rem] tracking-[0.3em] text-iso-gold/90 uppercase">
                      Live Bespoke Preview
                    </span>
                    <div className="w-[152px] sm:w-[176px] lg:w-[186px]">
                      <LiveLipstickPreview
                        hex={selectedHex}
                        alt={`ISO The Custom Edit live lipstick preview in ${resolvedCustomName} (${selectedHex})`}
                      />
                    </div>
                    <div className="mt-8 flex flex-col items-center text-center">
                      <span className="font-display text-2xl font-light italic text-iso-ivory sm:text-[1.75rem]">
                        {resolvedCustomName}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.14em] text-iso-ivory/75 uppercase">
                        <span
                          aria-hidden="true"
                          className="h-2.5 w-2.5 border border-iso-ivory/35"
                          style={{ backgroundColor: selectedHex }}
                        />
                        {selectedHex}
                      </span>
                    </div>
                  </motion.div>
                ) : activeGalleryImage ? (
                  <motion.img
                    key={activeGalleryImage.src}
                    src={activeGalleryImage.src}
                    alt={activeGalleryImage.alt}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.55, ease: LUXURY_EASE }}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: activeGalleryImage.objectPosition ?? 'center' }}
                  />
                ) : null}
              </AnimatePresence>
            </div>

            {/* Thumbnail Strip */}
            <div
              role="tablist"
              aria-label={`${product.name} image gallery`}
              className="mt-4 grid grid-cols-4 gap-3 sm:gap-4"
            >
              {isCustom && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeMediaIndex === -1}
                  onClick={() => setActiveMediaIndex(-1)}
                  className={`group relative flex flex-col overflow-hidden border text-left transition-colors duration-300 ${
                    activeMediaIndex === -1
                      ? 'border-iso-gold'
                      : 'border-iso-burgundy/15 opacity-75 hover:opacity-100'
                  }`}
                >
                  <div className="flex aspect-[3/4] w-full items-center justify-center bg-iso-burgundy p-2">
                    <LiveLipstickPreview
                      hex={selectedHex}
                      alt="Live shade preview thumbnail"
                      showShadow={false}
                      className="h-full w-auto"
                    />
                  </div>
                  <span className="w-full bg-iso-ivory px-2 py-1.5 font-sans text-[0.5625rem] tracking-[0.2em] text-iso-burgundy uppercase">
                    Live
                  </span>
                </button>
              )}

              {detail.gallery.map((media, idx) => {
                const isSelected = activeMediaIndex === idx;
                return (
                  <button
                    key={media.src}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveMediaIndex(idx)}
                    className={`group relative flex flex-col overflow-hidden border text-left transition-colors duration-300 ${
                      isSelected
                        ? 'border-iso-gold'
                        : 'border-iso-burgundy/15 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-iso-burgundy">
                      <img
                        src={media.src}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        style={{ objectPosition: media.objectPosition ?? 'center' }}
                      />
                    </div>
                    <span className="w-full bg-iso-ivory px-2 py-1.5 font-sans text-[0.5625rem] tracking-[0.2em] text-iso-burgundy uppercase">
                      {media.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT: Editorial Product Information & Shopping Action */}
          <div className="flex flex-col lg:col-span-6 lg:pt-2 xl:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: LUXURY_EASE }}
            >
              <div className="mb-4 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
                <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-wine uppercase">
                  {detail.campaignEyebrow}
                </span>
              </div>

              <h1
                id="product-detail-heading"
                className="font-display text-[clamp(2.8rem,5vw,4.5rem)] font-light leading-[1.02] tracking-[-0.015em] text-iso-burgundy"
              >
                {product.name}
              </h1>

              {/* Shade readout + exact INR price */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-iso-burgundy/15 pb-6">
                <div className="flex items-center gap-3 font-sans text-xs font-light tracking-[0.18em] text-iso-burgundy/75 uppercase">
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0 border border-iso-burgundy/25"
                    style={{ backgroundColor: standardSwatchHex }}
                  />
                  <span>
                    {isCustom ? resolvedCustomName : product.shadeLabel}
                  </span>
                  <span className="font-mono text-[0.6875rem] text-iso-wine">
                    {standardSwatchHex}
                  </span>
                </div>

                <span className="font-display text-3xl font-normal text-iso-burgundy">
                  {formatINR(product.price)}
                </span>
              </div>

              <p className="mt-7 font-display text-2xl font-light italic leading-[1.3] text-iso-wine">
                {detail.tagline}
              </p>

              <p className="mt-4 max-w-[34rem] font-sans text-[0.9375rem] font-light leading-[1.82] text-iso-burgundy/78">
                {detail.editorialStory}
              </p>

              {/* Inline Custom Shade Studio ONLY for The Custom Edit */}
              {isCustom && (
                <div className="mt-8 border-y border-iso-burgundy/15 py-6">
                  <div className="mb-4 flex items-center justify-between gap-4">
                    <span className="font-sans text-[0.625rem] font-medium tracking-[0.28em] text-iso-burgundy/70 uppercase">
                      Compose Your Shade
                    </span>
                    <button
                      type="button"
                      onClick={openCustomModal}
                      className="font-sans text-[0.625rem] tracking-[0.22em] text-iso-wine uppercase underline underline-offset-4 transition-colors hover:text-iso-gold"
                    >
                      Open Full Studio
                    </button>
                  </div>

                  {/* Native Colour Picker + Optional Label */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex items-center gap-3.5">
                      <label
                        htmlFor="detail-custom-picker"
                        className="relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-iso-burgundy/30 transition-colors hover:border-iso-gold"
                        style={{ backgroundColor: selectedHex }}
                        title="Pick any custom lipstick colour"
                      >
                        <input
                          id="detail-custom-picker"
                          type="color"
                          value={selectedHex}
                          onChange={(event) => handlePickerChange(event.target.value)}
                          aria-label="Pick any custom lipstick colour"
                          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                        />
                        <Pipette
                          className="h-4 w-4 text-iso-ivory drop-shadow-[0_1px_3px_rgba(0,0,0,0.75)]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </label>

                      <div className="flex flex-col">
                        <span className="font-sans text-[0.5625rem] tracking-[0.22em] text-iso-burgundy/55 uppercase">
                          Selected Shade
                        </span>
                        <span className="font-display text-xl italic text-iso-burgundy">
                          {resolvedCustomName}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 sm:w-[12rem]">
                      <label
                        htmlFor="detail-custom-label"
                        className="font-sans text-[0.5625rem] font-medium tracking-[0.22em] text-iso-burgundy/55 uppercase"
                      >
                        Label (Optional)
                      </label>
                      <input
                        id="detail-custom-label"
                        type="text"
                        maxLength={48}
                        value={customName}
                        onChange={(event) => setCustomName(event.target.value)}
                        placeholder={selectedSwatchName}
                        className="w-full border-b border-iso-burgundy/25 bg-transparent pb-1 font-sans text-xs text-iso-burgundy placeholder:text-iso-burgundy/40 focus:border-iso-gold focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* 12 Curated Swatches */}
                  <div
                    role="radiogroup"
                    aria-label="Curated custom lipstick shades"
                    className="mt-5 grid grid-cols-4 gap-x-2.5 gap-y-3 sm:grid-cols-6"
                  >
                    {ISO_CUSTOM_SWATCHES.map((swatch) => {
                      const isActive =
                        selectedHex.toUpperCase() === swatch.hex.toUpperCase();
                      return (
                        <button
                          key={swatch.name}
                          type="button"
                          role="radio"
                          aria-checked={isActive}
                          title={`${swatch.name} (${swatch.hex})`}
                          onClick={() => handleSelectSwatch(swatch.name, swatch.hex)}
                          className="group flex flex-col items-start gap-1.5 text-left"
                        >
                          <span
                            aria-hidden="true"
                            className={`h-7 w-full transition-all duration-300 ${
                              isActive
                                ? 'ring-1 ring-iso-burgundy ring-offset-2 ring-offset-iso-ivory'
                                : 'opacity-90 group-hover:opacity-100'
                            }`}
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span className="line-clamp-1 font-sans text-[0.5625rem] text-iso-burgundy/70">
                            {swatch.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Primary Add To Bag Action */}
              <div className="mt-8">
                <button
                  type="button"
                  onClick={handlePrimaryAdd}
                  className="inline-flex h-13 w-full items-center justify-center gap-3 border border-iso-burgundy bg-iso-burgundy px-7 font-sans text-[0.6875rem] font-medium tracking-[0.26em] text-iso-ivory uppercase transition-colors duration-300 hover:border-iso-wine hover:bg-iso-wine focus-visible:outline-iso-gold"
                >
                  <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.35} aria-hidden="true" />
                  <span>
                    {isCustom ? 'Add Custom Shade To Bag' : 'Add To Bag'} —{' '}
                    {formatINR(product.price)}
                  </span>
                </button>
              </div>

              {/* Minimal Editorial Specification Ledger */}
              <dl className="mt-9 flex flex-col border-t border-iso-burgundy/15">
                <div className="flex flex-col gap-1 border-b border-iso-burgundy/12 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="font-sans text-[0.625rem] font-medium tracking-[0.24em] text-iso-burgundy/55 uppercase">
                    Finish
                  </dt>
                  <dd className="font-sans text-xs font-light text-iso-burgundy/85 sm:text-right">
                    {detail.finishNote}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 border-b border-iso-burgundy/12 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <dt className="font-sans text-[0.625rem] font-medium tracking-[0.24em] text-iso-burgundy/55 uppercase">
                    Packaging
                  </dt>
                  <dd className="font-sans text-xs font-light text-iso-burgundy/85 sm:text-right">
                    {detail.packagingNote}
                  </dd>
                </div>
              </dl>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — FORMULA & INGREDIENTS (Deep Burgundy Editorial Band) */}
      <section
        aria-labelledby="formula-heading"
        className="relative w-full bg-iso-burgundy py-20 text-iso-ivory sm:py-28 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-iso-gold/30"
        />

        <div className="mx-auto grid w-full max-w-[1520px] grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-14">
          {/* Macro Lipstick Texture Photograph */}
          <motion.figure
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: LUXURY_EASE }}
            className="group relative overflow-hidden border border-iso-ivory/10 bg-[#1B070F] lg:col-span-6"
          >
            <img
              src={detail.formula.textureImage}
              alt={detail.formula.textureAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          </motion.figure>

          {/* Formula Highlights & Ingredients */}
          <div className="flex flex-col lg:col-span-6">
            <div className="mb-4 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-gold uppercase">
                Formula &amp; Ingredients
              </span>
            </div>

            <h2
              id="formula-heading"
              className="font-display text-[clamp(2.25rem,4vw,3.4rem)] font-light leading-[1.06] text-iso-ivory"
            >
              {detail.formula.heading}
            </h2>

            <p className="mt-4 max-w-[36rem] font-sans text-sm font-light leading-[1.82] text-iso-ivory/75">
              {detail.formula.intro}
            </p>

            {/* Three Formula Highlights */}
            <div className="mt-9 flex flex-col border-t border-iso-ivory/15">
              {detail.formula.highlights.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-12 items-baseline gap-4 border-b border-iso-ivory/12 py-4"
                >
                  <span className="col-span-2 font-sans text-[0.625rem] tracking-[0.26em] text-iso-gold">
                    {item.index}
                  </span>
                  <div className="col-span-10 flex flex-col gap-1">
                    <h3 className="font-display text-xl font-normal text-iso-ivory">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs font-light leading-[1.7] text-iso-ivory/68">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Ingredients (Clearly Marked Illustrative Placeholder) */}
            <div className="mt-9">
              <h3 className="font-sans text-[0.6875rem] font-medium tracking-[0.28em] text-iso-gold uppercase">
                Ingredients
              </h3>
              <ul className="mt-3 flex flex-col gap-2 font-sans text-xs font-light leading-[1.7] text-iso-ivory/78">
                {detail.formula.illustrativeInciPlaceholder.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-iso-gold/80"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-l border-iso-gold/70 pl-4 font-sans text-[0.6875rem] font-light leading-[1.65] text-iso-ivory/58 italic">
                {detail.formula.placeholderNotice}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — THE SHADE IN REAL LIFE (Warm Ivory Editorial Campaign Spread) */}
      <section
        aria-labelledby="real-life-heading"
        className="w-full bg-iso-ivory py-20 text-iso-burgundy sm:py-28 lg:py-32"
      >
        <div className="mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14">
          <div className="mb-14 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
                <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-wine uppercase">
                  {detail.realLife.eyebrow}
                </span>
              </div>
              <h2
                id="real-life-heading"
                className="font-display text-[clamp(2.3rem,4.4vw,3.8rem)] font-light leading-[1.06] text-iso-burgundy"
              >
                {detail.realLife.heading}
              </h2>
            </div>

            <p className="max-w-[28rem] font-sans text-xs font-light leading-[1.82] tracking-[0.06em] text-iso-burgundy/70">
              {detail.realLife.lead}
            </p>
          </div>

          {/* Dynamic 2-frame or 3-frame editorial spread (no empty gaps, zero duplicate faces) */}
          {detail.realLife.frames.length === 2 ? (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start lg:gap-12">
              {detail.realLife.frames.map((frame, idx) => (
                <motion.figure
                  key={frame.src + idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, delay: idx * 0.1, ease: LUXURY_EASE }}
                  className={`group flex flex-col ${
                    idx === 0 ? 'md:col-span-6' : 'md:col-span-6 md:mt-16'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${frame.eyebrow} full-screen`}
                    className="relative block w-full overflow-hidden border border-iso-burgundy/10 bg-iso-burgundy text-left"
                  >
                    <img
                      src={frame.src}
                      alt={frame.alt}
                      loading="lazy"
                      decoding="async"
                      className={`w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${frame.aspectClass}`}
                      style={{ objectPosition: frame.objectPosition ?? 'center' }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center border border-iso-ivory/35 bg-iso-burgundy/45 text-iso-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <Expand className="h-3.5 w-3.5" strokeWidth={1.35} />
                    </span>
                  </button>
                  <figcaption className="mt-4 border-t border-iso-gold/30 pt-3">
                    <span className="font-sans text-[0.5625rem] font-medium tracking-[0.26em] text-iso-wine uppercase">
                      {frame.eyebrow}
                    </span>
                    <p className="mt-1 font-sans text-xs font-light leading-[1.65] text-iso-burgundy/72">
                      {frame.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
              {detail.realLife.frames.map((frame, idx) => (
                <motion.figure
                  key={frame.src + idx}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, delay: idx * 0.08, ease: LUXURY_EASE }}
                  className={`group flex flex-col ${
                    idx === 0
                      ? 'lg:col-span-5'
                      : idx === 1
                        ? 'lg:col-span-4 lg:mt-14'
                        : 'lg:col-span-3 lg:mt-28'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${frame.eyebrow} full-screen`}
                    className="relative block w-full overflow-hidden border border-iso-burgundy/10 bg-iso-burgundy text-left"
                  >
                    <img
                      src={frame.src}
                      alt={frame.alt}
                      loading="lazy"
                      decoding="async"
                      className={`w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${frame.aspectClass}`}
                      style={{ objectPosition: frame.objectPosition ?? 'center' }}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 bottom-4 inline-flex h-8 w-8 items-center justify-center border border-iso-ivory/35 bg-iso-burgundy/45 text-iso-ivory opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                    >
                      <Expand className="h-3.5 w-3.5" strokeWidth={1.35} />
                    </span>
                  </button>
                  <figcaption className="mt-4 border-t border-iso-gold/30 pt-3">
                    <span className="font-sans text-[0.5625rem] font-medium tracking-[0.26em] text-iso-wine uppercase">
                      {frame.eyebrow}
                    </span>
                    <p className="mt-1 font-sans text-xs font-light leading-[1.65] text-iso-burgundy/72">
                      {frame.caption}
                    </p>
                  </figcaption>
                </motion.figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 4 — EXPLORE THE OTHER EDITIONS */}
      <section
        aria-labelledby="other-editions-heading"
        className="border-t border-iso-burgundy/12 bg-iso-burgundy py-20 text-iso-ivory sm:py-24"
      >
        <div className="mx-auto w-full max-w-[1520px] px-6 sm:px-10 lg:px-14">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-gold uppercase">
                Continue Exploring
              </span>
              <h2
                id="other-editions-heading"
                className="mt-2 font-display text-3xl font-light text-iso-ivory sm:text-4xl"
              >
                Other Editions.
              </h2>
            </div>

            <Link
              to="/#the-collection-edit"
              className="group inline-flex items-center gap-2 font-sans text-[0.625rem] tracking-[0.26em] text-iso-ivory/80 uppercase transition-colors hover:text-iso-gold"
            >
              <span>View Catalogue</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-iso-gold transition-transform group-hover:translate-x-1"
                strokeWidth={1.35}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
            {otherEditions.map((entry) => {
              const sibProduct = ISO_PRODUCTS.find((p) => p.id === entry.productId);
              if (!sibProduct) {
                return null;
              }
              return (
                <Link
                  key={entry.slug}
                  to={entry.route}
                  className="group flex flex-col"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-iso-ivory/10 bg-[#1B070F]">
                    <img
                      src={entry.hoverPortrait}
                      alt={entry.hoverPortraitAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 left-3 font-sans text-[0.5625rem] tracking-[0.26em] text-iso-ivory/90"
                    >
                      {entry.index}
                    </span>
                  </div>
                  <div className="mt-3 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                    <span className="font-display text-lg font-light text-iso-ivory transition-colors group-hover:text-iso-gold sm:text-xl">
                      {sibProduct.name}
                    </span>
                    <span className="font-sans text-xs text-iso-ivory/70">
                      {formatINR(sibProduct.price)}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-screen Lightbox for campaign frames */}
      <CampaignLightbox
        slides={realLifeSlides}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </main>
  );
}
