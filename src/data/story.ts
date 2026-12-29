export interface StoryPillar {
  label: string;
  note: string;
}

export const ISO_STORY = {
  eyebrow: 'BEHIND THE COLOUR',
  headingLead: 'Every Colour',
  headingAccent: 'Has a Story.',
  image: {
    src: '/images/iso-our-story.jpg',
    alt: 'Cinematic beauty editorial portrait of an adult woman wearing deep burgundy ISO lipstick framed in warm ivory silk drapery against a deep wine studio wall',
    caption: 'CAMPAIGN PLATE — STUDY IN WINE & IVORY',
    archiveTag: 'ISO ARCHIVE',
    placeholderHint: 'public/images/iso-our-story.jpg · 16:9 landscape',
  },
  manifesto: {
    quote:
      'Colour is memory, composure, and the quiet decision to be seen exactly as you choose.',
    attribution: 'THE ISO HOUSE NOTE',
  },
  paragraphs: [
    'Four founding shades and one bespoke commission — edited for permanence, balanced in the hand, and worn on your terms.',
  ],
  pillars: [
    {
      label: 'Expression',
      note: 'Adapts to skin, light, and mood.',
    },
    {
      label: 'Individuality',
      note: 'Distinct voices, zero noise.',
    },
    {
      label: 'Freedom',
      note: 'Honest pigment and calm poise.',
    },
  ] satisfies readonly StoryPillar[],
} as const;
