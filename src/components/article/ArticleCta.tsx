/**
 * The three editorial call-to-action rows used in blog posts (blog redesign, 2026-12-21,
 * from Neil's Soccer-AEO design pack: calls.css / CTA-snippets.html). White row between
 * fine divider lines: existing thumbnail, bold Oswald title, red text link with an arrow.
 * The whole row is one link.
 *
 *  skill     Free Skill Moves, exactly once per post, right after the opening paragraph
 *  resources Free Soccer Resources, after a useful section on non-gear posts
 *  rankings  Soccer Near Me club rankings, mid-article on every post (Neil 2026-12-23)
 *  picks     Our Gear Picks, on gear posts in place of resources (disclosure first)
 */
const ROWS = {
  skill: { prefix: '1,001', title: 'Free Skill Moves', action: 'Watch moves', href: '/moves', image: '/blog-article/skill.jpg' },
  resources: { title: 'Free Soccer Resources', action: 'Explore', href: '/free-resource-hub', image: '/blog-article/resources.jpg' },
  rankings: { title: 'How does your club rank?', action: 'See rankings', href: 'https://www.soccer-near-me.com/rankings', image: '/blog-article/rankings.jpg' },
  picks: { title: 'Our Gear Picks', action: 'View picks', href: '/our-picks', image: 'https://media.anytime-soccer.com/wp-content/uploads/2026/01/adidas-mls-soccer-ball.jpg' },
} as const;

export const AMAZON_DISCLOSURE = 'As an Amazon Associate we earn from qualifying purchases.';

export default function ArticleCta({ kind, disclosure = false }: { kind: keyof typeof ROWS; disclosure?: boolean }) {
  const r: { prefix?: string; title: string; action: string; href: string; image: string } = ROWS[kind];
  return (
    <aside className="ast-cta" data-kind={kind}>
      {disclosure && <p className="earn">{AMAZON_DISCLOSURE}</p>}
      <a className="cta-link" href={r.href}>
        <img alt="" width={110} height={62} src={r.image} loading="lazy" decoding="async" />
        <b>{r.prefix && <span className="cta-num">{r.prefix} </span>}{r.title}</b>
        <span>{r.action} <span aria-hidden="true">→</span></span>
      </a>
    </aside>
  );
}
