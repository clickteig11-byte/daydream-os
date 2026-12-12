export type CreativeWorldId = 'spring-moodboard' | 'launch-deck' | 'brand-system';

export interface CanvasPin {
  id: string;
  title: string;
  tag: string;
  note: string;
  swatchHex: string;
  xPct: number;
  yPct: number;
  rotateDeg: number;
  author: string;
}

export interface CreativeWorld {
  id: CreativeWorldId;
  title: string;
  category: string;
  themeLabel: string;
  subtitle: string;
  description: string;
  accentHex: string;
  accentHoverHex: string;
  accentSoftBg: string;
  accentShadow: string;
  skyAtmosphereFilter: string;
  skyAtmosphereTint: string;
  horizonGlow: string;
  swatches: { name: string; hex: string }[];
  cursors: {
    primary: string;
    secondary: string;
  };
  pinCount: number;
  pins: CanvasPin[];
}

export const CREATIVE_WORLDS: CreativeWorld[] = [
  {
    id: 'spring-moodboard',
    title: 'Spring Campaign Moodboard',
    category: 'Moodboards',
    themeLabel: 'Tangerine Sunset',
    subtitle: 'Sunlit travertine, linen swatches & editorial framing',
    description:
      'Pin warm architectural photography, woven fabric swatches, and Pantone accents on a luminous shared canvas.',
    accentHex: '#FF5A1F',
    accentHoverHex: '#E64810',
    accentSoftBg: 'rgba(255, 90, 31, 0.11)',
    accentShadow: 'rgba(255, 90, 31, 0.28)',
    skyAtmosphereFilter: 'saturate(1.03) hue-rotate(0deg) brightness(1)',
    skyAtmosphereTint:
      'linear-gradient(180deg, rgba(255, 168, 120, 0.08) 0%, rgba(255, 90, 31, 0.04) 45%, rgba(247, 250, 252, 0) 100%)',
    horizonGlow: 'radial-gradient(circle at 50% 35%, rgba(255, 145, 90, 0.16), transparent 62%)',
    swatches: [
      { name: 'Sunlit Amber', hex: '#E6C27A' },
      { name: 'Terracotta Clay', hex: '#D98B7A' },
      { name: 'Travertine', hex: '#E8DFD3' },
      { name: 'Tangerine Pill', hex: '#FF5A1F' },
    ],
    cursors: {
      primary: '@maya pinning ✦',
      secondary: '@leo editing ✎',
    },
    pinCount: 28,
    pins: [
      {
        id: 'sp-1',
        title: 'Courtyard Archway Study',
        tag: 'Photography',
        note: 'Hard midday shadow across limestone; match 3200K warm highlight bounce.',
        swatchHex: '#E6C27A',
        xPct: 8,
        yPct: 12,
        rotateDeg: -3,
        author: '@maya',
      },
      {
        id: 'sp-2',
        title: 'Raw Belgian Linen Weave',
        tag: 'Material',
        note: 'Frayed selvedge edge for campaign packaging ribbon and print wrap.',
        swatchHex: '#D8C7B2',
        xPct: 41,
        yPct: 10,
        rotateDeg: 2,
        author: '@leo',
      },
      {
        id: 'sp-3',
        title: 'Tangerine Hero CTA Token',
        tag: 'Color Spec',
        note: 'High-contrast editorial accent against cumulus sky mist (#DCEBFA).',
        swatchHex: '#FF5A1F',
        xPct: 68,
        yPct: 22,
        rotateDeg: -2,
        author: '@maya',
      },
      {
        id: 'sp-4',
        title: 'Botanical Atrium Corner',
        tag: 'Set Design',
        note: 'Ceramic vessel + sunlit monstera shelf framing lower-right story beat.',
        swatchHex: '#4F775A',
        xPct: 24,
        yPct: 54,
        rotateDeg: 1.5,
        author: '@leo',
      },
    ],
  },
  {
    id: 'launch-deck',
    title: '3D Product Launch Deck',
    category: 'Spatial Decks',
    themeLabel: 'Azure Studio',
    subtitle: 'Storyboards, depth layers & motion choreography',
    description:
      'Map hero keyframes, 2.5D parallax rigs, and live team annotations side-by-side without linear slide constraints.',
    accentHex: '#2563EB',
    accentHoverHex: '#1D4ED8',
    accentSoftBg: 'rgba(37, 99, 235, 0.11)',
    accentShadow: 'rgba(37, 99, 235, 0.28)',
    skyAtmosphereFilter: 'saturate(1.16) hue-rotate(-7deg) brightness(0.99)',
    skyAtmosphereTint:
      'linear-gradient(180deg, rgba(37, 99, 235, 0.14) 0%, rgba(91, 155, 213, 0.08) 50%, rgba(247, 250, 252, 0) 100%)',
    horizonGlow: 'radial-gradient(circle at 50% 35%, rgba(37, 99, 235, 0.18), transparent 62%)',
    swatches: [
      { name: 'Cobalt Signal', hex: '#2563EB' },
      { name: 'Cerulean Air', hex: '#60A5FA' },
      { name: 'Chrome Mirror', hex: '#CBD5E1' },
      { name: 'Editorial Ink', hex: '#121821' },
    ],
    cursors: {
      primary: '@soren framing ✦',
      secondary: '@maya staging ✎',
    },
    pinCount: 34,
    pins: [
      {
        id: 'ld-1',
        title: 'Chrome Airplane Trajectory',
        tag: 'Parallax Layer 3',
        note: 'Glide upward-right at 1.3x scroll speed with pointer pitch.',
        swatchHex: '#94A3B8',
        xPct: 7,
        yPct: 14,
        rotateDeg: -2.5,
        author: '@soren',
      },
      {
        id: 'ld-2',
        title: 'Iridescent Fresnel Sphere',
        tag: 'Lighting Study',
        note: 'Upper-left sunbeam refraction paired with warm gold crescent bounce.',
        swatchHex: '#2563EB',
        xPct: 40,
        yPct: 9,
        rotateDeg: 2,
        author: '@maya',
      },
      {
        id: 'ld-3',
        title: 'Sticky Scroll Keyframe 01',
        tag: 'Choreography',
        note: 'Hold centered Fraunces headline static while arch zooms 1.00 -> 1.08.',
        swatchHex: '#60A5FA',
        xPct: 68,
        yPct: 24,
        rotateDeg: -1.5,
        author: '@soren',
      },
      {
        id: 'ld-4',
        title: 'Press Kit Shot List',
        tag: 'Deliverable',
        note: 'Export 16:9 launch stills and 60fps hero scroll capture directly.',
        swatchHex: '#121821',
        xPct: 26,
        yPct: 55,
        rotateDeg: 2,
        author: '@maya',
      },
    ],
  },
  {
    id: 'brand-system',
    title: 'Brand Identity System',
    category: 'Asset Libraries',
    themeLabel: 'Verdigris Horizon',
    subtitle: 'Typography scales, tactile palettes & living guidelines',
    description:
      'Keep optical serif pairings, color tokens, and approved photography in one living visual source of truth.',
    accentHex: '#0D9488',
    accentHoverHex: '#0F766E',
    accentSoftBg: 'rgba(13, 148, 136, 0.11)',
    accentShadow: 'rgba(13, 148, 136, 0.26)',
    skyAtmosphereFilter: 'saturate(0.95) hue-rotate(-22deg) brightness(1.02)',
    skyAtmosphereTint:
      'linear-gradient(180deg, rgba(13, 148, 136, 0.14) 0%, rgba(94, 234, 212, 0.06) 50%, rgba(247, 250, 252, 0) 100%)',
    horizonGlow: 'radial-gradient(circle at 50% 35%, rgba(13, 148, 136, 0.16), transparent 62%)',
    swatches: [
      { name: 'Verdigris', hex: '#0D9488' },
      { name: 'Seafoam Mist', hex: '#99F6E4' },
      { name: 'Chalk Stone', hex: '#F1EFEA' },
      { name: 'Charcoal Ink', hex: '#121821' },
    ],
    cursors: {
      primary: '@elena curating ✦',
      secondary: '@leo tagging ✎',
    },
    pinCount: 42,
    pins: [
      {
        id: 'bs-1',
        title: 'Fraunces 800 Optical Pair',
        tag: 'Typography',
        note: 'Tight -0.03em tracking and 0.96 line-height for architectural titles.',
        swatchHex: '#121821',
        xPct: 9,
        yPct: 12,
        rotateDeg: -2,
        author: '@elena',
      },
      {
        id: 'bs-2',
        title: 'Verdigris Core Accent',
        tag: 'Palette Token',
        note: 'Primary interactive pill & active swatch focus ring (#0D9488).',
        swatchHex: '#0D9488',
        xPct: 41,
        yPct: 11,
        rotateDeg: 2.5,
        author: '@leo',
      },
      {
        id: 'bs-3',
        title: 'Daylight Surface Standard',
        tag: 'UI Rules',
        note: 'Pure cloud white surfaces on sunlit #F7FAFC canvas; zero heavy boxes.',
        swatchHex: '#DCEBFA',
        xPct: 68,
        yPct: 21,
        rotateDeg: -1,
        author: '@elena',
      },
      {
        id: 'bs-4',
        title: 'Cloud-Spark Monogram',
        tag: 'Logomark',
        note: 'Maintain 24px optical padding inside frosted navigation pills.',
        swatchHex: '#5EEAD4',
        xPct: 25,
        yPct: 55,
        rotateDeg: 1.5,
        author: '@leo',
      },
    ],
  },
];

export interface CustomerStory {
  id: string;
  quote: string;
  author: string;
  role: string;
  studio: string;
  worldUsed: string;
}

export const CUSTOMER_STORIES: CustomerStory[] = [
  {
    id: 'solis',
    quote:
      'Daydream replaced four separate slide decks and messy folder trees. Our art directors pin references beside live typography in seconds.',
    author: 'Maya Lin-Vance',
    role: 'Executive Creative Director',
    studio: 'Studio Solis',
    worldUsed: 'Spring Campaign Moodboard',
  },
  {
    id: 'nord',
    quote:
      'Finally a visual OS that feels calm and sunlit instead of another dark, cramped spreadsheet. Clients actually smile when they open our boards.',
    author: 'Soren Lindqvist',
    role: 'Founding Partner',
    studio: 'Atelier Nord',
    worldUsed: '3D Product Launch Deck',
  },
  {
    id: 'kinetik-lab',
    quote:
      'Keeping optical type scales, material swatches, and motion storyboards in one living sky canvas cut our brand handoff time in half.',
    author: 'Elena Rostova',
    role: 'Head of Brand Systems',
    studio: 'Kinetik Lab',
    worldUsed: 'Brand Identity System',
  },
];

export interface PricingTier {
  id: 'starter' | 'pro' | 'studio';
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualPrice: number;
  ctaLabel: string;
  featured?: boolean;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'For solo minds gathering visual sparks.',
    monthlyPrice: 0,
    annualPrice: 0,
    ctaLabel: 'Start Free Canvas',
    features: [
      'Up to 3 active spatial worlds',
      'Unlimited polaroids, swatches & notes',
      '1080p clean PNG & deck exports',
      'Shareable view-only client links',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For independent directors & agile studios.',
    monthlyPrice: 18,
    annualPrice: 14,
    ctaLabel: 'Launch Pro Studio',
    featured: true,
    features: [
      'Unlimited spatial worlds & templates',
      'Live multiplayer cursor pinning',
      'Dynamic full-site brand theme switching',
      '4K press-ready asset & PDF export',
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    tagline: 'For multi-disciplinary creative teams.',
    monthlyPrice: 45,
    annualPrice: 36,
    ctaLabel: 'Equip Your Team',
    features: [
      'Everything in Pro + shared Asset Libraries',
      'Unlimited team seats & guest reviewers',
      'Custom typography & color token sync',
      'Version history & priority concierge',
    ],
  },
];
