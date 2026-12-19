// Free resource landing page in the survey look: navy, red pill, big headline,
// what's inside on the left, 2-step slider form on the right. No site menu
// (see lib/landingPages.ts). Same layout as /free-soccer-drills-for-kids.
import LeadSlider from './LeadSlider';

const SHIELD = 'https://media.anytime-soccer.com/wp-content/uploads/2026/02/ast_logo_shield_only_blue.png';

export type ResourceLandingProps = {
  pill: string;
  title: string;
  /** Words of the title shown in red (must appear in title). */
  red?: string;
  sub: string;
  image: string;
  imageAlt: string;
  bullets: string[];
  note?: { text: string; by: string };
  sequence: string;
  button: string;
  thing: string;
  /** Leave out the stars / 50,000+ players row. */
  hideRating?: boolean;
};

function Stars() {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {[1, 2, 3, 4].map((i) => (
        <span key={i} className="inline-flex items-center justify-center w-5 h-5 bg-[#00b67a] text-white text-[10px] rounded-[3px]">&#9733;</span>
      ))}
      <span className="inline-flex items-center justify-center w-5 h-5 bg-gradient-to-r from-[#00b67a] from-50% to-[#dcdce6] to-50% text-white text-[10px] rounded-[3px]">&#9733;</span>
    </div>
  );
}

function Title({ title, red }: { title: string; red?: string }) {
  if (!red || !title.includes(red)) return <>{title}</>;
  const [a, b] = title.split(red);
  return <>{a}<span className="text-[#DC373E]">{red}</span>{b}</>;
}

export default function ResourceLanding(p: ResourceLandingProps) {
  return (
    <div className="min-h-screen bg-[#0f2642] flex flex-col">
      <div className="max-w-[1100px] w-full mx-auto px-5 pt-4 flex items-center gap-2.5">
        <img src={SHIELD} alt="" className="h-7 w-auto brightness-0 invert" />
        <span className="text-white font-black tracking-wide text-sm">ANYTIME SOCCER TRAINING</span>
      </div>

      <div className="flex-1 max-w-[1100px] w-full mx-auto px-5 py-6 md:py-8">
        <div className="text-center mb-6 md:mb-8">
          <div className="inline-flex items-center bg-[#DC373E] text-white text-[11px] font-bold tracking-widest uppercase rounded px-3 py-1 mb-4">
            {p.pill}
          </div>
          <h1 className="text-[clamp(28px,4vw,48px)] font-extrabold text-white leading-tight">
            <Title title={p.title} red={p.red} />
          </h1>
          <p className="text-white/80 text-lg md:text-xl mt-3 max-w-3xl mx-auto">{p.sub}</p>
        </div>

        <div className="flex flex-col md:flex-row items-start gap-6 md:gap-10">
          <div className="w-full md:w-[440px] flex-shrink-0 order-1 md:order-2 bg-white rounded-2xl shadow-2xl p-6 md:p-7">
            <LeadSlider sequence={p.sequence} button={p.button} thing={p.thing} />
          </div>

          <div className="flex-1 min-w-0 order-2 md:order-1 flex flex-col gap-4">
            <div className="bg-white/10 border border-white/20 rounded-xl p-5 flex flex-col sm:flex-row gap-5 items-center">
              <img src={p.image} alt={p.imageAlt} className="w-full sm:w-44 max-h-56 object-contain rounded-xl flex-shrink-0" />
              <ul className="space-y-2.5">
                {p.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-white leading-snug">
                    <span className="text-[#DC373E] font-bold">&#10003;</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            {p.note && (
              <div className="bg-white/10 border border-white/20 rounded-xl p-5">
                <p className="text-white leading-snug">&ldquo;{p.note.text}&rdquo;</p>
                <p className="text-sm font-bold text-white/70 mt-2">{p.note.by}</p>
              </div>
            )}

            {!p.hideRating && <div className="flex items-center gap-3 flex-wrap px-1">
              <Stars />
              <span className="font-bold text-white">4.9 (9,651)</span>
              <span className="text-white/40">·</span>
              <span className="text-white/70"><strong className="text-white">50,000+ players</strong> in 80+ countries</span>
            </div>}
          </div>
        </div>
      </div>
    </div>
  );
}
