import postsData from '@/data/posts.json';

/**
 * Shared pagination rules for the blog index (/blog) and the crawlable
 * archive pages (/blog/page/2, /blog/page/3, ...).
 *
 * /blog shows FEATURED_COUNT featured cards plus the first PER_PAGE rows of
 * the remaining posts. /blog/page/n (n >= 2) shows the next PER_PAGE rows.
 */

export interface ListedPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  content: string;
  excerpt: string;
  categories: string[];
  tags: string[];
  featuredImage: string;
}

// Slugs that 301 to another URL in next.config.ts, so they must not be listed.
export const REDIRECTED_BLOG_SLUGS = new Set([
  '5-best-soccer-rebounders-for-players-and-coaches-in-2025',
  '9-best-soccer-training-apps-for-players-and-coaches-2024',
  '9473-2',
  '8974-2',
  'help-bring-anytime-soccer-training-to-your-team-for-free',
  '7-best-soccer-coaching-apps',
  'free-7-day-soccer-skills-challenge',
]);

export const FEATURED_COUNT = 3;
export const PER_PAGE = 10;

export function getListedPosts(): ListedPost[] {
  return (postsData as ListedPost[]).filter((p) => !REDIRECTED_BLOG_SLUGS.has(p.slug));
}

/** Posts after the featured cards; these are split across numbered pages. */
export function getArchivePosts(): ListedPost[] {
  return getListedPosts().slice(FEATURED_COUNT);
}

export function getTotalPages(): number {
  return Math.max(1, Math.ceil(getArchivePosts().length / PER_PAGE));
}

export function getPagePosts(page: number): ListedPost[] {
  return getArchivePosts().slice((page - 1) * PER_PAGE, page * PER_PAGE);
}

export function blogPageHref(page: number): string {
  return page <= 1 ? '/blog' : `/blog/page/${page}`;
}
