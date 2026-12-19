// Shared types for all Biochen content. Content lives in /src/data and /src/content;
// components only render what these shapes describe.

export type AccentName =
  | 'violet' | 'blue' | 'teal' | 'amber' | 'green' | 'sage' | 'indigo' | 'orange' | 'crimson'
  | 'slate' | 'coral' | 'plum' | 'cyan' | 'olive' | 'steel' | 'pink' | 'bronze' | 'navy';

export interface Subtopic {
  title: string;
  description: string;
  /** Optional link when a lesson/page for this subtopic exists. Without it the card shows "Planned". */
  href?: string;
}

export interface Topic {
  slug: string;
  title: string;
  /** Short label used in navigation, badges and breadcrumbs. */
  short: string;
  description: string;
  accent: AccentName;
  /** Typographic mark shown instead of any picture, e.g. "O(n)". */
  monogram: string;
  intro?: string;
  subtopics: Subtopic[];
  courseSlug?: string;
  /** Send the tile to an existing page instead of generating /topics/<slug> (e.g. /articles). */
  href?: string;
}

export type CourseStatus = 'available' | 'coming-soon';
export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Course {
  slug: string;
  title: string;
  description: string;
  topic: string;
  status: CourseStatus;
  /** Only set when it is a real, decided value. */
  level?: string;
  /** Optional cover image (path under /public). Leave unset to show no image. */
  image?: string;
  imageAlt?: string;
  /** Plain-language access note shown on the card. */
  access?: string;
  /** Planned module titles shown on the course overview. */
  outline: string[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
  explanation: string;
}

export interface WorkspaceFile {
  name: string;
  /** Shiki language id: python, javascript, java, c, cpp, sql, bash, ... */
  language: string;
  code: string;
}

export interface WorkspaceProps {
  title?: string;
  files: WorkspaceFile[];
  /** Commands shown in the terminal panel (display only). */
  terminal?: string[];
  /** Example output, always labelled as a sample unless a runner is connected. */
  output?: string;
  /** Short explanation shown beside the code. */
  explanation?: string;
  /** Lets the learner edit the code in the browser (display only, never sent anywhere). */
  editable?: boolean;
  /** URL of a secure execution service. When empty the Run button stays disabled. */
  runnerEndpoint?: string;
}

export type Block =
  | { type: 'h2'; id: string; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'callout'; tone: 'info' | 'tip' | 'warning'; title: string; text: string }
  | { type: 'workspace'; workspace: WorkspaceProps }
  | { type: 'quiz'; title?: string; questions: QuizQuestion[] }
  | { type: 'assignment'; title: string; text: string; steps: string[] }
  | { type: 'resources'; title?: string; items: { label: string; href: string; note?: string }[] };

export interface Lesson {
  course: string;
  slug: string;
  title: string;
  summary: string;
  minutes?: number;
  blocks: Block[];
}

export interface Video {
  slug: string;
  title: string;
  description: string;
  topic: string;
  /** Display text such as "12:40". Leave out until the video exists. */
  duration?: string;
  /** Thumbnail that clearly relates to the video content. */
  thumbnail?: string;
  thumbnailAlt?: string;
  /** Embeddable player URL (for example a youtube-nocookie.com embed). */
  embedUrl?: string;
  /** Link to the lesson that contains this video, if any. */
  lessonHref?: string;
}

export interface PlanFeature {
  text: string;
  included: boolean;
}

export interface Plan {
  id: string;
  name: string;
  price: string;
  tagline: string;
  highlight: boolean;
  badge?: string;
  features: PlanFeature[];
  cta: string;
  footnote?: string;
}
