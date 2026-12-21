import type { Metadata } from 'next';
import BeginnerAdPage from '@/components/BeginnerAdPage';

export const metadata: Metadata = {
  title: { absolute: 'Free 7-Day Soccer Training Plan | Anytime Soccer Training' },
  description: 'Get a free 7-day soccer training plan delivered to your inbox. Follow-along video training, just 10 minutes a day. Perfect for ages 6-14.',
  openGraph: {
    title: 'Free 7-Day Soccer Training Plan | Anytime Soccer Training',
    description: 'Get a free 7-day soccer training plan delivered to your inbox. Follow-along video training, just 10 minutes a day. Perfect for ages 6-14.',
    images: [
      {
        url: 'https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1787427659036-w51g3a.png',
        width: 1200,
        height: 630,
        alt: 'Free 7-Day Soccer Training Plan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1787427659036-w51g3a.png'],
  },
};

// The one-screen layout Neil approved 2026-12-18, with the site menu kept.
export default function FreeSoccerDrillsPage() {
  return <BeginnerAdPage menu />;
}
