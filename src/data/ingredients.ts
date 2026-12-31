export interface IngredientPlaceholderItem {
  index: string;
  name: string;
  role: string;
  statusLabel: string;
  description: string;
  swatchHex: string;
  icon: 'pigment' | 'oil' | 'wax' | 'comfort';
}

/**
 * Editorial placeholder content for the Homepage Ingredients / Formula section.
 * Intentionally contains NO fabricated or unverified INCI lists or clinical claims —
 * every entry is clearly labelled as provisional placeholder content pending final
 * laboratory formula verification.
 */
export const ISO_INGREDIENTS = {
  eyebrow: 'THE FORMULA · PROVISIONAL SPECIFICATION',
  headingLead: 'Crafted From',
  headingAccent: 'Pure Intention.',
  intro:
    'Every ISO bullet is conceived as a balance of saturated colour, controlled glide, and quiet skin comfort. Verified laboratory INCI details will replace these provisional entries before commercial release.',
  disclaimerTag: 'Placeholder Formula Notes',
  disclaimerBody:
    'Verified ingredient names, origin disclosures, and allergen documentation will be published here upon final laboratory sign-off.',
  items: [
    {
      index: '01',
      name: 'Colour Pigment Matrix',
      role: 'Placeholder · Intensity Phase',
      statusLabel: 'INCI Pending',
      description:
        'Reserved slot for the verified finely milled pigment blend responsible for rich, uniform first-pass saturation across every shade.',
      swatchHex: '#4A071D',
      icon: 'pigment',
    },
    {
      index: '02',
      name: 'Conditioning Oil Phase',
      role: 'Placeholder · Softening Base',
      statusLabel: 'INCI Pending',
      description:
        'Reserved slot for verified emollient oils designed to melt gently on contact and support effortless, cushioned application.',
      swatchHex: '#70152F',
      icon: 'oil',
    },
    {
      index: '03',
      name: 'Structuring Wax System',
      role: 'Placeholder · Shape & Glide',
      statusLabel: 'INCI Pending',
      description:
        'Reserved slot for the verified wax architecture that maintains bullet integrity and allows clean, composed precision along the lip edge.',
      swatchHex: '#C47D91',
      icon: 'wax',
    },
    {
      index: '04',
      name: 'Comfort & Finish Complex',
      role: 'Placeholder · Surface Poise',
      statusLabel: 'INCI Pending',
      description:
        'Reserved slot for verified antioxidant and finish-balancing components to be confirmed by laboratory testing prior to launch.',
      swatchHex: '#C6A46A',
      icon: 'comfort',
    },
  ] satisfies readonly IngredientPlaceholderItem[],
  inciNote:
    'Provisional Disclosure — Final verified INCI listing and full formula documentation will appear here prior to release.',
} as const;
