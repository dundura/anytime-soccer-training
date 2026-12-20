import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MOVES, getMove, nextMoves } from '@/data/moves';

// One public page per skill move (approved layout, Neil 2026-12-18): text on the
// left, the move's existing YouTube Short on the right (muted, looping; on
// phones the video shows first), facts, mistakes, sign-up box, next moves.
const BASE = 'https://www.anytime-soccer.com/moves';
const PLAN = '/free-soccer-drills-for-kids';

export const dynamicParams = false;

export function generateStaticParams() {
  return MOVES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = getMove(slug);
  if (!m) return {};
  const title = `${m.name}: Soccer ${m.category} Move for Kids`;
  const description = `How to do ${m.name.toLowerCase()} in soccer: a free follow-along video, what the move builds, common mistakes and the right age to start.`;
  const url = `${BASE}/${m.slug}`;
  const img = `https://i.ytimg.com/vi/${m.youtubeId}/hqdefault.jpg`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | Anytime Soccer Training`, description, url, type: 'article', images: [{ url: img, width: 480, height: 360, alt: m.name }] },
    twitter: { card: 'summary_large_image', title: `${title} | Anytime Soccer Training`, description, images: [img] },
  };
}

export default async function MovePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getMove(slug);
  if (!m) notFound();
  const next = nextMoves(m.slug);
  const embed = `https://www.youtube.com/embed/${m.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${m.youtubeId}&rel=0&playsinline=1&modestbranding=1`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Skill Moves', item: BASE },
      { '@type': 'ListItem', position: 2, name: m.category, item: `${BASE}#ball-mastery` },
      { '@type': 'ListItem', position: 3, name: m.name, item: `${BASE}/${m.slug}` },
    ],
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Search bar under the site menu */}
      <div className="bg-navy">
        <form action="/moves" method="get" role="search" className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex">
          <label htmlFor="move-q" className="sr-only">Search soccer skill moves</label>
          <input
            id="move-q"
            name="q"
            type="search"
            placeholder="Search moves, e.g. sole roll, pull back"
            autoComplete="off"
            maxLength={100}
            className="flex-1 min-w-0 max-w-md text-base text-navy px-4 py-2.5 rounded-l-lg border-0 outline-none bg-white"
          />
          <button type="submit" className="bg-red hover:bg-red-dark text-white font-bold px-5 rounded-r-lg transition-colors">
            Search
          </button>
        </form>
      </div>

      <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 text-sm text-navy/60">
        <Link href="/moves" className="text-navy hover:text-red">Skill Moves</Link>
        {' › '}
        <Link href="/moves#ball-mastery" className="text-navy hover:text-red">{m.category}</Link>
        {' › '}
        <span>{m.name}</span>
      </nav>

      <article className="max-w-6xl mx-auto px-4 sm:px-6 pt-3 pb-10 grid md:grid-cols-[minmax(0,1fr)_minmax(0,360px)] gap-8 md:gap-11 items-start">
        <div className="md:order-2 w-full max-w-[340px] md:max-w-none mx-auto aspect-[9/16] rounded-2xl overflow-hidden bg-black shadow-xl">
          <iframe
            src={embed}
            title={`${m.name} soccer move video`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
          />
        </div>

        <div className="md:order-1 text-navy">
          <div className="flex flex-wrap gap-2">
            <span className="bg-background text-navy text-xs font-bold px-3 py-1 rounded-full">{m.category}</span>
            <span className="bg-background text-navy text-xs font-bold px-3 py-1 rounded-full">{m.level}</span>
            <span className="bg-background text-navy text-xs font-bold px-3 py-1 rounded-full">Skill of the Day #{m.day}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mt-3 mb-3">{m.name}</h1>
          <p className="text-lg leading-relaxed text-[#243447]">{m.summary}</p>

          <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-6">
            {[['Ages', m.ages], ['Space', m.space], ['Equipment', m.equipment]].map(([k, v]) => (
              <div key={k} className="bg-background rounded-xl px-4 py-3">
                <dt className="text-xs font-bold text-navy/60">{k}</dt>
                <dd className="text-lg font-bold">{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="text-xl font-bold mt-7 mb-1">Common mistakes</h2>
          <p className="text-lg leading-relaxed text-[#243447]">{m.mistakes}</p>

          {m.alsoCalled.length > 0 && (
            <>
              <h2 className="text-xl font-bold mt-7 mb-1">Also called</h2>
              <p className="text-lg leading-relaxed text-[#243447]">
                {m.alsoCalled.map((a, i) => (i === 0 ? a[0].toUpperCase() + a.slice(1) : a)).join(', ')}.
              </p>
            </>
          )}

          <div className="bg-navy text-white rounded-2xl px-6 py-6 mt-8">
            <h2 className="text-2xl font-extrabold mb-1">Get a free training plan with this move</h2>
            <p className="text-white/85">{m.name} plus 7 days of follow-along sessions your player can do at home.</p>
            <Link href={PLAN} className="inline-block mt-4 bg-red hover:bg-red-dark text-white font-bold px-6 py-3 rounded-full transition-colors">
              Get the free 7-day plan
            </Link>
          </div>
        </div>
      </article>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
        <h2 className="text-2xl font-bold text-navy mb-4">Next moves to learn</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {next.map((n) => (
            <li key={n.slug}>
              <Link href={`/moves/${n.slug}`} className="block h-full border-2 border-background hover:border-red rounded-xl p-4 text-navy font-semibold transition-colors">
                {n.name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/moves" className="text-navy font-semibold underline hover:text-red">See all skill moves</Link>
        </p>
      </section>
    </div>
  );
}
