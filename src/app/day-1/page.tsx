import type { Metadata } from 'next';
import { DayLanding, sevenDayMeta } from '@/components/SevenDayLanding';

// Where the Day 1 email's button lands. Redesigned 2026-12-24 (7-Day pack v3);
// same video (nFpQqFwrGcY) and "Start Day 1" app link as before.
export const metadata: Metadata = sevenDayMeta(
  "Day 1 • Soccer Ball Mastery",
  "Start with a ball and a little space. Sit with your child for the first session if you can. After that, let them take over.",
  '/day-1',
  'share-day-1.jpg',
);

export default function Day1Page() {
  return (
    <DayLanding
      day={1}
      white="Ball"
      red="Mastery"
      intro={"Start with a ball and a little space. Sit with your child for the first session if you can. After that, let them take over."}
      bullets={["Start with coach homework if they have any.", "Press play and copy the footwork.", "Slow down if the ball gets away."]}
      videoId="nFpQqFwrGcY"
      videoTitle="Anytime Soccer Training Ball Mastery Program"
      portrait
    />
  );
}
