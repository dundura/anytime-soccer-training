// Free resource page in the same layout as /free-soccer-drills-for-kids
// (Neil 2026-12-18): ice background, white card on the left (badge, cover,
// short description), white form card on the right (headline, checklist, form).
// The site menu stays.
import type { ReactNode } from 'react';
import LeadMagnetForm from './LeadMagnetForm';
import { LEAD_MAGNETS } from '@/lib/leadMagnets';
import BlogGear from '@/components/BlogGear';
import EbookLanding from './EbookLanding';

export type ResourceLandingProps = {
  pill: string;
  title: string;
  /** Words of the title shown in red (must appear in title). */
  red?: string;
  sub: string;
  /** End of the subtitle shown on desktop only (sub then ends with a period on phones). */
  subDesktop?: string;
  image: string;
  imageAlt: string;
  bullets: string[];
  note?: { text: string; by: string };
  sequence: string;
  button: string;
  thing: string;
  hideRating?: boolean;
  /** Show Neil's rec-to-club story card as the first box on the left. */
  story?: boolean | string;
  /** 7-Day card style form title: "Get Your Free <formRed>" + formSub. */
  /** One-sentence summary shown above the points. */
  summary?: string;
  formRed?: string;
  formSub?: string;
  /** Form to use instead of the lead magnet form (e.g. the mailing list). */
  form?: ReactNode;
  /** Redesigned look (EbookLanding): 1600x720 hero photo, navy on the left for the headline. */
  heroImage?: string;
  /** Logo in a white pill, bottom right of the hero (e.g. YouTube on the drills library). */
  heroLogo?: { src: string; alt: string };
  /** Desktop headline box width, when a long headline needs a little more room (default 72%). */
  heroTextWidth?: string;
  /** Story card photo (defaults to Neil and his sons). */
  storyImage?: string;
  storyAlt?: string;
  /** Name line under the story quote. */
  byline?: string;
  /** Search description (falls back to `sub`). */
  metaDescription?: string;
  /** Social preview description (falls back to metaDescription). */
  shareDescription?: string;
};

const FAMILY = '/images/resources/neil-and-sons.jpg';

function Title({ title, red }: { title: string; red?: string }) {
  if (!red || !title.includes(red)) return <>{title}</>;
  const [a, b] = title.split(red);
  return <>{a}<span className="text-red">{red}</span>{b}</>;
}

/** Story text may hold [label](https://url) links; they render as red links. */
function storyWithLinks(text: string) {
  return text.split(/(\[[^\]]+\]\(https?:\/\/[^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    return m
      ? <a key={i} href={m[2]} target="_blank" rel="noopener" className="text-red font-semibold underline">{m[1]}</a>
      : part;
  });
}

export default function ResourceLanding(p: ResourceLandingProps & { noGear?: boolean }) {
  // Pages moved to the redesigned look (one at a time, 2026-12-24) set heroImage.
  if (p.heroImage) return <EbookLanding {...p} />;
  const formId = Object.keys(LEAD_MAGNETS).find((k) => LEAD_MAGNETS[k].sequence === p.sequence) ?? '';
  return (
    <div className="bg-gray-50">
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 lg:py-8">
        {/* Headline, centered - same one-screen layout as /free-soccer-drills-for-kids */}
        <div className="text-center mb-6 lg:mb-8">
          <h1 className="text-3xl md:text-5xl font-black text-navy leading-tight">
            <Title title={p.title} red={p.red} />
          </h1>
          <p className="text-gray-600 text-lg md:text-xl mt-3 max-w-3xl mx-auto">{p.sub}{p.subDesktop ? <><span className="hidden md:inline">{p.subDesktop}</span><span className="md:hidden">.</span></> : null}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-stretch">
          {/* Form: first on phones, right on desktop */}
          <div className="order-1 lg:order-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            {p.formRed ? (
              <>
                <h2 className="text-3xl md:text-4xl font-black text-navy mb-2">Get Your Free <span className="text-red">{p.formRed}</span></h2>
                {p.formSub && <p className="text-gray-500 mb-6">{p.formSub}</p>}
                {p.form ?? <LeadMagnetForm formId={formId} bare />}
              </>
            ) : (
              <LeadMagnetForm formId={formId} />
            )}
          </div>

          <div className="order-2 lg:order-1 flex flex-col gap-4">
          {p.story && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col sm:flex-row gap-4 sm:items-center">
              <img src={FAMILY} alt="Neil Crawford and his two sons" className="w-full sm:w-40 md:w-48 aspect-[1.6] object-cover rounded-xl flex-shrink-0" />
              <div>
                <p className="text-gray-700 leading-snug">
                  &ldquo;{storyWithLinks(typeof p.story === 'string' ? p.story : 'When my sons moved from rec to club, they were behind. We trained at home, a few minutes a day. Adam made the Charlotte FC Academy.')}&rdquo;
                </p>
                <p className="text-sm font-bold text-navy mt-2">Neil Crawford, soccer dad and founder</p>
              </div>
            </div>
          )}
          {/* Flyer + points, laid out like the story card */}
          <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col justify-start">
{p.pill && (            <span className="self-start inline-block bg-red text-white text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1.5 rounded-full mb-4">
              {p.pill}
            </span>)}
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <img src={p.image} alt={p.imageAlt} className="w-full sm:w-40 md:w-48 aspect-square object-cover rounded-xl flex-shrink-0" />
              <div>
              {p.summary && <p className="text-gray-700 leading-snug mb-2">{p.summary}</p>}
              <ul className="list-none p-0 m-0">
                {p.bullets.slice(0, 3).map((b) => (
                  <li key={b} className="flex items-start gap-2 py-1 text-navy font-bold leading-snug">
                    <span className="text-red font-bold">&#10003;</span>
                    {b}
                  </li>
                ))}
              </ul>
              </div>
            </div>
            {p.note && (
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-[15px] text-gray-700 leading-snug">&ldquo;{p.note.text}&rdquo;</p>
                <p className="text-sm font-bold text-navy mt-2">{p.note.by}</p>
              </div>
            )}
          </div>
          </div>
        </div>

        {/* Gear for this resource, under the form so it never competes with the sign-up
            (Neil 2026-12-20: affiliate products on every page). Off on pure sign-up pages. */}
        {!p.noGear && <div className="max-w-3xl mx-auto"><BlogGear title={p.title} /></div>}
      </div>
    </div>
  );
}
