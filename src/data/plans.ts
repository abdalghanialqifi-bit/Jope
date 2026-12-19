import type { Plan } from './types';

// Prices are display values (shown "per month", as in the approved glass pricing design).
// Nothing can be purchased until a payment provider is connected (see site.checkoutEnabled).
export const pricingPeriod = '/month';

export const plans: Plan[] = [
  {
    id: 'learning',
    name: 'Learning',
    price: '$12',
    tagline: 'For learners who want the lessons, without certificates.',
    highlight: false,
    features: [
      { text: 'Access to the complete course collection', included: true },
      { text: 'Structured learning paths', included: true },
      { text: 'Practical exercises', included: true },
      { text: 'Learning progress tracking', included: true },
    ],
    cta: 'Choose Learning',
    footnote: 'This plan does not include completion certificates.',
  },
  {
    id: 'professional',
    name: 'Professional',
    price: '$29',
    tagline: 'The complete learning experience, including certificates.',
    highlight: true,
    badge: 'Popular',
    features: [
      { text: 'Everything in Learning', included: true },
      { text: 'Course completion certificates', included: true },
      { text: 'New educational materials included in the membership', included: true },
    ],
    cta: 'Choose Professional',
    footnote: 'Completion certificates confirm you finished a Biochen course. They are not accredited or official qualifications.',
  },
];

// Space reserved for future member benefits. Add only benefits that really exist.
export const memberBenefits: { title: string; text: string }[] = [];
