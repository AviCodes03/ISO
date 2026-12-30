export interface ArchivePortrait {
  id: string;
  src: string;
  alt: string;
  title: string;
  label: string;
  caption: string;
  objectPosition?: string;
}

/**
 * Editorial media archive for /the-iso-edit.
 * Pure visual storytelling — zero prices, shopping controls, or product specifications.
 * Preserves the user-supplied model photographs verbatim alongside distinct fair, olive,
 * East Asian, South Asian, and deep brown-skinned adult (21+) ISO editorial portraits.
 * Every image path below appears exactly once across the page.
 */
export const ISO_EDIT_ARCHIVE = {
  hero: {
    image: '/images/iso-burgundy-campaign.webp',
    alt: 'ISO burgundy annual beauty campaign featuring editorial portraits and lipstick close-ups',
    eyebrow: 'ISO PRESENTS',
    title: 'THE ISO EDIT',
    statement:
      'A collection of faces, moments and campaigns that define the world of ISO.',
  },
  about: {
    eyebrow: 'ABOUT THE ISO EDIT',
    heading: 'A YEAR IN THE ART OF COLOUR.',
    paragraphs: [
      'The ISO Edit is our annual celebration of beauty, individuality and creative expression.',
      'Throughout the year, we bring together distinctive faces, artistic direction and carefully imagined campaigns to tell stories that go beyond colour. Each campaign captures a different mood, personality and interpretation of beauty.',
      'From intimate beauty portraits to cinematic fashion editorials, The ISO Edit is a visual journal of the people, moments and creative ideas that shape the world of ISO.',
      'More than a collection of photographs, it is our way of celebrating the art of expression.',
    ],
    plate: {
      id: 'sunlit-burgundy-study',
      src: '/images/iso-edit-sunlit-burgundy.jpg',
      alt: 'High-fashion editorial portrait of an adult female model with closed eyes in diagonal sunlight wearing deep matte burgundy lipstick, matching oxblood nails, and gold jewellery',
      label: 'AN ISO CAMPAIGN',
      title: 'Shadow & Velvet',
      caption: 'Diagonal daylight across deep matte burgundy and sculpted gold.',
      objectPosition: 'object-top',
    },
  },
  featured: {
    id: 'face-of-iso',
    src: '/images/iso-philosophy-model.webp',
    alt: 'Official ISO campaign portrait of an adult female model applying matte rose-brown lipstick against a deep crimson wall',
    label: 'THE FACE OF ISO',
    title: 'Unmistakable Presence.',
    caption: 'An intimate study in expression, precision, and quiet authority.',
    objectPosition: 'object-top',
  },
  diptych: {
    label: 'BEAUTY IN EVERY SHADE',
    heading: 'Contrast & Character.',
    left: {
      id: 'diptych-crimson',
      src: '/images/products/crimson-muse/portrait.jpg',
      alt: 'Editorial beauty portrait of a deep brown-skinned adult model in a sculpted matte-black collar wearing classic crimson lipstick',
      label: 'AN ISO CAMPAIGN',
      title: 'Evening Authority',
      caption: 'Sculpted tailoring and luminous crimson light.',
      objectPosition: 'object-top',
    },
    right: {
      id: 'diptych-platinum',
      src: '/images/products/custom-edit/portrait.jpg',
      alt: 'Editorial beauty portrait of a fair-skinned adult model with slicked-back platinum hair and deep cherry-plum lipstick',
      label: 'BEYOND THE ORDINARY',
      title: 'Modern Restraint',
      caption: 'Porcelain skin, bare eyes, and a single bold stroke.',
      objectPosition: 'object-top',
    },
  },
  widePoster: {
    id: 'wide-poster',
    src: '/images/iso-campaign-poster.webp',
    alt: 'ISO campaign close-up portrait of an adult female model wearing deep wine-burgundy lipstick and a ruby drop earring',
    label: 'AN ISO CAMPAIGN',
    title: 'Nocturne in Wine',
    caption: 'Chiaroscuro studio light and sculptural serenity.',
    objectPosition: 'object-[68%_18%] sm:object-center',
  },
  triadArt: {
    label: 'THE ART OF COLOUR',
    heading: 'Three Voices in Daylight.',
    items: [
      {
        id: 'triad-south-asian',
        src: '/images/products/nude-poetry/portrait.jpg',
        alt: 'Editorial beauty portrait of a South Asian adult model in warm ivory cashmere wearing warm rose-nude lipstick',
        label: 'STUDY I',
        title: 'Warm Neutrality',
        caption: 'Sunlit cashmere and natural skin grain.',
        objectPosition: 'object-top',
      },
      {
        id: 'triad-east-asian',
        src: '/images/products/velvet-rose/portrait.jpg',
        alt: 'Editorial beauty portrait of an East Asian adult model with sleek chin-length bob wearing dusty rose lipstick in ivory silk',
        label: 'STUDY II',
        title: 'Quiet Poise',
        caption: 'Champagne daylight and diffused rose.',
        objectPosition: 'object-top',
      },
      {
        id: 'triad-warm-brown',
        src: '/images/products/mocha-muse/portrait.jpg',
        alt: 'Editorial beauty portrait of a warm medium-brown adult model in sunlit ivory knitwear with natural freckles',
        label: 'STUDY III',
        title: 'Roasted Warmth',
        caption: 'Late afternoon shadows and soft cocoa depth.',
        objectPosition: 'object-top',
      },
    ] satisfies readonly ArchivePortrait[],
  },
  beyondOrdinary: {
    label: 'BEYOND THE ORDINARY',
    heading: 'Light, Glass & Silhouette.',
    wide: {
      id: 'beyond-prism',
      src: '/images/products/custom-edit/campaign.jpg',
      alt: 'Contemporary fine-art beauty campaign portrait beside an optical glass prism casting burgundy reflections',
      label: 'INSTALLATION',
      title: 'Refracted Wine',
      caption: 'Gallery light bent through crystal across stone.',
      objectPosition: 'object-[62%_20%]',
    },
    tall: {
      id: 'beyond-black-collar',
      src: '/images/iso-model-crimson-muse.jpg',
      alt: 'Editorial portrait of a fair-skinned adult model with slicked-back dark hair in an architectural black collar',
      label: 'PORTRAIT',
      title: 'Sharp Focus',
      caption: 'Direct gaze, clean geometry, classic crimson.',
      objectPosition: 'object-top',
    },
  },
  quietStudies: {
    label: 'AN ISO CAMPAIGN',
    heading: 'Between Light & Shadow.',
    left: {
      id: 'quiet-sunlit',
      src: '/images/products/nude-poetry/campaign.jpg',
      alt: 'Wide sunlit editorial campaign portrait of a South Asian adult model against a warm sand-ivory wall',
      label: 'DAYLIGHT',
      title: 'Golden Silence',
      caption: 'Unrushed beauty in architectural warmth.',
      objectPosition: 'object-[68%_20%]',
    },
    right: {
      id: 'quiet-mediterranean',
      src: '/images/products/signature-burgundy/portrait.jpg',
      alt: 'Editorial beauty portrait of a Mediterranean adult model with sleek espresso low chignon wearing deep wine-burgundy lipstick',
      label: 'EVENING',
      title: 'Velvet Composure',
      caption: 'Low chignon, black silk, and deep wine clarity.',
      objectPosition: 'object-top',
    },
  },
  macroApplication: {
    id: 'macro-application',
    src: '/images/iso-hero-campaign.jpg',
    alt: 'Extreme close-up editorial photograph of deep burgundy lipstick being applied to lips',
    label: 'THE ART OF COLOUR',
    title: 'The First Stroke',
    caption: 'Every campaign begins with the texture of pigment on skin.',
    objectPosition: 'object-[70%_24%] sm:object-center',
  },
  silentPortraits: {
    label: 'ARCHIVE PLATES',
    heading: 'Silent Portraits.',
    items: [
      {
        id: 'silent-plum',
        src: '/images/products/plum-reverie/portrait.jpg',
        alt: 'Editorial beauty portrait of an adult woman draped in dark espresso satin against a deep plum backdrop',
        label: 'PLATE 01',
        title: 'Dusk in Satin',
        caption: 'Softly lit plum-berry depth.',
        objectPosition: 'object-top',
      },
      {
        id: 'silent-rose',
        src: '/images/iso-model-velvet-rose.jpg',
        alt: 'Editorial portrait of a fair-skinned adult woman with a soft romantic updo in pale blush silk',
        label: 'PLATE 02',
        title: 'Morning Veil',
        caption: 'Diffused light and gentle rose.',
        objectPosition: 'object-top',
      },
      {
        id: 'silent-ivory',
        src: '/images/iso-campaign-plate-01.jpg',
        alt: 'Editorial portrait of an adult woman draped in warm raw ivory silk holding a burgundy and antique-gold lipstick',
        label: 'PLATE 03',
        title: 'Ivory & Lacquer',
        caption: 'Tactile silk framed in warm shadow.',
        objectPosition: 'object-top',
      },
    ] satisfies readonly ArchivePortrait[],
  },
  closing: {
    id: 'closing-archive',
    src: '/images/iso-custom-edit-campaign.jpg',
    alt: 'ISO six-shade editorial portrait anthology depicting the distinct expressions of the house',
    label: 'BEAUTY IN EVERY SHADE',
    heading: 'Six Expressions. One House.',
    caption: 'An evolving annual archive of faces, colour, and creative direction.',
  },
} as const;
