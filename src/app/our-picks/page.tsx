import { Barlow_Condensed, Caveat, Inter } from 'next/font/google';
import OurPicksContent from './OurPicksContent';
import './our-picks.css';

// Our Picks redesign (Neil's handoff, 2026-12-20). Fonts from the design: Inter for text,
// Barlow Condensed for headings and Caveat for Neil's signature.
const inter = Inter({ subsets: ['latin'], weight: ['400', '700'], variable: '--opk-text', display: 'swap' });
const barlow = Barlow_Condensed({ subsets: ['latin'], weight: ['700'], style: ['normal', 'italic'], variable: '--opk-head', display: 'swap' });
const caveat = Caveat({ subsets: ['latin'], weight: ['700'], variable: '--opk-sign', display: 'swap' });

export default function OurPicksPage() {
  return (
    <div className={`${inter.variable} ${barlow.variable} ${caveat.variable}`}>
      <OurPicksContent />
    </div>
  );
}
