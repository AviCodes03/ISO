import { motion } from 'framer-motion';
import { LUXURY_EASE } from '@/data/brand';
import { ISO_INGREDIENTS, type IngredientPlaceholderItem } from '@/data/ingredients';

/**
 * Subtle minimalist line icons echoing raw cosmetic formulation elements.
 */
function IngredientGlyph({ type }: { type: IngredientPlaceholderItem['icon'] }) {
  const stroke = 'currentColor';
  switch (type) {
    case 'pigment':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8">
          <circle cx="18" cy="18" r="12" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.6" />
          <circle cx="18" cy="18" r="5" fill="#4A071D" stroke="#C6A46A" strokeWidth="0.9" />
          <line x1="18" y1="2" x2="18" y2="7" stroke={stroke} strokeWidth="0.8" strokeOpacity="0.5" />
          <line x1="18" y1="29" x2="18" y2="34" stroke={stroke} strokeWidth="0.8" strokeOpacity="0.5" />
        </svg>
      );
    case 'oil':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8">
          <path
            d="M18 6C18 6 9 16.2 9 22.5C9 27.47 13.03 31.5 18 31.5C22.97 31.5 27 27.47 27 22.5C27 16.2 18 6 18 6Z"
            stroke={stroke}
            strokeWidth="0.9"
            strokeOpacity="0.72"
          />
          <path
            d="M14.5 23C14.5 25.2 16 27 18.2 27.3"
            stroke="#C47D91"
            strokeWidth="1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'wax':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8">
          <polygon
            points="18,4 29,11 29,25 18,32 7,25 7,11"
            stroke={stroke}
            strokeWidth="0.9"
            strokeOpacity="0.65"
          />
          <line x1="18" y1="4" x2="18" y2="32" stroke="#C6A46A" strokeWidth="0.7" strokeOpacity="0.5" />
          <line x1="7" y1="11" x2="29" y2="25" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.32" />
        </svg>
      );
    case 'comfort':
      return (
        <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8">
          <circle cx="18" cy="18" r="13" stroke={stroke} strokeWidth="0.8" strokeOpacity="0.45" strokeDasharray="2 4" />
          <path
            d="M18 8C19.6 13.8 22.2 16.4 28 18C22.2 19.6 19.6 22.2 18 28C16.4 22.2 13.8 19.6 8 18C13.8 16.4 16.4 13.8 18 8Z"
            stroke="#C6A46A"
            strokeWidth="0.95"
          />
        </svg>
      );
  }
}

/**
 * SECTION 03 (paired with ISODifference inside DarkFormulaExperience) —
 * Ingredients / Formula editorial spread sharing the exact same continuous
 * `edit-crimson-macro.jpg` backdrop with zero visible seam.
 *
 * Uses clearly labelled placeholder formula entries — no invented INCI lists
 * or unsupported product claims.
 */
export function Ingredients() {
  return (
    <section
      id="ingredients-formula"
      aria-labelledby="ingredients-heading"
      className="relative w-full bg-transparent pt-20 pb-28 text-[#F8F1F2] sm:pt-28 sm:pb-36 lg:pt-32 lg:pb-44"
    >
      {/* Subtle vertical golden thread visually connecting ISODifference into Ingredients */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mb-16 flex flex-col items-center sm:mb-20 lg:mb-24"
      >
        <span className="h-20 w-px bg-[linear-gradient(180deg,rgba(198,164,106,0)_0%,rgba(198,164,106,0.75)_50%,rgba(198,164,106,0)_100%)]" />
        <span className="mt-2 h-1.5 w-1.5 rotate-45 border border-[#C6A46A]/80" />
      </div>

      <div className="mx-auto w-full max-w-[1380px] px-6 sm:px-10 lg:px-14">
        {/* Asymmetric Editorial Heading */}
        <div className="grid grid-cols-1 gap-10 border-b border-[#F8F1F2]/16 pb-14 lg:grid-cols-12 lg:items-end lg:gap-16 lg:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="lg:col-span-7"
          >
            <div className="mb-4 flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-9 bg-[#C6A46A]" />
              <span className="font-sans text-[0.625rem] font-medium tracking-[0.34em] text-[#C6A46A] uppercase">
                {ISO_INGREDIENTS.eyebrow}
              </span>
            </div>

            <h2
              id="ingredients-heading"
              className="font-display text-[clamp(2.9rem,6vw,5.4rem)] font-light leading-[0.96] tracking-[-0.015em] text-[#F8F1F2] [text-shadow:0_4px_24px_rgba(9,6,9,0.75)]"
            >
              {ISO_INGREDIENTS.headingLead}
              <br />
              <span className="italic text-[#C47D91]">
                {ISO_INGREDIENTS.headingAccent}
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.1, ease: LUXURY_EASE }}
            className="border-l border-[#C6A46A]/60 pl-6 lg:col-span-5 lg:pb-2"
          >
            <p className="font-sans text-[0.9375rem] font-light leading-[1.85] text-[#F8F1F2]/84 [text-shadow:0_2px_14px_rgba(9,6,9,0.68)]">
              {ISO_INGREDIENTS.intro}
            </p>
            <p className="mt-4 font-sans text-[0.625rem] font-medium tracking-[0.26em] text-[#C6A46A] uppercase">
              {ISO_INGREDIENTS.disclaimerTag}
            </p>
          </motion.div>
        </div>

        {/* Ruled Editorial Ingredient Ledger — No Cards, Generous Space */}
        <ol className="flex w-full flex-col">
          {ISO_INGREDIENTS.items.map((item, idx) => (
            <motion.li
              key={item.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: idx * 0.06, ease: LUXURY_EASE }}
              className="group grid grid-cols-1 gap-6 border-b border-[#F8F1F2]/14 py-9 transition-colors duration-500 hover:border-[#C6A46A]/45 sm:py-11 lg:grid-cols-12 lg:items-center lg:gap-8"
            >
              {/* Index + Subtle Swatch Droplet + Glyph */}
              <div className="flex items-center gap-6 lg:col-span-3">
                <span className="w-11 font-display text-4xl font-light italic leading-none text-[#C6A46A] sm:text-5xl">
                  {item.index}
                </span>

                <span
                  aria-hidden="true"
                  style={{ backgroundColor: item.swatchHex }}
                  className="h-3 w-3 shrink-0 rounded-full border border-[#F8F1F2]/30 shadow-[0_0_16px_rgba(196,125,145,0.22)] transition-transform duration-500 group-hover:scale-125"
                />

                <span className="text-[#F8F1F2]/72 transition-colors duration-500 group-hover:text-[#C6A46A]">
                  <IngredientGlyph type={item.icon} />
                </span>
              </div>

              {/* Large Editorial Title & Placeholder Role */}
              <div className="lg:col-span-4">
                <h3 className="font-display text-[clamp(1.75rem,2.6vw,2.35rem)] font-light leading-[1.08] text-[#F8F1F2] [text-shadow:0_2px_16px_rgba(9,6,9,0.72)]">
                  {item.name}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-sans text-[0.5625rem] font-medium tracking-[0.26em] text-[#C47D91] uppercase">
                    {item.role}
                  </span>
                  <span aria-hidden="true" className="h-px w-4 bg-[#C6A46A]/55" />
                  <span className="font-sans text-[0.5625rem] tracking-[0.22em] text-[#C6A46A]/85 uppercase">
                    {item.statusLabel}
                  </span>
                </div>
              </div>

              {/* Provisional Description */}
              <p className="max-w-[30rem] font-sans text-[0.875rem] font-light leading-[1.82] text-[#F8F1F2]/78 [text-shadow:0_2px_12px_rgba(9,6,9,0.72)] lg:col-span-5 lg:justify-self-end">
                {item.description}
              </p>
            </motion.li>
          ))}
        </ol>

        {/* Bottom Pigment Palette Motif & Honest INCI Disclosure */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: LUXURY_EASE }}
          className="mt-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center lg:mt-16"
        >
          <div className="flex items-center gap-3.5" aria-hidden="true">
            <span className="h-2 w-8 bg-[#4A071D]" />
            <span className="h-2 w-8 bg-[#70152F]" />
            <span className="h-2 w-8 bg-[#C47D91]" />
            <span className="h-2 w-8 bg-[#C6A46A]" />
            <span className="ml-2 font-sans text-[0.5625rem] tracking-[0.28em] text-[#F8F1F2]/55 uppercase">
              House Palette · Study
            </span>
          </div>

          <p className="max-w-[34rem] font-sans text-[0.6875rem] font-light leading-[1.7] tracking-[0.04em] text-[#F8F1F2]/62 sm:text-right">
            {ISO_INGREDIENTS.inciNote}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
