import type { Metadata } from 'next';
import TeamGettingStarted from '@/components/TeamGettingStarted';

export const metadata: Metadata = {
  // Team-only setup page: keep it reachable for the team, out of search results.
  robots: { index: false, follow: true },
  title: 'Getting Started — Next Level',
  description: 'Create your account, add a player profile, and join your team — the whole setup on one page.',
  openGraph: {
    title: 'Getting Started — Next Level',
    description: 'Create your free account, add your player, join your team, and start training today.',
    images: [{ url: 'https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1774959685241-1scke0.png', width: 1200, height: 630 }],
  },
};

export default function NextLevelTeamsGettingStartedPage() {
  return <TeamGettingStarted label="Next Level Teams" teams={['Next Level | Mini Group', 'Next Level | 4:30 Glode', 'Next Level | 4:30 DoCarmo', 'Next Level | 5:30 Glode', 'Next Level | 5:30 DoCarmo', 'Next Level | High School']} />;
}
