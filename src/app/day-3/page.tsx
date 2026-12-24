import type { Metadata } from 'next';
import { DayLanding, sevenDayMeta } from '@/components/SevenDayLanding';

// Where the Day 3 email's button lands. Redesigned 2026-12-24 (7-Day pack v3);
// same video (iiZhIHvd4Jc) and "Start Day 3" app link as before.
export const metadata: Metadata = sevenDayMeta(
  "Day 3 • Dribbling at Home",
  "Give your child a move to try the next time a defender steps in. Use a cone or a shoe as the defender today.",
  '/day-3',
  'share-day-3.jpg',
);

export default function Day3Page() {
  return (
    <DayLanding
      day={3}
      white="Dribble"
      red="Master"
      intro={"Give your child a move to try the next time a defender steps in. Use a cone or a shoe as the defender today."}
      bullets={["Pick one move from the video.", "Try it slowly on both sides.", "Speed up as you pass the cone."]}
      videoId="iiZhIHvd4Jc"
      videoTitle="Dribbling Made Easy"
    />
  );
}
