// Ebook landing pages, redesigned look (Neil's ChatGPT designs AST-Landing-01..09,
// 2026-12-24): navy hero with only the Anton headline and a photo on the right,
// then Neil's story card + the cover/points card on the left and the signup form
// on the right. Phones: hero, form, story, cover. Used by every resource page
// whose entry in lib/resourceLandings.ts has a `heroImage`.
import type { CSSProperties } from 'react';
import { Anton } from 'next/font/google';
import LeadMagnetForm from './LeadMagnetForm';
import BlogGear from '@/components/BlogGear';
import { LEAD_MAGNETS } from '@/lib/leadMagnets';
import type { ResourceLandingProps } from './ResourceLanding';

const anton = Anton({ weight: '400', subsets: ['latin'], display: 'swap' });

const FAMILY = '/images/resources/neil-and-sons.jpg';

// Hero defaults (designs 03-09); a page's `hero` overrides any of them.
const HERO = {
  shade: 'linear-gradient(90deg,#0f3154 21%,#0f3154ee 34%,transparent 65%)',
  shadeMobile: 'linear-gradient(90deg,#0f3154 6%,#0f3154ee 31%,transparent 78%)',
  pos: 'right center/auto 100%',
  posMobile: 'right -7vw center/auto 100%',
  h1: 'min(5.15vw,86px)',
  h1Mobile: '7.67vw',
};

/** One line of the headline; the `red` words (any case) are shown in red. */
function Line({ text, red }: { text: string; red?: string }) {
  const i = red ? text.toLowerCase().indexOf(red.toLowerCase()) : -1;
  if (!red || i < 0) return <>{text}</>;
  return <>{text.slice(0, i)}<em>{text.slice(i, i + red.length)}</em>{text.slice(i + red.length)}</>;
}

export default function EbookLanding(p: ResourceLandingProps & { noGear?: boolean }) {
  const formId = Object.keys(LEAD_MAGNETS).find((k) => LEAD_MAGNETS[k].sequence === p.sequence) ?? '';
  const h = { ...HERO, ...p.hero };
  const photo = `url(${p.heroImage})`;
  const heroStyle = {
    '--hero-bg': `${h.shade}, ${photo} ${h.pos} no-repeat, #0f3154`,
    '--hero-bg-m': `${h.shadeMobile}, ${photo} ${h.posMobile} no-repeat, #0f3154`,
    '--hero-h1': h.h1,
    '--hero-h1-m': h.h1Mobile,
  } as CSSProperties;
  // "\n" in the title sets the headline's line breaks.
  const lines = p.title.split('\n');
  const story = typeof p.story === 'string' ? p.story : '';
  return (
    <div className="ebook-landing">
      <link rel="preload" as="image" href={p.heroImage} fetchPriority="high" />
      <section className="ebook-hero" style={heroStyle}>
        <h1 className={anton.className}>
          {lines.map((l, i) => (
            <span key={i}>{i > 0 && <br />}<Line text={l} red={p.red} /></span>
          ))}
        </h1>
      </section>

      <div className="ebook-main">
        <div className="ebook-cards">
          {story && (
            <div className="ebook-card ebook-card-row">
              <img src={p.storyImage ?? FAMILY} alt={p.storyAlt ?? 'Neil Crawford with his two sons'} />
              <div>
                <p>&ldquo;{story}&rdquo;</p>
                <small>{p.byline ?? 'Neil Crawford, soccer dad and founder'}</small>
              </div>
            </div>
          )}
          <div className="ebook-card ebook-card-row">
            <img src={p.image} alt={p.imageAlt} />
            <div>
              {p.summary && <p className="ebook-summary">{p.summary}</p>}
              <ul>
                {p.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <aside className="ebook-card ebook-form">
          <h2>Get Your Free <em>{p.formRed ?? 'Guide'}</em></h2>
          {p.formSub && <p className="ebook-form-sub">{p.formSub}</p>}
          <LeadMagnetForm formId={formId} bare />
        </aside>
      </div>

      {/* Affiliate gear stays under the form (Neil 2026-12-20: products on every page). */}
      {!p.noGear && <div className="max-w-3xl mx-auto px-4 pb-8"><BlogGear title={p.title.replace(/\n/g, ' ')} /></div>}
    </div>
  );
}
