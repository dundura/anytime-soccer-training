import type { Metadata } from 'next';
import BeginnerAdPage from '@/components/BeginnerAdPage';
import TrainingPlanBuilder from '@/components/TrainingPlanBuilder';

// Step 3 offer test (approved 2026-12-21): Free 30-Day Plan vs the free training plan
// (/free-soccer-drills-for-kids). Same approved one-screen layout; the form is the
// plan builder set to 4 weeks. Split by link: utm_campaign=plan30 here, plan7 there.
export const metadata: Metadata = {
  title: { absolute: 'Free 30-Day Soccer Training Plan | Anytime Soccer Training' },
  description:
    'Build a free 30-day soccer training plan for your player, ages 6-16. Pick the skills, get the full 4-week schedule by email. About 10 minutes a day at home.',
  alternates: { canonical: 'https://www.anytime-soccer.com/free-30-day-plan' },
};

export default function Free30DayPlanPage() {
  return (
    <BeginnerAdPage
      menu
      title={<>Free <span className="text-red">30-day</span> soccer training plan</>}
      subtitle="For players ages 6-16. Pick the skills, and we email you a full 4-week plan to follow at home."
      form={<TrainingPlanBuilder leadName="30-day-plan" />}
    />
  );
}
