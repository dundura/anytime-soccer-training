import Link from 'next/link';
import postsData from '@/data/posts.json';
import './home-latest.css';

/** Homepage "From the blog" + latest Inside Scoop episode (Neil 2026-12-21).
 *  Server component: picks the 3 newest articles and the newest podcast post from posts.json. */
type Post = { slug: string; title: string; date: string; categories: string[]; featuredImage?: string; excerpt?: string };

const posts = (postsData as Post[])
  .filter((p) => p.title && p.date)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
const isPodcast = (p: Post) => (p.categories || []).includes('Podcast');
const strip = (s = '') => s.replace(/<[^>]+>/g, '').replace(/&#8217;/g, '’').replace(/&amp;/g, '&').trim();

export default function HomeLatest() {
  const podcast = posts.find(isPodcast);
  const articles = posts.filter((p) => !isPodcast(p)).slice(0, 3);
  return (
    <section className="ast-latest" aria-labelledby="latest-heading">
      <div className="inner">
        <div className="head">
          <h2 id="latest-heading">From the blog</h2>
          <Link href="/blog" className="all">All articles <span aria-hidden="true">→</span></Link>
        </div>
        <div className="grid">
          {articles.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="card">
              {p.featuredImage && <img src={p.featuredImage} alt="" loading="lazy" decoding="async" width={640} height={360} />}
              <span className="title">{strip(p.title)}</span>
            </Link>
          ))}
        </div>
        {podcast && (
          <Link href={`/blog/${podcast.slug}`} className="pod">
            {podcast.featuredImage && <img src={podcast.featuredImage} alt="" loading="lazy" decoding="async" width={320} height={180} />}
            <span className="text">
              <span className="label">Latest podcast · The Inside Scoop</span>
              <span className="title">{strip(podcast.title)}</span>
              <span className="listen">Listen now <span aria-hidden="true">→</span></span>
            </span>
          </Link>
        )}
      </div>
    </section>
  );
}
