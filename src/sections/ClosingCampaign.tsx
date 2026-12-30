import { motion } from 'framer-motion';
import { LUXURY_EASE } from '@/data/brand';

/**
 * SECTION 05 — CLOSING CAMPAIGN IMAGE
 * Full-width 16:9 editorial photograph with typography mathematically centred
 * horizontally and vertically within the photograph itself.
 */
export function ClosingCampaign() {
  return (
    <section
      aria-label="Closing ISO campaign"
      className="relative w-full overflow-hidden bg-[#1D0912]"
    >
      <div className="relative aspect-[16/9] max-h-[100svh] w-full overflow-hidden">
        <motion.img
          src="/images/iso-burgundy-campaign.webp"
          alt="ISO burgundy luxury beauty campaign"
          initial={{ opacity: 0.85 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.15, ease: LUXURY_EASE }}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />

        {/* Subtle centred dark veil strictly for typography legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(16,4,9,0.62)_0%,rgba(16,4,9,0.28)_55%,rgba(16,4,9,0.42)_100%)]"
        />

        {/* Centred editorial composition inside the photograph */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6">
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
              className="font-display text-[clamp(1.5rem,4.6vw,4rem)] font-light leading-[1.06] tracking-[0.14em] text-iso-ivory uppercase"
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
      </div>
    </section>
  );
}
