import type { Metadata } from 'next';
import { DayLanding, sevenDayMeta } from '@/components/SevenDayLanding';

// Where the Day 7 email's button lands. Redesigned 2026-12-24 (7-Day pack v3);
// same video (tuO2IMTBP4k) and "Start Day 7" app link as before.
export const metadata: Metadata = sevenDayMeta(
  "Day 7 • Soccer Skills Challenges",
  "“I bet you can’t.” Those four words get my boys going. Let your child pick a challenge and see if you can beat their score.",
  '/day-7',
  'share-day-7.jpg',
);

export default function Day7Page() {
  return (
    <DayLanding
      day={7}
      white="Skills"
      red="Challenges"
      intro={"“I bet you can’t.” Those four words get my boys going. Let your child pick a challenge and see if you can beat their score."}
      bullets={["Try a round and write down the score.", "Switch turns or try to beat your best.", "Let your child set a Training Streak Goal."]}
      videoId="tuO2IMTBP4k"
      videoTitle="Skills Challenges"
    />
  );
}
