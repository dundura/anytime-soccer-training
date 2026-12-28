import { getAllPosts } from '@/lib/posts';

/**
 * Short summaries of every blog post, read by Soccer Near Me and MyGuestPlayers to build
 * their /articles pages (Neil 2026-12-20: "a short version ... that refers people to the
 * full article"). Static, rebuilt with each deploy, so it costs nothing per request.
 */
export const dynamic = 'force-static';

const SITE = 'https://www.anytime-soccer.com';

// Posts that 301 elsewhere (next.config.ts redirects); their summaries would point at a redirect.
const REDIRECTED = [
  '5-best-soccer-rebounders-for-players-and-coaches-in-2025',
  '15-minute-daily-soccer-routine',
  '7-best-soccer-coaching-apps',
  '9-best-soccer-training-apps-for-players-and-coaches-2024',
  '9473-2',
  '8974-2',
  'help-bring-anytime-soccer-training-to-your-team-for-free',
  'best-youth-soccer-tournaments',
  'free-7-day-soccer-skills-challenge',
  'the-hidden-problem-with-overcrowded-soccer-practices-2',
  'the-idiot-parents-guide-to-training-your-own-child',
];
const isRedirected = (slug: string) =>
  REDIRECTED.includes(slug) || slug.startsWith('help-bring-anytime-soccer-training-to-your-team-for-free-');

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', mdash: '—', ndash: '–', hellip: '…' };

function text(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&([a-z]+);/gi, (m, n) => ENTITIES[n.toLowerCase()] ?? m)
    .replace(/\s+/g, ' ')
    .trim();
}

function words(s: string, n: number): string {
  const w = s.split(' ');
  return w.length <= n ? s : w.slice(0, n).join(' ').replace(/[,;:]$/, '') + '…';
}

// The article's outline: its H2s, or failing that H3s, smaller headings, bold-only lines, then list items.
function outline(html: string): string[] {
  const grab = (re: RegExp) => [...html.matchAll(re)].map((m) => text(m[1])).filter((t) => t.length >= 4 && t.length <= 120);
  const tries = [
    /<h2[^>]*>([\s\S]*?)<\/h2>/gi,
    /<h3[^>]*>([\s\S]*?)<\/h3>/gi,
    /<h[4-6][^>]*>([\s\S]*?)<\/h[4-6]>/gi,
    /^\s*<(?:strong|b)>([^<]{4,120})<\/(?:strong|b)>\s*$/gim,
    /<li[^>]*>([\s\S]*?)<\/li>/gi,
  ];
  for (const re of tries) {
    const found = [...new Set(grab(re))];
    if (found.length >= 2) return found.slice(0, 8);
  }
  return [];
}

// Posts this short (a video, a form, an internal page) would make thin summary pages; leave them out.
const MIN_WORDS = 150;

export function GET() {
  const posts = getAllPosts()
    .filter((p) => !isRedirected(p.slug))
    .filter((p) => text(p.content).split(' ').length >= MIN_WORDS)
    .map((p) => {
      // Paragraphs are <p> blocks or, in older WordPress posts, text between blank lines.
      const paras = p.content
        .split(/<\/p>|\r?\n[ \t]*\r?\n|<h[1-6][^>]*>|<\/h[1-6]>|<div[^>]*>|<\/div>/i)
        .map((chunk) => text(chunk))
        .filter((t) => t.length >= 80);
      const headings = outline(p.content);
      // No outline to show: the opening sentence of each of the next few paragraphs, as key points.
      const points = headings.length
        ? []
        : paras.slice(1)
            .map((t) => (t.match(/^.{20,160}?[.!?](?=\s|$)/) ?? [])[0])
            .filter((s): s is string => !!s)
            .slice(0, 5);
      const image = p.featuredImage ? (p.featuredImage.startsWith('http') ? p.featuredImage : SITE + p.featuredImage) : null;
      return {
        slug: p.slug,
        title: text(p.title),
        excerpt: text(p.excerpt || ''),
        intro: words(paras[0] ?? text(p.excerpt || ''), 70),
        headings,
        points,
        date: new Date(p.date).toISOString(),
        categories: (p.categories || []).filter((c) => c !== 'Blog' && c !== 'Uncategorized'),
        image,
        url: `${SITE}/blog/${p.slug}`,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  return Response.json({ updated: new Date().toISOString(), count: posts.length, posts });
}
