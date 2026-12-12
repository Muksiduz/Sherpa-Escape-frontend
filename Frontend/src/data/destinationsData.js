/**
 * Destinations Data & Page Content for Sherpa Escapes
 * All prices are stored as numeric values in Indian Rupees (INR)
 */

export const destinationsPageData = {
  breadcrumbLabel: 'Destinations',
  hero: {
    eyebrow: 'Global Footprint',
    title: 'ICONIC MOUNTAIN & WILDERNESS DESTINATIONS',
    subtitle:
      "Explore the world's most legendary summits, valleys, and ancient paths curated for high-altitude dreamers and deliberate explorers.",
    image:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1800&q=85',
    sideLabel: 'REGIONAL ARCHIVE',
    sideText:
      'Every landscape demands patience, acclimatization, and local stewardship.',
  },
  categories: [
    'All',
    'Trekking & Mountains',
    'Scenic & Hiking',
    'Cultural & Heritage',
    'Expedition & Wilderness',
  ],
  searchPlaceholder: 'Search by country, region, or peak...',
  emptyState: {
    message: 'No destinations match your current search criteria.',
    resetLabel: 'Reset Filters',
  },
  cardLabels: {
    prefix: 'REGION',
    startingFrom: 'Starting from',
    ctaLabel: 'Explore Region',
    bestSeasonPrefix: 'Best Window:',
  },
  detailsPage: {
    notFoundTitle: 'Destination Not Found',
    notFoundDescription:
      'The destination you are looking for does not exist or has been relocated.',
    notFoundCta: 'Back to Destinations',
    startingFromLabel: 'Starting from',
    aboutEyebrow: 'Regional Dossier',
    aboutHeading: 'About This Region',
    aboutExtendedNote:
      'Our expeditions through this region are fully supported by high-altitude specialists, offering comprehensive gear support, boutique lodge or teahouse bookings, and custom acclimatization schedules for a safe, unhurried journey.',
    inclusionsEyebrow: 'Expedition Standards',
    inclusionsHeading: "What's Included in Expeditions",
    defaultInclusions: [
      'Certified High-Altitude Sherpa Guide',
      'All Conservation & National Park Permits',
      'Luggage Porter Support (15kg allowance)',
      'Satellite Communications & Emergency Oxygen',
    ],
    keyInfoHeading: 'Key Information',
    labels: {
      difficulty: 'Trek Grade',
      bestSeason: 'Best Window',
      country: 'Country',
      elevation: 'Max Elevation',
    },
    bookCtaLabel: 'Book This Expedition',
    browseCtaLabel: 'Browse All Packages',
  },
  bottomCta: {
    eyebrow: 'Custom Reconnaissance',
    title: 'LOOKING FOR A VALLEY BEYOND THE MAP?',
    description:
      'Our expedition planners build private traverses and custom acclimatization routes across the Himalayas and international alpine ranges.',
    buttonLabel: 'Plan a Custom Route',
    buttonLink: '/contact',
  },
};

export const destinationsData = [
  {
    id: 'annapurna-base-camp',
    title: 'Annapurna Base Camp',
    country: 'Nepal',
    category: 'Trekking & Mountains',
    rating: 4.9,
    reviewsCount: 142,
    priceFrom: 95000,
    elevation: '4,130m / 13,550 ft',
    image:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=85',
    description:
      'Breathtaking 360-degree high-altitude amphitheater surrounded by towering Himalayan peaks.',
    highlights: [
      'Panoramic amphitheater of Annapurna I, Machapuchare & Hiunchuli',
      'Traditional Gurung mountain villages and terraced valleys',
      'Gradual elevation profile ideal for strong first-time Himalayan trekkers',
    ],
    bestSeason: 'Oct - May',
    difficulty: 'Moderate',
    featured: true,
  },
  {
    id: 'swiss-alps-adventure',
    title: 'Swiss Alps Panorama',
    country: 'Switzerland',
    category: 'Scenic & Hiking',
    rating: 4.8,
    reviewsCount: 98,
    priceFrom: 155000,
    elevation: '2,970m / 9,744 ft',
    image:
      'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=85',
    description:
      'Pristine mountain lakes, charming alpine chalets, and dramatic peaks of the Jungfrau region.',
    highlights: [
      'Ridge traverses overlooking the Eiger, Mönch, and Jungfrau massif',
      'Historic mountain rail corridors and alpine meadow trails',
      'Curated chalet stays with regional alpine cuisine',
    ],
    bestSeason: 'Jun - Sep',
    difficulty: 'Easy to Moderate',
    featured: true,
  },
  {
    id: 'kyoto-cultural-trail',
    title: 'Kyoto Ancient Trails',
    country: 'Japan',
    category: 'Cultural & Heritage',
    rating: 4.9,
    reviewsCount: 210,
    priceFrom: 125000,
    elevation: '848m / 2,782 ft',
    image:
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=85',
    description:
      'Centuries-old bamboo groves, serene zen temples, and historic cobblestone pathways.',
    highlights: [
      'Guided walks along ancient pilgrimage footpaths and cedar ridges',
      'Quiet temple stays, tea ceremonies, and rural mountain inns',
      'Deep cultural immersion with local heritage storytellers',
    ],
    bestSeason: 'Mar - Nov',
    difficulty: 'Easy',
    featured: true,
  },
  {
    id: 'patagonia-wilderness',
    title: 'Patagonia Glacier Trek',
    country: 'Chile & Argentina',
    category: 'Expedition & Wilderness',
    rating: 5.0,
    reviewsCount: 86,
    priceFrom: 205000,
    elevation: '1,500m / 4,920 ft',
    image:
      'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1200&q=85',
    description:
      'Iconic granite spires, electric-blue glaciers, and untamed rugged wilderness at the edge of the world.',
    highlights: [
      'Close-range glacial approaches beneath Fitz Roy and Torres del Paine',
      'Remote backcountry camps amidst sub-antarctic beech forests',
      'Led by technical wilderness specialists equipped for Patagonian winds',
    ],
    bestSeason: 'Nov - Mar',
    difficulty: 'Challenging',
    featured: true,
  },
];

export default destinationsData;
