export interface NavItem {
  label: string;
  to: string;
  isHash?: boolean;
}

export const ISO_BRAND = {
  name: 'ISO',
  tagline: 'COLOUR THAT SPEAKS.',
  ctaLabel: 'DISCOVER THE COLLECTION',
  ctaHref: '/#the-collection',
  heroEyebrow: 'NO. 01 — SIGNATURE BURGUNDY',
  heroVideo: '/videos/iso-campaign-intro.mp4',
  heroPoster: '/images/iso-campaign-poster.webp',
} as const;

export const ISO_NAV_ITEMS: readonly NavItem[] = [
  { label: 'HOME', to: '/' },
  { label: 'THE COLLECTION', to: '/#the-collection', isHash: true },
  { label: 'THE ISO EDIT', to: '/the-iso-edit' },
  { label: 'OUR STORY', to: '/our-story' },
] as const;

/**
 * Shared Framer Motion easing curves matching the CSS tokens in index.css.
 */
export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;
export const EDITORIAL_EASE = [0.65, 0, 0.35, 1] as const;
