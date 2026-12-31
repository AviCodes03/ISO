import { motion } from 'framer-motion';
import { LUXURY_EASE } from '@/data/brand';

/**
 * SECTION 05 — CLOSING CAMPAIGN IMAGE
 * Independent, full-screen edge-to-edge campaign poster (100vh fallback → 100svh).
 * Explicitly sets `shrink-0` and isolates the `<img>` inside an absolutely
 * positioned wrapper so no parent flex/grid or lazy-load/aspect quirk can shrink it.
 */
export function ClosingCampaign() {
  return (
    <section
      id="closing-campaign"
      aria-label="Closing ISO campaign"
      className="relative flex h-screen min-h-[560px] w-full shrink-0 items-center justify-center overflow-hidden bg-[#090609] supports-[height:100svh]:h-[100svh]"
    >
      {/* Full-bleed background photograph wrapper */}
      <motion.div
        initial={{ opacity: 0.85, scale: 1.03 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.25, ease: LUXURY_EASE }}
        className="pointer-events-none absolute inset-0 h-full w-full will-change-transform"
      >
        <img
          src="/images/iso-burgundy-campaign.webp"
          alt="ISO burgundy luxury beauty campaign"
          loading="eager"
          decoding="async"
          className="block h-full w-full max-w-none object-cover object-center"
        />
      </motion.div>

      {/* Subtle centred dark veil strictly for typography legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(9,6,9,0.68)_0%,rgba(74,7,29,0.28)_55%,rgba(9,6,9,0.48)_100%)]"
      />

      {/* Centred editorial composition inside the full-screen photograph */}
      <div className="pointer-events-none relative z-10 flex w-full items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95, ease: LUXURY_EASE }}
          className="flex flex-col items-center text-center"
        >
          <div className="mb-3 flex items-center gap-3 sm:mb-4 sm:gap-4">
            <span aria-hidden="true" className="h-px w-6 bg-iso-gold/85 sm:w-9" />
            <span className="font-sans text-[0.5625rem] font-normal tracking-[0.34em] text-iso-gold uppercase sm:text-[0.625rem]">
              The ISO Campaign
            </span>
            <span aria-hidden="true" className="h-px w-6 bg-iso-gold/85 sm:w-9" />
          </div>

          <p
            style={{ textShadow: '0 3px 24px rgba(10, 2, 6, 0.65)' }}
            className="font-display text-[clamp(1.75rem,4.8vw,4.25rem)] font-light leading-[1.06] tracking-[0.14em] text-iso-ivory uppercase"
          >
            Colour Is Your Signature.
          </p>

          <span
            style={{ textShadow: '0 2px 14px rgba(10, 2, 6, 0.6)' }}
            className="mt-2 font-display text-base font-light italic tracking-[0.04em] text-iso-ivory/82 sm:mt-3 sm:text-xl"
          >
            Made to be remembered.
          </span>
        </motion.div>
      </div>
    </section>
  );
}
