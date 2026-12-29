export interface NavItem {
  label: string;
  href: string;
}

export const ISO_BRAND = {
  name: 'ISO',
  tagline: 'COLOUR THAT SPEAKS.',
  ctaLabel: 'DISCOVER THE COLLECTION',
  ctaHref: '#the-collection',
  shopLabel: 'SHOP THE EDIT',
  heroEyebrow: 'NO. 01 — SIGNATURE BURGUNDY',
  heroImage: {
    src: '/images/iso-hero-campaign.jpg',
    alt: 'Extreme close-up beauty editorial photograph of a model’s lower face applying deep burgundy ISO lipstick',
  },
} as const;

export const ISO_NAV_ITEMS: readonly NavItem[] = [
  { label: 'THE BRAND', href: '#the-brand' },
  { label: 'THE COLLECTION', href: '#the-collection' },
  { label: 'OUR STORY', href: '#our-story' },
] as const;

/**
 * Shared Framer Motion easing curves matching the CSS tokens in index.css.
 */
export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;
export const EDITORIAL_EASE = [0.65, 0, 0.35, 1] as const;
