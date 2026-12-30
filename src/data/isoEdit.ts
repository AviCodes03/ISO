export interface ShowcaseModel {
  id: string;
  index: string;
  title: string;
  mood: string;
  src: string;
  alt: string;
  aspectClass: string;
  objectPosition: string;
}

/**
 * Curated Model Showcase Gallery for /the-iso-edit.
 * Exclusively features the user's selected portraits + signature campaign poster
 * (no calendar dates, no months, no shopping cards, zero duplicate photos).
 */
export const ISO_MODEL_SHOWCASE = {
  hero: {
    image: '/images/iso-burgundy-campaign.webp',
    alt: 'ISO burgundy luxury beauty campaign collage',
    eyebrow: 'ISO PRESENTS',
    title: 'THE ISO EDIT',
    statement: 'Bold faces, fearless colour, and the iconic portraits of ISO.',
  },
  about: {
    eyebrow: 'ABOUT THE ISO EDIT',
    headingLead: 'A Year-Long',
    headingAccent: 'Campaign.',
    paragraphs: [
      'The ISO Edit is our ongoing visual house journal — a year-long campaign created to showcase ISO lipsticks alongside the models who give each shade its character.',
      'Through shifting light, fearless direction, and intimate portraiture, every frame celebrates colour as attitude rather than decoration. Unhurried, unfiltered, and unmistakably ISO.',
    ],
    pillars: [
      { index: 'I', label: 'The House', note: 'Curated annual creative direction.' },
      { index: 'II', label: 'The Faces', note: 'Bold portraits shaped by attitude.' },
      { index: 'III', label: 'The Colour', note: 'Pigment, poise, and presence.' },
    ],
  },
  groupOne: {
    eyebrow: 'THE FACES OF ISO',
    heading: 'The Colour of Boldness.',
    sub: 'Three portraits of strength, light, and saturated colour.',
    models: [
      {
        id: 'model-noir-bangs',
        index: '01',
        title: 'Noir & Velvet',
        mood: 'Deep Burgundy · Direct Gaze',
        src: '/images/edit-calendar/model-noir-bangs.jpg',
        alt: 'Adult female model with dark bangs holding an open gold burgundy lipstick',
        aspectClass: 'aspect-[4/5]',
        objectPosition: 'object-top',
      },
      {
        id: 'iso-edit-sunlit-burgundy',
        index: '02',
        title: 'Shadow & Velvet',
        mood: 'Diagonal Sunlight · Matte Oxblood',
        src: '/images/iso-edit-sunlit-burgundy.jpg',
        alt: 'Adult female model with closed eyes in diagonal sunlight wearing deep matte burgundy lipstick',
        aspectClass: 'aspect-[2/3]',
        objectPosition: 'object-top',
      },
      {
        id: 'model-gold-glamour',
        index: '03',
        title: 'Champagne & Crimson',
        mood: 'Gold Shimmer · Satin Red',
        src: '/images/edit-calendar/model-gold-glamour.jpg',
        alt: 'Adult female model applying deep crimson lipstick against a shimmering champagne-gold backdrop',
        aspectClass: 'aspect-[3/4]',
        objectPosition: 'object-top',
      },
    ] satisfies readonly ShowcaseModel[],
  },
  groupTwo: {
    eyebrow: 'THE ART OF PRESENCE',
    heading: 'Sculpted in Light.',
    sub: 'Contrast, texture, and unapologetic poise across every frame.',
    models: [
      {
        id: 'model-sculptural-hoops',
        index: '04',
        title: 'Sculpted Silver',
        mood: 'Stark White · Deep Plum',
        src: '/images/edit-calendar/model-sculptural-hoops.jpg',
        alt: 'Adult female model against a stark white backdrop with sculptural silver hoops and deep plum lipstick',
        aspectClass: 'aspect-[2/3]',
        objectPosition: 'object-top',
      },
      {
        id: 'model-golden-fan',
        index: '05',
        title: 'Golden Fold',
        mood: 'Pleated Amber · Terracotta Rose',
        src: '/images/edit-calendar/model-golden-fan.jpg',
        alt: 'Adult female model beside a pleated metallic gold fan wearing warm terracotta-rose lipstick',
        aspectClass: 'aspect-[4/5]',
        objectPosition: 'object-top',
      },
      {
        id: 'model-velvet-noir',
        index: '06',
        title: 'Velvet Nocturne',
        mood: 'Crisp Studio · Espresso Plum',
        src: '/images/edit-calendar/model-velvet-noir.jpg',
        alt: 'Adult female model wearing dark espresso-plum lipstick and a textured black coat',
        aspectClass: 'aspect-[3/4]',
        objectPosition: 'object-top',
      },
    ] satisfies readonly ShowcaseModel[],
  },
  signature: {
    id: 'iso-campaign-poster',
    index: '07',
    eyebrow: 'THE SIGNATURE CAMPAIGN',
    title: 'Nocturne in Wine',
    mood: 'Deep Wine Burgundy · Chiaroscuro',
    src: '/images/iso-campaign-poster.webp',
    alt: 'ISO signature campaign portrait of an adult female model wearing deep wine-burgundy lipstick and a ruby drop earring',
  },
} as const;
