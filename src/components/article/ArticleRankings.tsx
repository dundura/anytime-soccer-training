import ArticleCta from './ArticleCta';

/**
 * Soccer Near Me youth club rankings row (same look as Free Skill Moves), placed mid-article
 * on every blog post (Neil 2026-12-23). Skipped when the post already promotes the
 * rankings in a button or box (a plain in-text link is fine).
 */
export const RANKINGS_URL = 'https://www.soccer-near-me.com/rankings';

export function hasRankingsCta(html: string): boolean {
  const re = /<a\b([^>]*href=["'](?:https?:\/\/(?:www\.)?soccer-near-me\.com)\/rankings[^"']*["'][^>]*)>/gi;
  for (const m of html.matchAll(re)) {
    if (/class=["'][^"']*(btn|button|cta)/i.test(m[1])) return true;
    const before = html.slice(Math.max(0, (m.index ?? 0) - 600), m.index);
    if (/<(?:div|aside|section)\b[^>]*class=["'][^"']*(?:cta|callout|promo)[^"']*["'][^>]*>(?![\s\S]*<\/(?:div|aside|section)>)/i.test(before)) return true;
  }
  return false;
}

export default function ArticleRankings() {
  return <ArticleCta kind="rankings" />;
}
