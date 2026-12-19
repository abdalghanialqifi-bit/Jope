// Single place for site-wide settings. Edit here, not in components.

export const site = {
  name: 'Biochen',
  tagline: 'Understand technology. Build real skills.',
  description:
    'Biochen is a computer science education platform: video lessons, structured courses and hands-on practice in algorithms, Python, networks and Linux.',
  footerBlurb: 'Rigorous computer science education: tutorials, articles and hands-on practice.',
  url: 'https://biochen.example',
  contactEmail: 'hello@biochen.example',
  // Endpoints for forms. Leave empty until a backend exists: forms then show a clear
  // "not connected yet" notice instead of pretending to submit.
  endpoints: {
    newsletter: '',
    contact: '',
    enquiry: '',
  },
  // Optional real social profiles. Empty ones are not rendered.
  social: [] as { label: string; href: string }[],
  // Paid features are not live. Flip when a real payment provider is connected.
  // Accounts are not live. Set enabled + endpoints when an auth backend exists.
  auth: { enabled: false, signInEndpoint: '', signUpEndpoint: '' },
  checkoutEnabled: false,
  checkoutUrl: '',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Topics', href: '/topics' },
  { label: 'Articles', href: '/articles' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
];

export const footerColumns = [
  {
    title: 'Learn',
    links: [
      { label: 'Topics', href: '/topics' },
      { label: 'Articles', href: '/articles' },
      { label: 'Practice Center', href: '/practice' },
      { label: 'Search', href: '/search' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Membership', href: '/practice#membership' },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Advertise With Us', href: '/advertise' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
];

export const languages = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'ar', label: 'Arabic', native: 'العربية' },
  { code: 'fr', label: 'French', native: 'Français' },
  { code: 'es', label: 'Spanish', native: 'Español' },
  { code: 'de', label: 'German', native: 'Deutsch' },
  { code: 'tr', label: 'Turkish', native: 'Türkçe' },
];

/** Placeholder map: where each lesson-level product page would live once real products exist. */
export const platform = {
  // Future SaaS / automation pages are intentionally empty: no fake products.
  products: [] as { slug: string; name: string; summary: string }[],
};
