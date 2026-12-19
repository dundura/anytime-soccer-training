import type { Metadata } from 'next';
import PricingContent from './PricingContent';

export const metadata: Metadata = {
  title: 'Soccer Training App Pricing for Players & Teams',
  description: 'Compare free soccer training, All Access and team pricing. See monthly and annual prices, calculate a family total or request a coach demo.',
  alternates: { canonical: 'https://www.anytime-soccer.com/pricing' },
};

export default function PricingPage() {
  return <PricingContent />;
}
