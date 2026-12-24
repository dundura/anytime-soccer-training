import type { Metadata } from 'next';
import { DayLanding, sevenDayMeta } from '@/components/SevenDayLanding';

// Where the Day 5 email's button lands. Redesigned 2026-12-24 (7-Day pack v3);
// same video (9f262gP1Bvw) and "Start Day 5" app link as before.
export const metadata: Metadata = sevenDayMeta(
  "Day 5 • Two-Cone Ball Mastery",
  "No big yard? Set two cones or shoes a couple of steps apart. A clear driveway or hallway works too.",
  '/day-5',
  'share-day-5.jpg',
);

export default function Day5Page() {
  return (
    <DayLanding
      day={5}
      white="Two-Cone"
      red="Ball Mastery"
      intro={"No big yard? Set two cones or shoes a couple of steps apart. A clear driveway or hallway works too."}
      bullets={["Start slowly between the cones.", "Try the same move with each foot.", "Speed up when the ball stays close."]}
      videoId="9f262gP1Bvw"
      videoTitle="Two-Cone Ball Mastery"
    />
  );
}
