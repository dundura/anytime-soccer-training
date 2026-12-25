import type { Metadata } from 'next';
import { Anton, Inter } from 'next/font/google';
import PlayerQuiz from '@/components/quiz/PlayerQuiz';
import { QUIZ_PATH, QUIZ_TITLE, decodeProfile, encodeProfile } from '@/data/quiz/playerQuiz';

// Quiz design: Anton headlines, Inter body (scoped to this page).
const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

type SP = Promise<Record<string, string | string[] | undefined>>;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export async function generateMetadata({ searchParams }: { searchParams: SP }): Promise<Metadata> {
  const sp = await searchParams;
  const shared = decodeProfile((k) => one(sp[k]));
  const description =
    'Pick your position and strengths. Find out which pro you play most like, and the player you should watch to get better. Free 2-minute quiz.';
  // Card image is generated per profile (see ./card/route.tsx); the plain quiz uses the default card.
  const image = `${QUIZ_PATH}/card${shared ? `?${encodeProfile(shared)}` : ''}`;
  const title = shared
    ? `${shared.name || 'This player'} plays like ${shared.similar.name}! What type of soccer player are you?`
    : `${QUIZ_TITLE} | Free Player Quiz`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: QUIZ_PATH },
    openGraph: { title, description, images: [{ url: image, width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function Page({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const shared = decodeProfile((k) => one(sp[k]));
  return (
    <div className={`${anton.variable} ${inter.variable} bg-background min-h-screen text-navy`} style={{ fontFamily: 'var(--font-inter), Inter, sans-serif' }}>
      <PlayerQuiz shared={shared} />
    </div>
  );
}
