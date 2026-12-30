export interface IsoEditItem {
  id: string;
  plate: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  aspect: 'portrait' | 'landscape';
  objectPosition?: string;
}

/**
 * Curated visual campaign gallery for /the-iso-edit.
 * Reuses existing original high-fashion adult (21+) ISO campaign imagery
 * (no duplicate assets, no celebrity likenesses).
 */
export const ISO_EDIT_GALLERY = {
  eyebrow: 'THE ISO EDIT',
  headingLead: 'Campaign',
  headingAccent: 'Archive.',
  intro: 'High-fashion beauty portraits, shade studies, and sculptural still lifes.',
  items: [
    {
      id: 'edit-burgundy',
      plate: '01',
      title: 'Signature Burgundy',
      category: 'Beauty Portrait',
      image: '/images/iso-model-burgundy.jpg',
      alt: 'Editorial beauty portrait of an adult female model wearing ISO Signature Burgundy lipstick in espresso satin styling',
      aspect: 'portrait',
      objectPosition: 'object-top',
    },
    {
      id: 'edit-crimson',
      plate: '02',
      title: 'Crimson Muse',
      category: 'Beauty Portrait',
      image: '/images/iso-model-crimson-muse.jpg',
      alt: 'Editorial beauty portrait of an adult female model wearing ISO Crimson Muse lipstick in a black sculptural collar',
      aspect: 'portrait',
      objectPosition: 'object-top',
    },
    {
      id: 'edit-silk-lacquer',
      plate: '03',
      title: 'Silk & Lacquer',
      category: 'Still Life',
      image: '/images/iso-campaign-plate-02.jpg',
      alt: 'Luxury still life of the open burgundy and brushed antique-gold ISO lipstick resting among raw ivory silk folds',
      aspect: 'landscape',
    },
    {
      id: 'edit-velvet-rose',
      plate: '04',
      title: 'Velvet Rose',
      category: 'Beauty Portrait',
      image: '/images/iso-model-velvet-rose.jpg',
      alt: 'Editorial beauty portrait of an adult female model wearing ISO Velvet Rose dusty rose lipstick in ivory silk',
      aspect: 'portrait',
      objectPosition: 'object-top',
    },
    {
      id: 'edit-nude-poetry',
      plate: '05',
      title: 'Nude Poetry',
      category: 'Beauty Portrait',
      image: '/images/iso-model-nude-poetry.jpg',
      alt: 'Editorial beauty portrait of an adult female model wearing ISO Nude Poetry warm rose nude lipstick in cashmere',
      aspect: 'portrait',
      objectPosition: 'object-top',
    },
    {
      id: 'edit-ivory-wine',
      plate: '06',
      title: 'Ivory & Wine',
      category: 'Application Portrait',
      image: '/images/iso-campaign-plate-01.jpg',
      alt: 'Editorial portrait of an adult woman draped in warm raw ivory silk holding the burgundy and antique-gold ISO lipstick',
      aspect: 'portrait',
      objectPosition: 'object-top',
    },
    {
      id: 'edit-our-story',
      plate: '07',
      title: 'Quiet Poise',
      category: 'Campaign Plate',
      image: '/images/iso-our-story.jpg',
      alt: 'Wide editorial portrait of an adult woman wearing deep burgundy lipstick in ivory drapery against a wine studio wall',
      aspect: 'landscape',
      objectPosition: 'object-[68%_22%] sm:object-center',
    },
    {
      id: 'edit-travertine',
      plate: '08',
      title: 'Pigment Study',
      category: 'Texture & Form',
      image: '/images/iso-brand-philosophy.jpg',
      alt: 'Deep burgundy lipstick pigment smear across warm ivory travertine beside an unbranded ISO lipstick tube',
      aspect: 'portrait',
    },
    {
      id: 'edit-marble',
      plate: '09',
      title: 'Burgundy Architecture',
      category: 'Product Study',
      image: '/images/iso-product-formula.jpg',
      alt: 'Macro studio photograph of the open ISO lipstick standing beside its detached cap on veined dark burgundy marble',
      aspect: 'portrait',
    },
    {
      id: 'edit-application',
      plate: '10',
      title: 'The Founding Stroke',
      category: 'Macro Study',
      image: '/images/iso-hero-campaign.jpg',
      alt: 'Extreme close-up editorial photograph of deep burgundy ISO lipstick being applied to lips',
      aspect: 'landscape',
      objectPosition: 'object-[70%_24%] sm:object-center',
    },
  ] satisfies readonly IsoEditItem[],
} as const;
