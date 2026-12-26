import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter, Oswald } from 'next/font/google';
import ProgramsExplorer, { HowItWorksButton } from '@/components/our-programs/ProgramsExplorer';
import '@/components/our-programs/our-programs.css';
import { socialMeta } from '@/lib/ogCard';

/**
 * Our Programs. This used to render the old WordPress HTML through the catch-all page, but that
 * markup relied on the WordPress theme's Bootstrap CSS, which this site does not load, so it came
 * out unstyled (Neil 2026-11-25). Redesigned from the ChatGPT handoff (Neil 2026-12-20), cut to four StoryBrand
 * sections: hero, three steps, skill picker, the free 10-minute session. Site header and footer stay.
 */

export const metadata: Metadata = {
  title: 'Our Programs',
  description:
    '5,000+ follow-along soccer training videos covering ball mastery, juggling, dribbling, 1v1, passing and more, from absolute beginner to advanced.',
  ...socialMeta({ title: 'Our Programs', description: '5,000+ follow-along soccer training videos covering ball mastery, juggling, dribbling, 1v1, passing and more, from absolute beginner to advanced.', image: 'https://www.anytime-soccer.com/programs/touch.webp', width: 900, height: 300 }),
};

const inter = Inter({ subsets: ['latin'], variable: '--op-inter' });
const oswald = Oswald({ subsets: ['latin'], weight: '700', variable: '--op-oswald' });

const JOIN = '/pricing'; // Start training free goes to pricing (Neil 2026-12-20)
const HOW_IT_WORKS_VIDEO = 'r54wD8GKgSU';

export default function OurProgramsPage() {
  return (
    <div className={`op ${inter.variable} ${oswald.variable}`}>
      {/* StoryBrand, kept short (Neil 2026-12-20): what the parent wants, the programs, one offer (3 steps removed, Neil 2026-12-20). */}
      <section className="op-hero">
        <div className="op-photo" />
        <div className="op-wrap">
          <h1>Help your child<br />get better at home</h1>
          <p>You don{"’"}t need to have played soccer. Your child presses play and follows the step-by-step session.</p>
          <div className="op-actions">
            <a className="op-btn" href={JOIN}>Start training free</a>
            <HowItWorksButton video={HOW_IT_WORKS_VIDEO} />
          </div>
        </div>
      </section>
      <main className="op-wrap">
        <section className="op-catalog op-whitebox">
          <h2>What does your child <em>need to work on?</em></h2>
          <p className="op-intro">Pick a skill. There{"\u2019"}s a step-by-step program for it in our 5,000+ videos.</p>
          <ProgramsExplorer />
        </section>
        {/* Free session laid out like the skill card, copy left and picture right (Neil 2026-12-20). */}
        <section className="op-panel op-pair op-free">
          <div>
            <div className="op-eyebrow">Free session</div>
            <h2>Start with a free 10-minute ball mastery session</h2>
            <p>Not sure where to begin? Grab a ball and press play. No soccer background needed.</p>
            <ul><li>Sharper touches and control</li><li>Follow along, start to finish</li><li>Works in a living room or outside</li></ul>
            <Link className="op-btn" href="/free-10-minute-ball-mastery-session" style={{ marginTop: 6 }}>Get the free session &nbsp;→</Link>
          </div>
          <Link className="op-cover" href="/free-10-minute-ball-mastery-session" aria-label="Get the free 10-minute ball mastery session">
            <img src="/images/resources/thumbs/16-ten-minute-ball-mastery-v2.jpg" alt="Free 10-minute ball mastery session" /><span className="op-circle">▶</span>
          </Link>
        </section>
      </main>
    </div>
  );
}
