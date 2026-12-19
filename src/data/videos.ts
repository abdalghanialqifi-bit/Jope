import type { Video } from './types';

// Add real videos here. Without `embedUrl` the card shows "Not published yet" and nothing plays.
// Thumbnails must show something that relates to the video. Put files in /public/thumbs.
// `duration` is optional: leave it out until the video exists.
export const videos: Video[] = [
  {
    slug: 'dsa-complexity-and-big-o',
    title: 'Complexity and Big-O',
    description: 'Planned video lesson on Complexity and Big-O in Algorithms & Data Structures.',
    topic: 'algorithms-data-structures',
    thumbnail: '/thumbs/dsa-complexity-and-big-o.svg',
    thumbnailAlt: 'Illustration of complexity and big-o (diagram)',
  },
  {
    slug: 'dsa-arrays-and-linked-lists',
    title: 'Arrays and Linked Lists',
    description: 'Planned video lesson on Arrays and Linked Lists in Algorithms & Data Structures.',
    topic: 'algorithms-data-structures',
    thumbnail: '/thumbs/dsa-arrays-and-linked-lists.svg',
    thumbnailAlt: 'Illustration of arrays and linked lists (diagram)',
  },
  {
    slug: 'dsa-stacks-and-queues',
    title: 'Stacks and Queues',
    description: 'Planned video lesson on Stacks and Queues in Algorithms & Data Structures.',
    topic: 'algorithms-data-structures',
    thumbnail: '/thumbs/dsa-stacks-and-queues.svg',
    thumbnailAlt: 'Illustration of stacks and queues (diagram)',
  },
  {
    slug: 'python-variables-and-types',
    title: 'Variables and Types',
    description: 'Planned video lesson on Variables and Types in Python Programming.',
    topic: 'python',
    thumbnail: '/thumbs/python-variables-and-types.svg',
    thumbnailAlt: 'Illustration of variables and types (code lines)',
    lessonHref: '/courses/python-programming/lessons/variables-and-types',
  },
  {
    slug: 'python-control-flow',
    title: 'Control Flow',
    description: 'Planned video lesson on Control Flow in Python Programming.',
    topic: 'python',
    thumbnail: '/thumbs/python-control-flow.svg',
    thumbnailAlt: 'Illustration of control flow (code lines)',
  },
  {
    slug: 'python-functions',
    title: 'Functions',
    description: 'Planned video lesson on Functions in Python Programming.',
    topic: 'python',
    thumbnail: '/thumbs/python-functions.svg',
    thumbnailAlt: 'Illustration of functions (code lines)',
  },
  {
    slug: 'networking-layers-and-models',
    title: 'Layers and Models',
    description: 'Planned video lesson on Layers and Models in Computer Networks.',
    topic: 'networking',
    thumbnail: '/thumbs/networking-layers-and-models.svg',
    thumbnailAlt: 'Illustration of layers and models (network diagram)',
  },
  {
    slug: 'networking-ip-addressing',
    title: 'IP Addressing',
    description: 'Planned video lesson on IP Addressing in Computer Networks.',
    topic: 'networking',
    thumbnail: '/thumbs/networking-ip-addressing.svg',
    thumbnailAlt: 'Illustration of ip addressing (network diagram)',
  },
  {
    slug: 'networking-tcp-and-udp',
    title: 'TCP and UDP',
    description: 'Planned video lesson on TCP and UDP in Computer Networks.',
    topic: 'networking',
    thumbnail: '/thumbs/networking-tcp-and-udp.svg',
    thumbnailAlt: 'Illustration of tcp and udp (network diagram)',
  },
  {
    slug: 'linux-the-shell',
    title: 'The Shell',
    description: 'Planned video lesson on The Shell in Linux.',
    topic: 'linux',
    thumbnail: '/thumbs/linux-the-shell.svg',
    thumbnailAlt: 'Illustration of the shell (terminal commands)',
  },
  {
    slug: 'linux-files-and-permissions',
    title: 'Files and Permissions',
    description: 'Planned video lesson on Files and Permissions in Linux.',
    topic: 'linux',
    thumbnail: '/thumbs/linux-files-and-permissions.svg',
    thumbnailAlt: 'Illustration of files and permissions (terminal commands)',
  },
  {
    slug: 'linux-processes',
    title: 'Processes',
    description: 'Planned video lesson on Processes in Linux.',
    topic: 'linux',
    thumbnail: '/thumbs/linux-processes.svg',
    thumbnailAlt: 'Illustration of processes (terminal commands)',
  },
];

export const videosFor = (topic?: string) => (topic ? videos.filter((v) => v.topic === topic) : videos);

/** The four subjects shown as vertical video sections on the home page, in order. */
export const videoSubjects = ['algorithms-data-structures', 'python', 'networking', 'linux'];

/** Six video sections shown as cards (3 + 3) on the home page. Each opens /videos/subject/<topic>. */
export const videoSections = [
  { topic: 'algorithms-data-structures', cover: '/covers/algorithms.svg', alt: 'Illustration of a binary tree and an array' },
  { topic: 'python', cover: '/covers/python.svg', alt: 'Illustration of a Python function in code' },
  { topic: 'networking', cover: '/covers/networks.svg', alt: 'Illustration of a network topology' },
  { topic: 'linux', cover: '/covers/linux.svg', alt: 'Illustration of a Linux terminal' },
  { topic: 'cybersecurity', cover: '/covers/security.svg', alt: 'Illustration of a shield with a check mark' },
  { topic: 'databases', cover: '/covers/databases.svg', alt: 'Illustration of database cylinders and a table' },
];
