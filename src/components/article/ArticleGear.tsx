import { type Pick, pickHref, isAmazon } from '@/lib/amazon-picks';
import ArticleCta from './ArticleCta';

/**
 * Mid-article gear block (blog redesign, 2026-12-21): the disclosure, then the
 * "Our Gear Picks" row, then one or two matching products from the 100-pick catalog,
 * each with one practical sentence. Replaces the old bordered product card after
 * paragraph 1 and the gear grid at the foot of the post. Amazon tag, nofollow and
 * sponsored are kept on every product link.
 */
export default function ArticleGear({ picks, disclosed = false }: { picks: Pick[]; disclosed?: boolean }) {
  // disclosed: the post already shows the disclosure under the byline (it has Amazon links in its body).
  const amazon = picks.some(isAmazon) && !disclosed;
  return (
    <aside className="ast-gear" aria-label="Gear we recommend">
      <ArticleCta kind="picks" disclosure={amazon} />
      <div className="ast-products">
        {picks.map((p) => (
          <a
            key={p.name}
            className="ast-product"
            href={pickHref(p)}
            target="_blank"
            rel={isAmazon(p) ? 'nofollow sponsored noopener noreferrer' : 'noopener'}
          >
            {p.image && <img src={p.image} alt={p.stock ? '' : p.name} width={76} height={76} loading="lazy" decoding="async" />}
            <span>
              <b>{p.name}</b>
              {p.why}
              <em>{isAmazon(p) ? 'View on Amazon' : 'See the book'} <span aria-hidden="true">↗</span></em>
            </span>
          </a>
        ))}
      </div>
    </aside>
  );
}
