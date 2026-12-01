import type { CategoryId, JournalArticle, Product } from '../types/store';

export const CATEGORIES: Array<{
  id: CategoryId;
  label: string;
  shortDesc: string;
}> = [
  { id: 'all', label: 'All Pieces', shortDesc: 'Complete architectural catalog' },
  { id: 'living', label: 'Living Room', shortDesc: 'Sofas & sculptural lounge seating' },
  { id: 'dining', label: 'Dining', shortDesc: 'Solid timber architectural tables' },
  { id: 'bedroom', label: 'Bedroom', shortDesc: 'Low-profile linen & ash frames' },
  { id: 'lighting', label: 'Lighting', shortDesc: 'Alabaster & brushed brass fixtures' },
  { id: 'office', label: 'Home Office', shortDesc: 'Quiet architectural work desks' },
];

export const HERO_IMAGE = '/src/assets/images/hero_architectural_living_1796128234380.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'oslo-velvet-sofa',
    name: 'Oslo Tailored Three-Seater Sofa',
    category: 'living',
    categoryLabel: 'Living Room',
    materialLabel: 'Mohair Velvet & Walnut',
    price: 2890,
    image: '/src/assets/images/product_velvet_sofa_1796128235501.jpg',
    dimensions: 'W 228 cm × D 94 cm × H 78 cm',
    leadTime: 'Ships in 5–7 business days',
    availability: 'In Stock',
    description:
      'Constructed over a kiln-dried European beechwood frame with hand-tufted pocket-spring cushions wrapped in stain-resistant Italian cotton-mohair velvet and tapered American walnut legs.',
    careNote:
      'Vacuum weekly with a soft upholstery brush. Blot moisture immediately with an undyed linen cloth.',
    finishes: [
      {
        id: 'forest-velvet',
        name: 'Forest Green Velvet',
        material: 'Italian Mohair Velvet',
        swatchHex: '#174D2C',
        priceDelta: 0,
      },
      {
        id: 'oatmeal-boucle',
        name: 'Warm Oatmeal Bouclé',
        material: 'Belgian Wool Bouclé',
        swatchHex: '#DCD6CA',
        priceDelta: 140,
      },
      {
        id: 'espresso-linen',
        name: 'Deep Peat Linen',
        material: 'Heavyweight Belgian Linen',
        swatchHex: '#3D3732',
        priceDelta: 0,
      },
    ],
    featuredOrder: 1,
  },
  {
    id: 'aalto-oak-lounge',
    name: 'Sora Sculptural Oak Lounge Chair',
    category: 'living',
    categoryLabel: 'Living Room',
    materialLabel: 'Solid White Oak & Bouclé',
    price: 1240,
    image: '/src/assets/images/product_lounge_chair_1796128235074.jpg',
    dimensions: 'W 74 cm × D 80 cm × H 73 cm',
    leadTime: 'Ships in 3–5 business days',
    availability: 'In Stock',
    description:
      'Steam-bent solid white oak armrests flow seamlessly into hand-sanded mortise-and-tenon legs, cradling deep high-resilience foam cushions upholstered in textural oatmeal bouclé.',
    careNote:
      'Condition exposed oak annually with natural matte hardwax oil. Avoid direct radiator heat.',
    finishes: [
      {
        id: 'white-oak-oatmeal',
        name: 'White Oak / Oatmeal',
        material: 'Matte Soap-Finished Oak',
        swatchHex: '#C7AE8E',
        priceDelta: 0,
      },
      {
        id: 'smoked-oak-forest',
        name: 'Smoked Oak / Forest',
        material: 'Oiled Smoked Oak',
        swatchHex: '#174D2C',
        priceDelta: 90,
      },
      {
        id: 'walnut-sand',
        name: 'American Walnut / Sand',
        material: 'Hand-Rubbed Walnut',
        swatchHex: '#634A37',
        priceDelta: 150,
      },
    ],
    featuredOrder: 2,
  },
  {
    id: 'korsor-walnut-dining',
    name: 'Korsør Architectural Dining Table',
    category: 'dining',
    categoryLabel: 'Dining',
    materialLabel: 'Solid Smoked Walnut',
    price: 3450,
    image: '/src/assets/images/product_dining_table_1796128235294.jpg',
    dimensions: 'W 220 cm × D 100 cm × H 75 cm',
    leadTime: 'Ships in 7–10 business days',
    availability: 'In Stock',
    description:
      'Generously proportioned eight-seat dining table milled from sustainably harvested 38 mm solid walnut planks, anchored by sculpted organic pedestal columns for unobstructed legroom.',
    careNote:
      'Wipe daily with a slightly damp microfiber cloth and dry immediately along the wood grain.',
    finishes: [
      {
        id: 'smoked-walnut',
        name: 'Smoked Walnut',
        material: 'Natural Tung Oil Finish',
        swatchHex: '#594233',
        priceDelta: 0,
      },
      {
        id: 'natural-white-oak',
        name: 'Natural White Oak',
        material: 'Clear Matte Lacquer',
        swatchHex: '#D2BC9E',
        priceDelta: -150,
      },
    ],
    featuredOrder: 3,
  },
  {
    id: 'nordic-ash-platform-bed',
    name: 'Vester Low-Profile Platform Bed',
    category: 'bedroom',
    categoryLabel: 'Bedroom',
    materialLabel: 'Solid Ash & Belgian Linen',
    price: 2190,
    image: '/src/assets/images/product_platform_bed_1796128236261.jpg',
    dimensions: 'Queen · W 166 cm × D 216 cm × H 104 cm',
    leadTime: 'Ships in 5–8 business days',
    availability: 'In Stock',
    description:
      'Clean-lined solid European ash frame with whisper-quiet beechwood slat suspension and a gently angled headboard tailored in removable natural flax Belgian linen.',
    careNote:
      'Removable headboard slipcover is dry-clean friendly; dust timber rails with a soft cotton cloth.',
    finishes: [
      {
        id: 'ash-flax-linen',
        name: 'Natural Ash / Flax Linen',
        material: 'Kiln-Dried Ash & Linen',
        swatchHex: '#D9CEBD',
        priceDelta: 0,
      },
      {
        id: 'walnut-moss-linen',
        name: 'Walnut / Moss Linen',
        material: 'Oiled Walnut & Linen',
        swatchHex: '#2F4A38',
        priceDelta: 180,
      },
    ],
    featuredOrder: 4,
  },
  {
    id: 'solis-alabaster-lamp',
    name: 'Solis Alabaster & Brass Table Lamp',
    category: 'lighting',
    categoryLabel: 'Lighting',
    materialLabel: 'Honed Alabaster & Antique Brass',
    price: 540,
    image: '/src/assets/images/product_alabaster_lamp_1796128237351.jpg',
    dimensions: 'Ø 32 cm × H 42 cm · 2700K Warm LED',
    leadTime: 'Ships in 2–3 business days',
    availability: 'Limited Run',
    description:
      'Carved from genuine Spanish white alabaster—each dome showcasing one-of-a-kind mineral veining—mounted on a solid turned antique brass base with braided linen dimmer cord.',
    careNote:
      'Dust stone dome with a dry soft cloth only; avoid liquid stone cleaners to preserve natural patina.',
    finishes: [
      {
        id: 'antique-brass-alabaster',
        name: 'Antique Brass / White Alabaster',
        material: 'Unlacquered Solid Brass',
        swatchHex: '#B69451',
        priceDelta: 0,
      },
      {
        id: 'bronze-alabaster',
        name: 'Oil-Rubbed Bronze / Alabaster',
        material: 'Patinated Bronze',
        swatchHex: '#3B342D',
        priceDelta: 40,
      },
    ],
    featuredOrder: 5,
  },
  {
    id: 'kanso-architect-desk',
    name: 'Kanso Architectural Writing Desk',
    category: 'office',
    categoryLabel: 'Home Office',
    materialLabel: 'Smoked Oak & Saddle Leather',
    price: 1680,
    svgVariant: 'writing-desk',
    dimensions: 'W 152 cm × D 72 cm × H 74 cm',
    leadTime: 'Ships in 5–7 business days',
    availability: 'In Stock',
    description:
      'Engineered for focused studio work with concealed under-top cable routing, dual soft-close dovetail drawers, and a flush-inlaid vegetable-tanned leather writing blotter.',
    careNote:
      'Wipe timber surfaces dry; condition leather inlay twice yearly with neutral beeswax balm.',
    finishes: [
      {
        id: 'smoked-oak-forest-leather',
        name: 'Smoked Oak / Forest Leather',
        material: 'FSC Oak & Full-Grain Leather',
        swatchHex: '#174D2C',
        priceDelta: 0,
      },
      {
        id: 'natural-oak-cognac',
        name: 'Natural Oak / Cognac Leather',
        material: 'White Oak & Saddle Leather',
        swatchHex: '#9C6644',
        priceDelta: 0,
      },
    ],
    featuredOrder: 6,
  },
];

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'joinery-built-for-decades',
    category: 'Craftsmanship',
    readTime: '4 min read',
    publishedAt: 'November 2026',
    title: 'Why Mortise-and-Tenon Joinery Outlasts Flat-Pack Fasteners',
    excerpt:
      'How kiln-dried hardwood tolerances and interlocking timber joints eliminate creaking and preserve structural integrity across generations.',
    author: 'Henrik Lindholm',
    authorRole: 'Head of Timber Engineering',
    accentPalette: ['#174D2C', '#D6CEC0', '#202020'],
    paragraphs: [
      'Every piece in our permanent collection begins in FSC-certified European timber yards where oak, walnut, and ash boards are air-seasoned before precision kiln drying to 7–9% moisture content. Stabilizing moisture early prevents seasonal warping once a dining table or lounge frame arrives in your home.',
      'Instead of relying solely on cam-locks or softwood screws that loosen under daily load, our joinery workshops mill deep wedged mortise-and-tenon intersections reinforced with concealed solid brass dowels. This distributes lateral stress directly through the grain of the timber.',
      'Finished solely with breathable plant-based hardwax oils rather than thick plastic polyurethane, every scratch can be buffed and renewed in minutes—allowing solid wood furniture to develop a richer patina year after year.',
    ],
  },
  {
    id: 'lighting-layered-living-rooms',
    category: 'Interior Architecture',
    readTime: '5 min read',
    publishedAt: 'October 2026',
    title: 'Layering 2700K Ambient Glow Across Natural Stone and Velvet',
    excerpt:
      'Balancing diffused alabaster table lamps with architectural daylight to soften limewash walls and deep jewel-toned upholstery.',
    author: 'Elena Vasari',
    authorRole: 'Lighting & Material Curator',
    accentPalette: ['#F7C843', '#123B24', '#EFECE6'],
    paragraphs: [
      'Overhead downlights flatten natural textures, turning hand-troweled plaster and deep mohair velvet into uniform matte surfaces. True architectural warmth comes from placing low-glare luminaires at eye level and coffee-table height.',
      'Carved alabaster naturally filters 2700K LED sources through translucent calcite veining, wrapping adjacent oak tables and linen throws in a gentle amber halo with zero harsh filament glare.',
      'Pair a single sculptural table lamp on a travertine plinth beside your sofa with dimmed perimeter architectural wash to create calm evening depth without visual clutter.',
    ],
  },
  {
    id: 'tactile-upholstery-guide',
    category: 'Material Guide',
    readTime: '3 min read',
    publishedAt: 'September 2026',
    title: 'Choosing Between Mohair Velvet, Belgian Bouclé, and Heavy Flax',
    excerpt:
      'A practical breakdown of Martindale rub counts, lightfastness, and seasonal tactile comfort for busy architectural living spaces.',
    author: 'Marcus Vance',
    authorRole: 'Textile Director',
    accentPalette: ['#3D3732', '#174D2C', '#DCD6CA'],
    paragraphs: [
      'When selecting upholstery for a centerpiece three-seater sofa, tactile depth matters just as much as abrasion resistance. Our Italian cotton-mohair velvet achieves over 75,000 Martindale cycles while keeping a supple, crushed-resistant pile.',
      'For accent lounge chairs positioned near floor-to-ceiling glass, undyed Belgian wool bouclé scatters afternoon sun softly across looped yarns while naturally repelling everyday spills.',
      'In bedrooms, heavyweight stone-washed flax linen breathes effortlessly through every season and relaxes into gentle architectural folds without ever feeling stiff.',
    ],
  },
];
