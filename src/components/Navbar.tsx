import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { ISO_BRAND, LUXURY_EASE } from '@/data/brand';
import { useCart } from '@/hooks/useCart';

const MOBILE_NAV_LINKS = [
  { label: 'Home', to: '/', isHash: false },
  { label: 'The ISO Edit', to: '/the-iso-edit', isHash: false },
  { label: 'Collection', to: '/#the-collection', isHash: true },
  { label: 'Our Story', to: '/our-story', isHash: false },
] as const;

/**
 * Inspect the visual layer directly behind the top navigation bar so transparent
 * text/icons automatically switch between ivory (dark surfaces) and deep burgundy
 * (ivory surfaces) without adding any background bar, border, or shadow.
 */
function sampleDarkInkAtHeader(): boolean {
  if (typeof window === 'undefined' || typeof document.elementsFromPoint !== 'function') {
    return false;
  }

  const x = Math.floor(window.innerWidth / 2);
  const y = 24;
  const stack = document.elementsFromPoint(x, y);

  for (const el of stack) {
    if (el.closest('header') || el.closest('#mobile-navigation')) {
      continue;
    }

    // Full-bleed campaign photography & hero video always use ivory ink
    if (el.tagName === 'IMG' || el.tagName === 'VIDEO' || el.tagName === 'CANVAS') {
      return false;
    }

    // Ignore decorative gradient overlay divs inside full-bleed dark sections
    const style = window.getComputedStyle(el);
    const bg = style.backgroundColor;
    const match = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!match) {
      continue;
    }

    const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
    if (alpha < 0.5) {
      continue;
    }

    const r = Number(match[1]);
    const g = Number(match[2]);
    const b = Number(match[3]);
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    return luminance > 165;
  }

  return false;
}

/**
 * Discreet, compact, always-visible transparent editorial navigation bar.
 * Left: ISO + THE ISO EDIT | Right: COLLECTION + OUR STORY + Shopping Bag.
 */
export function Navbar() {
  const { pathname, hash } = useLocation();
  const { itemCount, openBag } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isOverLightSurface, setIsOverLightSurface] = useState(false);

  const updateSurfaceContrast = useCallback(() => {
    setIsOverLightSurface(sampleDarkInkAtHeader());
  }, []);

  useEffect(() => {
    let rafId = 0;

    const scheduleCheck = () => {
      if (rafId) {
        return;
      }
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateSurfaceContrast();
      });
    };

    // Initial check after route render settles
    const timer = window.setTimeout(updateSurfaceContrast, 90);
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    return () => {
      window.clearTimeout(timer);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, [pathname, hash, updateSurfaceContrast]);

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
  const useDarkInk = isOverLightSurface && !mobileMenuOpen;

  const isNavActive = (to: string, isHash?: boolean) => {
    if (isHash) {
      return pathname === '/' && hash === '#the-collection';
    }
    if (to === '/') {
      return pathname === '/' && hash !== '#the-collection';
    }
    return pathname === to;
  };

  const linkClass = (active: boolean) =>
    `group relative inline-flex shrink-0 items-center whitespace-nowrap py-1.5 font-sans text-[0.6rem] font-normal tracking-[0.22em] uppercase transition-colors duration-300 ${
      useDarkInk
        ? active
          ? 'text-iso-burgundy'
          : 'text-iso-burgundy/75 hover:text-iso-burgundy'
        : active
          ? 'text-iso-ivory [text-shadow:0_1px_10px_rgba(9,6,9,0.72)]'
          : 'text-iso-ivory/86 [text-shadow:0_1px_10px_rgba(9,6,9,0.72)] hover:text-iso-ivory'
    }`;

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.65, ease: LUXURY_EASE }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 w-full bg-transparent"
      >
        <div className="mx-auto flex h-12 w-full max-w-[1600px] items-center justify-between gap-4 px-5 sm:h-[3.25rem] sm:px-8 lg:px-10">
          {/* Left: ISO + THE ISO EDIT */}
          <div className="pointer-events-auto flex min-w-0 items-center gap-6 lg:gap-7">
            <Link
              to="/"
              onClick={closeMenu}
              className={`shrink-0 py-1 font-display text-[1.2rem] font-light tracking-[0.26em] transition-colors duration-300 hover:opacity-75 sm:text-[1.35rem] ${
                useDarkInk
                  ? 'text-iso-burgundy'
                  : 'text-iso-ivory [text-shadow:0_1px_12px_rgba(9,6,9,0.78)]'
              }`}
              aria-label="ISO — Home"
            >
              {ISO_BRAND.name}
            </Link>

            <nav aria-label="Left navigation" className="hidden items-center lg:flex">
              <Link
                to="/the-iso-edit"
                className={linkClass(isNavActive('/the-iso-edit'))}
              >
                The ISO Edit
              </Link>
            </nav>
          </div>

          {/* Right: COLLECTION + OUR STORY + Shopping Bag + Mobile Menu Trigger */}
          <div className="pointer-events-auto flex shrink-0 items-center gap-4 sm:gap-5 lg:gap-7">
            <nav
              aria-label="Right navigation"
              className="hidden items-center gap-6 lg:flex lg:gap-7"
            >
              <Link
                to="/#the-collection"
                className={linkClass(isNavActive('/#the-collection', true))}
              >
                Collection
              </Link>

              <Link
                to="/our-story"
                className={linkClass(isNavActive('/our-story'))}
              >
                Our Story
              </Link>
            </nav>

            <button
              type="button"
              onClick={() => {
                closeMenu();
                openBag();
              }}
              aria-label={`Open shopping bag, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
              className={`inline-flex h-8 shrink-0 items-center gap-1 px-1 transition-colors duration-300 hover:text-iso-gold ${
                useDarkInk ? 'text-iso-burgundy/88' : 'text-iso-ivory/90'
              }`}
            >
              <ShoppingBag
                className="h-[0.95rem] w-[0.95rem]"
                strokeWidth={1.3}
                aria-hidden="true"
              />
              {itemCount > 0 && (
                <span
                  aria-hidden="true"
                  className={`inline-flex min-w-[0.8rem] items-center justify-center font-sans text-[0.6rem] font-medium tracking-[0.02em] transition-colors duration-300 ${
                    useDarkInk ? 'text-iso-wine' : 'text-iso-gold'
                  }`}
                >
                  {itemCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex h-8 w-8 items-center justify-center transition-colors duration-300 hover:text-iso-gold lg:hidden ${
                useDarkInk ? 'text-iso-burgundy' : 'text-iso-ivory'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.25} />
              ) : (
                <Menu className="h-[1.1rem] w-[1.1rem]" strokeWidth={1.25} />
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
            transition={{ duration: 0.35, ease: LUXURY_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-iso-burgundy px-6 pt-24 pb-12 sm:px-10 lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_25%,rgba(116,45,66,0.38)_0%,rgba(44,16,27,0)_60%)]"
            />

            <nav aria-label="Mobile primary navigation" className="relative z-10 flex flex-col gap-6 pt-6">
              {MOBILE_NAV_LINKS.map((item, index) => {
                const active = isNavActive(item.to, item.isHash);
                return (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.05 + index * 0.05,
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
                transition={{ duration: 0.45, delay: 0.25, ease: LUXURY_EASE }}
                className="my-2 h-px w-14 origin-left bg-iso-gold/60"
                aria-hidden="true"
              />

              <motion.button
                type="button"
                onClick={() => {
                  closeMenu();
                  openBag();
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.45, delay: 0.28, ease: LUXURY_EASE }}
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
              transition={{ duration: 0.45, delay: 0.32, ease: LUXURY_EASE }}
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
