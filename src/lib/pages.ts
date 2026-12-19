import pagesData from '@/data/pages.json';

export interface WPPage {
  id: string;
  title: string;
  slug: string;
  date: string;
  content: string;
  excerpt: string;
  categories: string[];
  tags: string[];
  thumbnailId: string;
  featuredImage: string;
}

// Slugs that have dedicated routes — excluded from catch-all
const DEDICATED_ROUTES = new Set([
  'home-page',
  'pricing',
  'how-it-works',
  'club-partnership',
  'program-page', // ball mastery
  'juggling',
  'dribbling',
  '1v1-finishing',
  'wall-passing',
  'resources',
  'the-inside-scoop-podcast-youth-soccer-tips-for-parents-coaches',
  'team-demo-request-anytime-soccer-training',
  'for-coaches',
  'homework',
  'compare',
  'free-soccer-training-videos-100-youtube-drills-by-age-group',
  'the-most-important-skill-in-youth-soccer',
  '20-questions-every-parent-should-ask',
  'become-a-rec-coach-superhero',
  'everything-you-need-to-know-about-guest-playing',
  'monopoly-addressing-issues-facing-youth-soccer-ebook',
  'the-parent-trainers-playbook',
  'everything-you-need-to-know-about-player-cards',
]);

export function getAllPages(): WPPage[] {
  return pagesData as WPPage[];
}

export function getCatchAllPages(): WPPage[] {
  return (pagesData as WPPage[]).filter((p) => !DEDICATED_ROUTES.has(p.slug));
}

export function getPageBySlug(slug: string): WPPage | undefined {
  return (pagesData as WPPage[]).find((p) => p.slug === slug);
}

export function getCatchAllSlugs(): string[] {
  return getCatchAllPages().map((p) => p.slug);
}

/**
 * Team "getting started" pages: one-team setup sheets (team name + team code)
 * that teams use but searchers never should land on. They stay live, but are
 * kept out of the sitemap and marked noindex.
 *
 * Rule: the slug or title says "getting started", AND the page is tied to one
 * team — either it carries the team checklist's "Team Name" / "Team Code"
 * label, or its whole content is a single team snippet shortcode
 * (e.g. [xyz-ihs snippet="ULETE-FC"]). The generic guides (coaches guide,
 * getting-started-with-anytime-soccer-training) have neither, so they stay
 * indexable.
 */
const TEAM_LABEL = />\s*Team (Name|Code)\s*:?\s*</i;
const TEAM_SNIPPET_ONLY = /^\s*\[xyz-ihs snippet="[^"]+"\]\s*$/;

export function isTeamGettingStartedPage(page: WPPage): boolean {
  if (!/getting[- ]started/i.test(`${page.slug} ${page.title ?? ''}`)) return false;
  return TEAM_LABEL.test(page.content) || TEAM_SNIPPET_ONLY.test(page.content);
}

// Leftover WordPress pages that are junk, placeholders or empty (just a form
// embed or dead code). They stay reachable but are kept out of Google.
// SEO cleanup approved by Neil 2026-12-08.
const HIDDEN_FROM_SEARCH = new Set([
  'sample-page', '404-error-page', 'wpms-html-sitemap', 'we-are-so-sorry',
  'lesson-plans', 'test-search', 'funderaiser', 'freegames', '1000touch',
  'become-a-super-rec-coach', 'anytime-soccer-training-demo-request',
  '20-or-more-questions-every-parent-should-ask-every-soccer-club-should-answer',
  'anytime-soccer-training-demo-survey',
  'free-7-day-soccer-training-plan-anytime-soccer-training',
  'anytime-soccer-training-home-page', 'anytime-soccer-training-vs-youtube',
]);

export function isHiddenFromSearch(page: WPPage): boolean {
  return HIDDEN_FROM_SEARCH.has(page.slug) || isTeamGettingStartedPage(page);
}

export function getIndexableCatchAllSlugs(): string[] {
  return getCatchAllPages()
    .filter((p) => !isHiddenFromSearch(p))
    .map((p) => p.slug);
}
