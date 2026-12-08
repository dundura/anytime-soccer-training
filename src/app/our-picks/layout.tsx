import type { Metadata } from 'next';

export const metadata: Metadata = {
  description:
    'Soccer gear we recommend: trusted training equipment and resources, from balls, cones and pop-up goals to smart and budget-friendly rebounders for first touch.',
};

export default function OurPicksLayout({ children }: { children: React.ReactNode }) {
  return children;
}
