import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_COLLECTION, formatINR } from '@/data/collection';
import { getProductDetailByProductId } from '@/data/productDetails';
import { useCart } from '@/hooks/useCart';

/**
 * Three curated signature editions showcased on the homepage.
 * The complete six-shade catalogue lives on /collection.
 */
const FEATURED_PRODUCT_IDS = [
  'signature-burgundy',
  'velvet-rose',
  'plum-reverie',
] as const;

/**
 * SECTION 04 — THE COLLECTION (Rich Royal Lavender, Velvet Violet & Deep Plum Studio)
 * Three large editorial product columns set inside a rich, unmistakable purple studio
 * gradient. Hover crossfade (studio → matching model portrait) activates STRICTLY
 * over the product photograph container — never over text or buttons.
 */
export function Collection() {
  const { addStandardItem, openCustomModal } = useCart();
  const [hoveredImageId, setHoveredImageId] = useState<string | null>(null);
  const [toggledCardIds, setToggledCardIds] = useState<Record<string, boolean>>({});

  const featuredProducts = FEATURED_PRODUCT_IDS.map((id) =>
    ISO_COLLECTION.shades.find((shade) => shade.id === id),
  ).filter((item): item is (typeof ISO_COLLECTION.shades)[number] => Boolean(item));

  const toggleMobilePreview = (id: string) => {
    setToggledCardIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="the-collection"
      aria-labelledby="collection-heading"
      className="relative w-full overflow-x-clip bg-[linear-gradient(162deg,#CBB5DF_0%,#A989C6_24%,#8762A6_52%,#58366F_80%,#3A1F4D_100%)] py-24 text-[#F8F1F2] sm:py-28 lg:py-36"
    >
      {/* Layer 1: Sculptural studio key-light + richer violet-plum pools behind the product photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(216,196,232,0.32)_0%,rgba(182,154,207,0.12)_40%,rgba(135,98,166,0)_68%),radial-gradient(ellipse_at_20%_52%,rgba(88,54,111,0.42)_0%,rgba(135,98,166,0.18)_38%,rgba(135,98,166,0)_68%),radial-gradient(ellipse_at_80%_54%,rgba(88,54,111,0.44)_0%,rgba(135,98,166,0.18)_38%,rgba(135,98,166,0)_68%),radial-gradient(ellipse_at_14%_12%,rgba(216,196,232,0.36)_0%,rgba(198,164,106,0.08)_30%,rgba(182,154,207,0)_56%)]"
      />

      {/* Layer 2: Restrained deep plum & dark aubergine edge vignette for camera-lens depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_44%,rgba(135,98,166,0)_38%,rgba(50,27,67,0.34)_84%,rgba(50,27,67,0.52)_100%)]"
      />

      {/* Layer 3: Subtle silk-diagonal violet sheen across the studio backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(216,196,232,0.14)_0%,rgba(135,98,166,0)_38%,rgba(50,27,67,0.18)_72%,rgba(88,54,111,0.14)_100%)]"
      />

      {/* Refined champagne-gold top & bottom hairline transitions */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#C6A46A]/75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#C6A46A]/55"
      />

      <div
        id="the-collection-edit"
        className="relative z-10 mx-auto w-full max-w-[1400px] px-6 sm:px-10 lg:px-14"
      >
        {/* Editorial Catalogue Header (Dark Aubergine & Deep Plum over luminous lavender) */}
        <div className="mb-16 flex flex-col items-start justify-between gap-6 border-b border-[#321B43]/28 pb-9 sm:mb-20 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3.5 flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-[#321B43]/75" />
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.34em] text-[#321B43] uppercase">
                Curated Selection
              </span>
            </div>
            <h2
              id="collection-heading"
              className="font-display text-[clamp(2.65rem,5vw,4.25rem)] font-light leading-[1.02] tracking-[0.03em] text-[#321B43] uppercase"
            >
              The Collection
            </h2>
            <p className="mt-3 font-display text-xl font-light italic text-[#3F2154] sm:text-2xl">
              Three signatures in colour and velvet poise.
            </p>
          </div>

          <button
            type="button"
            onClick={openCustomModal}
            className="group/custom inline-flex cursor-pointer items-center gap-2.5 border-b border-[#321B43]/70 pb-1 font-sans text-[0.625rem] font-medium tracking-[0.26em] text-[#321B43] uppercase transition-colors duration-300 hover:border-[#C6A46A] hover:text-[#F8F1F2]"
          >
            <span>The Custom Edit</span>
            <ArrowRight
              className="h-3 w-3 text-[#321B43] transition-transform duration-300 group-hover/custom:translate-x-1 group-hover/custom:text-[#C6A46A]"
              strokeWidth={1.35}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Three Large Editorial Product Columns */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 md:gap-x-10 lg:grid-cols-3 lg:gap-x-12 xl:gap-x-16">
          {featuredProducts.map((product, idx) => {
            const detail = getProductDetailByProductId(product.id);
            const isModelShown =
              hoveredImageId === product.id || Boolean(toggledCardIds[product.id]);
            const modelSrc = detail?.hoverPortrait ?? product.modelImage;
            const modelAlt = detail?.hoverPortraitAlt ?? product.modelAlt;
            const productRoute = detail?.route ?? `/product/${product.id}`;

            return (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.82,
                  delay: idx * 0.08,
                  ease: LUXURY_EASE,
                }}
                className={`flex w-full flex-col ${
                  idx === 2
                    ? 'sm:col-span-2 sm:mx-auto sm:w-[calc(50%-1rem)] lg:col-span-1 lg:mx-0 lg:w-full'
                    : ''
                }`}
              >
                {/* Hover boundary STRICTLY scoped to the product photograph container */}
                <div
                  onMouseEnter={() => setHoveredImageId(product.id)}
                  onMouseLeave={() =>
                    setHoveredImageId((current) =>
                      current === product.id ? null : current,
                    )
                  }
                  className="group/image relative aspect-[4/5] w-full overflow-hidden bg-[#321B43] shadow-[0_24px_48px_rgba(50,27,67,0.34)]"
                >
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
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(180deg,rgba(50,27,67,0)_0%,rgba(50,27,67,0.5)_100%)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 left-4 font-sans text-[0.5625rem] tracking-[0.28em] text-[#F8F1F2]/92"
                    >
                      {product.index}
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 bottom-4 hidden font-sans text-[0.5625rem] tracking-[0.26em] text-[#F8F1F2]/90 uppercase lg:inline"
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
                    className="absolute right-3.5 bottom-3.5 z-10 inline-flex items-center gap-1.5 border border-[#F8F1F2]/40 bg-[#321B43]/82 px-2.5 py-1.5 font-sans text-[0.5625rem] tracking-[0.2em] text-[#F8F1F2] uppercase backdrop-blur-sm transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A] lg:hidden"
                  >
                    <Eye className="h-3 w-3" strokeWidth={1.35} aria-hidden="true" />
                    <span>{toggledCardIds[product.id] ? 'Studio' : 'On Lips'}</span>
                  </button>
                </div>

                {/* Product Metadata & Actions (outside hover trigger zone) */}
                <div className="flex flex-1 flex-col pt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <Link
                      to={productRoute}
                      className="font-display text-[1.9rem] font-light leading-tight text-[#F8F1F2] [text-shadow:0_2px_12px_rgba(50,27,67,0.32)] transition-colors duration-300 hover:text-[#DFC389]"
                    >
                      {product.name}
                    </Link>
                    <span className="shrink-0 font-sans text-[0.9375rem] font-normal tracking-[0.06em] text-[#E2C68A]">
                      {formatINR(product.price)}
                    </span>
                  </div>

                  <div className="mt-2 flex items-center gap-2.5 font-sans text-[0.6875rem] font-medium tracking-[0.16em] text-[#E7D8F3] uppercase">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 border border-[#F8F1F2]/40"
                      style={{ backgroundColor: product.swatchHex }}
                    />
                    <span>{product.shadeLabel}</span>
                  </div>

                  <div className="mt-6 flex items-center gap-4 border-t border-[#F8F1F2]/20 pt-5">
                    <button
                      type="button"
                      onClick={() => addStandardItem(product.id)}
                      className="inline-flex h-11 flex-1 cursor-pointer items-center justify-center border border-[#F8F1F2]/55 bg-[#321B43]/28 font-sans text-[0.625rem] font-medium tracking-[0.24em] text-[#F8F1F2] uppercase backdrop-blur-[2px] transition-colors duration-300 hover:border-[#C6A46A] hover:bg-[#321B43] hover:text-[#E8CF99]"
                    >
                      Add To Bag
                    </button>
                    <Link
                      to={productRoute}
                      aria-label={`Discover ${product.name}`}
                      className="group/link inline-flex h-11 items-center justify-center gap-1.5 px-2 font-sans text-[0.625rem] font-medium tracking-[0.22em] text-[#E7D8F3] uppercase transition-colors duration-300 hover:text-[#E2C68A]"
                    >
                      <span>View</span>
                      <ArrowRight
                        className="h-3 w-3 text-[#C6A46A] transition-transform duration-300 group-hover/link:translate-x-1"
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

        {/* Refined Editorial Navigation to Existing Full Collection Page */}
        <div className="mt-20 flex flex-col items-center border-t border-[#F8F1F2]/16 pt-14 text-center lg:mt-24 lg:pt-16">
          <Link
            to="/collection"
            className="group/all inline-flex items-center gap-3.5 border-b border-[#C6A46A] pb-2 font-sans text-[0.7rem] font-medium tracking-[0.3em] text-[#F8F1F2] uppercase transition-colors duration-300 hover:border-[#F8F1F2] hover:text-[#E2C68A]"
          >
            <span>Explore The Full Collection</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-[#C6A46A] transition-transform duration-300 group-hover/all:translate-x-1.5"
              strokeWidth={1.4}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
