import { topics } from '../data/topics';
import { courses } from '../data/courses';

export const topicTitle = (slug: string) => topics.find((t) => t.slug === slug)?.short ?? slug;
export const accentOf = (slug: string) => topics.find((t) => t.slug === slug)?.accent ?? 'green';
export const coursesForTopic = (slug: string) => courses.filter((c) => c.topic === slug);

/** Minimal markdown-free inline escaping for plain strings rendered with set:html. */
export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
