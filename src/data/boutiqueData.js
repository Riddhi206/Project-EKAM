export const assetUrl = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'The Collections', href: '#collections' },
  { label: 'The World of EKAM', href: '#world-of-ekam' },
  { label: 'The Experience', href: '#experience' },
  { label: 'Visit Us', href: '#visit' },
];

export const COLLECTIONS = [
  {
    id: 'paithani',
    index: '01',
    name: 'Paithani',
    group: 'Heritage Silks',
    shortDescription:
      'Traditional Maharashtrian elegance, intricate brocade and occasion-worthy drapes.',
    image: assetUrl('images/collection-paithani.jpg'),
    editorialNote:
      'Celebrated across Maharashtra for its luminous mulberry silk body and hand-woven peacock, lotus, and muniya motifs along the pallu — a quintessential heirloom for Kolhapur weddings and milestone celebrations.',
    highlights: ['Hand-woven silk & zari aesthetic', 'Iconic pallu artistry', 'Bridal & ceremonial drapes'],
    occasions: ['Wedding celebrations', 'Bridal and trousseau dressing', 'Family celebrations'],
  },
  {
    id: 'pure-silk-patola',
    index: '02',
    name: 'Pure Silk Patola',
    group: 'Heritage Silks',
    shortDescription: 'Distinctive silk traditions and rich patterns.',
    image: assetUrl('images/collection-patola.jpg'),
    editorialNote:
      'Recognised for crisp geometric symmetry, jewel-toned depth, and heirloom textile geometry. Curated for women who gravitate toward timeless craft and quiet distinction.',
    highlights: ['Double-ikat inspired geometry', 'Rich jewel & earthy palette', 'Statement heirloom character'],
    occasions: ['Wedding celebrations', 'Festive gatherings', 'Family celebrations'],
  },
  {
    id: 'uppada-silk',
    index: '03',
    name: 'Uppada Silk',
    group: 'Heritage Silks',
    shortDescription: 'Refined silk drapes with graceful textures.',
    image: assetUrl('images/collection-uppada.jpg'),
    editorialNote:
      'Featherlight pure silk prized for its supple fall, delicate jamdani-style motifs, and luminous muted sheen — effortless from sunlit afternoon ceremonies to evening receptions.',
    highlights: ['Featherlight fluid drape', 'Delicate zari & floral accents', 'Luminous muted palette'],
    occasions: ['Bridesmaids and special occasions', 'Festive gatherings', 'Timeless everyday elegance'],
  },
  {
    id: 'kanjivaram',
    index: '04',
    name: 'Kanjivaram',
    group: 'Heritage Silks',
    shortDescription: 'Timeless South Indian silk and traditional elegance.',
    image: assetUrl('images/collection-kanjivaram.jpg'),
    editorialNote:
      'Substantial mulberry silk defined by temple borders, contrasting korvai edges, and rich antique gold zari. Curated in deep plums, wine burgundies, and classic bridal tones.',
    highlights: ['Rich mulberry silk weight', 'Traditional temple & korvai borders', 'Heirloom wedding presence'],
    occasions: ['Bridal and trousseau dressing', 'Wedding celebrations', 'Family celebrations'],
  },
  {
    id: 'banarasi-silk-organza',
    index: '05',
    name: 'Banarasi Silk Organza',
    group: 'Sheer & Organza',
    shortDescription: 'Light, luminous and luxurious occasion wear.',
    image: assetUrl('images/collection-banarasi-organza.jpg'),
    editorialNote:
      'Translucent silk organza enriched with delicate floral kadhwa weaves and antique zari borders. Designed for graceful movement and sunlit celebratory elegance.',
    highlights: ['Sheer sculptural volume', 'Fine floral zari detailing', 'Effortless day-to-evening drape'],
    occasions: ['Bridesmaids and special occasions', 'Festive gatherings', 'Wedding celebrations'],
  },
  {
    id: 'bandhej',
    index: '06',
    name: 'Bandhej',
    group: 'Heritage Silks',
    shortDescription: 'Indian heritage, colour and textile artistry.',
    image: assetUrl('images/collection-bandhej.jpg'),
    editorialNote:
      'Celebrated tie-and-dye mastery on fluid gajji silk and georgette — bringing vibrant crimson, deep wine, and celebratory colour paired with classic zari borders.',
    highlights: ['Artisanal tie-dye rhythm', 'Rich celebratory hues', 'Fluid celebratory drape'],
    occasions: ['Festive gatherings', 'Family celebrations', 'Bridal and trousseau dressing'],
  },
  {
    id: 'tissue-chiffon-organza',
    index: '07',
    name: 'Tissue, Chiffon & Organza',
    group: 'Sheer & Organza',
    shortDescription: 'Elegant, contemporary and festive drapes.',
    image: assetUrl('images/collection-tissue-chiffon.jpg'),
    editorialNote:
      'Airy metallic tissue, whisper-soft chiffon, and modern organza silhouettes in champagne, ivory, and rose-gold tones — curated for understated evening glamour.',
    highlights: ['Whisper-light texture', 'Soft champagne & metallic sheen', 'Contemporary scalloped borders'],
    occasions: ['Bridesmaids and special occasions', 'Festive gatherings', 'Timeless everyday elegance'],
  },
  {
    id: 'suits-dress-materials',
    index: '08',
    name: 'Suits & Dress Materials',
    group: 'Ensembles',
    shortDescription:
      'Curated ethnic ensembles, beautiful fabrics and thoughtful detailing.',
    image: assetUrl('images/collection-suits.jpg'),
    editorialNote:
      'Chanderi silks, hand-finished dupattas, and refined unstitched sets selected for personal tailoring — balancing everyday poise with festive grace.',
    highlights: ['Bespoke tailoring potential', 'Coordinated silk & organza dupattas', 'Refined neck & border craft'],
    occasions: ['Timeless everyday elegance', 'Family celebrations', 'Festive gatherings'],
  },
  {
    id: 'contemporary-occasion-wear',
    index: '09',
    name: 'Contemporary Occasion Wear',
    group: 'Ensembles',
    shortDescription:
      'Modern silhouettes for weddings, celebrations and festive occasions.',
    image: assetUrl('images/collection-contemporary.jpg'),
    editorialNote:
      'Sculpted pre-draped silhouettes, modern cape ensembles, and fusion eveningwear designed for women seeking effortless movement with unmistakable Indian grace.',
    highlights: ['Architectural modern silhouettes', 'Cocktail & reception ready', 'Refined contemporary detailing'],
    occasions: ['Bridesmaids and special occasions', 'Wedding celebrations', 'Festive gatherings'],
  },
];

export const COLLECTION_FILTERS = [
  'All Weaves',
  'Heritage Silks',
  'Sheer & Organza',
  'Ensembles',
];

export const OCCASIONS = [
  {
    id: 'wedding-celebrations',
    title: 'Wedding Celebrations',
    subtitle: 'Grandeur in Every Fold',
    description:
      'From intimate rituals to grand pheras, discover heirloom silks and luminous drapes that honour the spirit of Indian weddings.',
    recommendedWeaves: ['Paithani', 'Kanjivaram', 'Pure Silk Patola'],
    image: assetUrl('images/occasion-bridal.jpg'),
  },
  {
    id: 'bridal-trousseau',
    title: 'Bridal & Trousseau Dressing',
    subtitle: 'Curated for a New Chapter',
    description:
      'A personal selection of keepsake sarees and festive ensembles chosen to carry grace, warmth, and meaning beyond the wedding day.',
    recommendedWeaves: ['Paithani', 'Kanjivaram', 'Bandhej'],
    image: assetUrl('images/collection-paithani.jpg'),
  },
  {
    id: 'festive-gatherings',
    title: 'Festive Gatherings',
    subtitle: 'Luminous Evenings',
    description:
      'Light-catching tissues, Banarasi organzas, and rich Bandhej tones tailored for Diwali soirées, pujas, and seasonal celebrations.',
    recommendedWeaves: ['Banarasi Silk Organza', 'Tissue, Chiffon & Organza', 'Bandhej'],
    image: assetUrl('images/occasion-festive.jpg'),
  },
  {
    id: 'family-celebrations',
    title: 'Family Celebrations',
    subtitle: 'Warmth & Heritage',
    description:
      'Graceful silhouettes suited for engagements, anniversaries, naming ceremonies, and treasured milestones shared at home.',
    recommendedWeaves: ['Uppada Silk', 'Pure Silk Patola', 'Suits & Dress Materials'],
    image: assetUrl('images/collection-uppada.jpg'),
  },
  {
    id: 'bridesmaids-special',
    title: 'Bridesmaids & Special Occasions',
    subtitle: 'Effortless Poise',
    description:
      'Contemporary drapes, fluid chiffons, and modern occasion ensembles that move seamlessly from sangeet nights to reception dinners.',
    recommendedWeaves: ['Contemporary Occasion Wear', 'Tissue, Chiffon & Organza', 'Banarasi Silk Organza'],
    image: assetUrl('images/collection-contemporary.jpg'),
  },
  {
    id: 'everyday-elegance',
    title: 'Timeless Everyday Elegance',
    subtitle: 'Quiet Distinction',
    description:
      'Refined Chanderi suits, soft Uppada weaves, and breathable ethnic ensembles crafted for women who appreciate understated beauty daily.',
    recommendedWeaves: ['Suits & Dress Materials', 'Uppada Silk'],
    image: assetUrl('images/occasion-everyday.jpg'),
  },
];

export const INSTAGRAM_GALLERY = [
  {
    id: 'ig-1',
    image: assetUrl('images/ig-1.jpg'),
    caption: 'Luminous gold zari border study — Concept editorial frame',
    aspect: 'tall',
  },
  {
    id: 'ig-2',
    image: assetUrl('images/ig-2.jpg'),
    caption: 'Champagne organza in late afternoon light — Concept editorial frame',
    aspect: 'square',
  },
  {
    id: 'ig-3',
    image: assetUrl('images/ig-3.jpg'),
    caption: 'Deep burgundy silk folds & heirloom texture — Concept editorial frame',
    aspect: 'square',
  },
  {
    id: 'ig-4',
    image: assetUrl('images/ig-4.jpg'),
    caption: 'Curated boutique rail & warm brass accents — Concept visual',
    aspect: 'tall',
  },
  {
    id: 'ig-5',
    image: assetUrl('images/ig-5.jpg'),
    caption: 'Festive dressing details in Kolhapur — Concept editorial frame',
    aspect: 'square',
  },
  {
    id: 'ig-6',
    image: assetUrl('images/ig-6.jpg'),
    caption: 'The quiet poetry of Indian textiles — Concept editorial frame',
    aspect: 'square',
  },
];

export const BOUTIQUE_INFO = {
  brandName: 'EKAM',
  devanagari: 'एकं',
  tagline: 'An Expression of Elegance.',
  openedDate: '1 November 2026',
  city: 'Rajarampuri, Kolhapur, Maharashtra, India',
  addressPlaceholder: 'Rajarampuri, Kolhapur, Maharashtra — Official street address & lane number to be verified',
  timingsPlaceholder: '11:00 AM – 8:30 PM (Placeholder — Store timings to be verified with owners)',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rajarampuri+Kolhapur+Maharashtra+India',
};
