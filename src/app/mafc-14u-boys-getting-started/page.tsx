import type { Metadata } from 'next';
import TeamGettingStarted from '@/components/TeamGettingStarted';

export const metadata: Metadata = {
  // Team-only setup page: keep it reachable for the team, out of search results.
  robots: { index: false, follow: true },
  title: 'Getting Started — MAFC 14U Boys',
  description: 'Create your account and join your team — the whole setup on one page.',
  openGraph: {
    title: 'Getting Started — MAFC 14U Boys',
    description: 'Create your free account, join your team, and start training today.',
    images: [{ url: 'https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1774959685241-1scke0.png', width: 1200, height: 630 }],
  },
};

export default function Mafc14uBoysGettingStartedPage() {
  return <TeamGettingStarted label="Your Team" teams={['MAFC 14U Boys']} skipPlayer />;
}
