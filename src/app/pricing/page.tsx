import type { Metadata } from 'next';
import PricingContent from './PricingContent';
import { socialMeta } from '@/lib/ogCard';

export const metadata: Metadata = {
  title: 'Soccer Training App Pricing for Players & Teams',
  description: 'Compare free soccer training, All Access and team pricing. See monthly and annual prices, calculate a family total or request a coach demo.',
  alternates: { canonical: 'https://www.anytime-soccer.com/pricing' },
  ...socialMeta({ title: 'Soccer Training App Pricing for Players & Teams', description: 'Compare free soccer training, All Access and team pricing. See monthly and annual prices, calculate a family total or request a coach demo.', image: 'https://www.anytime-soccer.com/pricing/access.webp', width: 1050, height: 347 }),
};

export default function PricingPage() {
  return <PricingContent />;
}
