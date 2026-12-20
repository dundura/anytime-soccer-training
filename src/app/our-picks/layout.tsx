import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Soccer Gear We Recommend: Our Picks',
  alternates: { canonical: 'https://www.anytime-soccer.com/our-picks' },
  description:
    'Soccer gear we recommend: trusted training equipment and resources, from balls, cones and pop-up goals to smart and budget-friendly rebounders for first touch.',
};

export default function OurPicksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
