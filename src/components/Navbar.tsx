import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { ISO_BRAND, ISO_NAV_ITEMS, LUXURY_EASE } from '@/data/brand';
import { useScrolled } from '@/hooks/useScrolled';
import { useCart } from '@/hooks/useCart';

/**
 * Compact luxury multi-page navigation bar.
 * Left: ISO wordmark | Centre: HOME, THE COLLECTION, THE ISO EDIT, OUR STORY | Right: Bag + count.
 */
export function Navbar() {
  const isScrolled = useScrolled(36);
  const { pathname, hash } = useLocation();
  const { itemCount, openBag } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const closeMenu = () => setMobileMenuOpen(false);

  const isNavActive = (to: string, isHash?: boolean) => {
    if (isHash) {
      return pathname === '/' && hash === '#the-collection';
    }
    if (to === '/') {
      return pathname === '/' && hash !== '#the-collection';
    }
    return pathname === to;
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.1, ease: LUXURY_EASE }}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isScrolled && !mobileMenuOpen
            ? 'border-b border-iso-ivory/10 bg-iso-burgundy/85 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between px-6 sm:px-10 lg:h-[4.5rem] lg:px-14">
          {/* Left: Brand Wordmark */}
          <Link
            to="/"
            onClick={closeMenu}
            className="font-display text-2xl font-light tracking-[0.28em] text-iso-ivory transition-opacity duration-300 hover:opacity-75"
            aria-label="ISO — Home"
          >
            {ISO_BRAND.name}
          </Link>

          {/* Centre: Compact Primary Navigation (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-9 lg:flex xl:gap-11"
          >
            {ISO_NAV_ITEMS.map((item) => {
              const active = isNavActive(item.to, item.isHash);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`group relative inline-flex items-center py-1 font-sans text-[0.65rem] font-normal tracking-[0.24em] uppercase transition-colors duration-300 ${
                    active ? 'text-iso-ivory' : 'text-iso-ivory/80 hover:text-iso-ivory'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 bottom-0 left-0 h-px origin-left bg-iso-gold/85 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      active
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Live Shopping Bag + Mobile Menu Trigger */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => {
                closeMenu();
                openBag();
              }}
              aria-label={`Open shopping bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
              className="relative inline-flex h-9 items-center gap-1.5 px-1 text-iso-ivory/90 transition-colors duration-300 hover:text-iso-gold"
            >
              <ShoppingBag className="h-[1.0625rem] w-[1.0625rem]" strokeWidth={1.25} aria-hidden="true" />
              <span
                aria-hidden="true"
                className={`inline-flex min-w-[1rem] items-center justify-center font-sans text-[0.625rem] font-medium tracking-[0.04em] transition-colors duration-300 ${
                  itemCount > 0 ? 'text-iso-gold' : 'text-iso-ivory/55'
                }`}
              >
                {itemCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center text-iso-ivory transition-colors duration-300 hover:text-iso-gold lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={1.25} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.25} />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen Refined Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-iso-burgundy px-6 pt-28 pb-12 sm:px-10 lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_25%,rgba(116,45,66,0.38)_0%,rgba(44,16,27,0)_60%)]"
            />

            <nav aria-label="Mobile primary navigation" className="relative z-10 flex flex-col gap-6 pt-6">
              {ISO_NAV_ITEMS.map((item, index) => {
                const active = isNavActive(item.to, item.isHash);
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.06 + index * 0.06,
                      ease: LUXURY_EASE,
                    }}
                  >
                    <Link
                      to={item.to}
                      onClick={closeMenu}
                      className={`font-display text-4xl font-light tracking-[0.08em] transition-colors duration-300 sm:text-5xl ${
                        active ? 'italic text-iso-gold' : 'text-iso-ivory hover:text-iso-gold'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}

              <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: LUXURY_EASE }}
                className="my-2 h-px w-14 origin-left bg-iso-gold/60"
                aria-hidden="true"
              />

              <motion.button
                type="button"
                onClick={() => {
                  closeMenu();
                  openBag();
                }}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.5, delay: 0.34, ease: LUXURY_EASE }}
                className="inline-flex w-fit items-center gap-3 font-sans text-xs font-medium tracking-[0.26em] text-iso-gold uppercase transition-colors duration-300 hover:text-iso-ivory"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.25} />
                <span>Your Bag ({itemCount})</span>
              </motion.button>
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.38, ease: LUXURY_EASE }}
              className="relative z-10 border-t border-iso-ivory/15 pt-6"
            >
              <p className="font-sans text-[0.6875rem] tracking-[0.28em] text-iso-ivory/60 uppercase">
                {ISO_BRAND.tagline}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
