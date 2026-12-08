import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

const URL = 'https://www.anytime-soccer.com/best-soccer-training-app-for-kids';
const IMG = '/images/best-soccer-training-app-anytime-soccer-training-6-17.jpg';
const HERO = '/images/best-soccer-training-app-for-kids-2027.jpg';
const HERO_ALT = 'The Best Soccer Training App for Kids (2027): follow-along video training, structured training plans, track progress and skills, for ages 6 to 17';
const IMG_ALT = 'Anytime Soccer Training app: follow-along training at home, 5,000+ training videos, coach homework tracking, free plan, best for ages 6 to 17';
const TITLE = 'Best Soccer Training App for Kids (2027)';
const DESCRIPTION =
  'How to pick a soccer training app your child will actually use, an honest look at the top options, and answers to the questions parents ask most.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { title: `${TITLE} | Anytime Soccer Training`, description: DESCRIPTION, url: URL, type: 'article', images: [{ url: HERO, width: 1670, height: 941, alt: HERO_ALT }] },
  twitter: { card: 'summary_large_image', title: `${TITLE} | Anytime Soccer Training`, description: DESCRIPTION, images: [HERO] },
};

const faqs: { q: string; a: string }[] = [
  {
    q: 'What is the best soccer training app for kids?',
    a: 'For kids roughly 6 to 17 training at home, look for short follow-along video sessions they can do alone with one ball. Anytime Soccer Training is built for exactly that, with 5,000+ follow-along videos and a free plan. Older, more advanced players may also like Techne Futbol, Beast Mode Soccer Plus or Train Effective.',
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

const apps: { name: string; tag: string; body: string; img?: string }[] = [
  {
    name: 'Techne Futbol',
    tag: 'Guided sessions designed by pros',
    body: 'Guided sessions players do on their own with just a ball. Techne says it has been used by 1,500+ clubs and programs since 2017.',
    img: '/images/apps/techne-futbol-app.jpg',
  },
  {
    name: 'Beast Mode Soccer Plus',
    tag: 'Individual sessions for older players',
    body: '100+ sessions covering footwork, passing, finishing, first touch and dribbling, plus 10 full programs. Listed at $19.99/month on its website.',
    img: '/images/apps/beast-mode-soccer-plus-app.jpg',
  },
  {
    name: 'Train Effective',
    tag: 'Pro-led academy for older players',
    body: 'Calls itself a digital soccer academy, with step-by-step drills by position, fitness and recovery content, and an AI coach.',
    img: '/images/apps/train-effective-app.jpg',
  },
  {
    name: 'DribbleUp',
    tag: 'Works with its own smart ball',
    body: "DribbleUp's training sessions use a special DribbleUp soccer ball that your phone or tablet camera recognizes, so you need the ball to use the app.",
    img: '/images/apps/dribbleup-soccer-app.jpg',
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
    image: `https://www.anytime-soccer.com${HERO}`,
    description: DESCRIPTION,
    mainEntityOfPage: URL,
    datePublished: '2026-12-08',
    dateModified: '2026-12-08',
    author: { '@type': 'Person', name: 'Sam Maxwell', jobTitle: 'Editor-in-Chief, Soccer Tech Magazine', image: 'https://www.anytime-soccer.com/images/sam-maxwell.jpg' },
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

const checklist: { title: string; body: string }[] = [
  { title: 'Can they do it alone?', body: 'Follow-along videos with timers beat drill libraries for younger kids.' },
  { title: 'Does it fit a small space?', body: 'A driveway, backyard or living room with one ball.' },
  { title: 'Is there a plan?', body: 'A structured program beats random videos.' },
  { title: 'Will the coach see it?', body: 'Apps where a coach can assign homework and track it keep kids consistent.' },
  { title: 'What does it cost?', body: 'Look for a free way to try it first.' },
];

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const toc: { id: string; label: string; sub?: { id: string; label: string }[] }[] = [
  { id: 'why-follow-along', label: 'Why follow-along videos work' },
  { id: 'what-to-look-for', label: 'What to look for in a soccer training app' },
  {
    id: 'top-apps',
    label: 'The top soccer training apps for kids',
    sub: [
      { id: 'anytime-soccer-training', label: '1. Anytime Soccer Training' },
      ...apps.map((a, i) => ({ id: slug(a.name), label: `${i + 2}. ${a.name}` })),
    ],
  },
  { id: 'faq', label: 'Frequently asked questions' },
  { id: 'free-7-day-plan', label: 'Try it free for 7 days' },
];

export default function BestSoccerTrainingAppForKidsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <style>{`
        .ast-bsta { --navy:#0F3154; --red:#DC373E; --ice:#ECF1F7; --soft:#F6F8FB; color:var(--navy); line-height:1.7; font-size:1.05rem; }
        .ast-bsta * { box-sizing:border-box; }
        .ast-bsta-wrap { max-width:860px; margin:0 auto; padding:0 20px; }
        .ast-bsta p { margin:0 0 14px; }
        .ast-bsta a.inline { color:var(--red); font-weight:700; text-decoration:underline; text-underline-offset:3px; }

        .ast-bsta-hero { background:var(--navy); color:#fff; padding:56px 0 96px; }
        .ast-bsta-hero-img { width:100%; height:auto; border-radius:14px; margin-top:26px; box-shadow:0 12px 40px rgba(0,0,0,.35); }
        .ast-bsta-kicker { display:inline-block; background:var(--red); color:#fff; font-size:.78rem; font-weight:700; letter-spacing:.08em; text-transform:uppercase; padding:6px 14px; border-radius:999px; margin-bottom:18px; }
        .ast-bsta-hero h1 { font-size:2.6rem; line-height:1.15; font-weight:800; margin:0 0 14px; color:#fff; }
        .ast-bsta-byline { color:rgba(255,255,255,.8); margin:0; line-height:1.5; }
        .ast-bsta-byline strong { color:#fff; }
        .ast-bsta-author { display:flex; align-items:center; gap:14px; }
        .ast-bsta-author-img { width:56px; height:56px; border-radius:50%; border:2px solid #fff; object-fit:cover; }

        .ast-bsta-answer { background:#fff; border-radius:16px; box-shadow:0 12px 40px rgba(15,49,84,.15); padding:28px 30px; margin-top:-64px; position:relative; border-top:6px solid var(--red); }
        .ast-bsta-answer-label { color:var(--red); font-weight:800; text-transform:uppercase; letter-spacing:.06em; font-size:.85rem; margin-bottom:8px; }
        .ast-bsta-answer p { font-size:1.15rem; margin:0; }

        .ast-bsta-note { background:#FFF8E6; border:1px solid #F3D88B; border-radius:12px; padding:14px 18px; margin:22px 0 0; font-size:.98rem; }

        .ast-bsta-section { padding:56px 0; }
        .ast-bsta [id] { scroll-margin-top:96px; }
        html { scroll-behavior:smooth; }
        .ast-bsta-toc { background:#fff; border:1px solid #DCE3EA; border-radius:14px; padding:22px 26px; margin-top:22px; }
        .ast-bsta-toc-title { font-weight:800; text-transform:uppercase; letter-spacing:.06em; font-size:.85rem; color:var(--red); margin-bottom:10px; }
        .ast-bsta-toc ol { margin:0; padding-left:22px; list-style:decimal; }
        .ast-bsta-toc ol > li { margin:6px 0; font-weight:700; }
        .ast-bsta-toc ul { list-style:none; padding-left:4px; margin:6px 0 4px; display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:2px 18px; }
        .ast-bsta-toc ul li { font-weight:500; font-size:.97rem; margin:3px 0; }
        .ast-bsta-toc a { color:var(--navy); text-decoration:none; border-bottom:1px solid transparent; }
        .ast-bsta-toc a:hover { color:var(--red); border-bottom-color:var(--red); }
        .ast-bsta-section.soft { background:var(--soft); }
        .ast-bsta-section.ice { background:var(--ice); }
        .ast-bsta h2 { font-size:1.75rem; font-weight:800; margin:0 0 22px; line-height:1.25; }
        .ast-bsta h2::after { content:''; display:block; width:56px; height:4px; background:var(--red); border-radius:2px; margin-top:10px; }

        .ast-bsta-quote { background:#fff; border-left:6px solid var(--red); border-radius:12px; padding:24px 26px; box-shadow:0 4px 18px rgba(15,49,84,.07); }
        .ast-bsta-quote p:last-child { margin-bottom:0; }
        .ast-bsta-highlight { background:var(--navy); color:#fff; border-radius:12px; padding:18px 22px; margin-top:18px; font-weight:700; font-size:1.1rem; }

        .ast-bsta-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:16px; }
        .ast-bsta-check { background:#fff; border-radius:12px; padding:18px 20px; box-shadow:0 4px 18px rgba(15,49,84,.07); display:flex; gap:14px; }
        .ast-bsta-check-icon { flex:0 0 32px; height:32px; border-radius:50%; background:var(--red); color:#fff; display:flex; align-items:center; justify-content:center; font-weight:800; }
        .ast-bsta-check strong { display:block; margin-bottom:2px; }
        .ast-bsta-check span { font-size:.97rem; color:#3c5068; }

        .ast-bsta-pick { background:#fff; border:3px solid var(--navy); border-radius:16px; padding:28px 30px; position:relative; margin-bottom:26px; box-shadow:0 12px 40px rgba(15,49,84,.12); }
        .ast-bsta-badge { position:absolute; top:-15px; left:26px; background:var(--red); color:#fff; font-weight:800; font-size:.8rem; letter-spacing:.06em; text-transform:uppercase; padding:6px 14px; border-radius:999px; }
        .ast-bsta-pick h3, .ast-bsta-card h3 { font-size:1.3rem; font-weight:800; margin:4px 0 6px; }
        .ast-bsta-pill { display:inline-block; background:var(--ice); color:var(--navy); font-weight:700; font-size:.88rem; padding:4px 12px; border-radius:999px; margin-bottom:12px; }
        .ast-bsta-pick .ast-bsta-pill { background:#FDECEC; color:var(--red); }
        .ast-bsta-pick ul { list-style:none; padding:0; margin:0; }
        .ast-bsta-pick li { padding-left:30px; position:relative; margin:9px 0; }
        .ast-bsta-pick li::before { content:'\\2713'; position:absolute; left:0; top:0; color:var(--red); font-weight:800; }
        .ast-bsta-pick-img { width:100%; height:auto; border-radius:12px; margin:6px 0 16px; border:1px solid #e3e9f1; }
        .ast-bsta-pick-cta { display:inline-block; margin-top:14px; background:var(--red); color:#fff !important; font-weight:700; padding:12px 24px; border-radius:999px; text-decoration:none; }

        .ast-bsta-cards { display:grid; grid-template-columns:1fr; gap:22px; }
        .ast-bsta-card-fig { margin:4px 0 14px; background:#fff; border:1px solid #e3e9f1; border-radius:12px; overflow:hidden; }
        .ast-bsta-card-fig img { width:100%; height:auto; display:block; }
        .ast-bsta-card-fig figcaption { font-size:.8rem; color:#6b7a8c; padding:6px 12px; border-top:1px solid #eef2f6; }
        .ast-bsta-card { background:#fff; border-radius:14px; padding:26px 28px; box-shadow:0 4px 18px rgba(15,49,84,.07); border-top:4px solid var(--navy); }
        .ast-bsta-card p { margin:0; font-size:.98rem; color:#3c5068; }
        .ast-bsta-num { color:var(--red); font-weight:800; margin-right:6px; }

        .ast-bsta-callout { background:var(--ice); border-left:6px solid var(--navy); border-radius:12px; padding:18px 22px; margin-top:24px; }

        .ast-bsta-faq { display:grid; gap:14px; }
        .ast-bsta-faq-item { background:#fff; border-radius:12px; padding:20px 24px; box-shadow:0 4px 18px rgba(15,49,84,.07); }
        .ast-bsta-faq-item h3 { font-size:1.12rem; font-weight:800; margin:0 0 8px; display:flex; gap:10px; }
        .ast-bsta-faq-item h3::before { content:'Q'; flex:0 0 26px; height:26px; border-radius:6px; background:var(--red); color:#fff; font-size:.85rem; display:flex; align-items:center; justify-content:center; }
        .ast-bsta-faq-item p { margin:0; color:#3c5068; }

        .ast-bsta-final { background:var(--navy); color:#fff; text-align:center; padding:60px 0; }
        .ast-bsta-final h2 { color:#fff; }
        .ast-bsta-final h2::after { margin:10px auto 0; }
        .ast-bsta-final p { color:rgba(255,255,255,.85); max-width:560px; margin:0 auto 22px; }
        .ast-bsta-cta { display:inline-block; background:var(--red); color:#fff; font-weight:800; padding:16px 32px; border-radius:999px; text-decoration:none; font-size:1.1rem; box-shadow:0 6px 24px rgba(220,55,62,.4); }
        .ast-bsta-cta:hover { background:#b82d33; }

        @media (max-width:640px) {
          .ast-bsta-hero h1 { font-size:1.9rem; }
          .ast-bsta h2 { font-size:1.4rem; }
          .ast-bsta-answer, .ast-bsta-pick { padding:22px 20px; }
          .ast-bsta-section { padding:44px 0; }
        }
      `}</style>
      <article className="ast-bsta">
        <header className="ast-bsta-hero">
          <div className="ast-bsta-wrap">
            <span className="ast-bsta-kicker">2027 Parent&apos;s Guide</span>
            <h1>The Best Soccer Training App for Kids (2027)</h1>
            <div className="ast-bsta-author">
              <Image src="/images/sam-maxwell.jpg" alt="Sam Maxwell" width={56} height={56} className="ast-bsta-author-img" />
              <p className="ast-bsta-byline">
                By <strong>Sam Maxwell</strong>, Editor-in-Chief, Soccer Tech Magazine
                <br />
                Updated December 2026
              </p>
            </div>
            <Image className="ast-bsta-hero-img" src={HERO} alt={HERO_ALT} width={1670} height={941} sizes="(max-width: 860px) 100vw, 820px" priority />
          </div>
        </header>

        <div className="ast-bsta-wrap">
          <div className="ast-bsta-answer">
            <div className="ast-bsta-answer-label">The short answer</div>
            <p>
              The best soccer training app for kids is one your child can follow on their own, at home, with just a ball, and
              wants to open again tomorrow. For most kids ages 6 to 17 that means <strong>short follow-along video sessions</strong>{' '}
              instead of drill libraries they have to figure out themselves.
            </p>
          </div>
          <nav className="ast-bsta-toc" aria-label="Table of contents">
            <div className="ast-bsta-toc-title">In this guide</div>
            <ol>
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`}>{t.label}</a>
                  {t.sub && (
                    <ul>
                      {t.sub.map((s2) => (
                        <li key={s2.id}><a href={`#${s2.id}`}>{s2.label}</a></li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <section className="ast-bsta-section" id="why-follow-along">
          <div className="ast-bsta-wrap">
            <h2>Why Anytime Soccer Training is built around follow-along videos</h2>
            <div className="ast-bsta-quote">
              <p>
                Founder Neil Crawford had no soccer background when his two sons started in rec soccer. He trained them at home,
                and they went on to play at elite academies.
              </p>
              <p>
                His biggest lesson was that kids don&apos;t need more drill ideas. They need someone to follow, step by step, for
                10 minutes a day. That is what every Anytime Soccer Training video does.
              </p>
            </div>
            <div className="ast-bsta-highlight">Kids don&apos;t need more drill ideas. They need someone to follow.</div>
          </div>
        </section>

        <section className="ast-bsta-section soft" id="what-to-look-for">
          <div className="ast-bsta-wrap">
            <h2>What to look for in a soccer training app for kids</h2>
            <div className="ast-bsta-grid">
              {checklist.map((c) => (
                <div className="ast-bsta-check" key={c.title}>
                  <div className="ast-bsta-check-icon">&#10003;</div>
                  <div>
                    <strong>{c.title}</strong>
                    <span>{c.body}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ast-bsta-section" id="top-apps">
          <div className="ast-bsta-wrap">
            <h2>The top soccer training apps for kids</h2>

            <div className="ast-bsta-pick" id="anytime-soccer-training">
              <span className="ast-bsta-badge">Our pick</span>
              <h3>1. Anytime Soccer Training</h3>
              <span className="ast-bsta-pill">Best for follow-along training at home (ages 6 to 17)</span>
              <Image className="ast-bsta-pick-img" src={IMG} alt={IMG_ALT} width={1672} height={941} sizes="(max-width: 860px) 100vw, 800px" />
              <ul>
                <li>5,000+ follow-along training videos with step-by-step demos and timers</li>
                <li>Structured programs, so kids always know what to do next</li>
                <li>Coaches can assign homework and track it for the whole team</li>
                <li>
                  Free Forever plan ($0, dozens of free videos). All Access is $9.89/month or $59.98/year. Teams are
                  $10/player/year. See <Link className="inline" href="/pricing">pricing</Link>.
                </li>
              </ul>
              <Link className="ast-bsta-pick-cta" href="/free-soccer-drills-for-kids">Try the free 7-day plan &rarr;</Link>
            </div>

            <div className="ast-bsta-cards">
              {apps.map((app, i) => (
                <div className="ast-bsta-card" key={app.name} id={slug(app.name)}>
                  <h3><span className="ast-bsta-num">{i + 2}.</span>{app.name}</h3>
                  <span className="ast-bsta-pill">{app.tag}</span>
                  {app.img && (
                    <figure className="ast-bsta-card-fig">
                      <Image src={app.img} alt={`${app.name} app screens`} width={1200} height={675} sizes="(max-width: 860px) 100vw, 800px" />
                      <figcaption>Image: {app.name}</figcaption>
                    </figure>
                  )}
                  <p>{app.body}</p>
                </div>
              ))}
            </div>

            <div className="ast-bsta-callout">
              <strong>Looking for a coaching app instead?</strong> Apps for tryouts, scheduling and game stats are a different
              category. See our <Link className="inline" href="/blog/best-soccer-coaching-apps-2025">best soccer coaching apps</Link>{' '}
              guide.
            </div>
          </div>
        </section>

        <section className="ast-bsta-section ice" id="faq">
          <div className="ast-bsta-wrap">
            <h2>Frequently asked questions</h2>
            <div className="ast-bsta-faq">
              {faqs.map((f) => (
                <div className="ast-bsta-faq-item" key={f.q}>
                  <h3>{f.q}</h3>
                  <p>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ast-bsta-final" id="free-7-day-plan">
          <div className="ast-bsta-wrap">
            <h2>Try it free for 7 days</h2>
            <p>Get a free 7-day training plan with follow-along videos.</p>
            <Link className="ast-bsta-cta" href="/free-soccer-drills-for-kids">Start the Free 7-Day Training Plan &rarr;</Link>
          </div>
        </section>
      </article>
    </>
  );
}
