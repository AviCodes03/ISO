export interface CampaignPlate {
  id: string;
  plateNumber: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
  placeholderHint: string;
}

export const ISO_CAMPAIGN = {
  eyebrow: 'THE ISO CAMPAIGN',
  headingLead: 'An Expression',
  headingAccent: 'of Colour.',
  intro: 'Six visual studies in pigment, poise, and studio light.',
  plates: [
    {
      id: 'plate-01',
      plateNumber: 'PLATE 01',
      title: 'Signature Burgundy',
      caption: 'Deep plum-wine velvet satin in espresso silk and chiaroscuro light.',
      image: '/images/iso-model-burgundy.jpg',
      alt: 'Editorial beauty portrait of an adult female model wearing ISO Signature Burgundy deep wine lipstick in espresso satin styling',
      placeholderHint: 'public/images/iso-model-burgundy.jpg · 3:4 portrait',
    },
    {
      id: 'plate-02',
      plateNumber: 'PLATE 02',
      title: 'Crimson Muse',
      caption: 'Classic blue-balanced ruby against sculptural black tailoring.',
      image: '/images/iso-model-crimson-muse.jpg',
      alt: 'Editorial beauty portrait of an adult female model wearing ISO Crimson Muse classic crimson red lipstick in a sculptural black collar',
      placeholderHint: 'public/images/iso-model-crimson-muse.jpg · 3:4 portrait',
    },
    {
      id: 'plate-03',
      plateNumber: 'PLATE 03',
      title: 'Silk & Lacquer',
      caption: 'Lacquered burgundy and brushed antique gold among raw ivory folds.',
      image: '/images/iso-campaign-plate-02.jpg',
      alt: 'Luxury still-life campaign photograph of the open burgundy and brushed antique-gold ISO lipstick resting among folds of warm ivory silk over deep wine shadow',
      placeholderHint: 'public/images/iso-campaign-plate-02.jpg · 16:9 landscape',
    },
    {
      id: 'plate-04',
      plateNumber: 'PLATE 04',
      title: 'Velvet Rose',
      caption: 'Muted dusty rose worn in calm diffused ivory daylight.',
      image: '/images/iso-model-velvet-rose.jpg',
      alt: 'Editorial beauty portrait of an adult female model wearing ISO Velvet Rose dusty rose lipstick in draped pale ivory silk',
      placeholderHint: 'public/images/iso-model-velvet-rose.jpg · 3:4 portrait',
    },
    {
      id: 'plate-05',
      plateNumber: 'PLATE 05',
      title: 'Nude Poetry',
      caption: 'Warm spiced rose-nude illuminated by late-afternoon studio sun.',
      image: '/images/iso-model-nude-poetry.jpg',
      alt: 'Editorial beauty portrait of an adult female model wearing ISO Nude Poetry warm rose nude lipstick in tailored ivory cashmere',
      placeholderHint: 'public/images/iso-model-nude-poetry.jpg · 3:4 portrait',
    },
    {
      id: 'plate-06',
      plateNumber: 'PLATE 06',
      title: 'Portrait in Ivory & Wine',
      caption: 'Signature Burgundy applied against warm ivory plaster.',
      image: '/images/iso-campaign-plate-01.jpg',
      alt: 'Editorial beauty portrait of an adult woman wearing deep burgundy ISO lipstick draped in warm raw ivory silk with soft wine shadows',
      placeholderHint: 'public/images/iso-campaign-plate-01.jpg · 3:4 portrait',
    },
  ] satisfies readonly CampaignPlate[],
} as const;

export const ISO_FINAL_STATEMENT = {
  eyebrow: 'THE FINAL NOTE',
  statementLead: 'Colour is not just worn.',
  statementAccent: 'It is remembered.',
  supportingCopy: 'Deep lacquer. Brushed gold. Unmistakable pigment.',
  ctaLabel: 'DISCOVER THE COLLECTION',
  ctaHref: '#the-collection',
  image: {
    src: '/images/iso-product-formula.jpg',
    alt: 'Studio macro photograph of the open ISO Signature Burgundy lipstick beside its detached cap on veined dark burgundy marble',
    caption: 'NO. 01 — SIGNATURE BURGUNDY',
  },
} as const;

export const ISO_FOOTER = {
  navHeading: 'Explore',
  links: [
    { label: 'The Brand', href: '#the-brand' },
    { label: 'The Formula', href: '#the-formula' },
    { label: 'The Collection', href: '#the-collection' },
    { label: 'Our Story', href: '#our-story' },
    { label: 'The Campaign', href: '#the-campaign' },
    { label: 'Back to Top', href: '#top' },
  ],
  socialHeading: 'Connect',
  socialPlaceholders: [
    { label: 'Instagram', status: 'Placeholder' },
    { label: 'Pinterest', status: 'Placeholder' },
    { label: 'Editorial Journal', status: 'Placeholder' },
  ],
  houseNote: 'Expressive pigment, sculptural form, quiet confidence.',
} as const;
