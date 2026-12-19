import meta from '@/data/blogCardMeta.json';
import type { ListedPost } from '@/lib/blogArchive';

export interface BlogCard {
  id: string;
  href: string;
  title: string;
  short: string;
  topic: string;
  audience: string;
  date: string;
  iso: string;
  minutes: number;
  image: string;
}

const META = meta as Record<string, { short: string; topic: string; audience: string }>;
export const FALLBACK_IMAGE = '/blog2/fallback.webp';
export const TOPICS = ['App', 'Clubs', 'Coaching', 'Mindset', 'Parenting', 'Recruiting', 'Stories', 'Training'];

function readMinutes(content: string): number {
  const words = content.replace(/<[^>]*>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

function decode(s: string): string {
  return s.replace(/&#8217;|&rsquo;/g, '’').replace(/&#8216;|&lsquo;/g, '‘').replace(/&#8220;|&ldquo;/g, '“')
    .replace(/&#8221;|&rdquo;/g, '”').replace(/&#8211;|&ndash;/g, '–').replace(/&#8212;|&mdash;/g, '—')
    .replace(/&amp;/g, '&').replace(/&#038;/g, '&').replace(/&quot;/g, '"').replace(/&#039;|&#39;/g, "'");
}

export function toCard(p: ListedPost): BlogCard {
  const m = META[p.slug];
  const d = new Date(p.date);
  const valid = !isNaN(d.getTime());
  const title = decode(p.title);
  return {
    id: p.slug,
    href: `/blog/${p.slug}`,
    title,
    short: m?.short || title,
    topic: m?.topic || '',
    audience: m?.audience || 'PFC',
    date: valid ? d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }) : '',
    iso: valid ? d.toISOString().slice(0, 10) : '',
    minutes: readMinutes(p.content || ''),
    image: p.featuredImage || FALLBACK_IMAGE,
  };
}
