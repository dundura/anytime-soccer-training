import type { Metadata } from 'next';
import Link from 'next/link';

const URL = 'https://www.anytime-soccer.com/best-soccer-training-app-for-kids';
const TITLE = 'Best Soccer Training App for Kids (2026)';
const DESCRIPTION =
  'How to pick a soccer training app your child will actually use, an honest look at the top options, and answers to the questions parents ask most.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: `${TITLE} | Anytime Soccer Training`, description: DESCRIPTION, url: URL, type: 'article' },
  twitter: { card: 'summary_large_image', title: `${TITLE} | Anytime Soccer Training`, description: DESCRIPTION },
};

const faqs: { q: string; a: string }[] = [
  {
    q: 'What is the best soccer training app for kids?',
    a: 'For kids roughly 6 to 14 training at home, look for short follow-along video sessions they can do alone with one ball. Anytime Soccer Training is built for exactly that, with 5,000+ follow-along videos and a free plan. Older, more advanced players may also like Techne Futbol, Beast Mode Soccer Plus or Train Effective.',
  },
  {
    q: 'What is the best free soccer training app?',
    a: 'Anytime Soccer Training has a Free Forever plan with dozens of free videos and a free 7-day training plan. MOJO also offers free drills and practice plans, and the Coerver Coaching app is free to download with a 7-day free trial of its subscription content.',
  },
  {
    q: 'Can kids train soccer by themselves?',
    a: 'Yes. With a ball and a small space, kids can build ball mastery, dribbling and first touch on their own. Follow-along videos help because they show exactly what to do and for how long.',
  },
  {
    q: 'How many minutes a day should my child train?',
    a: 'Our free plan is built around about 10 minutes a day. Short, consistent sessions beat occasional long ones.',
  },
  {
    q: 'Can coaches assign training to their team?',
    a: 'Yes. With Anytime Soccer Training, coaches assign homework and track who completed it. Team pricing is $10 per player per year.',
  },
  {
    q: 'What are good alternatives to DribbleUp?',
    a: 'If you want training without buying a special ball, follow-along apps like Anytime Soccer Training or Techne Futbol work with any regular soccer ball.',
  },
];

const apps: { name: string; tag: string; body: string }[] = [
  {
    name: 'Techne Futbol',
    tag: 'Guided sessions designed by pros',
    body: 'Guided sessions players do on their own with just a ball. Techne says it has been used by 1,500+ clubs and programs since 2017.',
  },
  {
    name: 'Beast Mode Soccer Plus',
    tag: 'Individual sessions for older players',
    body: '100+ sessions covering footwork, passing, finishing, first touch and dribbling, plus 10 full programs. Listed at $19.99/month on its website.',
  },
  {
    name: 'Train Effective',
    tag: 'Pro-led academy for older players',
    body: 'Calls itself a digital soccer academy, with step-by-step drills by position, fitness and recovery content, and an AI coach.',
  },
  {
    name: 'box-to-box',
    tag: 'AI coach with rep tracking',
    body: 'Soccer training drills to practice at home without a coach, with an AI coach that tracks reps in real time.',
  },
  {
    name: 'Performix',
    tag: 'Personalized daily sessions (ages 8 to 18)',
    body: "Builds a 15-to-30-minute daily session around each player's age.",
  },
  {
    name: 'MOJO and Coerver Coaching',
    tag: 'Free and free-trial options',
    body: 'MOJO offers free drills and practice plans, aimed mainly at coaches. The Coerver Coaching app is free to download, and its player and coaching subscription content comes with a 7-day free trial.',
  },
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    mainEntityOfPage: URL,
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    author: { '@type': 'Person', name: 'Neil Crawford', url: 'https://www.anytime-soccer.com' },
    publisher: { '@type': 'Organization', name: 'Anytime Soccer Training', url: 'https://www.anytime-soccer.com' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
];

export default function BestSoccerTrainingAppForKidsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style>{`
        .ast-bsta { --navy:#0F3154; --red:#DC373E; --ice:#ECF1F7; color:var(--navy); background:#fff; padding:56px 20px 72px; line-height:1.7; }
        .ast-bsta-wrap { max-width:800px; margin:0 auto; }
        .ast-bsta h1 { font-size:2.4rem; line-height:1.2; font-weight:800; margin:0 0 12px; }
        .ast-bsta h2 { font-size:1.6rem; font-weight:800; margin:44px 0 14px; padding-bottom:6px; border-bottom:3px solid var(--red); display:inline-block; }
        .ast-bsta h3 { font-size:1.2rem; font-weight:700; margin:28px 0 6px; }
        .ast-bsta p { margin:0 0 16px; }
        .ast-bsta ul { margin:0 0 18px; padding-left:22px; list-style:disc; }
        .ast-bsta li { margin:6px 0; }
        .ast-bsta-byline { color:#5b6b80; font-style:italic; margin-bottom:24px; }
        .ast-bsta-answer { background:var(--ice); border-left:4px solid var(--red); padding:18px 20px; border-radius:8px; margin:0 0 18px; }
        .ast-bsta-tag { color:var(--red); font-weight:700; }
        .ast-bsta-pick { border:2px solid var(--navy); border-radius:12px; padding:6px 22px 10px; margin-top:12px; }
        .ast-bsta-faq h3 { margin-top:22px; }
        .ast-bsta-cta { display:inline-block; background:var(--red); color:#fff; font-weight:700; padding:16px 30px; border-radius:999px; text-decoration:none; margin-top:28px; }
        .ast-bsta-cta:hover { background:#b82d33; }
        .ast-bsta a.inline { color:var(--red); font-weight:700; }
        @media (max-width:640px) { .ast-bsta h1 { font-size:1.8rem; } .ast-bsta h2 { font-size:1.35rem; } }
      `}</style>
      <article className="ast-bsta">
        <div className="ast-bsta-wrap">
          <h1>The Best Soccer Training App for Kids (2026)</h1>
          <p className="ast-bsta-byline">By Neil Crawford, founder of Anytime Soccer Training. Updated December 2026.</p>

          <p className="ast-bsta-answer">
            <strong>Short answer:</strong> The best soccer training app for kids is one your child can follow on their own, at
            home, with just a ball, and wants to open again tomorrow. For most kids ages 6 to 14 that means short follow-along
            video sessions instead of drill libraries they have to figure out themselves. We built Anytime Soccer Training around
            that idea. Below is an honest look at it and the other apps parents ask us about.
          </p>
          <p>
            <strong>Full disclosure:</strong> we make Anytime Soccer Training, so read our pick with that in mind. Every other app
            is described using what its own website and app store page say.
          </p>

          <h2>Why I built a follow-along app</h2>
          <p>
            I had no soccer background when my two sons started in rec soccer. I trained them at home, and they went on to play at
            elite academies. The biggest lesson was that kids don&apos;t need more drill ideas. They need someone to follow, step by
            step, for 10 minutes a day. That is what every Anytime Soccer Training video does.
          </p>

          <h2>What to look for in a soccer training app for kids</h2>
          <ul>
            <li><strong>Can they do it alone?</strong> Follow-along videos with timers beat drill libraries for younger kids.</li>
            <li><strong>Does it fit a small space?</strong> A driveway, backyard or living room with one ball.</li>
            <li><strong>Is there a plan?</strong> A structured program beats random videos.</li>
            <li><strong>Will the coach see it?</strong> Apps where a coach can assign homework and track it keep kids consistent.</li>
            <li><strong>What does it cost?</strong> Look for a free way to try it first.</li>
          </ul>

          <h2>The top soccer training apps for kids</h2>
          <div className="ast-bsta-pick">
            <h3>1. Anytime Soccer Training</h3>
            <p className="ast-bsta-tag">Best for follow-along training at home (ages 6 to 14)</p>
            <ul>
              <li>5,000+ follow-along training videos with step-by-step demos and timers</li>
              <li>Structured programs, so kids always know what to do next</li>
              <li>Coaches can assign homework and track it for the whole team</li>
              <li>
                Free Forever plan ($0, dozens of free videos). All Access is $9.89/month or $59.98/year. Teams are $10/player/year.
                See <Link className="inline" href="/pricing">pricing</Link>.
              </li>
              <li>
                <Link className="inline" href="/free-soccer-drills-for-kids">Free 7-day training plan</Link> to try it first
              </li>
            </ul>
          </div>

          {apps.map((app, i) => (
            <div key={app.name}>
              <h3>{i + 2}. {app.name}</h3>
              <p className="ast-bsta-tag">{app.tag}</p>
              <p>{app.body}</p>
            </div>
          ))}

          <p>
            Coaching apps for tryouts, scheduling and game stats are a different category. See our{' '}
            <Link className="inline" href="/blog/best-soccer-coaching-apps-2025">best soccer coaching apps</Link> guide.
          </p>

          <div className="ast-bsta-faq">
            <h2>Frequently asked questions</h2>
            {faqs.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>

          <Link className="ast-bsta-cta" href="/free-soccer-drills-for-kids">Start the Free 7-Day Training Plan &rarr;</Link>
        </div>
      </article>
    </>
  );
}
