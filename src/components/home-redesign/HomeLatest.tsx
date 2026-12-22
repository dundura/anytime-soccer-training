import Link from 'next/link';
import postsData from '@/data/posts.json';
import './home-latest.css';
import './skill-moves-strip.css';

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
    <>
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
      </div>
    </section>
    {/* Latest podcast: a full-width strip like the Free Ball Mastery Workout one (Neil 2026-12-22). */}
    {podcast && (
      <Link className="ast-library ast-workout ast-pod" href={`/blog/${podcast.slug}`} aria-labelledby="pod-heading">
        <span className="inner">
          <span className="action" aria-hidden="true" style={podcast.featuredImage ? { backgroundImage: `url(${podcast.featuredImage})` } : undefined} />
          <span>
            <span className="headline" id="pod-heading">Latest Podcast: <b>The Inside Scoop.</b></span>
            <span className="sub">{strip(podcast.title)}</span>
          </span>
          <span className="link">Listen Now <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7" /></svg></span>
        </span>
      </Link>
    )}
    </>
  );
}
