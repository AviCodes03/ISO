import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { LUXURY_EASE } from '@/data/brand';

export interface LightboxSlide {
  id: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  caption?: string;
}

interface CampaignLightboxProps {
  slides: readonly LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

/**
 * Full-screen interactive luxury campaign gallery viewer.
 * Supports smooth transitions, Previous/Next controls, Escape & arrow keys,
 * and locks background scroll while open.
 */
export function CampaignLightbox({
  slides,
  activeIndex,
  onClose,
  onNavigate,
}: CampaignLightboxProps) {
  const isOpen = activeIndex !== null && slides.length > 0;
  const safeIndex =
    isOpen && activeIndex >= 0 && activeIndex < slides.length ? activeIndex : 0;
  const slide = isOpen ? slides[safeIndex] : null;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate((safeIndex + 1) % slides.length);
      } else if (event.key === 'ArrowLeft') {
        onNavigate((safeIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, safeIndex, slides.length, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {isOpen && slide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Campaign image viewer: ${slide.title}`}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#14050A]/95 text-iso-ivory backdrop-blur-md"
        >
          {/* Top Bar */}
          <div className="relative z-20 flex items-center justify-between px-6 py-5 sm:px-10">
            <div className="flex items-center gap-3 font-sans text-[0.625rem] tracking-[0.28em] text-iso-gold uppercase">
              <span className="h-px w-6 bg-iso-gold/70" aria-hidden="true" />
              <span>
                {String(safeIndex + 1).padStart(2, '0')} /{' '}
                {String(slides.length).padStart(2, '0')}
              </span>
              <span className="hidden text-iso-ivory/45 sm:inline">·</span>
              <span className="hidden text-iso-ivory/75 sm:inline">{slide.eyebrow}</span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close full-screen campaign viewer"
              className="inline-flex h-10 w-10 items-center justify-center border border-iso-ivory/20 text-iso-ivory transition-colors duration-300 hover:border-iso-gold hover:text-iso-gold"
            >
              <X className="h-4 w-4" strokeWidth={1.35} />
            </button>
          </div>

          {/* Center Image Stage */}
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-12 sm:px-20">
            {slides.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((safeIndex - 1 + slides.length) % slides.length)}
                aria-label="Previous campaign image"
                className="absolute left-3 z-20 inline-flex h-11 w-11 items-center justify-center border border-iso-ivory/15 text-iso-ivory/80 transition-colors duration-300 hover:border-iso-gold hover:text-iso-gold sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.25} />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.img
                key={slide.id}
                src={slide.image}
                alt={slide.alt}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.985 }}
                transition={{ duration: 0.4, ease: LUXURY_EASE }}
                className="max-h-[72svh] w-auto max-w-full object-contain shadow-2xl"
              />
            </AnimatePresence>

            {slides.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((safeIndex + 1) % slides.length)}
                aria-label="Next campaign image"
                className="absolute right-3 z-20 inline-flex h-11 w-11 items-center justify-center border border-iso-ivory/15 text-iso-ivory/80 transition-colors duration-300 hover:border-iso-gold hover:text-iso-gold sm:right-6"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.25} />
              </button>
            )}
          </div>

          {/* Bottom Caption & Progress Strip */}
          <div className="relative z-20 flex flex-col items-center gap-3 border-t border-iso-ivory/10 px-6 py-5 text-center sm:flex-row sm:justify-between sm:px-10 sm:text-left">
            <div>
              <h3 className="font-display text-2xl font-light italic text-iso-ivory">
                {slide.title}
              </h3>
              {slide.caption && (
                <p className="mt-0.5 font-sans text-xs font-light tracking-[0.06em] text-iso-ivory/65">
                  {slide.caption}
                </p>
              )}
            </div>

            {slides.length > 1 && (
              <div className="flex items-center gap-2" aria-label="Jump to campaign plate">
                {slides.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(idx)}
                    aria-label={`View ${item.title}`}
                    aria-current={idx === safeIndex ? 'true' : undefined}
                    className={`h-1 transition-all duration-300 ${
                      idx === safeIndex
                        ? 'w-8 bg-iso-gold'
                        : 'w-3 bg-iso-ivory/25 hover:bg-iso-ivory/50'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
