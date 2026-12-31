import type { Metadata } from 'next';
import Link from 'next/link';
import MovesLibrary from '@/components/MovesLibrary';
import { LIBRARY_MOVES } from '@/data/moves';
import './moves.css';

const URL = 'https://www.anytime-soccer.com/moves';
const TITLE = 'Soccer Skill Moves for Kids: Free Video Library';
const DESCRIPTION =
  'Free soccer skill moves for kids, from toe taps to wall passing. Each move has a short follow-along video, coaching tips, common mistakes and the right age to start.';
const PLAN_URL = '/free-soccer-drills-for-kids';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: `${TITLE} | Anytime Soccer Training`,
    description: DESCRIPTION,
    url: URL,
    type: 'website',
    images: [{ url: '/moves/skill-moves-hero.webp', width: 2172, height: 358, alt: '1,001 Soccer Moves' }],
  },
};

export default function MovesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: TITLE,
    description: DESCRIPTION,
    url: URL,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: LIBRARY_MOVES.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.name, url: `${URL}/${m.slug}` })),
    },
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="mv-hero text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-10 sm:py-16 min-h-[300px] sm:min-h-[280px] flex flex-col justify-center">
          <h1 className="mv-display mv-italic text-[56px] sm:text-7xl leading-[0.9] max-w-[9ch] sm:max-w-none drop-shadow">1,001 Soccer Moves</h1>
          <p className="mt-4 text-lg sm:text-xl text-white/95 max-w-[22ch] sm:max-w-none drop-shadow">Pick a move. Grab a ball. Follow along at home.</p>
          <Link
            href={PLAN_URL}
            className="mt-7 self-stretch sm:self-start text-center bg-red hover:bg-red-dark text-white font-bold text-lg px-6 py-4 rounded-lg shadow-lg transition-colors"
          >
            Get Your Free Training Plan &nbsp;→
          </Link>
        </div>
      </section>
      <MovesLibrary moves={LIBRARY_MOVES} />
    </div>
  );
}
