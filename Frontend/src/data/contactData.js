/**
 * Centralized Data File for the Sherpa Escapes Contact Page
 */

import { CONTACT_INFO } from '../utils/constants';

export const contactData = {
  breadcrumbLabel: 'Contact Us',
  hero: {
    eyebrow: 'Get In Touch',
    title: 'PLAN YOUR NEXT HIGH-ALTITUDE JOURNEY',
    subtitle:
      'Our mountain guides and expedition planners are here to help you choose the right route, prepare your fitness, or design a private expedition.',
    image:
      'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1800&q=85',
    sideLabel: 'DIRECT LINE',
    sideText: 'Replies within 24 hours from active expedition coordinators.',
  },
  infoSection: {
    eyebrow: 'Basecamp Desk',
    heading: 'Contact Information',
    description:
      'Whether you have questions about acclimatization prep, private group bookings, outdoor education programmes, or permit requirements, reach out anytime.',
    channels: [
      {
        id: 'address',
        label: 'Expedition Office',
        value: CONTACT_INFO.address,
      },
      {
        id: 'phone',
        label: 'Direct Phone',
        value: CONTACT_INFO.phone,
        href: `tel:${CONTACT_INFO.phone}`,
      },
      {
        id: 'email',
        label: 'Email Inquiries',
        value: CONTACT_INFO.email,
        href: `mailto:${CONTACT_INFO.email}`,
      },
      {
        id: 'hours',
        label: 'Operating Hours',
        value: CONTACT_INFO.workingHours,
      },
    ],
    ethosNote:
      'Every expedition starts with an honest conversation about terrain, readiness, and your goals in the mountains.',
  },
  form: {
    eyebrow: 'Send An Inquiry',
    heading: 'Tell Us About Your Plans',
    fields: {
      name: {
        label: 'Your Full Name *',
        placeholder: 'Aarav Sharma',
      },
      email: {
        label: 'Email Address *',
        placeholder: 'aarav@example.com',
      },
      phone: {
        label: 'Phone Number',
        placeholder: '+91 98765 43210',
      },
      destination: {
        label: 'Destination or Programme of Interest',
        placeholder: 'e.g. Everest Three Passes, Zanskar, Outdoor Education',
      },
      message: {
        label: 'Plans, Dates & Questions *',
        placeholder:
          'Estimated travel window, group size, prior altitude experience, or custom requirements...',
      },
    },
    submitLabel: 'Send Inquiry',
    success: {
      toastMessage: 'Inquiry received! Our expedition team will reply within 24 hours.',
      heading: 'Message Received.',
      description:
        'Thank you for reaching out to Sherpa Escapes. One of our expedition coordinators will review your inquiry and get back to you within 24 hours.',
      resetLabel: 'Send Another Message',
    },
  },
};

export default contactData;
