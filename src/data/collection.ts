export interface LipstickShade {
  id: string;
  index: string;
  name: string;
  shadeLabel: string;
  finish: string;
  undertone: string;
  swatchHex: string;
  price: number;
  description: string;
  image: string;
  alt: string;
  modelImage: string;
  modelAlt: string;
  isCustom?: false;
}

export interface CustomEditProduct {
  id: 'the-custom-edit';
  index: string;
  name: string;
  shadeLabel: string;
  finish: string;
  undertone: string;
  defaultHex: string;
  price: number;
  description: string;
  image: string;
  alt: string;
  isCustom: true;
}

export type ISOProduct = LipstickShade | CustomEditProduct;

export interface CuratedSwatch {
  name: string;
  hex: string;
}

/**
 * Format numeric amounts strictly as Indian Rupees (INR), e.g. ₹3,999.
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Validate and normalize a hex colour code to uppercase #RRGGBB.
 */
export function normalizeHex(hex: string): string | null {
  const cleaned = hex.trim().toUpperCase();
  if (/^#[0-9A-F]{6}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

export const ISO_CUSTOM_SWATCHES: readonly CuratedSwatch[] = [
  { name: 'Rosewood', hex: '#8E444D' },
  { name: 'Cherry Wine', hex: '#6C182D' },
  { name: 'Mocha Nude', hex: '#966858' },
  { name: 'Dusty Mauve', hex: '#9E6E78' },
  { name: 'Ruby Red', hex: '#9E1624' },
  { name: 'Plum Velvet', hex: '#5B2340' },
  { name: 'Terracotta', hex: '#A94E3E' },
  { name: 'Soft Coral', hex: '#C86D62' },
  { name: 'Deep Merlot', hex: '#4B1422' },
  { name: 'Blush Rose', hex: '#C47D83' },
  { name: 'Cocoa Rose', hex: '#8B5555' },
  { name: 'Classic Wine', hex: '#742D42' },
] as const;

export const ISO_COLLECTION = {
  eyebrow: 'THE COLLECTION',
  headingLead: 'Find Your',
  headingAccent: 'Signature.',
  intro:
    'Six signature shades. One bespoke commission. Lacquered burgundy and brushed antique gold.',
  editEyebrow: 'THE CATALOGUE',
  editHeading: 'Six Signature Shades.',
  editIntro:
    'Hover any edition to reveal the shade on lips, or select to explore.',
  shades: [
    {
      id: 'signature-burgundy',
      index: '01',
      name: 'Signature Burgundy',
      shadeLabel: 'Deep Wine Burgundy',
      finish: 'Velvet Satin',
      undertone: 'Deep Wine Burgundy',
      swatchHex: '#5E1A30',
      price: 3999,
      description: 'Deep plum-wine clarity made for evening light.',
      image: '/images/iso-shade-burgundy.jpg',
      alt: 'ISO lipstick in Signature Burgundy, deep wine burgundy velvet-satin shade in lacquered burgundy and antique-gold tube',
      modelImage: '/images/products/signature-burgundy/portrait.jpg',
      modelAlt: 'Editorial beauty portrait of an adult female model wearing ISO Signature Burgundy deep wine lipstick in espresso satin styling',
    },
    {
      id: 'velvet-rose',
      index: '02',
      name: 'Velvet Rose',
      shadeLabel: 'Dusty Rose',
      finish: 'Velvet Satin',
      undertone: 'Dusty Rose',
      swatchHex: '#A65263',
      price: 3499,
      description: 'Softened dusty rose veiled in cool cocoa undertones.',
      image: '/images/iso-shade-velvet-rose.jpg',
      alt: 'ISO lipstick in Velvet Rose, dusty rose velvet-satin shade in lacquered burgundy and antique-gold tube',
      modelImage: '/images/products/velvet-rose/portrait.jpg',
      modelAlt: 'Editorial beauty portrait of an adult female model wearing ISO Velvet Rose dusty rose lipstick in draped pale ivory silk',
    },
    {
      id: 'nude-poetry',
      index: '03',
      name: 'Nude Poetry',
      shadeLabel: 'Warm Rose Nude',
      finish: 'Velvet Satin',
      undertone: 'Warm Rose Nude',
      swatchHex: '#A87262',
      price: 3799,
      description: 'Toasted rosewood warmth. Second-skin composure.',
      image: '/images/iso-shade-nude-poetry.jpg',
      alt: 'ISO lipstick in Nude Poetry, warm rose nude velvet-satin shade in lacquered burgundy and antique-gold tube',
      modelImage: '/images/products/nude-poetry/portrait.jpg',
      modelAlt: 'Editorial beauty portrait of an adult female model wearing ISO Nude Poetry warm rose nude lipstick in tailored ivory cashmere',
    },
    {
      id: 'crimson-muse',
      index: '04',
      name: 'Crimson Muse',
      shadeLabel: 'Classic Crimson Red',
      finish: 'Velvet Satin',
      undertone: 'Classic Crimson Red',
      swatchHex: '#A21826',
      price: 2999,
      description: 'Classic blue-balanced crimson with controlled satin lustre.',
      image: '/images/iso-shade-crimson-muse.jpg',
      alt: 'ISO lipstick in Crimson Muse, classic crimson red velvet-satin shade in lacquered burgundy and antique-gold tube',
      modelImage: '/images/products/crimson-muse/portrait.jpg',
      modelAlt: 'Editorial beauty portrait of an adult female model wearing ISO Crimson Muse classic crimson red lipstick in a sculptural black collar',
    },
    {
      id: 'plum-reverie',
      index: '05',
      name: 'Plum Reverie',
      shadeLabel: 'Rich Plum Berry',
      finish: 'Velvet Satin',
      undertone: 'Rich Plum Berry',
      swatchHex: '#5B2340',
      price: 3699,
      description: 'Velvet plum-berry depth with hushed violet undertone.',
      image: '/images/iso-shade-plum-reverie.jpg',
      alt: 'ISO lipstick in Plum Reverie, rich plum berry velvet-satin shade in lacquered burgundy and antique-gold tube',
      modelImage: '/images/products/plum-reverie/portrait.jpg',
      modelAlt: 'Editorial beauty portrait of an adult female model wearing ISO Plum Reverie rich plum berry lipstick against a deep plum backdrop',
    },
    {
      id: 'mocha-muse',
      index: '06',
      name: 'Mocha Muse',
      shadeLabel: 'Warm Mocha Brown',
      finish: 'Velvet Satin',
      undertone: 'Warm Mocha Brown',
      swatchHex: '#734739',
      price: 3299,
      description: 'Roasted espresso-cocoa warmth balanced for understated polish.',
      image: '/images/iso-shade-mocha-muse.jpg',
      alt: 'ISO lipstick in Mocha Muse, warm mocha brown velvet-satin shade in lacquered burgundy and antique-gold tube',
      modelImage: '/images/products/mocha-muse/portrait.jpg',
      modelAlt: 'Editorial beauty portrait of an adult female model wearing ISO Mocha Muse warm mocha brown lipstick in sunlit ivory knitwear',
    },
  ] satisfies readonly LipstickShade[],
  customEdit: {
    id: 'the-custom-edit',
    index: 'BESPOKE',
    name: 'The Custom Edit',
    shadeLabel: 'Personalised Shade',
    finish: 'Velvet Satin',
    undertone: 'Bespoke Pigment',
    defaultHex: '#6C182D',
    price: 3599,
    description:
      'Commission your own colour in the ISO formula. Choose from twelve curated tones or dial any exact hue — poured inside our signature burgundy lacquer and brushed gold collar.',
    image: '/images/iso-shade-burgundy.jpg',
    alt: 'ISO The Custom Edit bespoke lipstick housed in signature lacquered burgundy and antique-gold packaging',
    isCustom: true,
  } satisfies CustomEditProduct,
} as const;

/**
 * Authoritative seven-entry catalog (six ready-made shades + bespoke Custom Edit)
 * used across Collection, Product Detail Pages, Modal, and Cart pricing.
 */
export const ISO_PRODUCTS: readonly ISOProduct[] = [
  ...ISO_COLLECTION.shades,
  ISO_COLLECTION.customEdit,
];
