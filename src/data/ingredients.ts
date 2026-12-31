export interface FormulaHighlight {
  index: string;
  title: string;
  note: string;
  swatchHex: string;
}

/**
 * Minimal luxury editorial content for the Homepage Formula / Ingredients section.
 * Intentionally concise — provisional placeholder highlights pending verified INCI data.
 */
export const ISO_INGREDIENTS = {
  eyebrow: 'THE FORMULA',
  headingLead: 'Pure',
  headingAccent: 'Intention.',
  tagline:
    'Velvet pigment, effortless glide, and weightless comfort — sculpted into a single gesture.',
  highlights: [
    {
      index: '01',
      title: 'Rich Pigment',
      note: 'Colour Matrix',
      swatchHex: '#4A071D',
    },
    {
      index: '02',
      title: 'Silky Oils',
      note: 'Emollient Base',
      swatchHex: '#70152F',
    },
    {
      index: '03',
      title: 'Fine Waxes',
      note: 'Clean Glide',
      swatchHex: '#C47D91',
    },
    {
      index: '04',
      title: 'Soft Finish',
      note: 'Comfort Veil',
      swatchHex: '#C6A46A',
    },
  ] satisfies readonly FormulaHighlight[],
  disclaimer: 'Provisional highlights · Full INCI pending laboratory verification.',
} as const;
