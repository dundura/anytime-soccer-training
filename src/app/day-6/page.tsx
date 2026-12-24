import type { Metadata } from 'next';
import { DayLanding, sevenDayMeta } from '@/components/SevenDayLanding';

// Where the Day 6 email's button lands. Redesigned 2026-12-24 (7-Day pack v3);
// same video (UiDdvnmF6DQ) and "Start Day 6" app link as before.
export const metadata: Metadata = sevenDayMeta(
  "Day 6 • First Touch & Wall Passing",
  "Watch where the first touch goes. If your child has to chase the ball, slow the pass down and try again.",
  '/day-6',
  'share-day-6.jpg',
);

export default function Day6Page() {
  return (
    <DayLanding
      day={6}
      white="First Touch"
      red="Wall Passing"
      intro={"Watch where the first touch goes. If your child has to chase the ball, slow the pass down and try again."}
      bullets={["Find a clear wall away from windows.", "Pass the ball along the ground.", "Guide the return into the next pass."]}
      videoId="UiDdvnmF6DQ"
      videoTitle="First Touch Made Easy"
    />
  );
}
