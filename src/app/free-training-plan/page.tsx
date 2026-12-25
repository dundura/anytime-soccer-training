import type { Metadata } from 'next';
import TabbedVideoSection from '@/components/TabbedVideoSection';
import { Card, Dot, FormCard, SevenDayGrid, SevenDayPage, SevenDayTop, sevenDayMeta } from '@/components/SevenDayLanding';

export const metadata: Metadata = sevenDayMeta(
  'Free Soccer Training Plan at Home',
  'See what your child will practice. Try a video below, then get the free plan by email so you know what to do each day.',
  '/free-training-plan',
  'share-free-training-plan.jpg',
);

// Redesigned 2026-12-24 (pack v3). The video tabs are the live TabbedVideoSection (same sources).
export default function FreeTrainingPlanPage() {
  return (
    <SevenDayPage>
      <SevenDayTop image="/images/7-day/hero-main.webp" white="Train at Home" red="1,000 Touches" />
      <SevenDayGrid>
        <Card>
          <h2>What&rsquo;s inside<Dot /></h2>
          <p className="sd-intro">See what your child will practice. Try a video below, then get the free plan by email so you know what to do each day.</p>
          <div className="mt-4">
            <TabbedVideoSection title="" subtitle="" hideCta={true} compact={true} />
          </div>
        </Card>
        <FormCard />
      </SevenDayGrid>
    </SevenDayPage>
  );
}
