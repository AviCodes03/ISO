import { motion, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_INGREDIENTS } from '@/data/ingredients';
import { HERO_LIPSTICK_METRICS } from '@/components/HeroLipstickLayers';

/**
 * THE FORMULA / INGREDIENTS — Independent Pink, Dusty Rose & Muted Lavender Studio.
 *
 * Designed as a bright, serene luxury product-art experience completely distinct
 * from the dark crimson ISODifference section above:
 *   - Smooth silk dissolve from deep obsidian-burgundy into blush & lavender light
 *   - Asymmetric 3-column editorial layout:
 *       Left   → minimal heading & short supporting line
 *       Centre → oversized continuously floating & rotating 3D ISO lipstick
 *       Right  → four minimal highlights with restrained cosmetic swatch strokes
 *   - Scroll-independent continuous Framer Motion loop (respects reduced motion)
 */
export function Ingredients() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="ingredients-formula"
      aria-labelledby="ingredients-heading"
      className="relative w-full overflow-x-clip bg-[#F1DEE6] text-[#331727]"
    >
      {/* Painterly blush pink, dusty rose, muted lavender/plum studio backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_54%,rgba(255,249,250,0.92)_0%,rgba(241,222,230,0.42)_34%,rgba(241,222,230,0)_62%),radial-gradient(ellipse_at_12%_28%,rgba(147,108,160,0.28)_0%,rgba(241,222,230,0)_54%),radial-gradient(ellipse_at_88%_30%,rgba(196,125,145,0.34)_0%,rgba(241,222,230,0)_52%),radial-gradient(ellipse_at_84%_88%,rgba(104,58,108,0.2)_0%,rgba(241,222,230,0)_56%),radial-gradient(ellipse_at_16%_86%,rgba(196,125,145,0.26)_0%,rgba(241,222,230,0)_52%)]"
      />

      {/* Smooth luxury silk transition veil descending from dark burgundy ISODifference */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-[linear-gradient(180deg,rgba(9,6,9,0.94)_0%,rgba(54,16,38,0.68)_26%,rgba(122,68,106,0.28)_58%,rgba(241,222,230,0)_100%)] sm:h-40 lg:h-44"
      />

      {/* Delicate bottom champagne-gold hairline separating into dark SignatureCampaign */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-[#C6A46A]/65"
      />

      {/* Subtle architectural champagne-gold vertical thread bridging top dissolve into studio */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-20 mx-auto flex flex-col items-center pt-16 sm:pt-20 lg:pt-24"
      >
        <span className="h-16 w-px bg-[linear-gradient(180deg,rgba(198,164,106,0.9)_0%,rgba(198,164,106,0.45)_65%,rgba(198,164,106,0)_100%)]" />
        <span className="mt-1 h-1.5 w-1.5 rotate-45 border border-[#C6A46A]" />
      </div>

      {/* Main 3-Column Studio Composition */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-6 pt-10 pb-24 sm:px-10 sm:pt-12 sm:pb-28 lg:px-14 lg:pt-10 lg:pb-32">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_minmax(340px,460px)_1fr] lg:gap-6 xl:gap-12">
          {/* LEFT: Minimal Formulation Heading & Supporting Sentence */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <div className="mb-4 flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-8 bg-[#C6A46A]" />
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.34em] text-[#5B2858] uppercase">
                {ISO_INGREDIENTS.eyebrow}
              </span>
              <span aria-hidden="true" className="h-px w-8 bg-[#C6A46A] lg:hidden" />
            </div>

            <h2
              id="ingredients-heading"
              className="font-display text-[clamp(3rem,6vw,5.4rem)] font-light leading-[0.94] tracking-[-0.015em] text-[#4A071D]"
            >
              {ISO_INGREDIENTS.headingLead}
              <br className="hidden lg:inline" />{' '}
              <span className="italic text-[#6A3264]">
                {ISO_INGREDIENTS.headingAccent}
              </span>
            </h2>

            <p className="mt-6 max-w-[23rem] font-display text-xl font-light italic leading-[1.52] text-[#331727]/82 sm:text-[1.35rem]">
              {ISO_INGREDIENTS.tagline}
            </p>

            {/* Restrained trio of flat pigment texture strokes echoing the studio */}
            <div
              aria-hidden="true"
              className="mt-8 hidden items-center gap-2.5 lg:flex"
            >
              <span className="h-[6px] w-10 rounded-full bg-[linear-gradient(90deg,#4A071D_0%,#70152F_100%)] opacity-90" />
              <span className="h-[6px] w-8 rounded-full bg-[linear-gradient(90deg,#8E4E74_0%,#C47D91_100%)] opacity-85" />
              <span className="h-[5px] w-6 rounded-full bg-[linear-gradient(90deg,#C6A46A_0%,#DFC592_100%)] opacity-90" />
            </div>

            <p className="mt-10 hidden font-sans text-[0.58rem] font-light tracking-[0.2em] text-[#5B2858]/72 uppercase lg:block">
              {ISO_INGREDIENTS.disclaimer}
            </p>
          </motion.div>

          {/* CENTRE: Oversized Continuously Floating & Rotating 3D ISO Lipstick */}
          <div
            style={{ perspective: '1200px' }}
            className="relative mx-auto flex h-[430px] w-full max-w-[400px] items-center justify-center sm:h-[500px] sm:max-w-[460px] lg:h-[580px] lg:max-w-[480px]"
          >
            {/* Soft artistic blush-rose & lavender pigment texture aura behind the product */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[10%] top-[12%] bottom-[12%] rounded-full bg-[radial-gradient(ellipse_at_45%_42%,rgba(255,252,253,0.95)_0%,rgba(218,176,198,0.44)_44%,rgba(147,108,160,0.2)_68%,rgba(241,222,230,0)_82%)] blur-[4px]"
            />

            {/* Subtle angled velvet swatch brush whisper behind the lower base */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[22%] left-1/2 h-24 w-[82%] -translate-x-1/2 -rotate-[8deg] rounded-[50%] bg-[linear-gradient(90deg,rgba(196,125,145,0)_0%,rgba(196,125,145,0.24)_26%,rgba(112,21,47,0.16)_52%,rgba(147,108,160,0.22)_78%,rgba(147,108,160,0)_100%)] blur-[14px]"
            />

            {/* Delicate champagne-gold & plum double orbital frame */}
            <motion.svg
              viewBox="0 0 460 460"
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 34, repeat: Infinity, ease: 'linear' }
              }
              className="pointer-events-none absolute h-[340px] w-[340px] will-change-transform sm:h-[410px] sm:w-[410px] lg:h-[448px] lg:w-[448px]"
            >
              <circle
                cx="230"
                cy="230"
                r="214"
                fill="none"
                stroke="rgba(198,164,106,0.52)"
                strokeWidth="0.9"
                strokeDasharray="2 12"
              />
              <circle
                cx="230"
                cy="230"
                r="178"
                fill="none"
                stroke="rgba(106,50,100,0.2)"
                strokeWidth="0.75"
              />
              {/* Tiny champagne-gold orbital bead */}
              <circle cx="230" cy="16" r="3" fill="#C6A46A" />
              <circle cx="230" cy="444" r="2" fill="#8F6A2E" opacity="0.65" />
            </motion.svg>

            {/* Continuously Floating / Gently Rotating 3D Layered ISO Lipstick */}
            <motion.div
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: [-15, 11, -15],
                      rotateY: [-22, 22, -22],
                      rotateX: [4.5, -4.5, 4.5],
                      rotateZ: [-5, 5, -5],
                    }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: { duration: 5.6, repeat: Infinity, ease: 'easeInOut' },
                      rotateY: { duration: 7.6, repeat: Infinity, ease: 'easeInOut' },
                      rotateX: { duration: 6.4, repeat: Infinity, ease: 'easeInOut' },
                      rotateZ: { duration: 9.0, repeat: Infinity, ease: 'easeInOut' },
                    }
              }
              style={{
                transformStyle: 'preserve-3d',
                aspectRatio: HERO_LIPSTICK_METRICS.aspectRatio,
              }}
              role="img"
              aria-label="Floating ISO Signature Burgundy lacquered lipstick with brushed gold collar and deep wine bullet in a pink and lavender studio"
              className="relative z-10 h-[360px] w-auto select-none will-change-transform sm:h-[420px] lg:h-[clamp(440px,56svh,510px)]"
            >
              {/* Clipped deep burgundy velvet bullet */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[62.5%] overflow-hidden"
              >
                <img
                  src="/images/iso-lipstick-bullet.png"
                  alt=""
                  draggable={false}
                  className="block h-[70.756%] w-full object-fill drop-shadow-[0_12px_20px_rgba(74,7,29,0.22)]"
                />
              </div>

              {/* Lacquered deep burgundy base + brushed antique-gold collar */}
              <img
                src="/images/iso-lipstick-base.png"
                alt=""
                draggable={false}
                className="pointer-events-none absolute top-[29.2%] left-0 z-20 block h-[70.8%] w-full object-fill drop-shadow-[0_26px_38px_rgba(74,7,29,0.3)]"
              />

              {/* Subtle engraved ISO gold wordmark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[82%] left-1/2 z-30 -translate-x-1/2 -translate-y-1/2 font-display text-[0.72rem] font-light tracking-[0.34em] text-[#C6A46A]/92 uppercase [text-shadow:0_1px_2px_rgba(18,5,12,0.88)] sm:text-[0.82rem]"
              >
                ISO
              </span>

              {/* Continuous soft studio light reflection sweeping across the lacquered barrel */}
              {!prefersReducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-[7%] top-[30%] bottom-[1%] z-20 overflow-hidden"
                >
                  <motion.div
                    animate={{ x: ['-135%', '230%'] }}
                    transition={{
                      duration: 4.8,
                      repeat: Infinity,
                      repeatDelay: 1.5,
                      ease: 'easeInOut',
                    }}
                    className="h-full w-[44%] bg-[linear-gradient(90deg,rgba(255,250,252,0)_0%,rgba(255,250,252,0.38)_50%,rgba(198,164,106,0.2)_64%,rgba(255,250,252,0)_100%)] will-change-transform"
                  />
                </div>
              )}
            </motion.div>

            {/* Dual-layer realistic studio floor shadow pulsing gently with float height */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scaleX: [0.84, 1.08, 0.84], opacity: [0.3, 0.56, 0.3] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 5.6, repeat: Infinity, ease: 'easeInOut' }
              }
              className="pointer-events-none absolute bottom-3 left-1/2 h-6 w-36 -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(74,7,29,0.44)_0%,rgba(104,58,108,0.18)_46%,rgba(241,222,230,0)_76%)] blur-[7px] sm:bottom-4 sm:w-44 lg:bottom-5"
            />
          </div>

          {/* RIGHT: Four Minimal Formulation Highlights with Subtle Pigment Swatches */}
          <ol className="mx-auto grid w-full max-w-md grid-cols-2 gap-x-8 gap-y-7 border-t border-[#4A071D]/16 pt-8 lg:mx-0 lg:flex lg:max-w-none lg:flex-col lg:gap-0 lg:border-t-0 lg:pt-0 lg:pl-4 xl:pl-8">
            {ISO_INGREDIENTS.highlights.map((item, idx) => (
              <motion.li
                key={item.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.78,
                  delay: idx * 0.06,
                  ease: LUXURY_EASE,
                }}
                className="group flex flex-col border-[#4A071D]/16 lg:flex-row lg:items-center lg:justify-between lg:border-b lg:py-6 lg:first:border-t"
              >
                <div className="flex flex-col lg:flex-row lg:items-baseline lg:gap-5">
                  <span className="font-display text-2xl font-light italic leading-none text-[#8A652A] sm:text-3xl">
                    {item.index}
                  </span>
                  <div className="mt-1.5 lg:mt-0">
                    <h3 className="font-display text-[1.6rem] font-light leading-[1.08] text-[#4A071D] transition-colors duration-300 group-hover:text-[#6A3264] sm:text-[1.85rem]">
                      {item.title}
                    </h3>
                    <span className="mt-1 block font-sans text-[0.5625rem] font-medium tracking-[0.26em] text-[#5B2858] uppercase">
                      {item.note}
                    </span>
                  </div>
                </div>

                {/* Subtle elongated lipstick pigment swatch bar */}
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: item.swatchHex }}
                  className="mt-3 block h-[5px] w-10 rounded-full opacity-90 shadow-[0_2px_8px_rgba(74,7,29,0.18)] transition-all duration-500 group-hover:w-14 lg:mt-0 lg:h-[6px] lg:w-11"
                />
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Mobile/Tablet Provisional Disclaimer */}
        <p className="mt-12 text-center font-sans text-[0.58rem] font-light tracking-[0.2em] text-[#5B2858]/72 uppercase lg:hidden">
          {ISO_INGREDIENTS.disclaimer}
        </p>
      </div>
    </section>
  );
}
