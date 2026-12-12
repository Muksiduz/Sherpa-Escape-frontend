/**
 * Centralized Data File for the Sherpa Escapes Booking Page
 */

export const bookingData = {
  breadcrumbLabel: 'Trip Booking',
  hero: {
    eyebrow: 'Expedition Reservation',
    title: 'RESERVE YOUR SPOT ON THE TRAIL',
    subtitle:
      'Lock in your preferred departure with zero upfront payment risk. Full refund available up to 45 days prior to departure.',
    image:
      'https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?auto=format&fit=crop&w=1800&q=85',
    sideLabel: 'NO UPFRONT RISK',
    sideText: 'Confirmed by an expedition coordinator before any payment is processed.',
  },
  steps: {
    packageSelection: {
      number: '01',
      title: 'Select Your Expedition Package',
    },
    tripParameters: {
      number: '02',
      title: 'Preferred Date & Team Size',
      dateLabel: 'Preferred Departure Date *',
      suggestedDatesLabel: 'Available Fixed Departures (click to select)',
      travelersLabel: 'Number of Travelers *',
      maxTravelers: 10,
    },
    travelerDetails: {
      number: '03',
      title: 'Lead Traveler Information',
      fields: {
        fullName: { label: 'Full Name *', placeholder: 'Aarav Sharma' },
        email: { label: 'Email Address *', placeholder: 'aarav@example.com' },
        phone: { label: 'Phone Number *', placeholder: '+91 98765 43210' },
        country: {
          label: 'Country of Residence',
          placeholder: 'India, United Kingdom, etc.',
        },
        specialRequests: {
          label: 'Special Requests / Dietary & Gear Notes',
          placeholder:
            'Vegetarian meals, sleeping bag rental needed, prior altitude experience, etc.',
        },
      },
    },
  },
  submitLabel: 'Confirm Reservation Request',
  summary: {
    eyebrow: 'Live Breakdown',
    heading: 'Reservation Summary',
    basePriceLabel: 'Base Price per person',
    travelersLabel: 'Travelers',
    permitsLabel: 'Permits & National Park Fees',
    permitsValue: 'Included',
    guideLabel: 'Certified Sherpa Guide',
    guideValue: 'Included',
    totalLabel: 'Estimated Total',
    guaranteeNote:
      'No upfront payment required today. An expedition coordinator will confirm departure dates and share secure payment instructions.',
  },
  confirmation: {
    toastMessage: 'Reservation request confirmed! Check your email for the dossier.',
    eyebrow: 'Confirmed',
    heading: 'Reservation Request Received.',
    secondaryNote:
      'A preliminary itinerary, gear checklist, and invoice details have been dispatched to',
    resetLabel: 'Make Another Reservation',
  },
};

export default bookingData;
