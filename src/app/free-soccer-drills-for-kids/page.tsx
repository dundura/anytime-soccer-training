import type { Metadata } from 'next';
import { SignupLanding, sevenDayMeta } from '@/components/SevenDayLanding';

export const metadata: Metadata = sevenDayMeta(
  'Free 7-Day Soccer Training Plan',
  'A ball and a little space are enough. I’ll send you a short video each day so your child can follow along at home and get better on the ball.',
  '/free-soccer-drills-for-kids',
  'share-main.jpg',
);

// Main 7-Day signup page, redesigned 2026-12-24 (pack v3), with the site menu kept.
export default function FreeSoccerDrillsPage() {
  return (
    <SignupLanding
      image="/images/7-day/hero-main.webp"
      white="Free 7-Day"
      red="Soccer Plan"
      introTitle="How it works"
      intro="A ball and a little space are enough. I’ll send you a short video each day so your child can follow along at home and get better on the ball."
      bullets={['Start with ball mastery.', 'Practice with both feet.', 'Try a family challenge on Day 7.']}
    />
  );
}
