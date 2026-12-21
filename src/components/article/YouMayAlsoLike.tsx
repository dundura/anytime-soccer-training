import type { Rec } from '@/lib/blogRecs';

/**
 * "You may also like" at the foot of every blog post: one podcast episode, two articles
 * and one free resource, each with its source listing's own thumbnail. One link wraps
 * the picture, the label and the title. Nothing comes after it (no sales banner).
 */
export default function YouMayAlsoLike({ recs }: { recs: Rec[] }) {
  if (!recs.length) return null;
  return (
    <nav className="ast-related" aria-labelledby="you-may-also-like">
      <h2 id="you-may-also-like">You may also like</h2>
      <div className="ast-grid">
        {recs.map((r) => (
          <a
            key={r.href}
            className="ast-rec"
            data-kind={r.kind}
            href={r.href}
            {...(r.external ? { target: '_blank', rel: 'noopener' } : {})}
          >
            <img loading="lazy" decoding="async" width={320} height={180} src={r.image} alt="" />
            <span>
              <small>{r.kind}</small>
              {r.title}
            </span>
          </a>
        ))}
      </div>
      <p className="ast-related-links">
        <a href="/podcast">All podcast episodes <span aria-hidden="true">→</span></a>
        <a href="/blog">All articles <span aria-hidden="true">→</span></a>
      </p>
    </nav>
  );
}
