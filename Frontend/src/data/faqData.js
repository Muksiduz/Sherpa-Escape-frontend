/**
 * FAQ Data & Page Content for Sherpa Escapes
 */

export const faqPageData = {
  breadcrumbLabel: 'FAQ',
  hero: {
    eyebrow: 'Expedition Briefing',
    title: 'EVERYTHING YOU NEED TO KNOW BEFORE YOU TREK',
    subtitle:
      'Clear answers on high-altitude fitness preparation, gear layering, acclimatization protocols, and booking policies.',
    image:
      'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1800&q=85',
    sideLabel: 'PREPARATION FIRST',
    sideText: 'Confidence on the trail starts with clarity before departure.',
  },
  cta: {
    eyebrow: 'Direct Expedition Support',
    title: 'HAVE A QUESTION NOT ANSWERED HERE?',
    description:
      'Our expedition leaders and mountain planners are ready to discuss your fitness baseline, gear list, or custom dates.',
    buttonLabel: 'Speak With an Expedition Expert',
    buttonLink: '/contact',
  },
};

export const faqData = [
  {
    id: 1,
    category: 'Preparation',
    question: 'How physically fit do I need to be for a Himalayan trek?',
    answer:
      'Fitness levels depend on the specific grade of trek. Moderate treks like Annapurna Base Camp require good cardiovascular stamina (walking 5-6 hours daily with elevation gain). Challenging treks demand prior multi-day hiking experience. We provide a customized 8-week pre-departure training guide.',
  },
  {
    id: 2,
    category: 'Logistics',
    question: 'What is included in the travel package price?',
    answer:
      'All packages include airport transfers, lodge or boutique hotel accommodation, certified local English-speaking guides, required trekking permits, all internal logistics, and meals as specified in the daily itinerary.',
  },
  {
    id: 3,
    category: 'Safety',
    question: 'What happens if I experience acute mountain sickness (AMS)?',
    answer:
      'Our guides are Wilderness First Responder (WFR) certified and carry supplemental oxygen, pulse oximeters, and first aid kits. We follow strict acclimatization schedules and have 24/7 emergency helicopter evacuation protocols in place.',
  },
  {
    id: 4,
    category: 'Policies',
    question: 'What is your cancellation and refund policy?',
    answer:
      'Bookings can be canceled with a full refund up to 45 days prior to trip departure minus a small non-refundable booking deposit. Between 44 and 21 days, a 50% refund is available. We strongly recommend comprehensive travel insurance covering trip cancellations.',
  },
  {
    id: 5,
    category: 'Nutrition',
    question:
      'Can dietary restrictions (vegetarian, vegan, gluten-free) be accommodated?',
    answer:
      'Yes, absolutely. Let us know during booking or contact us in advance, and our culinary and teahouse partners will accommodate your dietary preferences.',
  },
];

export default faqData;
