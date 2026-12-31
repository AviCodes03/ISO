import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_COLLECTION, formatINR } from '@/data/collection';
import { getProductDetailByProductId } from '@/data/productDetails';
import { useCart } from '@/hooks/useCart';

/**
 * /collection — Dedicated full product collection page.
 * Matches the homepage's rich Royal Lavender, Velvet Violet, Deep Plum &
 * Dark Aubergine studio identity. Showcases all six ready-made ISO shades
 * with strict image-only hover crossfades, product detail links, and Add To Bag.
 */
export function CollectionPage() {
  const { addStandardItem, openCustomModal } = useCart();
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [toggledCardIds, setToggledCardIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    document.title = 'The Collection — ISO';
    return () => {
      document.title = 'ISO — Colour That Speaks.';
    };
  }, []);

  const toggleMobilePreview = (id: string) => {
    setToggledCardIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main
      id="main-content"
      className="relative min-h-[100svh] w-full overflow-x-clip bg-[linear-gradient(175deg,#D8C4E8_0%,#B69ACF_16%,#8762A6_42%,#58366F_72%,#321B43_100%)] text-[#F8F1F2]"
    >
      {/* Subtle studio lighting washes matching the homepage Collection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_16%_10%,rgba(216,196,232,0.45)_0%,rgba(182,154,207,0)_48%),radial-gradient(ellipse_at_88%_34%,rgba(135,98,166,0.42)_0%,rgba(135,98,166,0)_54%),radial-gradient(ellipse_at_18%_82%,rgba(50,27,67,0.48)_0%,rgba(50,27,67,0)_56%)]"
      />

      {/* Luminous Lavender Editorial Header */}
      <section className="relative z-10 w-full border-b border-[#321B43]/24 px-6 pt-28 pb-12 sm:px-10 sm:pt-32 sm:pb-14 lg:px-12">
        <div className="mx-auto flex max-w-[1320px] flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#321B43]/75" />
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.3em] text-[#321B43] uppercase">
                Complete Catalogue
              </span>
            </div>
            <h1 className="font-display text-[clamp(2.6rem,5vw,4.25rem)] font-light leading-[1.02] tracking-[0.02em] text-[#321B43]">
              The Collection
            </h1>
          </div>

          <p className="font-display text-xl font-light italic text-[#3F2154] sm:text-2xl">
            Discover your signature colour.
          </p>
        </div>
      </section>

      {/* Full 3x2 Product Catalogue */}
      <section className="relative z-10 mx-auto w-full max-w-[1320px] px-6 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24">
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
                transition={{ duration: 0.75, delay: (idx % 3) * 0.06, ease: LUXURY_EASE }}
                className="mx-auto flex w-full max-w-[360px] flex-col"
              >
                {/* Hover boundary STRICTLY scoped to the product photograph container */}
                <div
                  onMouseEnter={() => setHoveredCardId(product.id)}
                  onMouseLeave={() =>
                    setHoveredCardId((current) =>
                      current === product.id ? null : current,
                    )
                  }
                  className="group/image relative aspect-[4/5] w-full overflow-hidden bg-[#321B43] shadow-[0_20px_42px_rgba(50,27,67,0.34)]"
                >
                  <Link
                    to={productRoute}
                    aria-label={`Discover ${product.name} — ${product.shadeLabel}`}
                    className="relative block h-full w-full"
                  >
                    <img
                      src={product.image}
                      alt={product.alt}
                      loading={idx < 3 ? 'eager' : 'lazy'}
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
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-[linear-gradient(180deg,rgba(50,27,67,0)_0%,rgba(50,27,67,0.48)_100%)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3.5 left-3.5 font-sans text-[0.5625rem] tracking-[0.26em] text-[#F8F1F2]/92"
                    >
                      {product.index}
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
                    className="absolute right-3 bottom-3 z-10 inline-flex items-center gap-1.5 border border-[#F8F1F2]/40 bg-[#321B43]/82 px-2.5 py-1.5 font-sans text-[0.5625rem] tracking-[0.2em] text-[#F8F1F2] uppercase backdrop-blur-sm transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A] lg:hidden"
                  >
                    <Eye className="h-3 w-3" strokeWidth={1.35} aria-hidden="true" />
                    <span>{toggledCardIds[product.id] ? 'Studio' : 'On Lips'}</span>
                  </button>
                </div>

                <div className="flex flex-1 flex-col pt-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <Link
                      to={productRoute}
                      className="font-display text-[1.6rem] font-normal leading-tight text-[#F8F1F2] [text-shadow:0_2px_10px_rgba(50,27,67,0.32)] transition-colors duration-300 hover:text-[#E2C68A]"
                    >
                      {product.name}
                    </Link>
                    <span className="shrink-0 font-sans text-sm font-normal tracking-[0.04em] text-[#E2C68A]">
                      {formatINR(product.price)}
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center gap-2 font-sans text-[0.6875rem] font-medium tracking-[0.14em] text-[#E7D8F3] uppercase">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 border border-[#F8F1F2]/35"
                      style={{ backgroundColor: product.swatchHex }}
                    />
                    <span>{product.shadeLabel}</span>
                  </div>

                  <p className="mt-2 font-sans text-xs font-light leading-[1.6] text-[#F8F1F2]/80">
                    {product.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#F8F1F2]/18 pt-3.5">
                    <Link
                      to={productRoute}
                      className="group/link inline-flex items-center gap-2 font-sans text-[0.625rem] font-medium tracking-[0.24em] text-[#F8F1F2] uppercase transition-colors duration-300 hover:text-[#E2C68A]"
                    >
                      <span>Discover Product</span>
                      <ArrowRight
                        className="h-3 w-3 text-[#C6A46A] transition-transform duration-300 group-hover/link:translate-x-1"
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                    </Link>

                    <button
                      type="button"
                      onClick={() => addStandardItem(product.id)}
                      className="cursor-pointer font-sans text-[0.625rem] font-medium tracking-[0.22em] text-[#E2C68A] uppercase underline-offset-4 transition-colors duration-300 hover:text-[#F8F1F2] hover:underline"
                    >
                      Add To Bag
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Minimal Custom Edit Invitation */}
        <div className="mt-16 border-t border-[#F8F1F2]/16 pt-10 text-center">
          <p className="font-display text-xl font-light italic text-[#F8F1F2]/90 sm:text-2xl">
            Looking for something uniquely yours?{' '}
            <button
              type="button"
              onClick={openCustomModal}
              className="cursor-pointer border-b border-[#C6A46A] pb-0.5 font-sans text-[0.6875rem] font-medium not-italic tracking-[0.2em] text-[#E2C68A] uppercase transition-colors duration-300 hover:border-[#F8F1F2] hover:text-[#F8F1F2]"
            >
              The Custom Edit
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}
