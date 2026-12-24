import { type Pick, pickHref, isAmazon } from '@/lib/amazon-picks';
import ArticleCta, { AMAZON_DISCLOSURE } from './ArticleCta';

/**
 * Gear block in blog posts (blog redesign, 2026-12-21): one or two matching products
 * from the 100-pick catalog, each with one practical sentence. Amazon tag, nofollow
 * and sponsored are kept on every product link.
 *
 * divider (Neil's rule, 2026-12-20/24): the block sits right after the first paragraph
 * as a divider, under a "Before we dive in..." line, with a fine rule closing it.
 */
export default function ArticleGear({ picks, disclosed = false, divider = false }: { picks: Pick[]; disclosed?: boolean; divider?: boolean }) {
  // disclosed: the post already shows the disclosure under the byline (it has Amazon links in its body).
  const amazon = picks.some(isAmazon) && !disclosed;
  const products = (
    <div className="ast-products" data-count={picks.length}>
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
  );

  if (divider) {
    return (
      <aside className="ast-gear ast-gear-divider" aria-label="Gear we recommend">
        <p className="ast-gear-label"><span>Before we dive in, here&rsquo;s {picks.length > 1 ? 'gear' : 'a product'} we recommend</span></p>
        {products}
        <p className="ast-gear-foot">
          <a href="/our-picks">See all our gear picks <span aria-hidden="true">→</span></a>
          {amazon && <span>{AMAZON_DISCLOSURE}</span>}
        </p>
      </aside>
    );
  }

  return (
    <aside className="ast-gear" aria-label="Gear we recommend">
      <ArticleCta kind="picks" disclosure={amazon} />
      {products}
    </aside>
  );
}
