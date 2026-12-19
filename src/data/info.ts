// Content of the four small info cards on the home page and the panels they open.
// Prices and plan features come from plans.ts so they never drift.
import { plans, pricingPeriod } from './plans';
import { site } from './site';

export interface InfoCardSide {
  label: string;
  kicker: string;
  chip: { text: string; tone: 'ok' | 'muted' };
  title: string;
  sub: string;
  button: { label: string; href: string };
  notice: string;
  infoLabel: string;
  info: string;
  disclosure: { summary: string; body: string };
}
export interface InfoPanel {
  id: string;
  card: { title: string; sub: string };
  head: { kicker: string; title: string; sub: string };
  sides: [InfoCardSide, InfoCardSide];
  caption: string;
}

const [learning, professional] = plans;
const per = (p: { price: string }) => `${p.price}${pricingPeriod}`;
const caption = 'Information only. Nothing here reserves a place or takes payment.';

export const infoPanels: InfoPanel[] = [
  {
    id: 'about',
    card: { title: 'About Biochen', sub: 'Get to know us' },
    head: { kicker: 'GET TO KNOW US / 01', title: 'About Biochen', sub: 'Who we are, what we teach, and where the Practice Center fits in.' },
    sides: [
      {
        label: '01 / WHO WE ARE', kicker: 'KNOW BIOCHEN', chip: { text: 'Open', tone: 'ok' },
        title: 'Biochen', sub: 'Computer science education: tutorials, articles and practice.',
        button: { label: 'About us', href: '/about' },
        notice: 'Some sections are still being prepared. Empty sections say so instead of showing placeholder content.',
        infoLabel: 'WHAT WE TEACH', info: 'Algorithms and data structures, Python, computer networks and Linux first, with more specializations on the way.',
        disclosure: { summary: 'How the site is organised', body: 'Sections open as tutorials. Articles and the daily blog sit alongside them, and the Practice Center holds guided exercises for members.' },
      },
      {
        label: '02 / SUBSCRIPTION CENTER', kicker: 'PRACTICE CENTER', chip: { text: 'Not open yet', tone: 'muted' },
        title: 'Practice Center', sub: `Learning ${per(learning)} · Professional ${per(professional)}`,
        button: { label: 'View plans', href: '/practice#membership' },
        notice: 'Checkout is not available yet. Nothing can be purchased today.',
        infoLabel: 'WHAT IS INCLUDED', info: 'Learning gives lessons and exercises. Professional adds course completion certificates.',
        disclosure: { summary: 'About certificates', body: 'Certificates confirm that you completed a Biochen course. They are not accredited or official qualifications.' },
      },
    ],
    caption,
  },
  {
    id: 'subscription',
    card: { title: 'Subscription Center', sub: 'Plans and Practice Center' },
    head: { kicker: 'SUBSCRIPTION CENTER / 02', title: 'Plans', sub: 'Two planned memberships. Checkout is not connected yet.' },
    sides: [learning, professional].map((p, i) => ({
      label: `0${i + 1} / ${p.name.toUpperCase()}`, kicker: 'MEMBERSHIP', chip: { text: 'Not open yet', tone: 'muted' as const },
      title: p.name, sub: `${per(p)}`,
      button: { label: 'View plan', href: '/practice#membership' },
      notice: 'Checkout is not available yet. Nothing can be purchased today.',
      infoLabel: 'INCLUDED', info: p.features.map((f) => f.text).join(' · '),
      disclosure: { summary: 'Good to know', body: p.footnote ?? p.tagline },
    })) as [InfoCardSide, InfoCardSide],
    caption,
  },
  {
    id: 'contact',
    card: { title: 'Contact', sub: 'Questions and feedback' },
    head: { kicker: 'CONTACT / 03', title: 'Contact Biochen', sub: 'Questions about the lessons, corrections or ideas for new sections.' },
    sides: [
      {
        label: '01 / EMAIL', kicker: 'WRITE TO US', chip: { text: 'Open', tone: 'ok' },
        title: 'Email', sub: site.contactEmail,
        button: { label: 'Contact page', href: '/contact' },
        notice: 'The contact form is not connected to a service yet, so email is the reliable route.',
        infoLabel: 'WHAT TO SEND', info: 'Questions about a lesson, corrections, or suggestions for new sections.',
        disclosure: { summary: 'Before you write', body: 'Please include the page address so the lesson is easy to find.' },
      },
      {
        label: '02 / FEEDBACK', kicker: 'HELP US IMPROVE', chip: { text: 'Open', tone: 'ok' },
        title: 'Corrections and ideas', sub: 'Tell us what to fix or add.',
        button: { label: 'Send feedback', href: '/contact' },
        notice: 'Please do not send passwords or payment details.',
        infoLabel: 'WHAT HELPS', info: 'The page, what you expected, and what you saw instead.',
        disclosure: { summary: 'Why it matters', body: 'Clear reports make the lessons more accurate for every learner.' },
      },
    ],
    caption,
  },
  {
    id: 'advertise',
    card: { title: 'Advertise', sub: 'Sponsorship and partners' },
    head: { kicker: 'ADVERTISE / 04', title: 'Advertise With Us', sub: 'Reach people who are learning computer science.' },
    sides: [
      {
        label: '01 / ADVERTISE', kicker: 'REACH LEARNERS', chip: { text: 'Open', tone: 'ok' },
        title: 'Advertise With Us', sub: 'Banner placement and sponsorship.',
        button: { label: 'Advertising', href: '/advertise' },
        notice: 'Nothing is booked from this page. Send an enquiry first.',
        infoLabel: 'WHAT WE OFFER', info: 'Banner placement, sponsorship and marketing partnerships.',
        disclosure: { summary: 'How it works', body: 'Use the advertising page to describe what you would like to promote.' },
      },
      {
        label: '02 / PARTNERSHIPS', kicker: 'WORK WITH US', chip: { text: 'Open', tone: 'ok' },
        title: 'Sponsorship and partners', sub: 'Work with Biochen.',
        button: { label: 'Partnerships', href: '/advertise#partner' },
        notice: 'No partner has been announced yet.',
        infoLabel: 'WHAT TO EXPECT', info: 'A conversation about goals before anything is published.',
        disclosure: { summary: 'Good to know', body: 'Partner names appear on the site only once a real partnership exists.' },
      },
    ],
    caption,
  },
];
