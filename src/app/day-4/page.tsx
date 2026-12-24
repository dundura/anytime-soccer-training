import type { Metadata } from 'next';
import { DayLanding, sevenDayMeta } from '@/components/SevenDayLanding';

// Where the Day 4 email's button lands. Redesigned 2026-12-24 (7-Day pack v3);
// same video (NofobC68onY) and "Start Day 4" app link as before.
export const metadata: Metadata = sevenDayMeta(
  "Day 4 • Soccer 1v1 Battles",
  "In our house, it’s my boys against me or against each other. Grab a ball and take turns trying to get past each other.",
  '/day-4',
  'share-day-4.jpg',
);

export default function Day4Page() {
  return (
    <DayLanding
      day={4}
      white="1v1"
      red="Battles"
      intro={"In our house, it’s my boys against me or against each other. Grab a ball and take turns trying to get past each other."}
      bullets={["Mark a finish line.", "Let your child attack first.", "Switch roles after each turn."]}
      videoId="NofobC68onY"
      videoTitle="1v1 Battles Made Easy"
    />
  );
}
