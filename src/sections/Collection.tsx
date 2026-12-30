import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_COLLECTION, formatINR } from '@/data/collection';
import { getProductDetailByProductId } from '@/data/productDetails';
import { useCart } from '@/hooks/useCart';
import { LiveLipstickPreview } from '@/components/LiveLipstickPreview';
import { HERO_LIPSTICK_METRICS } from '@/components/HeroLipstickLayers';
import { MagneticTiltFrame } from '@/components/MagneticTiltFrame';

/**
 * THE COLLECTION
 * Part 1: Full-bleed campaign poster featuring the transparent Signature Burgundy lipstick
 *         floating on the left side of the Hero campaign model photograph.
 * Part 2: Complete Five Editions shopping edit with original shade-matched model hover reveals,
 *         mobile tap-to-toggle previews, and dedicated product detail page links.
 */
export function Collection() {
  const { addStandardItem, openCustomModal } = useCart();
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [toggledCardIds, setToggledCardIds] = useState<Record<string, boolean>>({});

  const signatureShade = ISO_COLLECTION.shades[0];
  const { customEdit } = ISO_COLLECTION;
  const customDetail = getProductDetailByProductId(customEdit.id);

  const toggleMobilePreview = (id: string) => {
    setToggledCardIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="the-collection"
      aria-labelledby="collection-heading"
      className="relative w-full overflow-x-clip bg-iso-ivory text-iso-burgundy"
    >
      {/* Part 1: Full-Screen Luxury Advertising Campaign — Signature Burgundy */}
      <div className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#1A070F] text-iso-ivory lg:justify-center">
        {/* Full-bleed campaign model photograph (exact Hero campaign poster) */}
        <motion.img
          src="/images/iso-campaign-poster.webp"
          alt="ISO Signature Burgundy campaign portrait"
          initial={{ opacity: 0.72, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.35, ease: LUXURY_EASE }}
          loading="eager"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[56%_14%] will-change-transform lg:object-[70%_20%]"
        />

        {/* Subtle directional dark burgundy vignette — keeps the model unobstructed */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(22,6,12,0.14)_0%,rgba(22,6,12,0.06)_36%,rgba(20,5,11,0.74)_66%,rgba(16,4,9,0.94)_100%)] lg:bg-[linear-gradient(90deg,rgba(18,4,10,0.82)_0%,rgba(20,5,11,0.54)_26%,rgba(20,5,11,0.12)_48%,rgba(20,5,11,0)_66%)]"
        />

        {/* Subtle top hairline gold accent separating from previous burgundy section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-iso-gold/25"
        />

        {/* Left-anchored campaign lockup: transparent Signature Burgundy lipstick + product details */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1520px] px-6 pb-10 pt-[42svh] sm:px-10 sm:pb-14 lg:px-16 lg:py-16 xl:px-24">
          <div className="flex flex-row items-end gap-6 sm:flex-col sm:items-start sm:gap-0">
            {/* Transparent Layered Signature Burgundy Lipstick (no card, no background panel) */}
            <motion.div
              initial={{ opacity: 0, x: -34, scale: 0.92 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.1, delay: 0.14, ease: LUXURY_EASE }}
              className="group relative shrink-0 sm:ml-4"
            >
              <div
                role="img"
                aria-label="ISO Signature Burgundy lacquered lipstick with brushed antique-gold collar and deep wine bullet"
                style={{ aspectRatio: HERO_LIPSTICK_METRICS.aspectRatio }}
                className="relative h-[clamp(185px,29svh,250px)] w-auto select-none transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:-translate-y-1.5 group-hover:scale-[1.03] sm:h-[clamp(260px,46svh,440px)]"
              >
                {/* Soft ambient studio shadow grounding the product inside the campaign frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[2.5%] left-1/2 h-[6%] w-[94%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(8,2,5,0.68)_0%,rgba(8,2,5,0)_74%)] blur-[6px]"
                />

                {/* Bullet layer (clipped behind brushed antique-gold collar) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[62.5%] overflow-hidden"
                >
                  <img
                    src="/images/iso-lipstick-bullet.png"
                    alt=""
                    draggable={false}
                    className="block h-[70.756%] w-full object-fill"
                  />
                </div>

                {/* Lacquered deep burgundy base + brushed antique-gold collar */}
                <img
                  src="/images/iso-lipstick-base.png"
                  alt=""
                  draggable={false}
                  className="pointer-events-none absolute top-[29.2%] left-0 z-20 block h-[70.8%] w-full object-fill drop-shadow-[0_24px_38px_rgba(10,2,6,0.62)]"
                />
              </div>
            </motion.div>

            {/* Product Details Directly Below Lipstick (staggered reveal) */}
            <div className="flex flex-col items-start pb-1 sm:mt-7 sm:pb-0 lg:mt-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: 0.26, ease: LUXURY_EASE }}
                className="mb-2 flex items-center gap-3 sm:mb-2.5"
              >
                <span aria-hidden="true" className="h-px w-6 bg-iso-gold sm:w-8" />
                <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-gold uppercase">
                  Signature No. {signatureShade.index}
                </span>
              </motion.div>

              <motion.h2
                id="collection-heading"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.9, delay: 0.34, ease: LUXURY_EASE }}
                className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.04] tracking-[-0.01em] text-iso-ivory"
              >
                {signatureShade.name}
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: 0.42, ease: LUXURY_EASE }}
                className="mt-1.5 font-sans text-[0.6875rem] font-light tracking-[0.2em] text-iso-ivory/75 uppercase"
              >
                {signatureShade.shadeLabel}
              </motion.p>

              <motion.span
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: 0.48, ease: LUXURY_EASE }}
                className="mt-2.5 font-sans text-sm font-normal tracking-[0.08em] text-iso-gold sm:mt-3"
              >
                {formatINR(signatureShade.price)}
              </motion.span>

              <motion.a
                href="#the-collection-edit"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: 0.56, ease: LUXURY_EASE }}
                className="group/cta relative mt-5 inline-flex items-center gap-3 pb-1.5 font-sans text-[0.625rem] font-medium tracking-[0.28em] text-iso-ivory uppercase transition-colors duration-300 hover:text-iso-gold sm:mt-6"
              >
                <span>Discover The Shade</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-iso-gold transition-transform duration-300 group-hover/cta:translate-x-1"
                  strokeWidth={1.35}
                  aria-hidden="true"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px bg-iso-gold/60 transition-colors duration-300 group-hover/cta:bg-iso-gold"
                />
              </motion.a>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Refined 2x3 Editorial Lipstick Catalogue (6 Ready-Made Shades + Separate Custom Edit) */}
      <div
        id="the-collection-edit"
        className="mx-auto w-full max-w-[1160px] px-6 py-24 sm:px-10 sm:py-28 lg:px-12 lg:py-36"
      >
        <div className="mb-16 flex flex-col items-start justify-between gap-5 border-b border-iso-burgundy/12 pb-8 sm:mb-20 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-wine uppercase">
                {ISO_COLLECTION.editEyebrow}
              </span>
            </div>
            <h3 className="font-display text-[clamp(2.25rem,4vw,3.4rem)] font-light tracking-[0.04em] leading-[1.06] text-iso-burgundy">
              {ISO_COLLECTION.editHeading}
            </h3>
          </div>

          <p className="max-w-[22rem] font-sans text-[0.6875rem] font-light leading-[1.7] tracking-[0.14em] text-iso-burgundy/62 uppercase sm:text-right">
            {ISO_COLLECTION.editIntro}
          </p>
        </div>

        {/* Balanced 2 columns x 3 rows grid on desktop — medium-sized product photography */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 sm:grid-cols-2 lg:gap-x-20 lg:gap-y-20">
          {ISO_COLLECTION.shades.map((product, idx) => {
            const detail = getProductDetailByProductId(product.id);
            const isModelShown = hoveredCardId === product.id || Boolean(toggledCardIds[product.id]);
            const modelSrc = detail?.hoverPortrait ?? product.modelImage;
            const modelAlt = detail?.hoverPortraitAlt ?? product.modelAlt;
            const productRoute = detail?.route ?? `/product/${product.id}`;

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.85, delay: (idx % 2) * 0.08, ease: LUXURY_EASE }}
                onMouseEnter={() => setHoveredCardId(product.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className="group mx-auto flex w-full max-w-[380px] flex-col"
              >
                {/* Medium-sized consistent product frame (studio <-> model hover / mobile tap) */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-iso-burgundy">
                  <Link
                    to={productRoute}
                    aria-label={`Discover ${product.name} — ${product.shadeLabel}`}
                    className="relative block h-full w-full"
                  >
                    {/* Default Studio Product Photograph */}
                    <img
                      src={product.image}
                      alt={product.alt}
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                        isModelShown ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
                      }`}
                    />
                    {/* Hover / Tap Reveal: Original Shade-Matched Campaign Portrait */}
                    <img
                      src={modelSrc}
                      alt={modelAlt}
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                        isModelShown ? 'scale-[1.03] opacity-100' : 'scale-100 opacity-0'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3.5 left-3.5 font-sans text-[0.5625rem] tracking-[0.26em] text-iso-ivory/88"
                    >
                      {product.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3.5 bottom-3.5 hidden font-sans text-[0.5625rem] tracking-[0.24em] text-iso-ivory/88 uppercase lg:inline"
                    >
                      {isModelShown ? 'On Lips' : 'Studio'}
                    </span>
                  </Link>

                  {/* Mobile / Touch Accessible Toggle Alternative to Hover */}
                  <button
                    type="button"
                    aria-pressed={Boolean(toggledCardIds[product.id])}
                    aria-label={
                      toggledCardIds[product.id]
                        ? `Show studio lipstick photograph for ${product.name}`
                        : `Show model portrait wearing ${product.name}`
                    }
                    onClick={() => toggleMobilePreview(product.id)}
                    className="absolute right-3 bottom-3 z-10 inline-flex items-center gap-1.5 border border-iso-ivory/35 bg-[#1B070F]/72 px-2.5 py-1.5 font-sans text-[0.5625rem] tracking-[0.2em] text-iso-ivory uppercase backdrop-blur-sm transition-colors hover:border-iso-gold hover:text-iso-gold lg:hidden"
                  >
                    <Eye className="h-3 w-3" strokeWidth={1.35} aria-hidden="true" />
                    <span>{toggledCardIds[product.id] ? 'Studio' : 'On Lips'}</span>
                  </button>
                </div>

                {/* Minimal Editorial Product Details */}
                <div className="flex flex-1 flex-col pt-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <Link
                      to={productRoute}
                      className="font-display text-[1.6rem] font-normal leading-tight text-iso-burgundy transition-colors duration-300 hover:text-iso-wine"
                    >
                      {product.name}
                    </Link>
                    <span className="shrink-0 font-sans text-sm font-normal tracking-[0.04em] text-iso-burgundy">
                      {formatINR(product.price)}
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center gap-2 font-sans text-[0.6875rem] font-light tracking-[0.14em] text-iso-burgundy/62 uppercase">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 border border-iso-burgundy/20"
                      style={{ backgroundColor: product.swatchHex }}
                    />
                    <span>{product.shadeLabel}</span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-iso-burgundy/12 pt-3.5">
                    <Link
                      to={productRoute}
                      className="group/link inline-flex items-center gap-2 font-sans text-[0.625rem] font-medium tracking-[0.24em] text-iso-burgundy uppercase transition-colors duration-300 hover:text-iso-wine"
                    >
                      <span>Discover Product</span>
                      <ArrowRight
                        className="h-3 w-3 text-iso-gold transition-transform duration-300 group-hover/link:translate-x-1"
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                    </Link>

                    <button
                      type="button"
                      onClick={() => addStandardItem(product.id)}
                      className="font-sans text-[0.625rem] font-medium tracking-[0.22em] text-iso-wine uppercase underline-offset-4 transition-colors duration-300 hover:text-iso-burgundy hover:underline"
                    >
                      Add To Bag
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Separate Bespoke Personalised Option — NOT counted as one of the six ready-made shades */}
        <div
          id="custom-edit-section"
          className="mt-24 border-t border-iso-burgundy/15 pt-16 sm:mt-28 sm:pt-20"
        >
          <div className="mb-8 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
            <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-wine uppercase">
              Personalised Commission
            </span>
          </div>

          {(() => {
            const isCustomModelShown =
              hoveredCardId === customEdit.id || Boolean(toggledCardIds[customEdit.id]);
            const customRoute = customDetail?.route ?? '/product/custom-edit';

            return (
              <motion.article
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.9, ease: LUXURY_EASE }}
                onMouseEnter={() => setHoveredCardId(customEdit.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className="relative grid grid-cols-1 overflow-hidden border border-iso-gold/30 bg-iso-burgundy text-iso-ivory sm:grid-cols-12"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_26%_52%,rgba(116,45,66,0.48)_0%,rgba(44,16,27,0)_64%)]"
                />

                <div className="relative flex min-h-[20rem] items-center justify-center overflow-hidden sm:col-span-5 lg:col-span-4">
                  <Link
                    to={customRoute}
                    aria-label="Discover The Custom Edit personalised shade studio"
                    className="relative flex h-full w-full items-center justify-center px-8 py-12"
                  >
                    <div
                      className={`relative z-10 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isCustomModelShown ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
                      }`}
                    >
                      <MagneticTiltFrame maxTilt={3.5} className="w-[110px] sm:w-[126px] lg:w-[134px]">
                        <LiveLipstickPreview
                          hex={customEdit.defaultHex}
                          alt={customEdit.alt}
                        />
                      </MagneticTiltFrame>
                    </div>

                    {customDetail && (
                      <img
                        src={customDetail.hoverPortrait}
                        alt={customDetail.hoverPortraitAlt}
                        loading="lazy"
                        decoding="async"
                        className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                          isCustomModelShown ? 'scale-[1.03] opacity-100' : 'scale-100 opacity-0'
                        }`}
                      />
                    )}

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 left-4 z-20 font-sans text-[0.5625rem] tracking-[0.26em] text-iso-gold/90 uppercase"
                    >
                      {customEdit.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 bottom-4 z-20 hidden font-sans text-[0.5625rem] tracking-[0.24em] text-iso-ivory/90 uppercase lg:inline"
                    >
                      {isCustomModelShown ? 'Campaign' : 'Bespoke'}
                    </span>
                  </Link>

                  <button
                    type="button"
                    aria-pressed={Boolean(toggledCardIds[customEdit.id])}
                    aria-label={
                      toggledCardIds[customEdit.id]
                        ? 'Show bespoke lipstick preview'
                        : 'Show The Custom Edit model portrait'
                    }
                    onClick={() => toggleMobilePreview(customEdit.id)}
                    className="absolute right-3 bottom-3 z-20 inline-flex items-center gap-1.5 border border-iso-ivory/35 bg-[#1B070F]/72 px-2.5 py-1.5 font-sans text-[0.5625rem] tracking-[0.2em] text-iso-ivory uppercase backdrop-blur-sm transition-colors hover:border-iso-gold hover:text-iso-gold lg:hidden"
                  >
                    <Eye className="h-3 w-3" strokeWidth={1.35} aria-hidden="true" />
                    <span>{toggledCardIds[customEdit.id] ? 'Bespoke' : 'Campaign'}</span>
                  </button>
                </div>

                <div className="relative z-10 flex flex-col justify-between border-t border-iso-ivory/10 px-7 py-9 sm:col-span-7 sm:border-t-0 sm:border-l sm:px-10 sm:py-11 lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <Link
                        to={customRoute}
                        className="font-display text-3xl font-light leading-[1.08] text-iso-ivory transition-colors duration-300 hover:text-iso-gold sm:text-4xl"
                      >
                        {customEdit.name}
                      </Link>
                      <span className="font-sans text-base font-normal tracking-[0.04em] text-iso-gold">
                        {formatINR(customEdit.price)}
                      </span>
                    </div>

                    <p className="mt-2 font-sans text-[0.6875rem] font-normal tracking-[0.2em] text-iso-rose uppercase">
                      {customEdit.shadeLabel}
                    </p>

                    <p className="mt-4 max-w-[30rem] font-sans text-xs font-light leading-[1.75] text-iso-ivory/72">
                      Choose from twelve curated pigments or compose any exact colour inside our
                      signature burgundy and brushed antique-gold casing.
                    </p>

                    <div className="mt-6 flex items-center gap-2" aria-hidden="true">
                      {['#8E444D', '#6C182D', '#966858', '#9E1624', '#5B2340', '#734739', '#C47D83'].map(
                        (hex) => (
                          <span
                            key={hex}
                            className="h-4 w-4 border border-iso-ivory/25"
                            style={{ backgroundColor: hex }}
                          />
                        ),
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button
                      type="button"
                      onClick={openCustomModal}
                      className="group/btn inline-flex h-11 w-full items-center justify-center gap-3 border border-iso-gold/80 bg-transparent px-7 font-sans text-[0.625rem] font-medium tracking-[0.24em] text-iso-ivory uppercase transition-colors duration-300 hover:bg-iso-gold hover:text-iso-burgundy sm:w-auto"
                    >
                      <span>Customise Shade</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1"
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                    </button>

                    <Link
                      to={customRoute}
                      className="inline-flex h-11 items-center justify-center px-5 font-sans text-[0.625rem] font-normal tracking-[0.24em] text-iso-ivory/80 uppercase underline-offset-4 transition-colors hover:text-iso-gold hover:underline sm:w-auto"
                    >
                      Discover Product
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
