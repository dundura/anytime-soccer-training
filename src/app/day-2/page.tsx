import type { Metadata } from 'next';
import { DayLanding, sevenDayMeta } from '@/components/SevenDayLanding';

// Where the Day 2 email's button lands. Redesigned 2026-12-24 (7-Day pack v3);
// same video (tascEETaN8A) and "Start Day 2" app link as before.
export const metadata: Metadata = sevenDayMeta(
  "Day 2 • Two-Footed Juggling",
  "Does your child always juggle with the same foot? Start with the other one today. A bounce between touches is fine.",
  '/day-2',
  'share-day-2.jpg',
);

export default function Day2Page() {
  return (
    <DayLanding
      day={2}
      white="Two-Footed"
      red="Juggle Master"
      intro={"Does your child always juggle with the same foot? Start with the other one today. A bounce between touches is fine."}
      bullets={["Drop the ball and tap it up gently.", "Switch feet after each bounce.", "Try two touches before the next bounce."]}
      videoId="tascEETaN8A"
      videoTitle="Two-Footed Juggle Master"
    />
  );
}
