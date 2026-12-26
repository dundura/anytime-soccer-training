import type { Metadata } from 'next';
import { socialMeta } from '@/lib/ogCard';

export const metadata: Metadata = {
  title: 'Soccer Gear We Recommend: Our Picks',
  alternates: { canonical: 'https://www.anytime-soccer.com/our-picks' },
  description:
    'Soccer gear we recommend: trusted training equipment and resources, from balls, cones and pop-up goals to smart and budget-friendly rebounders for first touch.',
  ...socialMeta({ title: 'Soccer Gear We Recommend: Our Picks', description: 'Soccer gear we recommend: trusted training equipment and resources, from balls, cones and pop-up goals to smart and budget-friendly rebounders for first touch.', image: 'https://media.anytime-soccer.com/wp-content/uploads/2026/01/adidas-mls-soccer-ball.jpg', width: 1481, height: 1500 }),
};

export default function OurPicksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
