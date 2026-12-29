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
  supportingLine: 'Confidence has its own colour.',
  paragraphs: [
    "Not made to blend in. Made to be remembered. Every shade is an expression of individuality, every application a statement of character. Because beauty is not about following a look. It's about creating your own.",
  ],
  pullLine: 'Wear your expression. Own your colour.',
  image: {
    src: '/images/iso-philosophy-model.webp',
    alt: 'Editorial beauty portrait of an adult female model applying lipstick against a deep burgundy-crimson backdrop',
    caption: 'FIG. 01 — APPLICATION STUDY',
    placeholderHint: 'public/images/iso-philosophy-model.webp · 1:1 square',
  },
} as const;

export const ISO_FORMULA = {
  eyebrow: 'THE ISO FORMULA',
  headingLead: 'Colour,',
  headingAccent: 'Without Compromise.',
  intro: 'Dense pigment in a feather-light velvet-satin veil.',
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
      description: 'True-to-bullet depth from the very first pass.',
    },
    {
      index: '02',
      title: 'Smooth Application',
      subtitle: 'Glides On Effortlessly',
      description: 'Warms on contact for calm, zero-drag precision.',
    },
    {
      index: '03',
      title: 'Lightweight Feel',
      subtitle: 'Weightless Wear',
      description: 'Breathable comfort that disappears as it sets.',
    },
    {
      index: '04',
      title: 'Lasting Impression',
      subtitle: 'Built To Stay',
      description: 'Softens gracefully into a lingering satin stain.',
    },
  ] satisfies readonly FormulaQuality[],
} as const;
