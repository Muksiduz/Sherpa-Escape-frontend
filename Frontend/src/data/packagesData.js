/**
 * Packages & Experiences Data & Page Content for Sherpa Escapes
 * All prices are stored as numeric values in Indian Rupees (INR)
 */

export const packagesPageData = {
  breadcrumbLabel: 'Travel Packages',
  hero: {
    eyebrow: 'Curated Itineraries',
    title: 'ALL-INCLUSIVE EXPEDITIONS & TREKS',
    subtitle:
      'Fixed departure dates and private custom expeditions led by certified mountain guides across the Himalayas and iconic global ranges.',
    image:
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85',
    sideLabel: 'EXPEDITION PORTFOLIO',
    sideText:
      'Small teams, deliberate acclimatization, and complete mountain logistics.',
  },
  destinationFilters: ['All', 'Nepal', 'Iceland', 'Italy'],
  difficultyFilters: ['All', 'Moderate', 'Moderate to Challenging', 'Challenging'],
  searchPlaceholder: 'Search expeditions, passes, or countries...',
  emptyState: {
    message: 'No expeditions match your current filter criteria.',
    resetLabel: 'Reset Filters',
  },
  cardLabels: {
    prefix: 'EXPEDITION',
    priceLabel: 'Per person',
    viewCta: 'View Itinerary',
    reserveCta: 'Reserve',
  },
  detailsPage: {
    notFoundTitle: 'Package Not Found',
    notFoundDescription: 'The expedition package you requested does not exist.',
    notFoundCta: 'Browse Packages',
    overviewEyebrow: 'Expedition Brief',
    overviewHeading: 'Expedition Overview',
    overviewExtendedNote:
      'Experience world-class guiding, authentic mountain hospitality, and the sheer thrill of remote wilderness with our handpicked expedition team.',
    highlightsHeading: 'Key Highlights',
    itineraryEyebrow: 'Route Breakdown',
    itineraryHeading: 'Outline Itinerary',
    includedHeading: "What's Included",
    excludedHeading: "What's Not Included",
    defaultExclusions: [
      'International airfare',
      'Travel & medical rescue insurance',
      'Personal trekking gear & snacks',
      'Tipping for guides and porters',
    ],
    departuresLabel: 'Upcoming Departures',
    sidebarPriceLabel: 'Starting from',
    sidebarPerPerson: 'per traveler',
    guarantees: [
      'Free cancellation up to 45 days prior',
      'Flexible date rescheduling available',
      'Wilderness First Responder certified lead',
    ],
    reserveCtaLabel: 'Reserve Your Spot',
    customCtaLabel: 'Request Custom Dates',
  },
};

export const packagesData = [
  {
    id: 'everest-high-passes',
    title: 'Everest Three Passes Trek',
    destination: 'Nepal',
    duration: '18 Days / 17 Nights',
    groupSize: '4 - 10 People',
    difficulty: 'Challenging',
    elevation: '5,545m (Kala Patthar)',
    departureDates: ['Oct 15, 2026', 'Nov 04, 2026', 'Apr 10, 2027'],
    inclusions: [
      'Certified Sherpa Guides',
      'High-Pass Permits',
      'Mountain Lodge Stays',
      'Full Board Meals',
    ],
    exclusions: [
      'International airfare to Kathmandu',
      'Mandatory high-altitude rescue insurance',
      'Personal technical layers & sleeping bag',
      'Staff gratuities',
    ],
    price: 185000,
    rating: 4.95,
    reviewsCount: 78,
    image:
      'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&w=1200&q=80',
    description:
      'The ultimate Himalayan challenge crossing Kongma La, Cho La, and Renjo La passes with Everest Base Camp.',
    highlights: [
      'Cross three iconic 5,300m+ Himalayan passes in one continuous circuit',
      'Summit Kala Patthar at sunrise overlooking Everest and Nuptse',
      'Explore the turquoise Gokyo Lakes and Ngozumpa Glacier',
    ],
    itinerary: [
      {
        day: 'Day 01-02',
        title: 'Kathmandu Arrival & Lukla Flight',
        desc: 'Gear inspection, expedition briefing, and scenic mountain flight into the Khumbu valley.',
      },
      {
        day: 'Day 03-07',
        title: 'Namche Bazaar & Acclimatization Ascents',
        desc: 'Gradual ascent through Sherpa villages, suspension bridges, and acclimatization ridges above Namche and Dingboche.',
      },
      {
        day: 'Day 08-12',
        title: 'Kongma La, Everest Base Camp & Cho La',
        desc: 'First major pass crossing at 5,535m, visit to Everest Base Camp and Kala Patthar, followed by the glacial Cho La crossing.',
      },
      {
        day: 'Day 13-18',
        title: 'Gokyo Lakes, Renjo La & Return Descent',
        desc: 'Final high pass crossing at Renjo La with sweeping views of Everest and Makalu before descending to Lukla and Kathmandu.',
      },
    ],
    featured: true,
  },
  {
    id: 'iceland-ring-road',
    title: 'Iceland Volcanic & Glacier Ring',
    destination: 'Iceland',
    duration: '10 Days / 9 Nights',
    groupSize: '6 - 12 People',
    difficulty: 'Moderate',
    elevation: '1,400m (Glacier Ridges)',
    departureDates: ['Dec 05, 2026', 'Jan 18, 2027', 'Feb 22, 2027'],
    inclusions: [
      'Glacier Walking Gear',
      'Aurora Hunts',
      'Super Jeep 4x4 Transport',
      'Geothermal Spa Access',
    ],
    exclusions: [
      'International flights to Keflavík',
      'Travel & winter adventure insurance',
      'Personal cold-weather shell layers',
      'Optional Reykjavik dining',
    ],
    price: 240000,
    rating: 4.88,
    reviewsCount: 114,
    image:
      'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=1200&q=80',
    description:
      'Explore dramatic waterfalls, black sand beaches, geothermal geysers, and northern lights.',
    highlights: [
      'Guided glacier crampon traverse on Vatnajökull ice cap',
      'Remote highland Super Jeep access and ice cave exploration',
      'Dedicated night aurora forecasting with minimal light pollution',
    ],
    itinerary: [
      {
        day: 'Day 01-02',
        title: 'Reykjavík & Golden Circle',
        desc: 'Arrival briefing, tectonic rift exploration at Þingvellir, and geothermal fields.',
      },
      {
        day: 'Day 03-05',
        title: 'South Coast Waterfalls & Vatnajökull Glacier',
        desc: 'Black basalt beaches, guided glacier walk, and blue ice cave reconnaissance.',
      },
      {
        day: 'Day 06-08',
        title: 'East Fjords & Northern Volcanic Fields',
        desc: 'Traverse coastal fjords, Lake Mývatn volcanic craters, and geothermal baths.',
      },
      {
        day: 'Day 09-10',
        title: 'Snæfellsnes Peninsula & Departure',
        desc: 'Coastal ridge walks beneath Snæfellsjökull before returning to Reykjavík.',
      },
    ],
    featured: true,
  },
  {
    id: 'dolomites-via-ferrata',
    title: 'Italian Dolomites Alpine Adventure',
    destination: 'Italy',
    duration: '8 Days / 7 Nights',
    groupSize: '6 - 8 People',
    difficulty: 'Moderate to Challenging',
    elevation: '3,152m (Piz Boè)',
    departureDates: ['Jun 12, 2027', 'Jul 08, 2027', 'Sep 04, 2027'],
    inclusions: [
      'UIAGM Alpine Guide',
      'Via Ferrata Climbing Kit',
      'Rifugio High Lodge Stays',
      'Tyrolean Half Board',
    ],
    exclusions: [
      'Flights to Venice or Innsbruck',
      'Alpine rescue & mountain insurance',
      'Lunches & rifugio beverages',
      'Personal climbing harness/boots if preferred',
    ],
    price: 145000,
    rating: 4.85,
    reviewsCount: 65,
    image:
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    description:
      'Thrilling via ferrata routes, dramatic lime peaks, and world-renowned alpine cuisine in South Tyrol.',
    highlights: [
      'Protected via ferrata traverses across pale limestone towers',
      'High-altitude hut-to-hut living in historic South Tyrol rifugios',
      'UIAGM-certified technical instruction on fixed cable systems',
    ],
    itinerary: [
      {
        day: 'Day 01-02',
        title: 'Cortina d’Ampezzo & Equipment Calibration',
        desc: 'Meet your UIAGM guide, fit via ferrata lanyards, and climb an introductory ridge.',
      },
      {
        day: 'Day 03-05',
        title: 'Tofane & Sella Massif Traverses',
        desc: 'Full days on exposed iron-way ladders, suspension bridges, and summit ridges.',
      },
      {
        day: 'Day 06-07',
        title: 'Tre Cime di Lavaredo Circuit',
        desc: 'Iconic alpine traverse past World War I mountain galleries and high passes.',
      },
      {
        day: 'Day 08',
        title: 'Valley Descent & Departure',
        desc: 'Morning descent to Cortina and group farewell.',
      },
    ],
    featured: true,
  },
  {
    id: 'annapurna-sanctuary',
    title: 'Annapurna Sanctuary & Base Camp',
    destination: 'Nepal',
    duration: '14 Days / 13 Nights',
    groupSize: '4 - 10 People',
    difficulty: 'Moderate',
    elevation: '4,130m (Annapurna BC)',
    departureDates: ['Oct 22, 2026', 'Nov 12, 2026', 'Mar 18, 2027'],
    inclusions: [
      'Lead Mountain Guide',
      'Annapurna Permits',
      'Traditional Teahouse Stays',
      'Porter Logistics',
    ],
    exclusions: [
      'International flights to Kathmandu',
      'Nepal entry visa fees',
      'Trekking insurance & personal equipment',
      'Hot showers, Wi-Fi & tips on trail',
    ],
    price: 125000,
    rating: 4.92,
    reviewsCount: 94,
    image:
      'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
    description:
      'A legendary pilgrimage into the natural sanctuary of giant 8,000m peaks with vibrant Gurung hospitality.',
    highlights: [
      'Enter the sacred glacial amphitheater beneath Annapurna South and Machapuchare',
      'Traverse rhododendron cloud forests and terraced hillside hamlets',
      'Balanced acclimatization schedule with seasoned Himalayan leaders',
    ],
    itinerary: [
      {
        day: 'Day 01-03',
        title: 'Kathmandu, Pokhara & Trailhead Approach',
        desc: 'Orientation in Kathmandu, scenic transit to Pokhara, and initial climb into Gurung foothills.',
      },
      {
        day: 'Day 04-07',
        title: 'Chhomrong & Modi Khola Gorge',
        desc: 'Follow the glacial Modi Khola river through bamboo forests toward Machapuchare Base Camp.',
      },
      {
        day: 'Day 08-10',
        title: 'Annapurna Base Camp Sunrise & Descent',
        desc: 'Dawn inside the 360-degree 8,000m sanctuary followed by measured descent via Jhinu hot springs.',
      },
      {
        day: 'Day 11-14',
        title: 'Return to Pokhara & Kathmandu',
        desc: 'Closing celebration dinner and departure transfers.',
      },
    ],
    featured: true,
  },
];

export default packagesData;
