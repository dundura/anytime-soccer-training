import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter, Oswald } from 'next/font/google';
import ProgramsExplorer, { HowItWorksButton } from '@/components/our-programs/ProgramsExplorer';
import '@/components/our-programs/our-programs.css';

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
};

const inter = Inter({ subsets: ['latin'], variable: '--op-inter' });
const oswald = Oswald({ subsets: ['latin'], weight: '700', variable: '--op-oswald' });

const JOIN = 'https://app.anytime-soccer.com/auth/registerFree';
const HOW_IT_WORKS_VIDEO = 'R__kQPcB2EM';

export default function OurProgramsPage() {
  return (
    <div className={`op ${inter.variable} ${oswald.variable}`}>
      {/* StoryBrand, kept short (Neil 2026-12-20): what the parent wants, a 3-step plan, the programs, one offer. */}
      <section className="op-hero">
        <div className="op-photo" />
        <div className="op-wrap">
          <h1>Help your child<br />get better at home</h1>
          <p>You don{"’"}t need to have played soccer. Your child presses play and follows the coach, one skill at a time.</p>
          <div className="op-actions">
            <a className="op-btn" href={JOIN}>Start training free</a>
          </div>
          <HowItWorksButton video={HOW_IT_WORKS_VIDEO} />
        </div>
      </section>
      <main className="op-wrap">
        <section className="op-panel op-steps" style={{ marginTop: 48 }}>
          <h2>Three simple steps</h2>
          <div className="op-three">
            <div><b>1</b><h3>Pick a skill</h3><p>Ball mastery, juggling, dribbling or passing.</p></div>
            <div><b>2</b><h3>Press play</h3><p>The coach shows each move in slow motion, then your child follows along with the timer.</p></div>
            <div><b>3</b><h3>See the progress</h3><p>Track completed sessions and set weekly goals together.</p></div>
          </div>
        </section>
        <section className="op-catalog" style={{ paddingTop: 0 }}>
          <h2>Explore <em>5,000+ training videos</em></h2>
          <p className="op-intro">Pick a skill to see what your child can practice at home.</p>
          <ProgramsExplorer />
        </section>
        <section className="op-row op-offer">
          <div><h2>Start with a free 10-minute ball mastery session</h2><p>Grab a ball and press play. No soccer background needed.</p></div>
          <Link className="op-btn op-white" href="/free-10-minute-ball-mastery-session">Get the free session →</Link>
        </section>
      </main>
    </div>
  );
}
