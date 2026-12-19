import { getCollection } from 'astro:content';
import { topics } from '../data/topics';
import { courses } from '../data/courses';
import { lessons } from '../data/lessons';

export async function GET() {
  const articles = await getCollection('articles', (e) => !e.data.draft);
  const blog = await getCollection('blog', (e) => !e.data.draft);
  const items = [
    ...topics.map((t) => ({ type: 'Topic', title: t.title, text: t.description, href: t.href ?? `/topics/${t.slug}` })),
    ...courses.map((c) => ({ type: 'Course', title: c.title, text: c.description, href: `/courses/${c.slug}` })),
    ...lessons.map((l) => ({ type: 'Lesson', title: l.title, text: l.summary, href: `/courses/${l.course}/lessons/${l.slug}` })),
    ...articles.map((a) => ({ type: 'Article', title: a.data.title, text: a.data.description, href: `/articles/${a.id}` })),
    ...blog.map((a) => ({ type: 'Blog', title: a.data.title, text: a.data.description, href: `/blog/${a.id}` })),
  ];
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
}
