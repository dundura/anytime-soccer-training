import { AMAZON_DISCLOSURE } from './ArticleCta';

/**
 * "Best soccer books for kids." card at the end of every blog article (Neil 2026-12-26),
 * above "You may also like". Two books: Neil's England or Bust! (MyGuestPlayers book page)
 * and The Academy by T.Z. Layton (Amazon affiliate link). No ratings or reviews.
 * `disclosed` = the page already shows the Amazon disclosure in the header.
 */
type Book = { title: string; author: string; line: string; href: string; image: string | null; action: string; amazon: boolean };

const BOOKS: Book[] = [
  {
    title: 'England or Bust! Book 1: Benched',
    author: 'Neil Crawford',
    line: 'A soccer story for young players, from the England or Bust! series.',
    href: 'https://myguestplayers.com/books-and-authors/england-or-bust-book-series-the-driveway-dream',
    image: '/picks/products/085-england-or-bust-the-driveway-dream.jpg',
    action: 'See the book',
    amazon: false,
  },
  {
    title: 'The Academy',
    author: 'T.Z. Layton',
    line: 'Book 1 of 7. #1 Best Seller in Children\u2019s Soccer Books.',
    href: 'https://link.amazon/B02gev5lL',
    image: '/picks/products/the-academy-flyer.jpg',
    action: 'View on Amazon',
    amazon: true,
  },
];

export default function ArticleBooks({ disclosed = false }: { disclosed?: boolean }) {
  return (
    <aside className="ast-books" aria-labelledby="ast-books-h">
      <h2 id="ast-books-h">Best soccer books for kids.</h2>
      <ul>
        {BOOKS.map((b) => (
          <li key={b.title}>
            <div className="bk-cover">
              {b.image ? (
                <img src={b.image} alt={`${b.title} cover`} width={640} height={360} loading="lazy" decoding="async" />
              ) : (
                <span className="bk-tile" aria-hidden="true"><b>{b.title}</b><small>{b.author}</small></span>
              )}
            </div>
            <div className="bk-text">
              <b className="bk-title">{b.title}</b>
              <span className="bk-author">by {b.author}</span>
              <p>{b.line}</p>
              <a
                className="bk-btn"
                href={b.href}
                {...(b.amazon ? { target: '_blank', rel: 'sponsored noopener' } : {})}
              >
                {b.action}
              </a>
            </div>
          </li>
        ))}
      </ul>
      {!disclosed && <p className="bk-earn">{AMAZON_DISCLOSURE}</p>}
    </aside>
  );
}
