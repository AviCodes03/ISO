export interface ProductGalleryImage {
  src: string;
  alt: string;
  label: string;
  objectPosition?: string;
}

export interface ProductFormulaHighlight {
  index: string;
  title: string;
  detail: string;
}

export interface ProductCampaignFrame {
  src: string;
  alt: string;
  eyebrow: string;
  caption: string;
  aspectClass: string;
  objectPosition?: string;
}

export interface ProductDetailEntry {
  /** URL slug used in /product/:slug */
  slug: string;
  /** Matches authoritative product ID inside src/data/collection.ts (and CartContext) */
  productId: string;
  index: string;
  route: string;
  /** Homepage hover reveal & product-page portrait */
  hoverPortrait: string;
  hoverPortraitAlt: string;
  /** Editorial mood line */
  campaignEyebrow: string;
  tagline: string;
  editorialStory: string;
  finishNote: string;
  packagingNote: string;
  /** Palette tone used for subtle accent washes */
  accentBg: string;
  accentHex: string;
  /** Ordered image gallery shown in Product Introduction */
  gallery: readonly ProductGalleryImage[];
  /**
   * Formula & Ingredients (ILLUSTRATIVE PLACEHOLDER INFORMATION).
   * Actual verified INCI listing is not yet available and must be updated
   * before commercial launch.
   */
  formula: {
    isIllustrativePlaceholder: true;
    placeholderNotice: string;
    heading: string;
    intro: string;
    textureImage: string;
    textureAlt: string;
    highlights: readonly ProductFormulaHighlight[];
    illustrativeInciPlaceholder: readonly string[];
  };
  /** Editorial "The Shade In Real Life" campaign spread */
  realLife: {
    eyebrow: string;
    heading: string;
    lead: string;
    frames: readonly ProductCampaignFrame[];
  };
  isCustom?: boolean;
}

const FORMULA_PLACEHOLDER_NOTICE =
  'Illustrative placeholder formulation notes — the verified INCI ingredient list will be published here once the final formulation is confirmed.';

/**
 * Authoritative product-page data for all five ISO editions.
 * Prices, names, and cart IDs are always resolved dynamically from src/data/collection.ts.
 */
export const ISO_PRODUCT_DETAILS: readonly ProductDetailEntry[] = [
  {
    slug: 'signature-burgundy',
    productId: 'signature-burgundy',
    index: '01',
    route: '/product/signature-burgundy',
    hoverPortrait: '/images/products/signature-burgundy/portrait.jpg',
    hoverPortraitAlt:
      'Editorial portrait of an adult female model wearing ISO Signature Burgundy deep wine-burgundy velvet-satin lipstick against a dark burgundy backdrop',
    campaignEyebrow: 'NO. 01 — THE SIGNATURE CAMPAIGN',
    tagline: 'Deep wine clarity designed for evening composure.',
    editorialStory:
      'Our founding shade sets the tone for the house: a saturated plum-burgundy balanced to avoid flat darkness or neon brightness. One stroke delivers architectural lip colour framed inside lacquered deep burgundy and brushed antique gold.',
    finishNote: 'Velvet Satin — luminous depth without gloss spill.',
    packagingNote: 'Heavyweight lacquered burgundy casing with brushed antique-gold collar.',
    accentBg: '#2C101B',
    accentHex: '#5E1A30',
    gallery: [
      {
        src: '/images/iso-shade-burgundy.jpg',
        alt: 'ISO Signature Burgundy lipstick upright on dark veined burgundy marble beside its resting cap',
        label: 'Studio',
        objectPosition: 'center',
      },
      {
        src: '/images/products/signature-burgundy/portrait.jpg',
        alt: 'Adult female model wearing ISO Signature Burgundy deep wine lipstick in black silk high-neck styling',
        label: 'On Lips',
        objectPosition: 'center top',
      },
      {
        src: '/images/products/signature-burgundy/campaign.jpg',
        alt: 'ISO Signature Burgundy lipstick resting on draped warm ivory silk in wine studio light',
        label: 'Still Life',
        objectPosition: 'center',
      },
      {
        src: '/images/products/signature-burgundy/texture.jpg',
        alt: 'Signature Burgundy creamy pigment smear beside the open lipstick on warm travertine stone',
        label: 'Texture',
        objectPosition: 'center',
      },
    ],
    formula: {
      isIllustrativePlaceholder: true,
      placeholderNotice: FORMULA_PLACEHOLDER_NOTICE,
      heading: 'Velvet Satin Architecture.',
      intro:
        'Conceived to pair high-impact wine pigment with a calm, supple feel on the lips. Final verified formulation documentation will replace the illustrative placeholder notes below prior to release.',
      textureImage: '/images/products/signature-burgundy/texture.jpg',
      textureAlt:
        'Macro study of ISO Signature Burgundy creamy lipstick pigment smear on warm honed travertine',
      highlights: [
        {
          index: '01',
          title: 'Rich Pigment',
          detail: 'Illustrative target: concentrated wine-burgundy payoff designed to register evenly on the first pass.',
        },
        {
          index: '02',
          title: 'Smooth Glide',
          detail: 'Illustrative target: balanced emollient base intended to contour cleanly along the lip line without tugging.',
        },
        {
          index: '03',
          title: 'Comfortable Wear',
          detail: 'Illustrative target: soft velvet-satin suspension formulated to feel weightless across hours of wear.',
        },
      ],
      illustrativeInciPlaceholder: [
        'Emollient ester & plant-derived wax matrix (placeholder — pending INCI confirmation)',
        'High-purity iron oxide & wine-burgundy colourant blend (placeholder — pending INCI confirmation)',
        'Conditioning botanical oil complex (placeholder — pending INCI confirmation)',
        'Antioxidant stabiliser system (placeholder — pending INCI confirmation)',
      ],
    },
    realLife: {
      eyebrow: 'THE SHADE IN REAL LIFE',
      heading: 'Chiaroscuro & Restraint.',
      lead: 'Photographed in low wine-lit studio contrast to reveal the true depth and natural satin grain of Signature Burgundy.',
      frames: [
        {
          src: '/images/products/signature-burgundy/portrait.jpg',
          alt: 'Editorial beauty portrait wearing ISO Signature Burgundy lipstick',
          eyebrow: 'CAMPAIGN PORTRAIT',
          caption: 'Deep wine-burgundy worn with sculpted espresso hair and black silk.',
          aspectClass: 'aspect-[3/4]',
          objectPosition: 'center top',
        },
        {
          src: '/images/products/signature-burgundy/closeup.jpg',
          alt: 'Macro close-up of the same model wearing ISO Signature Burgundy lipstick showing authentic lip texture',
          eyebrow: 'MACRO LIP STUDY',
          caption: 'True satin texture and precise cupid’s bow definition under directional light.',
          aspectClass: 'aspect-[4/3]',
          objectPosition: 'center',
        },
        {
          src: '/images/products/signature-burgundy/campaign.jpg',
          alt: 'ISO Signature Burgundy lipstick displayed on ivory silk',
          eyebrow: 'STILL LIFE EDITION',
          caption: 'Signature lacquered burgundy barrel paired with warm ivory silk.',
          aspectClass: 'aspect-[16/10]',
          objectPosition: 'center',
        },
      ],
    },
  },
  {
    slug: 'velvet-rose',
    productId: 'velvet-rose',
    index: '02',
    route: '/product/velvet-rose',
    hoverPortrait: '/images/products/velvet-rose/portrait.jpg',
    hoverPortraitAlt:
      'Editorial portrait of an adult female model wearing ISO Velvet Rose dusty rose velvet-satin lipstick in warm champagne light',
    campaignEyebrow: 'NO. 02 — THE VELVET ROSE CAMPAIGN',
    tagline: 'Soft dusty rose calibrated with quiet strength.',
    editorialStory:
      'Muted petal tones grounded by cool cocoa nuance. Velvet Rose brings soft-focus serenity to the face without dissolving into sheer neutrality — an effortless companion to champagne silk and daylight tailoring.',
    finishNote: 'Velvet Satin — diffused rose warmth with fine satin light.',
    packagingNote: 'Signature lacquered burgundy barrel with brushed antique-gold collar.',
    accentBg: '#3A1924',
    accentHex: '#A65263',
    gallery: [
      {
        src: '/images/iso-shade-velvet-rose.jpg',
        alt: 'ISO Velvet Rose lipstick upright on dark veined marble beside its resting cap',
        label: 'Studio',
        objectPosition: 'center',
      },
      {
        src: '/images/products/velvet-rose/portrait.jpg',
        alt: 'Adult female model with sleek jet-black bob wearing ISO Velvet Rose dusty rose lipstick',
        label: 'On Lips',
        objectPosition: 'center top',
      },
      {
        src: '/images/products/velvet-rose/campaign.jpg',
        alt: 'Wider editorial portrait of the same model wearing ISO Velvet Rose in warm rose-champagne light',
        label: 'Campaign',
        objectPosition: '70% 20%',
      },
      {
        src: '/images/products/velvet-rose/closeup.jpg',
        alt: 'Macro lip close-up of the same model wearing ISO Velvet Rose dusty rose lipstick',
        label: 'Close-Up',
        objectPosition: 'center',
      },
    ],
    formula: {
      isIllustrativePlaceholder: true,
      placeholderNotice: FORMULA_PLACEHOLDER_NOTICE,
      heading: 'Soft-Focus Velvet Satin.',
      intro:
        'Designed to lay down muted dusty rose pigment seamlessly while honouring natural lip texture. All ingredient entries below are illustrative placeholders pending verified INCI documentation.',
      textureImage: '/images/products/velvet-rose/texture.jpg',
      textureAlt:
        'Close-up macro photograph of ISO Velvet Rose dusty rose bullet emerging from brushed antique-gold collar',
      highlights: [
        {
          index: '01',
          title: 'Balanced Rose Pigment',
          detail: 'Illustrative target: dusty rose tone calibrated to avoid chalkiness across varied lighting.',
        },
        {
          index: '02',
          title: 'Effortless Layering',
          detail: 'Illustrative target: buildable satin film allowing soft diffused edges or crisp lining.',
        },
        {
          index: '03',
          title: 'Supple Cushion',
          detail: 'Illustrative target: non-drying velvety touch crafted for everyday composure.',
        },
      ],
      illustrativeInciPlaceholder: [
        'Cushiony ester & micro-wax blend (placeholder — pending INCI confirmation)',
        'Muted rose & cocoa-toned pigment dispersion (placeholder — pending INCI confirmation)',
        'Moisture-retaining emollient oil phase (placeholder — pending INCI confirmation)',
        'Texture-refining silica & antioxidant system (placeholder — pending INCI confirmation)',
      ],
    },
    realLife: {
      eyebrow: 'THE SHADE IN REAL LIFE',
      heading: 'Champagne Light & Calm.',
      lead: 'Three portraits of the same Velvet Rose campaign capturing how muted rose pigment adapts across portrait, profile, and macro framing.',
      frames: [
        {
          src: '/images/products/velvet-rose/campaign.jpg',
          alt: 'Wide editorial campaign portrait of model wearing ISO Velvet Rose in warm blush-champagne light',
          eyebrow: 'EDITORIAL CAMPAIGN',
          caption: 'Champagne-ivory silk paired with soft dusty rose luminosity.',
          aspectClass: 'aspect-[4/3]',
          objectPosition: '68% 20%',
        },
        {
          src: '/images/products/velvet-rose/portrait.jpg',
          alt: 'Medium close-up portrait of the same model wearing ISO Velvet Rose',
          eyebrow: 'STUDIO PORTRAIT',
          caption: 'Sleek architectural bob framing Velvet Rose in diffused studio daylight.',
          aspectClass: 'aspect-[3/4]',
          objectPosition: 'center top',
        },
        {
          src: '/images/products/velvet-rose/closeup.jpg',
          alt: 'Extreme macro lip close-up of the same model wearing ISO Velvet Rose lipstick',
          eyebrow: 'MACRO LIP STUDY',
          caption: 'Natural lip grain visible beneath a veil of velvet-satin dusty rose.',
          aspectClass: 'aspect-[4/3]',
          objectPosition: 'center',
        },
      ],
    },
  },
  {
    slug: 'nude-poetry',
    productId: 'nude-poetry',
    index: '03',
    route: '/product/nude-poetry',
    hoverPortrait: '/images/products/nude-poetry/portrait.jpg',
    hoverPortraitAlt:
      'Editorial portrait of an adult female model wearing ISO Nude Poetry warm rose-nude lipstick in sunlit ivory light',
    campaignEyebrow: 'NO. 03 — THE NUDE POETRY CAMPAIGN',
    tagline: 'Toasted rosewood warmth. Second-skin composure.',
    editorialStory:
      'A nude that reads as deliberate rather than erased. Nude Poetry pairs toasted terracotta undertone with soft rose warmth — built to echo sunlit ivory cashmere and quiet, unhurried confidence.',
    finishNote: 'Velvet Satin — warm rose-nude clarity with soft sunlit sheen.',
    packagingNote: 'Signature lacquered burgundy barrel with brushed antique-gold collar.',
    accentBg: '#3B2320',
    accentHex: '#A87262',
    gallery: [
      {
        src: '/images/iso-shade-nude-poetry.jpg',
        alt: 'ISO Nude Poetry lipstick upright on dark veined marble beside its resting cap',
        label: 'Studio',
        objectPosition: 'center',
      },
      {
        src: '/images/products/nude-poetry/portrait.jpg',
        alt: 'Adult female model in warm ivory cashmere wearing ISO Nude Poetry warm rose-nude lipstick',
        label: 'On Lips',
        objectPosition: 'center top',
      },
      {
        src: '/images/products/nude-poetry/campaign.jpg',
        alt: 'Wider sunlit editorial campaign shot of the same model wearing ISO Nude Poetry',
        label: 'Campaign',
        objectPosition: '70% 20%',
      },
      {
        src: '/images/products/nude-poetry/texture.jpg',
        alt: 'Macro smear of ISO Nude Poetry warm rose-nude pigment sculpted on honed cream travertine',
        label: 'Texture',
        objectPosition: 'center',
      },
    ],
    formula: {
      isIllustrativePlaceholder: true,
      placeholderNotice: FORMULA_PLACEHOLDER_NOTICE,
      heading: 'Second-Skin Satin Balance.',
      intro:
        'Formulated conceptually for effortless glide and balanced rose-nude warmth in natural daylight. Detailed ingredient entries below serve strictly as illustrative placeholders pending verified INCI confirmation.',
      textureImage: '/images/products/nude-poetry/texture.jpg',
      textureAlt:
        'Macro study of ISO Nude Poetry creamy warm rose-nude pigment smear on sunlit travertine stone',
      highlights: [
        {
          index: '01',
          title: 'Warm Neutral Depth',
          detail: 'Illustrative target: rose-brown neutrality crafted to flatter natural lip depth without washing out.',
        },
        {
          index: '02',
          title: 'Silky Tension',
          detail: 'Illustrative target: fine creamy emulsion designed to settle smoothly into natural lip lines.',
        },
        {
          index: '03',
          title: 'Day-to-Evening Ease',
          detail: 'Illustrative target: quiet satin luminosity suitable for unhurried daily wear.',
        },
      ],
      illustrativeInciPlaceholder: [
        'Botanical butter & lightweight ester carrier (placeholder — pending INCI confirmation)',
        'Warm iron oxide & toasted rose pigment blend (placeholder — pending INCI confirmation)',
        'Smoothing wax structure (placeholder — pending INCI confirmation)',
        'Preservation & antioxidant system (placeholder — pending INCI confirmation)',
      ],
    },
    realLife: {
      eyebrow: 'THE SHADE IN REAL LIFE',
      heading: 'Warm Ivory & Caramel Light.',
      lead: 'Photographed under directional golden-ivory sunlight to reveal Nude Poetry’s warmth, texture, and understated elegance.',
      frames: [
        {
          src: '/images/products/nude-poetry/campaign.jpg',
          alt: 'Wide editorial beauty campaign photograph of model wearing ISO Nude Poetry in warm sunlight',
          eyebrow: 'EDITORIAL CAMPAIGN',
          caption: 'Tailored ivory cashmere framed by architectural daylight shadows.',
          aspectClass: 'aspect-[4/3]',
          objectPosition: '68% 20%',
        },
        {
          src: '/images/products/nude-poetry/portrait.jpg',
          alt: 'Medium close-up portrait of the same model wearing ISO Nude Poetry',
          eyebrow: 'STUDIO PORTRAIT',
          caption: 'Natural skin warmth paired with calm rose-nude definition.',
          aspectClass: 'aspect-[3/4]',
          objectPosition: 'center top',
        },
        {
          src: '/images/products/nude-poetry/closeup.jpg',
          alt: 'Macro close-up of the same model’s lips wearing ISO Nude Poetry lipstick',
          eyebrow: 'MACRO LIP STUDY',
          caption: 'Fine natural lip grain beneath sunlit warm rose-nude satin.',
          aspectClass: 'aspect-[4/3]',
          objectPosition: 'center',
        },
      ],
    },
  },
  {
    slug: 'crimson-muse',
    productId: 'crimson-muse',
    index: '04',
    route: '/product/crimson-muse',
    hoverPortrait: '/images/products/crimson-muse/portrait.jpg',
    hoverPortraitAlt:
      'Editorial portrait of an adult female model wearing ISO Crimson Muse classic crimson-red lipstick against deep burgundy shadow',
    campaignEyebrow: 'NO. 04 — THE CRIMSON MUSE CAMPAIGN',
    tagline: 'Pure blue-balanced crimson. Unmistakable authority.',
    editorialStory:
      'A classic red refined to editorial precision. Blue-balanced pigment amplifies richness across every skin tone while our controlled velvet-satin sheen keeps the finish modern, sculptural, and unmistakably ISO.',
    finishNote: 'Velvet Satin — vivid crimson saturation with sculpted satin roll-off.',
    packagingNote: 'Signature lacquered burgundy barrel with brushed antique-gold collar.',
    accentBg: '#2F0D14',
    accentHex: '#A21826',
    gallery: [
      {
        src: '/images/iso-shade-crimson-muse.jpg',
        alt: 'ISO Crimson Muse lipstick upright on dark veined marble beside its resting cap',
        label: 'Studio',
        objectPosition: 'center',
      },
      {
        src: '/images/products/crimson-muse/portrait.jpg',
        alt: 'Adult female model in architectural black high-collar coat wearing ISO Crimson Muse classic red lipstick',
        label: 'On Lips',
        objectPosition: 'center top',
      },
      {
        src: '/images/products/crimson-muse/closeup.jpg',
        alt: 'Macro lip close-up of the same model wearing ISO Crimson Muse classic crimson lipstick',
        label: 'Close-Up',
        objectPosition: 'center',
      },
      {
        src: '/images/products/crimson-muse/texture.jpg',
        alt: 'Close-up macro photograph of ISO Crimson Muse bullet emerging from antique-gold collar',
        label: 'Bullet Macro',
        objectPosition: 'center',
      },
    ],
    formula: {
      isIllustrativePlaceholder: true,
      placeholderNotice: FORMULA_PLACEHOLDER_NOTICE,
      heading: 'Precision Crimson Density.',
      intro:
        'Built around clean colour saturation and crisp edge control so bold red holds its line gracefully. Ingredient details below are illustrative placeholders pending verified INCI confirmation.',
      textureImage: '/images/products/crimson-muse/texture.jpg',
      textureAlt:
        'Macro study of ISO Crimson Muse sculpted red lipstick bullet set inside brushed antique gold',
      highlights: [
        {
          index: '01',
          title: 'True Blue-Red Balance',
          detail: 'Illustrative target: calibrated crimson pigment intended to remain vivid without orange cast.',
        },
        {
          index: '02',
          title: 'Crisp Contour',
          detail: 'Illustrative target: cohesive wax-ester structure supporting sharp cupid’s bow definition.',
        },
        {
          index: '03',
          title: 'Controlled Sheen',
          detail: 'Illustrative target: luminous satin finish that resists heavy glossy migration.',
        },
      ],
      illustrativeInciPlaceholder: [
        'Structured natural & synthetic wax base (placeholder — pending INCI confirmation)',
        'High-chroma crimson colourant dispersion (placeholder — pending INCI confirmation)',
        'Cushioning emollient esters (placeholder — pending INCI confirmation)',
        'Antioxidant & stability complex (placeholder — pending INCI confirmation)',
      ],
    },
    realLife: {
      eyebrow: 'THE SHADE IN REAL LIFE',
      heading: 'Power in High Contrast.',
      lead: 'Captured under crimson-lit obsidian chiaroscuro to showcase the saturation, warmth, and architectural clarity of Crimson Muse.',
      frames: [
        {
          src: '/images/products/crimson-muse/portrait.jpg',
          alt: 'Editorial beauty portrait of model wearing ISO Crimson Muse classic crimson lipstick',
          eyebrow: 'CAMPAIGN PORTRAIT',
          caption: 'Sculpted matte-black tailoring paired with unapologetic classic crimson.',
          aspectClass: 'aspect-[3/4]',
          objectPosition: 'center top',
        },
        {
          src: '/images/products/crimson-muse/closeup.jpg',
          alt: 'Macro close-up of the same model wearing ISO Crimson Muse lipstick displaying rich satin texture',
          eyebrow: 'MACRO LIP STUDY',
          caption: 'Razor-clean lip contour and velvety red luminance in studio contrast.',
          aspectClass: 'aspect-[4/3]',
          objectPosition: 'center',
        },
      ],
    },
  },
  {
    slug: 'plum-reverie',
    productId: 'plum-reverie',
    index: '05',
    route: '/product/plum-reverie',
    hoverPortrait: '/images/products/plum-reverie/portrait.jpg',
    hoverPortraitAlt:
      'Editorial beauty portrait of an adult female model wearing ISO Plum Reverie rich plum berry lipstick against a moody plum backdrop',
    campaignEyebrow: 'NO. 05 — THE PLUM REVERIE CAMPAIGN',
    tagline: 'Velvet plum-berry depth with hushed evening mystery.',
    editorialStory:
      'A nocturnal study in violet-berry richness. Plum Reverie bridges deep wine and crushed mulberry — sculpted to deliver saturated dimension without heaviness, housed in lacquered burgundy and brushed antique gold.',
    finishNote: 'Velvet Satin — deep berry luminosity with calm satin lustre.',
    packagingNote: 'Signature lacquered burgundy barrel with brushed antique-gold collar.',
    accentBg: '#2B1122',
    accentHex: '#5B2340',
    gallery: [
      {
        src: '/images/iso-shade-plum-reverie.jpg',
        alt: 'ISO Plum Reverie lipstick upright on dark veined marble beside its resting cap',
        label: 'Studio',
        objectPosition: 'center',
      },
      {
        src: '/images/products/plum-reverie/portrait.jpg',
        alt: 'Adult female model wearing ISO Plum Reverie rich plum berry lipstick in espresso satin',
        label: 'On Lips',
        objectPosition: 'center top',
      },
      {
        src: '/images/products/plum-reverie/closeup.jpg',
        alt: 'Macro lip close-up of the same model wearing ISO Plum Reverie deep plum berry lipstick',
        label: 'Close-Up',
        objectPosition: 'center',
      },
      {
        src: '/images/products/plum-reverie/texture.jpg',
        alt: 'Close-up macro photograph of ISO Plum Reverie bullet emerging from brushed antique gold collar',
        label: 'Bullet Macro',
        objectPosition: 'center',
      },
    ],
    formula: {
      isIllustrativePlaceholder: true,
      placeholderNotice: FORMULA_PLACEHOLDER_NOTICE,
      heading: 'Velvet Berry Saturation.',
      intro:
        'Envisioned to hold deep plum-berry chroma smoothly across natural lip contours without dry patchiness. Ingredient entries below are illustrative placeholders pending verified INCI documentation.',
      textureImage: '/images/products/plum-reverie/texture.jpg',
      textureAlt:
        'Macro photograph of ISO Plum Reverie sculpted plum berry lipstick bullet inside brushed antique gold',
      highlights: [
        {
          index: '01',
          title: 'Deep Berry Payoff',
          detail: 'Illustrative target: cool plum-wine pigment engineered for even saturation from first contact.',
        },
        {
          index: '02',
          title: 'Balanced Slip',
          detail: 'Illustrative target: velvety emollient matrix designed for controlled, streak-free application.',
        },
        {
          index: '03',
          title: 'Supple Finish',
          detail: 'Illustrative target: soft satin film intended to remain comfortable through evening wear.',
        },
      ],
      illustrativeInciPlaceholder: [
        'Emollient ester & structured wax matrix (placeholder — pending INCI confirmation)',
        'Deep plum-berry & iron oxide pigment blend (placeholder — pending INCI confirmation)',
        'Conditioning botanical oil phase (placeholder — pending INCI confirmation)',
        'Antioxidant stability complex (placeholder — pending INCI confirmation)',
      ],
    },
    realLife: {
      eyebrow: 'THE SHADE IN REAL LIFE',
      heading: 'Dusk & Velvet Depth.',
      lead: 'Photographed against deep plum shadow to highlight the berry undertones and authentic satin texture of Plum Reverie.',
      frames: [
        {
          src: '/images/products/plum-reverie/portrait.jpg',
          alt: 'Editorial beauty portrait wearing ISO Plum Reverie rich plum berry lipstick',
          eyebrow: 'CAMPAIGN PORTRAIT',
          caption: 'Rich plum berry paired with draped espresso satin in low studio light.',
          aspectClass: 'aspect-[3/4]',
          objectPosition: 'center top',
        },
        {
          src: '/images/products/plum-reverie/closeup.jpg',
          alt: 'Macro close-up of the same model wearing ISO Plum Reverie lipstick',
          eyebrow: 'MACRO LIP STUDY',
          caption: 'Detailed velvet-satin sheen and crisp contour in directional evening light.',
          aspectClass: 'aspect-[4/3]',
          objectPosition: 'center',
        },
      ],
    },
  },
  {
    slug: 'mocha-muse',
    productId: 'mocha-muse',
    index: '06',
    route: '/product/mocha-muse',
    hoverPortrait: '/images/products/mocha-muse/portrait.jpg',
    hoverPortraitAlt:
      'Editorial beauty portrait of an adult female model wearing ISO Mocha Muse warm mocha brown lipstick in sunlit ivory knitwear',
    campaignEyebrow: 'NO. 06 — THE MOCHA MUSE CAMPAIGN',
    tagline: 'Roasted cocoa warmth. Quiet editorial polish.',
    editorialStory:
      'Inspired by warm espresso leather and sunlit travertine, Mocha Muse pairs rich toasted brown with subtle rosewood balance. Designed for effortless sophistication from morning light into dusk.',
    finishNote: 'Velvet Satin — warm cocoa-brown depth with soft diffused sheen.',
    packagingNote: 'Signature lacquered burgundy barrel with brushed antique-gold collar.',
    accentBg: '#2E1B16',
    accentHex: '#734739',
    gallery: [
      {
        src: '/images/iso-shade-mocha-muse.jpg',
        alt: 'ISO Mocha Muse lipstick upright on dark veined marble beside its resting cap',
        label: 'Studio',
        objectPosition: 'center',
      },
      {
        src: '/images/products/mocha-muse/portrait.jpg',
        alt: 'Adult female model in soft ivory knitwear wearing ISO Mocha Muse warm mocha brown lipstick',
        label: 'On Lips',
        objectPosition: 'center top',
      },
      {
        src: '/images/products/mocha-muse/closeup.jpg',
        alt: 'Macro lip close-up of the same model wearing ISO Mocha Muse warm mocha lipstick',
        label: 'Close-Up',
        objectPosition: 'center',
      },
      {
        src: '/images/products/mocha-muse/texture.jpg',
        alt: 'Close-up macro photograph of ISO Mocha Muse bullet emerging from brushed antique gold collar',
        label: 'Bullet Macro',
        objectPosition: 'center',
      },
    ],
    formula: {
      isIllustrativePlaceholder: true,
      placeholderNotice: FORMULA_PLACEHOLDER_NOTICE,
      heading: 'Warm Cocoa Texture.',
      intro:
        'Conceptualised for smooth roasted-brown glide with gentle satin softness that respects natural lip grain. Ingredient details below are illustrative placeholders pending verified INCI documentation.',
      textureImage: '/images/products/mocha-muse/texture.jpg',
      textureAlt:
        'Macro photograph of ISO Mocha Muse sculpted warm mocha brown lipstick bullet inside brushed antique gold',
      highlights: [
        {
          index: '01',
          title: 'Roasted Neutral Tone',
          detail: 'Illustrative target: warm brown balanced with soft rose nuance to keep skin bright.',
        },
        {
          index: '02',
          title: 'Creamy Precision',
          detail: 'Illustrative target: smooth wax-ester glide allowing effortless shaping with or without liner.',
        },
        {
          index: '03',
          title: 'Weightless Satin Feel',
          detail: 'Illustrative target: calm breathable wear tailored for everyday minimalism.',
        },
      ],
      illustrativeInciPlaceholder: [
        'Botanical emollient & ester matrix (placeholder — pending INCI confirmation)',
        'Roasted umber & iron oxide pigment blend (placeholder — pending INCI confirmation)',
        'Conditioning wax & oil suspension (placeholder — pending INCI confirmation)',
        'Antioxidant stabiliser system (placeholder — pending INCI confirmation)',
      ],
    },
    realLife: {
      eyebrow: 'THE SHADE IN REAL LIFE',
      heading: 'Sunlight & Roasted Warmth.',
      lead: 'Photographed in warm natural directional light to capture the cocoa clarity and effortless wearability of Mocha Muse.',
      frames: [
        {
          src: '/images/products/mocha-muse/portrait.jpg',
          alt: 'Editorial beauty portrait wearing ISO Mocha Muse warm mocha brown lipstick',
          eyebrow: 'CAMPAIGN PORTRAIT',
          caption: 'Warm mocha tones balanced by soft ivory knitwear and sunlit shadows.',
          aspectClass: 'aspect-[3/4]',
          objectPosition: 'center top',
        },
        {
          src: '/images/products/mocha-muse/closeup.jpg',
          alt: 'Macro close-up of the same model wearing ISO Mocha Muse lipstick',
          eyebrow: 'MACRO LIP STUDY',
          caption: 'Natural lip texture softened under golden studio daylight.',
          aspectClass: 'aspect-[4/3]',
          objectPosition: 'center',
        },
      ],
    },
  },
  {
    slug: 'custom-edit',
    productId: 'the-custom-edit',
    index: 'BESPOKE',
    route: '/product/custom-edit',
    hoverPortrait: '/images/products/custom-edit/portrait.jpg',
    hoverPortraitAlt:
      'Editorial portrait of an adult female model wearing ISO The Custom Edit personalised deep cherry-plum lipstick in prism studio light',
    campaignEyebrow: 'THE BESPOKE COMMISSION',
    tagline: 'Your shade. Poured inside signature ISO lacquer.',
    editorialStory:
      'An invitation to move beyond preset palettes. Select from twelve curated tones or dial any exact hex hue in our studio — crafted visually inside the identical lacquered burgundy barrel and brushed antique-gold collar.',
    finishNote: 'Velvet Satin — tailored colour, signature house architecture.',
    packagingNote: 'Signature lacquered burgundy barrel with brushed antique-gold collar.',
    accentBg: '#2C101B',
    accentHex: '#6C182D',
    gallery: [
      {
        src: '/images/products/custom-edit/portrait.jpg',
        alt: 'Adult female model wearing personalised cherry-plum shade for ISO The Custom Edit campaign',
        label: 'Campaign',
        objectPosition: 'center top',
      },
      {
        src: '/images/products/custom-edit/campaign.jpg',
        alt: 'Editorial museum-style campaign shot of the same model beside a glass prism casting burgundy reflections',
        label: 'Prism Study',
        objectPosition: '60% 20%',
      },
      {
        src: '/images/products/custom-edit/texture.jpg',
        alt: 'Artistic trio of blending lipstick pigment smears in cherry-plum, dusty rose, and warm wine on ivory marble',
        label: 'Pigment Trio',
        objectPosition: 'center',
      },
    ],
    formula: {
      isIllustrativePlaceholder: true,
      placeholderNotice: FORMULA_PLACEHOLDER_NOTICE,
      heading: 'Bespoke Colour, House Texture.',
      intro:
        'Only the pigment shifts — the intended velvet-satin feel, balance, and packaging remain unmistakably ISO. Ingredient details below are illustrative placeholders pending verified INCI documentation.',
      textureImage: '/images/products/custom-edit/texture.jpg',
      textureAlt:
        'Macro study of blending cherry-plum, dusty rose, and warm wine lipstick pigment smears on ivory marble',
      highlights: [
        {
          index: '01',
          title: 'Individual Hue Control',
          detail: 'Choose from twelve curated pigments or dial any custom hex shade inside our live preview studio.',
        },
        {
          index: '02',
          title: 'Signature Packaging',
          detail: 'Every bespoke shade shares the identical lacquered burgundy casing and brushed antique-gold collar.',
        },
        {
          index: '03',
          title: 'Consistent Finish',
          detail: 'Illustrative target: crafted to mirror the velvet-satin cushion of our core four editions.',
        },
      ],
      illustrativeInciPlaceholder: [
        'House velvet-satin wax & ester base (placeholder — pending INCI confirmation)',
        'Custom-calibrated pigment dispersion (placeholder — pending INCI confirmation)',
        'Conditioning botanical oil blend (placeholder — pending INCI confirmation)',
        'Antioxidant & stability system (placeholder — pending INCI confirmation)',
      ],
    },
    realLife: {
      eyebrow: 'THE SHADE IN REAL LIFE',
      heading: 'Colour as Identity.',
      lead: 'Illustrated here in Cherry Wine (#6C182D) beside prismatic burgundy light — a study in bespoke modern beauty.',
      frames: [
        {
          src: '/images/products/custom-edit/campaign.jpg',
          alt: 'Contemporary editorial campaign photograph of model beside a crystal prism for ISO The Custom Edit',
          eyebrow: 'PRISM INSTALLATION',
          caption: 'Personalised deep cherry-plum illuminated by glass-prism burgundy reflections.',
          aspectClass: 'aspect-[4/3]',
          objectPosition: '62% 20%',
        },
        {
          src: '/images/products/custom-edit/portrait.jpg',
          alt: 'Medium close-up portrait of the same model wearing deep cherry-plum lipstick',
          eyebrow: 'STUDIO PORTRAIT',
          caption: 'Minimalist bare-skin canvas letting the bespoke lip shade carry the frame.',
          aspectClass: 'aspect-[3/4]',
          objectPosition: 'center top',
        },
        {
          src: '/images/products/custom-edit/closeup.jpg',
          alt: 'Extreme macro close-up of the same model’s lips wearing deep cherry-plum velvet-satin lipstick',
          eyebrow: 'MACRO LIP STUDY',
          caption: 'Authentic lip texture beneath warm studio rim light in Cherry Wine (#6C182D).',
          aspectClass: 'aspect-[4/3]',
          objectPosition: 'center',
        },
      ],
    },
    isCustom: true,
  },
] as const;

export function getProductDetailBySlug(slug: string | undefined): ProductDetailEntry | undefined {
  if (!slug) {
    return undefined;
  }
  return ISO_PRODUCT_DETAILS.find((entry) => entry.slug === slug);
}

export function getProductDetailByProductId(productId: string): ProductDetailEntry | undefined {
  return ISO_PRODUCT_DETAILS.find((entry) => entry.productId === productId);
}
