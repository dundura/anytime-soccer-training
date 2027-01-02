import type { Metadata } from 'next';
import Link from 'next/link';
import postsData from '@/data/posts.json';
import '@/components/home-v2/home.css';
import RedesignBehavior from '@/components/home-redesign/RedesignBehavior';
import { COACH_STORY_VIDEO_ID } from '@/components/home-redesign/videos';
import SkillPicker from '@/components/home-v2/SkillPicker';
import SkillMovesStrip from '@/components/home-redesign/SkillMovesStrip';
import '@/components/home-redesign/redesign.css';
import { HOME_BODY_HTML } from '@/components/home-redesign/content';

// The live homepage's "Why I built Anytime" section, unchanged.
const FAMILY_HTML = HOME_BODY_HTML.slice(HOME_BODY_HTML.indexOf('<section id="family"'), HOME_BODY_HTML.indexOf('</section>', HOME_BODY_HTML.indexOf('<section id="family"')) + 10);

const SITE_URL = 'https://www.anytime-soccer.com';

const TITLE = 'Soccer Training at Home for Kids | Anytime Soccer Training';
const DESC = 'Help your child improve their first touch and ball control at home. Get a guided soccer training plan and follow-along videos.';
// Link preview uses the homepage hero photo (2026-12-26).
const IMG = `${SITE_URL}/ast-home/v2/hero-family-1672.webp`;

// title.absolute: the root layout's "%s | Anytime Soccer Training" template would double the brand.
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: { type: 'website', siteName: 'Anytime Soccer Training', title: TITLE, description: DESC, url: `${SITE_URL}/`, images: [{ url: IMG, width: 1672, height: 941, alt: 'A father watches his son practice soccer in their backyard.' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [IMG] },
};

// Structured data for the homepage. Every value comes from the site's own code:
// logo from Header, social profiles from Footer, app store links from Header,
// prices from /pricing (PricingContent.tsx). No ratings or counts on purpose.
const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Anytime Soccer Training',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.anytime-soccer.com/brand/ast-crest.png',
      },
      founder: {
        '@type': 'Person',
        name: 'Neil Crawford',
      },
      sameAs: [
        'https://www.instagram.com/anytimesoccertraining',
        'https://www.youtube.com/@anytimesoccertraining',
        'https://www.tiktok.com/@anytimesoccertraining',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Anytime Soccer Training',
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#app`,
      name: 'Anytime Soccer Training',
      description: "Anytime Soccer Training is a follow-along soccer training app for players ages 6 to 17. Kids press play and train at home with one ball. Parents don't need to know soccer, and coaches can assign homework.",
      audience: { '@type': 'PeopleAudience', suggestedMinAge: 6, suggestedMaxAge: 17 },
      url: SITE_URL,
      applicationCategory: 'SportsApplication',
      operatingSystem: 'iOS, Android, Web',
      installUrl: [
        'https://apps.apple.com/us/app/anytime-soccer-training/id6755527349',
        'https://play.google.com/store/apps/details?id=com.anytimesoccer',
      ],
      publisher: { '@id': `${SITE_URL}/#organization` },
      offers: [
        {
          '@type': 'Offer',
          name: 'Free',
          price: '0',
          priceCurrency: 'USD',
          url: `${SITE_URL}/pricing`,
        },
        {
          '@type': 'Offer',
          name: 'All Access (Monthly)',
          price: '9.89',
          priceCurrency: 'USD',
          url: `${SITE_URL}/pricing`,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '9.89',
            priceCurrency: 'USD',
            billingDuration: 'P1M',
          },
        },
        {
          '@type': 'Offer',
          name: 'All Access (Annual)',
          price: '59.98',
          priceCurrency: 'USD',
          url: `${SITE_URL}/pricing`,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '59.98',
            priceCurrency: 'USD',
            billingDuration: 'P1Y',
          },
        },
      ],
    },
  ],
};


// "From the blog" + latest Inside Scoop episode: the 3 newest articles and the newest
// podcast post from posts.json, as HomeLatest did (Neil 2026-12-21).
type Post = { slug: string; title: string; date: string; categories: string[]; featuredImage?: string };
const posts = (postsData as Post[])
  .filter((p) => p.title && p.date)
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
const isPodcast = (p: Post) => (p.categories || []).includes('Podcast');
const clean = (s = '') => s.replace(/<[^>]+>/g, '').replace(/&#8217;/g, '’').replace(/&amp;/g, '&').trim();

const HOW_IT_WORKS_MP4 = 'https://vz-61d41acf-acf.b-cdn.net/ff1c143e-b567-4262-9a03-30007cbdff31/play_720p.mp4';
const PLAY_ICON = (
  <i aria-hidden="true"><svg width="10" height="12" viewBox="0 0 10 12"><path d="M1 1L9 6L1 11Z" fill="currentColor" /></svg></i>
);

export default function HomePage() {
  const podcast = posts.find(isPodcast);
  const articles = posts.filter((p) => !isPodcast(p)).slice(0, 3);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, '\\u003c') }}
      />
      <RedesignBehavior source="homepage" />
      <div className="ast-hp">
        <section className="hero" aria-labelledby="home-head">
          <img
            className="hero-photo"
            src="/ast-home/v2/hero-family-1672.webp"
            srcSet="/ast-home/v2/hero-family-720.webp 720w, /ast-home/v2/hero-family-1080.webp 1080w, /ast-home/v2/hero-family-1672.webp 1672w"
            sizes="(max-width:740px) 100vw, 1280px"
            width={1672}
            height={941}
            alt="A dad and his son walk off the field together after soccer practice."
            fetchPriority="high"
          />
          <div className="hero-copy">
            <div className="slashes" aria-hidden="true"><i /><i /><i /></div>
            <h1 id="home-head">Help your child<br />build confidence<br /><em>on the ball.</em></h1>
            <p className="coach-line"><Link href="/for-coaches">For coaches</Link> — Assign homework to your team and see who completes it.</p>
            <div className="actions">
              <Link className="cta join" href="/pricing">Start training free <span className="arrow" aria-hidden="true" /></Link>
              <Link className="cta out join team-demo" href="/team-demo-request-anytime-soccer-training">Request a coach demo</Link>
              <a className="play watch video-link overview" data-title="See how it works" data-mp4={HOW_IT_WORKS_MP4} href={HOW_IT_WORKS_MP4}>{PLAY_ICON} See how it works</a>
            </div>
          </div>
        </section>

        {/* The live site's white free-drills strip, unchanged (Neil 2026-12-25). */}
        <SkillMovesStrip />

        <section className="wrap block" id="plan" aria-labelledby="plan-title">
          <div className="label">At-home training</div>
          <div className="plan-head">
            <h2 id="plan-title">Get your free <em>training plan.</em></h2>
            {/* Phones only: fills the space beside the heading (Neil 2026-12-28). */}
            <img className="plan-photo" src="/ast-home/v2/plan-juggler.webp" alt="" width={560} height={280} loading="lazy" decoding="async" />
            <Link className="btn" href="/free-soccer-drills-for-kids">Get the free training plan</Link>
          </div>
          {/* One plain sentence on what the app is and who it's for, for parents and AI search (Neil 2027-01-02). */}
          <p className="what-it-is">Anytime Soccer Training is a follow-along soccer training app for players ages 6 to 17. Kids press play and train at home with one ball. Parents don&apos;t need to know soccer, and coaches can assign homework.</p>
          <SkillPicker />
        </section>

        <section id="ride-home" className="pair story" aria-labelledby="ride-heading">
          <img src="/ast-home/v2/ride-home.webp" alt="A boy holding a soccer ball talks with his dad at the back of the car after practice." width={768} height={512} loading="lazy" decoding="async" />
          <div className="copy">
            <div className="label">The ride home</div>
            <h2 id="ride-heading">“Dad, how do I get <em>more playing time?”</em></h2>
            <p>You can’t decide who starts. You can give your child a plan to practice at home.</p>
            <p><b>“This week, let’s get more touches on the ball.”</b></p>
            <a className="btn join ride-register" href="https://app.anytime-soccer.com/auth/registerFree">Start training free</a>
          </div>
        </section>

        <section className="wrap block" id="tonight" tabIndex={-1} aria-labelledby="steps-title">
          <div className="label">How it works</div>
          <h2 id="steps-title">If the coach says <em>“better first touch.”</em></h2>
          <ol className="steps">
            <li><b>Pick a skill</b><p>Start with wall passing. All you need is a ball and a wall.</p></li>
            <li><b>Follow the plan</b><p>Each video shows your child how to receive the ball and pass it back.</p></li>
            <li><b>Let them take over</b><p>Built-in timers guide each drill so your child can practice with both feet.</p></li>
          </ol>
          <div className="pair app">
            <a className="app-art" href="/ast-home/anytime-player.webp" aria-label="Enlarge app screens">
              <img src="/ast-home/anytime-player.webp" alt="App screens for tracking, training and team contests." width={2160} height={1660} loading="lazy" decoding="async" />
              <svg className="expand-image" viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 4H4v4M16 4h4v4M20 16v4h-4M8 20H4v-4" /></svg>
            </a>
            <div className="copy">
              <div className="label">Inside the app</div>
              <h2>Your child can <em>take it from here.</em></h2>
              <p>Press play. Watch the demo. Practice along with the coach.</p>
              <a className="watch video-link" data-title="See how it works" data-mp4={HOW_IT_WORKS_MP4} href={HOW_IT_WORKS_MP4}>See how it works</a>
              <Link className="btn join try-training" href="/pricing">Start training free</Link>
            </div>
          </div>
        </section>

        <section id="game" className="wrap pair game" aria-labelledby="game-heading">
          <div className="copy">
            <div className="label">Game day</div>
            <h2 id="game-heading">“Coach, when did he get so <em>comfortable on the ball?”</em></h2>
            <p>A parent asks on the sideline. You’ve seen the work in the app, one practice at a time.</p>
            <Link className="go team-demo" href="/team-demo-request-anytime-soccer-training">Request a coach demo</Link>
          </div>
          <a className="watch story-video" data-title="Coach review" href={`https://www.youtube.com/watch?v=${COACH_STORY_VIDEO_ID}`} aria-label="Play the coach review video">
            <img src="/ast-home/coach-noticed-1200.webp" srcSet="/ast-home/coach-noticed-640.webp 640w, /ast-home/coach-noticed-1200.webp 1200w" sizes="(max-width:740px) 90vw, 560px" width={1200} height={676} loading="lazy" decoding="async" alt="The coach noticed: a coach describes a player who improved with Anytime Soccer Training." />
          </a>
        </section>

      </div>

      {/* Free workout banner and "Why I built Anytime", exactly as on the live homepage
          (Neil 2026-12-25). Outside .ast-hp so the redesign's styles don't touch them. */}
      <Link className="ast-library ast-workout" href="/free-10-minute-ball-mastery-session" aria-labelledby="workout-heading">
        <span className="inner">
          <span className="action" aria-hidden="true" />
          <span>
            <span className="headline" id="workout-heading">Free 10-Minute <b>Ball Mastery Workout.</b></span>
            <span className="sub">Your child can follow 12 moves in the driveway, hallway or backyard.</span>
          </span>
          <span className="link">Request Free Workout <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7" /></svg></span>
        </span>
      </Link>
      <div className="ast-home" dangerouslySetInnerHTML={{ __html: FAMILY_HTML }} />

      <div className="ast-hp">
        <section className="tint" id="blog" aria-labelledby="blog-heading">
          <div className="wrap block">
            <div className="row">
              <h2 id="blog-heading">From the <em>blog.</em></h2>
              <Link className="go" href="/blog">All articles</Link>
            </div>
            <div className="posts">
              {articles.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`}>
                  {p.featuredImage && <img src={p.featuredImage} alt="" width={640} height={360} loading="lazy" decoding="async" />}
                  {clean(p.title)}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {podcast && (
          <section className="wrap strip podcast" id="podcast" aria-labelledby="pod-heading">
            {podcast.featuredImage && <img src={podcast.featuredImage} alt="" width={640} height={360} loading="lazy" decoding="async" />}
            <div>
              <h2 id="pod-heading">Latest podcast: <em>The Inside Scoop.</em></h2>
              <p>{clean(podcast.title)}</p>
            </div>
            <Link className="go" href={`/blog/${podcast.slug}`}>Listen now</Link>
          </section>
        )}

        <dialog id="training-video" aria-labelledby="training-title">
          <div className="review-head">
            <h2 id="training-title">See how it works</h2>
            <form method="dialog"><button type="submit" aria-label="Close video" autoFocus><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.9"><path d="m6 6 12 12M6 18 18 6" /></svg></button></form>
          </div>
          <div className="review-player" />
          <div className="clip-footer"><a className="yt" href={HOW_IT_WORKS_MP4} target="_blank" rel="noopener">Open the video in a new tab</a></div>
        </dialog>
      </div>
    </>
  );
}
