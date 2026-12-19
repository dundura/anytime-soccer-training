import Link from 'next/link';
import './blog2.css';
import { getListedPosts, getTotalPages, FEATURED_COUNT, PER_PAGE, blogPageHref } from '@/lib/blogArchive';
import { toCard, TOPICS, type BlogCard } from './blogIndex';
import { IconAll, IconPlayers, IconParents, IconCoaches, IconMark, IconSearch, IconX, Chevron } from './Icons';
import BlogBehavior from './BlogBehavior';

const SITE = 'https://www.anytime-soccer.com';

function Card({ a, featured }: { a: BlogCard; featured: boolean }) {
  return (
    <article className={`post ${featured ? 'lead' : 'compact'}`}>
      <a href={a.href} className="article-link">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img width={featured ? 840 : 330} height={featured ? 472 : 330} src={a.image} alt="" loading={featured ? undefined : 'lazy'} decoding="async" />
        <div className="copy">
          {a.topic && <span className="tag">{a.topic}</span>}
          <h3>{a.short}</h3>
          <div className="meta">{a.iso && <time dateTime={a.iso}>{a.date}</time>}<span>{a.minutes} min read</span></div>
        </div>
      </a>
      <button hidden type="button" className="save" data-id={a.id} aria-label={`Save ${a.short}`} aria-pressed="false"><IconMark /></button>
    </article>
  );
}

function Pagination({ page, total }: { page: number; total: number }) {
  const nums = new Set([1, total, page - 1, page, page + 1].filter((n) => n >= 1 && n <= total));
  const list = [...nums].sort((a, b) => a - b);
  const out: React.ReactNode[] = [];
  list.forEach((n, i) => {
    if (i > 0 && n - list[i - 1] > 1) out.push(<span key={`gap${n}`} className="gap">…</span>);
    out.push(n === page
      ? <span key={n} aria-current="page">{n}</span>
      : <a key={n} href={`${blogPageHref(n)}#browse`} aria-label={`Page ${n}`}>{n}</a>);
  });
  return <nav className="pagination" aria-label="Blog pages">{out}</nav>;
}

export default function BlogRedesign({ page }: { page: number }) {
  const all = getListedPosts();
  const cards = all.map((p) => toCard(p));
  const total = getTotalPages();
  const featured = page === 1 ? cards.slice(0, FEATURED_COUNT) : [];
  const start = FEATURED_COUNT + (page - 1) * PER_PAGE;
  const pageCards = cards.slice(start, start + PER_PAGE);
  const listLd = {
    '@context': 'https://schema.org', '@type': 'Blog', name: 'Anytime Soccer Training Blog', url: `${SITE}${blogPageHref(page)}`,
    blogPost: [...featured, ...pageCards].map((a) => ({ '@type': 'BlogPosting', headline: a.title, url: `${SITE}${a.href}`, datePublished: a.iso || undefined })),
  };
  return (
    <div className="ast-blog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      <div className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="banner" src="/blog2/blog-2172.webp" srcSet="/blog2/blog-1080.webp 1080w, /blog2/blog-2172.webp 2172w" sizes="(max-width:650px) 160vw, 100vw" alt="" width={2172} height={724} fetchPriority="high" />
        <div className="wrap intro">
          <h1>{page === 1 ? 'Youth Soccer Blog' : `Youth Soccer Blog: Page ${page}`}</h1>
          <p>Drills for players, practice ideas for coaches and advice for soccer parents.</p>
          <form id="search" role="search">
            <label className="sr" htmlFor="query">Search blog articles</label><IconSearch />
            <input type="search" id="query" autoComplete="off" placeholder={`Search all ${cards.length} articles`} />
            <button id="clear" type="button" hidden aria-label="Clear search"><IconX /></button>
          </form>
        </div>
      </div>
      <div className="toolbar"><div className="wrap tools">
        <div className="filters" role="group" aria-label="Choose audience">
          <button className="filter" type="button" data-filter="" aria-pressed="true"><IconAll /><span>All<span className="allword"> articles</span></span></button>
          <button className="filter" type="button" data-filter="P" aria-pressed="false"><IconPlayers /><span>Players</span></button>
          <button className="filter" type="button" data-filter="F" aria-pressed="false"><IconParents /><span>Parents</span></button>
          <button className="filter" type="button" data-filter="C" aria-pressed="false"><IconCoaches /><span>Coaches</span></button>
        </div>
        <div className="sorter">
          <label className="select"><span className="sr">Topic</span><select id="topic" defaultValue=""><option value="">All topics</option>{TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}</select><Chevron /></label>
          <label className="select"><span className="sr">Sort by</span><select id="sort" defaultValue="newest"><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="shortest">Shortest read</option></select><Chevron /></label>
        </div>
        <button type="button" id="saved" aria-pressed="false" aria-label="Saved articles"><IconMark /><span>Saved</span><span id="num">0</span></button>
      </div></div>
      <div id="browse" className="wrap library" tabIndex={-1}>
        <div className="sr" id="status" role="status"></div><p id="notice" hidden></p>
        <div id="base">
          {featured.length > 0 && (
            <section><h2 className="heading">Featured articles</h2><div className="featured">{featured.map((a) => <Card key={a.id} a={a} featured />)}</div></section>
          )}
          <section className="archive">
            <div className="labelrow"><h2 className="heading">Latest articles</h2><span>Page {page} of {total}</span></div>
            <div className="cards">{pageCards.map((a) => <Card key={a.id} a={a} featured={false} />)}</div>
            <Pagination page={page} total={total} />
          </section>
        </div>
        <section id="matches" hidden>
          <div className="labelrow"><h2 className="heading" id="result-count">Search results</h2><button id="reset" type="button">Clear filters</button></div>
          <div className="cards" id="results"></div><p id="empty" hidden></p><button type="button" id="more">Show more articles</button>
        </section>
        <section className="callout"><div><h2>Ready to practice?</h2><p>Pick a free training plan or find a drill for your player’s age.</p></div><Link className="join" href="/free-resource-hub">Explore free resources</Link></section>
      </div>
      <BlogBehavior cards={cards} />
    </div>
  );
}
