import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_COLLECTION, formatINR } from '@/data/collection';
import { getProductDetailByProductId } from '@/data/productDetails';
import { useCart } from '@/hooks/useCart';

/**
 * SECTION 04 — THE COLLECTION (Warm Ivory Flagship Storefront)
 * Clean 3x2 desktop grid (2 tablet, 1 mobile) with medium-sized product images,
 * shade-matched model hover/tap reveals, Add To Bag, Discover links, and a discreet
 * text trigger for The Custom Edit.
 */
export function Collection() {
  const { addStandardItem, openCustomModal } = useCart();
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [toggledCardIds, setToggledCardIds] = useState<Record<string, boolean>>({});

  const toggleMobilePreview = (id: string) => {
    setToggledCardIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="the-collection"
      aria-labelledby="collection-heading"
      className="relative w-full overflow-x-clip bg-iso-ivory py-24 text-iso-charcoal sm:py-28 lg:py-32"
    >
      <div id="the-collection-edit" className="mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-12">
        {/* Clean Editorial Storefront Header */}
        <div className="mb-14 flex flex-col items-start justify-between gap-5 border-b border-iso-burgundy/14 pb-8 sm:mb-16 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-iso-gold" />
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-iso-wine uppercase">
                ISO Lipsticks
              </span>
            </div>
            <h2
              id="collection-heading"
              className="font-display text-[clamp(2.5rem,4.6vw,3.9rem)] font-light tracking-[0.04em] leading-[1.02] text-iso-burgundy uppercase"
            >
              The Collection
            </h2>
            <p className="mt-2.5 font-display text-xl font-light italic text-iso-charcoal/78 sm:text-2xl">
              Discover your signature colour.
            </p>
          </div>

          <button
            type="button"
            onClick={openCustomModal}
            className="group/custom inline-flex cursor-pointer items-center gap-2 border-b border-iso-gold/80 pb-1 font-sans text-[0.625rem] font-medium tracking-[0.26em] text-iso-wine uppercase transition-colors duration-300 hover:border-iso-gold hover:text-iso-burgundy"
          >
            <span>The Custom Edit</span>
            <ArrowRight
              className="h-3 w-3 text-iso-gold transition-transform duration-300 group-hover/custom:translate-x-1"
              strokeWidth={1.35}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* 3 Columns x 2 Rows Desktop Boutique Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16 xl:gap-x-12">
          {ISO_COLLECTION.shades.map((product, idx) => {
            const detail = getProductDetailByProductId(product.id);
            const isModelShown = hoveredCardId === product.id || Boolean(toggledCardIds[product.id]);
            const modelSrc = detail?.hoverPortrait ?? product.modelImage;
            const modelAlt = detail?.hoverPortraitAlt ?? product.modelAlt;
            const productRoute = detail?.route ?? `/product/${product.id}`;

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.78, delay: (idx % 3) * 0.06, ease: LUXURY_EASE }}
                onMouseEnter={() => setHoveredCardId(product.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className="group mx-auto flex w-full max-w-[360px] flex-col"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-iso-burgundy">
                  <Link
                    to={productRoute}
                    aria-label={`Discover ${product.name} — ${product.shadeLabel}`}
                    className="relative block h-full w-full"
                  >
                    <img
                      src={product.image}
                      alt={product.alt}
                      loading="lazy"
                      decoding="async"
                      className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                        isModelShown ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
                      }`}
                    />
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

                {/* Product Metadata & Actions */}
                <div className="flex flex-1 flex-col border-b border-iso-burgundy/14 pt-5 pb-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <Link
                      to={productRoute}
                      className="font-display text-[1.65rem] font-normal leading-tight text-iso-burgundy transition-colors duration-300 hover:text-iso-wine"
                    >
                      {product.name}
                    </Link>
                    <span className="shrink-0 font-sans text-sm font-normal tracking-[0.04em] text-iso-burgundy">
                      {formatINR(product.price)}
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center gap-2 font-sans text-[0.6875rem] font-medium tracking-[0.14em] text-iso-wine uppercase">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 border border-iso-burgundy/20"
                      style={{ backgroundColor: product.swatchHex }}
                    />
                    <span>{product.shadeLabel}</span>
                  </div>

                  <p className="mt-2 font-sans text-xs font-light leading-[1.6] text-iso-charcoal/80">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => addStandardItem(product.id)}
                      className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center border border-iso-burgundy bg-transparent font-sans text-[0.625rem] font-medium tracking-[0.22em] text-iso-burgundy uppercase transition-colors duration-300 hover:bg-iso-burgundy hover:text-iso-ivory"
                    >
                      Add To Bag
                    </button>
                    <Link
                      to={productRoute}
                      aria-label={`Discover ${product.name}`}
                      className="group/link inline-flex h-10 items-center justify-center gap-1.5 px-2 font-sans text-[0.625rem] font-medium tracking-[0.2em] text-iso-charcoal/78 uppercase transition-colors duration-300 hover:text-iso-wine"
                    >
                      <span>Discover</span>
                      <ArrowRight
                        className="h-3 w-3 text-iso-gold transition-transform duration-300 group-hover/link:translate-x-1"
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/collection"
            className="group/all inline-flex items-center gap-2.5 font-sans text-[0.625rem] font-medium tracking-[0.26em] text-iso-burgundy uppercase transition-colors duration-300 hover:text-iso-wine"
          >
            <span>Explore Full Collection</span>
            <ArrowRight
              className="h-3 w-3 text-iso-gold transition-transform duration-300 group-hover/all:translate-x-1"
              strokeWidth={1.35}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
