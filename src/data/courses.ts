import type { Course } from './types';

const ACCESS = 'Included with Professional and Learning Membership';

// "available" = lessons exist in lessons.ts. "coming-soon" = outline only.
// `level` and `image` are optional: set them when decided / when you have an image.
export const courses: Course[] = [
  {
    slug: 'algorithms-data-structures',
    title: 'Algorithms & Data Structures',
    description: 'Choose the right structure and reason about the cost of an algorithm.',
    topic: 'algorithms-data-structures',
    status: 'coming-soon',
    level: 'Beginner to Intermediate',
    access: ACCESS,
    outline: ['Complexity & Big-O', 'Arrays & Linked Lists', 'Stacks & Queues', 'Hash Tables', 'Trees & Graphs', 'Sorting & Searching'],
  },
  {
    slug: 'python-programming',
    title: 'Python Programming',
    description: 'Write small, readable programs and understand what each line does.',
    topic: 'python',
    status: 'available',
    level: 'Beginner',
    access: ACCESS,
    outline: ['Variables & Types', 'Control Flow', 'Functions', 'Collections', 'Files & Errors', 'Modules & Packages'],
  },
  {
    slug: 'computer-networks',
    title: 'Computer Networks',
    description: 'Follow a request from your device across the network and back.',
    topic: 'networking',
    status: 'coming-soon',
    level: 'Beginner to Intermediate',
    access: ACCESS,
    outline: ['Layers & Models', 'IP Addressing', 'TCP & UDP', 'DNS', 'HTTP & the Web', 'Network Tools'],
  },
  {
    slug: 'linux-system-administration',
    title: 'Linux System Administration',
    description: 'Use the command line to navigate, inspect, manage and automate a Linux system.',
    topic: 'linux',
    status: 'coming-soon',
    level: 'Intermediate',
    access: ACCESS,
    outline: ['The Shell', 'Files & Permissions', 'Processes', 'Text Tools', 'Packages & Services', 'Shell Scripting'],
  },
];

export const courseBySlug = (slug: string) => courses.find((c) => c.slug === slug);
