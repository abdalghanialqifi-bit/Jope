import { getCollection } from 'astro:content';
import { topics } from '../data/topics';
import { courses } from '../data/courses';
import { lessons } from '../data/lessons';
import { videos, videoSections } from '../data/videos';
import { site } from '../data/site';

export async function GET() {
  const articles = await getCollection('articles', (e) => !e.data.draft);
  const blog = await getCollection('blog', (e) => !e.data.draft);
  const paths = [
    '/', '/topics', '/courses', '/videos', '/articles', '/blog', '/pricing', '/advertise', '/contact', '/about', '/privacy', '/terms', '/search', '/signin', '/signup', '/practice',
    ...topics.filter((t) => !t.href).map((t) => `/topics/${t.slug}`),
    ...videoSections.map((v) => `/videos/subject/${v.topic}`),
    ...courses.map((c) => `/courses/${c.slug}`),
    ...lessons.map((l) => `/courses/${l.course}/lessons/${l.slug}`),
    ...videos.map((v) => `/videos/${v.slug}`),
    ...articles.map((a) => `/articles/${a.id}`),
    ...blog.map((a) => `/blog/${a.id}`),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${site.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
