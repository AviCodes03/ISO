export interface FormulaQuality {
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export const ISO_PHILOSOPHY = {
  eyebrow: 'THE PHILOSOPHY',
  headingLead: 'More Than Colour.',
  headingAccent: 'A Statement.',
  paragraphs: [
    'Colour has always been the quietest way to enter a room and the last thing remembered. ISO was conceived around that single truth — crafting lipstick not as camouflage, but as an unmistakable signature of individuality.',
    'Every silhouette, finish, and pigment is pared back to what matters: expressive depth, effortless poise, and the confidence to speak before you say a word.',
  ],
  pullLine: 'Individuality, distilled into a single stroke.',
  image: {
    src: '/images/iso-brand-philosophy.jpg',
    alt: 'Editorial still life of a rich deep burgundy lipstick pigment smear across warm ivory travertine beside an unbranded burgundy and antique gold ISO lipstick tube',
    caption: 'FIG. 01 — PIGMENT STUDY ON TRAVERTINE',
    placeholderHint: 'public/images/iso-brand-philosophy.jpg · 3:4 portrait',
  },
} as const;

export const ISO_FORMULA = {
  eyebrow: 'THE ISO FORMULA',
  headingLead: 'Colour,',
  headingAccent: 'Without Compromise.',
  intro:
    'Engineered like couture tailoring — dense pigment suspended in a feather-light, velvet-satin matrix that moves naturally with the lips.',
  image: {
    src: '/images/iso-product-formula.jpg',
    alt: 'Macro studio photograph of an open unbranded deep burgundy and antique gold ISO lipstick standing beside its detached cap against dark burgundy stone',
    caption: 'NO. 01 — VELVET BURGUNDY ARCHITECTURE',
    placeholderHint: 'public/images/iso-product-formula.jpg · 3:4 portrait',
  },
  qualities: [
    {
      index: '01',
      title: 'Rich Pigment',
      subtitle: 'Expressive Colour Payoff',
      description:
        'Finely milled colour intensity delivers saturated, true-to-bullet depth from the very first pass — never heavy, never chalky.',
    },
    {
      index: '02',
      title: 'Smooth Application',
      subtitle: 'Glides On Effortlessly',
      description:
        'A refined emollient blend warms upon contact, tracing the contour of the lips with calm precision and zero drag.',
    },
    {
      index: '03',
      title: 'Lightweight Feel',
      subtitle: 'Comfortable, Weightless Wear',
      description:
        'Designed to disappear the moment it settles — a supple, breathable veil that keeps lips soft and unburdened all day.',
    },
    {
      index: '04',
      title: 'Lasting Impression',
      subtitle: 'Colour Built To Stay',
      description:
        'Anchored to hold its poise through conversation and evening light, softening gracefully into a refined, lingering stain.',
    },
  ] satisfies readonly FormulaQuality[],
} as const;
