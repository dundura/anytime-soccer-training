import type { Metadata } from 'next';
import Link from 'next/link';
import { Inter, Oswald } from 'next/font/google';
import ProgramsExplorer, { HowItWorksButton } from '@/components/our-programs/ProgramsExplorer';
import '@/components/our-programs/our-programs.css';

/**
 * Our Programs. This used to render the old WordPress HTML through the catch-all page, but that
 * markup relied on the WordPress theme's Bootstrap CSS, which this site does not load, so it came
 * out unstyled (Neil 2026-11-25). Redesigned from the ChatGPT handoff (Neil 2026-12-20): hero, skill picker,
 * three steps, the free 10-minute ball mastery session and the free 7-day plan. Site header and footer stay.
 */

export const metadata: Metadata = {
  title: 'Our Programs',
  description:
    '5,000+ follow-along soccer training videos covering ball mastery, juggling, dribbling, 1v1, passing and more, from absolute beginner to advanced.',
};

const inter = Inter({ subsets: ['latin'], variable: '--op-inter' });
const oswald = Oswald({ subsets: ['latin'], weight: '700', variable: '--op-oswald' });

const DEMO_URL =
  'https://a360f80d.sibforms.com/serve/MUIFAEaDOdl6ujx14otpRBHCVpH05Kley--cpWODsREmYrDwh13CbgWoM62mJRfEAAHCIV51PgInuTooTcaKXBnNlmbkMtbR3GkMhtbmJIcGX0JqVIi-rlfjIRqRpZzKKXQT9ieML53aMhYclXp-f9qyf9DpQyeNjvOL4LnLRbmC4uFcjomhj5NJ5OZrXxN4IdwfWRW5P11FASoZ';

const JOIN = 'https://app.anytime-soccer.com/auth/registerFree';
const HOW_IT_WORKS_VIDEO = 'R__kQPcB2EM';

export default function OurProgramsPage() {
  return (
    <div className={`op ${inter.variable} ${oswald.variable}`}>
      <section className="op-hero">
        <div className="op-photo" />
        <div className="op-wrap">
          <h1>Everything you<br />need in one place</h1>
          <p>Your child can practice every skill at home with follow-along videos. Set goals and track progress together.</p>
          <div className="op-actions">
            <a className="op-btn" href={JOIN}>Start training free</a>
            <a className="op-btn op-white" href={DEMO_URL} target="_blank" rel="noopener">Request a coach demo</a>
          </div>
          <HowItWorksButton video={HOW_IT_WORKS_VIDEO} />
        </div>
      </section>
      <main className="op-wrap">
        <section className="op-catalog">
          <h2>Explore <em>5,000+ training videos</em></h2>
          <p className="op-intro">Pick a skill to see what your player can practice at home.</p>
          <ProgramsExplorer />
        </section>
        <section className="op-panel op-steps">
          <h2>From the first drill to game day</h2>
          <div className="op-three">
            <div><b>1</b><h3>Choose a goal</h3><p>Start with one skill, like taking a first touch away from a defender.</p></div>
            <div><b>2</b><h3>Follow the coach</h3><p>Watch each move in slow motion, then train both feet with the timer.</p></div>
            <div><b>3</b><h3>Track progress</h3><p>See completed sessions, set weekly goals and try a new challenge.</p></div>
          </div>
        </section>
        <section className="op-pair op-month">
          <div>
            <div className="op-eyebrow">Free session</div>
            <h2>Free 10-minute ball mastery session</h2>
            <p>Grab a ball and press play. Your child gets sharper touches and more confidence on the ball in just 10 minutes.</p>
            <Link className="op-link" href="/free-10-minute-ball-mastery-session">Get the free session &nbsp;→</Link>
          </div>
          <Link className="op-cover" href="/free-10-minute-ball-mastery-session" aria-label="Get the free 10-minute ball mastery session">
            <img src="/images/resources/thumbs/16-ten-minute-ball-mastery-v2.jpg" alt="Free 10-minute ball mastery session" /><span className="op-circle">▶</span>
          </Link>
        </section>
        <section className="op-row op-offer">
          <div><h2>Get your free 7-day training plan</h2><p>Give your player something new to practice each day.</p></div>
          <Link className="op-btn op-white" href="/free-soccer-drills-for-kids">Get the free plan →</Link>
        </section>
      </main>
    </div>
  );
}
