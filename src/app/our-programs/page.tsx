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
        <section className="op-catalog">
          <h2>What does your child <em>need to work on?</em></h2>
          <p className="op-intro">Pick a skill. There{"\u2019"}s a step-by-step program for it in our 5,000+ videos.</p>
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
