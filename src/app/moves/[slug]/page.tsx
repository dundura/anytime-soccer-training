import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MOVES, getMove, nextMoves } from '@/data/moves';
import { PICKS, pickHref } from '@/lib/amazon-picks';
import MoveTimer from '@/components/MoveTimer';
import '../moves.css';

// One public page per skill move (v2 design, 2026-12-20): video + 20 s timer on
// the left (first on phones), coaching text, gear and next moves on the right.
const BASE = 'https://www.anytime-soccer.com/moves';
const PLAN = '/free-soccer-drills-for-kids';

// Gear for this move, from the Our Picks catalog (real amzn.to links + images).
const GEAR: { name: string; use: 'Essential' | 'Optional' }[] = [
  { name: 'Adidas MLS Training Soccer Ball', use: 'Essential' },
  { name: 'Disc Training Cones (Set of 40)', use: 'Optional' },
];
const gear = GEAR.map((g) => ({ ...g, pick: PICKS.find((p) => p.name === g.name) })).filter((g) => g.pick);

const num = (n: number) => String(n).padStart(2, '0');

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
  const img = `/moves/${m.slug}.jpg`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${title} | Anytime Soccer Training`, description, url, type: 'article', images: [{ url: img, width: 401, height: 540, alt: m.name }] },
    twitter: { card: 'summary_large_image', title: `${title} | Anytime Soccer Training`, description, images: [img] },
  };
}

export default async function MovePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getMove(slug);
  if (!m) notFound();
  const n = MOVES.indexOf(m) + 1;
  const next = nextMoves(m.slug);
  const embed = `https://www.youtube.com/embed/${m.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${m.youtubeId}&rel=0&playsinline=1&modestbranding=1&cc_load_policy=1`;
  const ages = m.ages === 'All ages' ? 'All ages' : `Ages ${m.ages.replace(' and up', '+')}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Skill Moves', item: BASE },
      { '@type': 'ListItem', position: 2, name: m.name, item: `${BASE}/${m.slug}` },
    ],
  };

  return (
    <div className="bg-white text-navy">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-7 pb-12">
        <Link href="/moves" className="inline-block font-bold text-[15px] hover:text-red mb-6">←&nbsp;&nbsp; Back to skill moves</Link>

        <article className="mv-lesson">
          <header className="mv-intro">
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-red">
              {m.category} &nbsp;/&nbsp; Move {num(n)}
            </p>
            <h1 className="mv-display mv-italic text-5xl sm:text-6xl leading-[0.95] mt-2">{m.name}</h1>
            <ul className="flex flex-wrap items-center gap-y-1 mt-4 text-[15px] font-bold">
              {[m.level, ages, m.equipment, m.space].map((f, i) => (
                <li key={f} className={i ? 'border-l border-[#DCE3EA] pl-3 ml-3' : ''}>{f}</li>
              ))}
            </ul>
          </header>

          <div className="mv-demo w-full max-w-[420px] mx-auto md:mx-0 md:ml-auto rounded-2xl overflow-hidden shadow-xl">
            <div className="aspect-[9/16] bg-black">
              <iframe
                src={embed}
                title={`${m.name} soccer move video`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
            <MoveTimer />
          </div>

          <div className="mv-info text-[17px] leading-relaxed text-[#243447]">
            <p>{m.summary}</p>

            <h2 className="mv-display text-2xl text-navy mt-6 mb-1">How to do it</h2>
            <p>{m.howTo}</p>

            <div className="bg-background border-l-4 border-red rounded-r-lg px-5 py-4 mt-5 text-[16px]">
              <b className="text-navy">Coach&rsquo;s tip</b>&nbsp;&nbsp; {m.tip}
            </div>

            <h2 className="mv-display text-2xl text-navy mt-6 mb-1">Common mistakes</h2>
            <p>{m.mistakes}</p>

            {m.alsoCalled.length > 0 && (
              <>
                <h2 className="mv-display text-2xl text-navy mt-6 mb-1">Also called</h2>
                <p>{m.alsoCalled.map((a, i) => (i === 0 ? a[0].toUpperCase() + a.slice(1) : a)).join(', ')}.</p>
              </>
            )}

            {gear.length > 0 && (
              <section className="border-t border-[#DCE3EA] mt-7 pt-6">
                <h2 className="mv-display text-3xl text-navy">Gear for this move</h2>
                <p className="text-[15px] mt-1">One ball is enough. Use cones to mark your practice area.</p>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {gear.map(({ use, pick }) => (
                    <a
                      key={pick!.name}
                      href={pickHref(pick!)}
                      target="_blank"
                      rel="sponsored noopener"
                      className="flex flex-col sm:flex-row items-center sm:items-center gap-3 border border-[#DCE3EA] hover:border-red rounded-xl p-3 sm:p-4 transition-colors"
                    >
                      {pick!.image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={pick!.image} alt="" width={80} height={80} loading="lazy" className="w-20 h-20 object-contain flex-shrink-0" />
                      )}
                      <span className="text-left w-full">
                        <span className="block text-xs text-navy/60">{use}</span>
                        <span className="block font-bold text-navy leading-snug text-[15px]">{pick!.name}</span>
                        <span className="block text-red font-bold text-sm mt-1">View on Amazon →</span>
                      </span>
                    </a>
                  ))}
                </div>
                <p className="text-xs text-navy/60 mt-3">As an Amazon Associate we earn from qualifying purchases.</p>
              </section>
            )}
          </div>
        </article>

        <div className="bg-background rounded-2xl px-6 sm:px-8 py-6 mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="mv-display text-3xl leading-tight">Practice with a plan</h2>
            <p className="text-[#243447]">One ball. One new move each day.</p>
          </div>
          <Link href={PLAN} className="text-center bg-red hover:bg-red-dark text-white font-bold px-6 py-3.5 rounded-lg transition-colors">
            Get Your Free 7-Day Training Plan →
          </Link>
        </div>

        <section className="mt-10">
          <h2 className="mv-display text-4xl mb-4">Next moves to learn</h2>
          <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {next.map((x) => (
              <li key={x.slug}>
                <Link href={`/moves/${x.slug}`} className="block h-full border border-[#DCE3EA] hover:border-red rounded-xl p-4 transition-colors">
                  <span className="block text-red font-bold text-sm">{num(MOVES.indexOf(x) + 1)} →</span>
                  <span className="block font-bold leading-snug mt-1">{x.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
