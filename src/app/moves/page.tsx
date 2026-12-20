import type { Metadata } from 'next';
import MovesLibrary from '@/components/MovesLibrary';
import { MOVES } from '@/data/moves';

const URL = 'https://www.anytime-soccer.com/moves';
const TITLE = 'Soccer Skill Moves for Kids: Free Video Library';
const DESCRIPTION =
  'Search free soccer skill moves for kids, from toe taps to sole rolls. Each move has a short follow-along video, coaching tips, common mistakes and the right age to start.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: `${TITLE} | Anytime Soccer Training`, description: DESCRIPTION, url: URL, type: 'website' },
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
      itemListElement: MOVES.map((m, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: m.name,
        url: `${URL}/${m.slug}`,
      })),
    },
  };

  return (
    <div className="bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-navy text-white px-4 pt-12 text-center">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Soccer Skill Moves</h1>
        <p className="mt-3 text-lg text-white/85 max-w-2xl mx-auto">
          Short follow-along videos your player can copy at home with one ball, plus what each move builds, common
          mistakes and the right age to start.
        </p>
      </section>
      <MovesLibrary moves={MOVES} />
    </div>
  );
}
