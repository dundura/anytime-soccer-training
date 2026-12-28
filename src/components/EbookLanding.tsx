// Ebook landing pages, redesigned look (Neil's ChatGPT designs AST-Landing-01..09,
// 2026-12-24): navy hero with only the Anton headline and a photo on the right,
// full photo with the headline over it, inside the site margins, then Neil's story card + the cover/points card on the left and the signup form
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
const RESOURCE_STORY = 'When my sons moved from rec to club, they were behind. We trained at home, a few minutes a day. Adam made the Charlotte FC Academy.';

/** Word joiner after each hyphen, so "IN-HOME" never splits across lines. */
const keep = (t: string) => t.replace(/-/g, '-\u2060');

/** The headline; the `red` words (any case) are shown in red. */
function Line({ text, red }: { text: string; red?: string }) {
  const i = red ? text.toLowerCase().indexOf(red.toLowerCase()) : -1;
  if (!red || i < 0) return <>{keep(text)}</>;
  return <>{keep(text.slice(0, i))}<em>{keep(text.slice(i, i + red.length))}</em>{keep(text.slice(i + red.length))}</>;
}

export default function EbookLanding(p: ResourceLandingProps & { noGear?: boolean }) {
  const formId = Object.keys(LEAD_MAGNETS).find((k) => LEAD_MAGNETS[k].sequence === p.sequence) ?? '';
  // Big headline over the full photo. Every page uses the Monopoly page's scale
  // (Neil 2026-12-24: "perfect, all should be like this"); cqw = % of hero width.
  const words = p.title.replace(/\n/g, ' ');
  const heroStyle = {
    '--hero-img': `url(${p.heroImage})`,
    '--hero-h1': '11.7cqw',
    '--hero-h1-m': '17cqw',
    ...(p.heroTextWidth ? { '--hero-w': p.heroTextWidth } : {}),
  } as CSSProperties;
  const story = typeof p.story === 'string' ? p.story : p.story ? RESOURCE_STORY : '';
  return (
    <div className="ebook-landing">
      {/* Same container as the site header (Header.tsx), so the hero and cards line up with the nav. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <link rel="preload" as="image" href={p.heroImage} fetchPriority="high" />
      <section className="ebook-hero" style={heroStyle}>
        <div className="ebook-hero-words">
          {p.heroLogo && <span className="ebook-hero-logo"><img src={p.heroLogo.src} alt={p.heroLogo.alt} /></span>}
          <h1 className={anton.className}>
            <Line text={words} red={p.red} />
          </h1>
        </div>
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
          {p.form ?? <LeadMagnetForm formId={formId} bare />}
        </aside>
      </div>
      </div>

      {/* Affiliate gear stays under the form (Neil 2026-12-20: products on every page). */}
      {!p.noGear && <div className="max-w-3xl mx-auto px-4 pb-8"><BlogGear title={p.title.replace(/\n/g, ' ')} /></div>}
    </div>
  );
}
