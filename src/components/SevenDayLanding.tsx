// Training Plan pages, redesigned look (Neil's ChatGPT pack "209. 7-Day pages redesign" v3,
// 2026-12-24). Same hero style as the ebook landings (EbookLanding.tsx): headline-only,
// inside the site margins, the full photo with big Anton words over it, then the
// seven-day schedule under it. Used by /free-soccer-drills-for-kids, /go/beginner-parents,
// /free-training-plan and /day-1 ... /day-7. CSS: the .sd-* rules in globals.css.
import type { CSSProperties, ReactNode } from 'react';
import { Anton } from 'next/font/google';
import Link from 'next/link';
import { SevenDayFormCard } from '@/components/SevenDayForm';

export const anton = Anton({ weight: '400', subsets: ['latin'], display: 'swap' });

export const WEEK = ['Ball Mastery', 'Juggling', 'Dribbling', '1v1 Battles', 'Two-Cone Drills', 'Wall Passing', 'Skills Challenges'];

export const FAMILY = '/images/resources/neil-and-sons.jpg';
export const PARENT_REACTIONS_URL = 'https://www.instagram.com/reel/C0VSBMCr8a4/';

/** A period that only shows on desktop (Neil's heading rule). */
export const Dot = () => <span className="hidden md:inline">.</span>;

/** The seven days; `today` (1-7) is shown in red on the day pages. */
export function Week({ today }: { today?: number }) {
  return (
    <div className="sd-week" role="list" aria-label="Your training plan">
      {WEEK.map((d, i) => (
        <div key={d} role="listitem" className={today === i + 1 ? 'sd-today' : undefined}>
          <b>Day {i + 1}</b>{d}
        </div>
      ))}
    </div>
  );
}

/**
 * Hero + schedule card. `white` is the first line, `red` the second.
 * The type size comes from the longest line so every page keeps its words on the
 * navy side (cqw = % of the hero width): ~134px on a 1280 screen, ~55px on a phone.
 * A line break (\n) in `red` breaks the line on phones only, so long words stay off the player.
 */
export function SevenDayTop({
  image, white, red, label, dot = true, today,
}: { image: string; white: string; red: string; label?: string; dot?: boolean; today?: number }) {
  const n = Math.max(white.length, red.length);
  const redLines = red.split('\n');
  const nPhone = Math.max(white.length, ...redLines.map((l) => l.length));
  const style = {
    '--sd-img': `url(${image})`,
    '--sd-h1': `${Math.min(11, 128 / n).toFixed(2)}cqw`,
    '--sd-h1-m': `${Math.min(15.4, (redLines.length > 1 ? 155 : 190) / nPhone).toFixed(2)}cqw`,
  } as CSSProperties;
  return (
    <div className="sd-wrap">
      <link rel="preload" as="image" href={image} fetchPriority="high" />
      <section className="sd-hero" style={style}>
        {label && <p className="sd-label">{label}</p>}
        <h1 className={anton.className}>
          <span>{white}</span>
          <em>{redLines.map((l, i) => <span key={l}>{i > 0 && <><br className="md:hidden" /><span className="hidden md:inline"> </span></>}{l}</span>)}{dot && <Dot />}</em>
        </h1>
      </section>
      <Week today={today} />
    </div>
  );
}

/** Page shell: same container as Header.tsx. */
export function SevenDayPage({ children }: { children: ReactNode }) {
  return (
    <div className="sd-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </div>
  );
}

/** Two cards side by side on desktop, stacked on phones (left first unless `formFirst`). */
export function SevenDayGrid({ children }: { children: ReactNode }) {
  return <div className="sd-grid">{children}</div>;
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`sd-card ${className}`}>{children}</div>;
}

export function Ticks({ items }: { items: string[] }) {
  return (
    <ul className="sd-ticks">
      {items.map((b) => <li key={b}>{b}</li>)}
    </ul>
  );
}

/** Neil's story + parent reactions link, under the intro on the signup pages. */
export function Story() {
  return (
    <>
      <div className="sd-story">
        <img src={FAMILY} alt="Neil Crawford with his two sons" />
        <div>
          <p>&ldquo;When my sons moved from rec to club, they were behind. We trained at home, a few minutes a day. Adam made the Charlotte FC Academy.&rdquo;</p>
          <b>Neil Crawford, soccer dad and founder</b>
        </div>
      </div>
      <a className="sd-reel" href={PARENT_REACTIONS_URL} target="_blank" rel="noopener noreferrer">Watch parent reactions &#x2197;&#xFE0E;</a>
    </>
  );
}

/** Form card: the existing SevenDayFormCard (same fields, honeypot, tracking, delivery). */
export function FormCard() {
  return (
    <Card className="sd-form">
      <SevenDayFormCard period subtitle="Get a short follow-along video by email each day. No credit card required." />
    </Card>
  );
}

/** /free-soccer-drills-for-kids and /go/beginner-parents: intro + story on the left, form on the right. */
export function SignupLanding({
  image, white, red, dot, introTitle, intro, bullets,
}: { image: string; white: string; red: string; dot?: boolean; introTitle: string; intro: string; bullets: string[] }) {
  return (
    <SevenDayPage>
      <SevenDayTop image={image} white={white} red={red} dot={dot} />
      <SevenDayGrid>
        <Card>
          <h2>{introTitle}<Dot /></h2>
          <p className="sd-intro">{intro}</p>
          <Ticks items={bullets} />
          <Story />
        </Card>
        <FormCard />
      </SevenDayGrid>
    </SevenDayPage>
  );
}

/**
 * Metadata from the pack's SEO.csv. The root layout's title template adds
 * " | Anytime Soccer Training" once, so titles here carry no brand.
 */
export function sevenDayMeta(title: string, description: string, path: string, share: string) {
  const url = `https://www.anytime-soccer.com${path}`;
  const image = { url: `https://www.anytime-soccer.com/images/7-day/${share}`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    openGraph: { title, description, url, images: [image] },
    twitter: { card: 'summary_large_image' as const, title, description, images: [image.url] },
  };
}

/**
 * /day-1 ... /day-7 (where each day's email button lands). Keeps the existing
 * YouTube player, the live video ID and the "Start Day N" app link.
 * Day 1's clip is a short, so it stays portrait (9:16, capped width).
 */
export function DayLanding({
  day, white, red, intro, bullets, videoId, videoTitle, portrait = false,
}: {
  day: number; white: string; red: string; intro: string; bullets: string[];
  videoId: string; videoTitle: string; portrait?: boolean;
}) {
  return (
    <SevenDayPage>
      <SevenDayTop image={`/images/7-day/hero-day-${day}.webp`} white={white} red={red} label={`Day ${day} of 7`} today={day} />
      <SevenDayGrid>
        <Card>
          <h2>Try this today<Dot /></h2>
          <p className="sd-intro">{intro}</p>
          <Ticks items={bullets} />
          <Link href="https://app.anytime-soccer.com" className="sd-btn sd-wide">Start Day {day}</Link>
        </Card>
        <Card>
          <h2>Follow along<Dot /></h2>
          <div className={`mt-4 rounded-xl overflow-hidden ${portrait ? 'max-w-[340px] mx-auto' : ''}`}>
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              className={`w-full ${portrait ? 'aspect-[9/16]' : 'aspect-video'} block`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={videoTitle}
            />
          </div>
        </Card>
      </SevenDayGrid>
    </SevenDayPage>
  );
}
