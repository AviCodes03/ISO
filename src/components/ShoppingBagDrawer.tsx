import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';
import { formatINR } from '@/data/collection';
import { useCart } from '@/hooks/useCart';
import { LiveLipstickPreview } from './LiveLipstickPreview';

const CHECKOUT_PLACEHOLDER_MESSAGE =
  'Checkout is coming soon. The ISO experience is still being perfected.';

/**
 * Slide-out editorial shopping bag drawer.
 * Displays standard and custom shades, live quantity/remove controls, INR subtotal,
 * empty bag state, and a restrained checkout placeholder notice.
 */
export function ShoppingBagDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    isBagOpen,
    closeBag,
    updateQuantity,
    removeItem,
  } = useCart();

  const [showCheckoutNotice, setShowCheckoutNotice] = useState(false);

  // Reset checkout placeholder notice whenever the drawer closes or bag empties
  useEffect(() => {
    if (!isBagOpen || items.length === 0) {
      setShowCheckoutNotice(false);
    }
  }, [isBagOpen, items.length]);

  // Lock background scroll & close on Escape
  useEffect(() => {
    if (!isBagOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeBag();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isBagOpen, closeBag]);

  const handleContinueShopping = () => {
    closeBag();
  };

  return (
    <AnimatePresence>
      {isBagOpen && (
        <div
          className="fixed inset-0 z-[70] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="shopping-bag-title"
        >
          {/* Dimmed backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            onClick={closeBag}
            aria-hidden="true"
            className="absolute inset-0 bg-[#14050A]/65 backdrop-blur-[2px]"
          />

          {/* Slide-out ivory & burgundy drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="relative z-10 flex h-full w-full max-w-[460px] flex-col border-l border-iso-gold/30 bg-iso-ivory text-iso-burgundy shadow-2xl"
          >
            {/* Header */}
            <header className="flex items-center justify-between border-b border-iso-burgundy/15 px-6 py-6 sm:px-8">
              <div className="flex items-baseline gap-3">
                <h2
                  id="shopping-bag-title"
                  className="font-display text-2xl font-light tracking-[0.14em] text-iso-burgundy uppercase sm:text-[1.75rem]"
                >
                  Your Bag
                </h2>
                <span className="font-sans text-[0.6875rem] font-normal tracking-[0.2em] text-iso-wine uppercase">
                  ({itemCount})
                </span>
              </div>

              <button
                type="button"
                onClick={closeBag}
                aria-label="Close shopping bag"
                className="inline-flex h-9 w-9 items-center justify-center text-iso-burgundy/75 transition-colors duration-300 hover:text-iso-gold"
              >
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </header>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              {items.length === 0 ? (
                <div className="flex h-full min-h-[18rem] flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag
                    className="h-9 w-9 text-iso-gold/75"
                    strokeWidth={1}
                    aria-hidden="true"
                  />
                  <p className="mt-6 font-display text-2xl font-light italic text-iso-burgundy">
                    Your bag is empty.
                  </p>
                  <p className="mt-2 max-w-[16rem] font-sans text-xs font-light leading-[1.75] text-iso-burgundy/65">
                    Explore our four founding shades or compose your own personalised hue in
                    The Custom Edit.
                  </p>
                  <Link
                    to="/#the-collection-edit"
                    onClick={handleContinueShopping}
                    className="mt-8 inline-flex h-11 items-center justify-center border border-iso-burgundy px-7 font-sans text-[0.625rem] font-medium tracking-[0.26em] text-iso-burgundy uppercase transition-colors duration-300 hover:bg-iso-burgundy hover:text-iso-ivory"
                  >
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                <ul aria-label="Items in your shopping bag" className="flex flex-col">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, height: 0, overflow: 'hidden' }}
                        transition={{ duration: 0.35, ease: LUXURY_EASE }}
                        className="border-b border-iso-burgundy/12 py-6 first:pt-1"
                      >
                        <div className="flex gap-4 sm:gap-5">
                          {/* Thumbnail */}
                          <div className="relative h-28 w-[5.25rem] shrink-0 overflow-hidden border border-iso-burgundy/10 bg-iso-burgundy">
                            {item.isCustom ? (
                              <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_at_50%_46%,rgba(116,45,66,0.52)_0%,rgba(44,16,27,1)_75%)] p-2">
                                <LiveLipstickPreview
                                  hex={item.shadeHex}
                                  alt={`${item.name} in ${item.shadeName}`}
                                  showShadow={false}
                                  className="h-full w-auto"
                                />
                              </div>
                            ) : (
                              <img
                                src={item.image}
                                alt={`${item.name} — ${item.shadeName}`}
                                className="h-full w-full object-cover object-center"
                              />
                            )}
                          </div>

                          {/* Product details */}
                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="font-display text-xl font-normal leading-tight text-iso-burgundy">
                                  {item.name}
                                </h3>
                                <span className="shrink-0 font-sans text-xs font-medium tracking-[0.04em] text-iso-burgundy">
                                  {formatINR(item.unitPrice)}
                                </span>
                              </div>

                              <div className="mt-1.5 flex flex-wrap items-center gap-2 font-sans text-[0.6875rem] font-light text-iso-burgundy/72">
                                <span
                                  aria-hidden="true"
                                  className="h-2.5 w-2.5 shrink-0 border border-iso-burgundy/25"
                                  style={{ backgroundColor: item.shadeHex }}
                                />
                                <span>{item.shadeName}</span>
                                {item.isCustom && (
                                  <span className="font-mono text-[0.625rem] tracking-[0.06em] text-iso-wine uppercase">
                                    {item.shadeHex}
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Quantity + Remove */}
                            <div className="mt-4 flex items-center justify-between gap-3">
                              <div
                                className="inline-flex items-center border border-iso-burgundy/20"
                                role="group"
                                aria-label={`Quantity for ${item.name} ${item.shadeName}`}
                              >
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, -1)}
                                  aria-label={`Decrease quantity of ${item.shadeName}`}
                                  className="inline-flex h-8 w-8 items-center justify-center text-iso-burgundy/80 transition-colors hover:bg-iso-burgundy/6 hover:text-iso-burgundy"
                                >
                                  <Minus className="h-3 w-3" strokeWidth={1.5} />
                                </button>
                                <span
                                  aria-live="polite"
                                  className="min-w-[2rem] text-center font-sans text-xs font-medium text-iso-burgundy"
                                >
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, 1)}
                                  aria-label={`Increase quantity of ${item.shadeName}`}
                                  className="inline-flex h-8 w-8 items-center justify-center text-iso-burgundy/80 transition-colors hover:bg-iso-burgundy/6 hover:text-iso-burgundy"
                                >
                                  <Plus className="h-3 w-3" strokeWidth={1.5} />
                                </button>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                aria-label={`Remove ${item.name} in ${item.shadeName} from bag`}
                                className="inline-flex items-center gap-1.5 font-sans text-[0.625rem] tracking-[0.2em] text-iso-burgundy/55 uppercase transition-colors hover:text-iso-wine"
                              >
                                <Trash2 className="h-3 w-3" strokeWidth={1.35} aria-hidden="true" />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <footer className="border-t border-iso-burgundy/15 bg-iso-ivory px-6 pt-5 pb-7 sm:px-8">
                <div className="flex items-baseline justify-between">
                  <span className="font-sans text-[0.6875rem] font-medium tracking-[0.26em] text-iso-burgundy/70 uppercase">
                    Subtotal
                  </span>
                  <span className="font-display text-2xl font-normal text-iso-burgundy">
                    {formatINR(subtotal)}
                  </span>
                </div>

                <p className="mt-2 font-sans text-[0.6875rem] font-light text-iso-burgundy/55">
                  Complimentary presentation packaging. Taxes calculated at checkout.
                </p>

                <AnimatePresence>
                  {showCheckoutNotice && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      role="status"
                      aria-live="polite"
                      className="mt-4 border-l-2 border-iso-gold bg-iso-burgundy/[0.045] px-4 py-3 font-sans text-xs font-light leading-[1.65] text-iso-burgundy"
                    >
                      {CHECKOUT_PLACEHOLDER_MESSAGE}
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setShowCheckoutNotice(true)}
                  className="mt-5 inline-flex h-12 w-full items-center justify-center border border-iso-burgundy bg-iso-burgundy font-sans text-[0.6875rem] font-medium tracking-[0.26em] text-iso-ivory uppercase transition-colors duration-300 hover:border-iso-wine hover:bg-iso-wine focus-visible:outline-iso-gold"
                >
                  Continue To Checkout
                </button>

                <button
                  type="button"
                  onClick={handleContinueShopping}
                  className="mt-3 inline-flex w-full items-center justify-center py-2 font-sans text-[0.625rem] font-normal tracking-[0.24em] text-iso-burgundy/65 uppercase transition-colors hover:text-iso-wine"
                >
                  Continue Shopping
                </button>
              </footer>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
