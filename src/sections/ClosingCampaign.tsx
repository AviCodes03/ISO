import { motion } from 'framer-motion';
import { LUXURY_EASE } from '@/data/brand';

/**
 * SECTION 05 — CLOSING CAMPAIGN IMAGE
 * Full-width immersive burgundy beauty plate leading gracefully into the Footer.
 */
export function ClosingCampaign() {
  return (
    <section
      aria-label="Closing ISO campaign"
      className="relative flex w-full items-center justify-center overflow-hidden bg-[#1D0912] md:h-[85svh] md:min-h-[520px]"
    >
      <motion.img
        src="/images/iso-burgundy-campaign.webp"
        alt="ISO burgundy luxury beauty campaign"
        initial={{ scale: 1.04 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.35, ease: LUXURY_EASE }}
        loading="lazy"
        decoding="async"
        className="aspect-[16/9] w-full object-cover object-center will-change-transform md:aspect-auto md:h-full"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(22,6,12,0.52)_0%,rgba(22,6,12,0.22)_58%,rgba(22,6,12,0.38)_100%)]"
      />

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.95, ease: LUXURY_EASE }}
        style={{ textShadow: '0 3px 22px rgba(10, 2, 6, 0.65)' }}
        className="pointer-events-none absolute z-10 px-6 text-center font-display text-[clamp(1.65rem,4.4vw,3.75rem)] font-light tracking-[0.14em] text-iso-ivory/92 uppercase"
      >
        Colour Is Your Signature.
      </motion.p>
    </section>
  );
}
