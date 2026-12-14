import type { Metadata } from 'next';
import TeamGettingStarted from '@/components/TeamGettingStarted';

export const metadata: Metadata = {
  // Team-only setup page: keep it reachable for the team, out of search results.
  robots: { index: false, follow: true },
  title: 'Getting Started — SoCal Elite HD Boys',
  description: 'Create your account and join your team — the whole setup on one page.',
  openGraph: {
    title: 'Getting Started — SoCal Elite HD Boys',
    description: 'Create your free account, join your team, and start training today.',
    images: [{ url: 'https://www.anytime-soccer.com/images/og/socal-elite-hd-boys.jpg', width: 1200, height: 630, alt: 'SoCal Elite FC x Anytime Soccer Training partnership' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://www.anytime-soccer.com/images/og/socal-elite-hd-boys.jpg'],
  },
};

export default function SocalEliteHdBoysGettingStartedPage() {
  return <TeamGettingStarted label="Your Team" teams={['SoCal Elite HD Boys']} skipPlayer />;
}
