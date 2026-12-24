/**
 * Magazine-style promo for the Soccer Near Me youth club rankings, placed mid-article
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
  return (
    <aside className="ast-rank" aria-label="Youth soccer club rankings">
      <span className="ast-rank-kicker">Club Rankings</span>
      <p className="ast-rank-head">How does your club rank?</p>
      <p className="ast-rank-line">See the top youth soccer clubs near you, by age group and state.</p>
      <a className="ast-rank-btn" href={RANKINGS_URL}>See the rankings <span aria-hidden="true">→</span></a>
    </aside>
  );
}
