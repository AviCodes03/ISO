export interface IsoLetterMeaning {
  letter: string;
  word: string;
  note: string;
}

export const ISO_MEANING = {
  eyebrow: 'THE NAME',
  headingLead: 'Three Letters.',
  headingAccent: 'One Philosophy.',
  intro:
    'Short, architectural, and intentionally unadorned — ISO is named for balance, light, and the unmistakable clarity of choosing your own tone.',
  letters: [
    {
      letter: 'I',
      word: 'Individuality',
      note: 'Colour never meant to mask who you are — only to sharpen what is already present.',
    },
    {
      letter: 'S',
      word: 'Statement',
      note: 'Quiet conviction distilled into a single deliberate line of velvet-satin pigment.',
    },
    {
      letter: 'O',
      word: 'Originality',
      note: 'Five restrained expressions built for permanence rather than passing seasons.',
    },
  ] satisfies readonly IsoLetterMeaning[],
} as const;

export const ISO_INSPIRATION = {
  eyebrow: 'BRAND INSPIRATION',
  headingLead: 'Born Between',
  headingAccent: 'Light & Lacquer.',
  copy: [
    'ISO draws from tactile architectural materials — veined dark marble, unbleached ivory silk, brushed brass, and the deep natural density of red wine.',
    'Every choice removes excess so the silhouette feels calm in the hand and unmistakable on the lips.',
  ],
  image: {
    src: '/images/iso-brand-philosophy.jpg',
    alt: 'Rich deep burgundy lipstick pigment smear across warm ivory travertine beside an unbranded burgundy and antique-gold ISO lipstick tube',
    caption: 'STUDIO STUDY — PIGMENT & TRAVERTINE',
  },
} as const;
