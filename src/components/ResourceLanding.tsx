// Free resource page in the same layout as /free-soccer-drills-for-kids
// (Neil 2026-12-18): ice background, white card on the left (badge, cover,
// short description), white form card on the right (headline, checklist, form).
// The site menu stays.
import LeadMagnetForm from './LeadMagnetForm';
import { LEAD_MAGNETS } from '@/lib/leadMagnets';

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
  hideRating?: boolean;
};

function Title({ title, red }: { title: string; red?: string }) {
  if (!red || !title.includes(red)) return <>{title}</>;
  const [a, b] = title.split(red);
  return <>{a}<span className="text-red">{red}</span>{b}</>;
}

export default function ResourceLanding(p: ResourceLandingProps) {
  const formId = Object.keys(LEAD_MAGNETS).find((k) => LEAD_MAGNETS[k].sequence === p.sequence) ?? '';
  return (
    <div className="bg-[#ECF1F7] px-6 py-10 md:py-14">
      <div className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-start">
        {/* Left - what it is */}
        <div className="flex flex-col gap-6 order-2 md:order-1">
          <div className="bg-white rounded-2xl p-8 shadow-[0_24px_48px_rgba(15,49,84,0.15)]">
            <span className="inline-block bg-red text-white text-xs font-bold uppercase tracking-[0.1em] px-3.5 py-1.5 rounded-full mb-4">
              🎁 100% Free {p.pill.replace(/^Free\s*/i, '')}
            </span>
            <img src={p.image} alt={p.imageAlt} className="w-full max-h-72 object-contain rounded-xl mb-5" />
            <p className="text-[15px] text-gray-500 leading-relaxed">{p.sub}</p>
          </div>
          {p.note && (
            <div className="bg-white rounded-xl p-5 shadow-[0_4px_12px_rgba(15,49,84,0.06)]">
              <p className="text-[15px] text-navy leading-normal italic mb-2">&ldquo;{p.note.text}&rdquo;</p>
              <span className="text-[13px] text-gray-500 font-medium">&mdash; {p.note.by}</span>
            </div>
          )}
        </div>

        {/* Right - form */}
        <div className="bg-white rounded-2xl p-8 md:p-10 shadow-[0_8px_24px_rgba(15,49,84,0.08)] order-1 md:order-2">
          <h1 className="text-[1.75rem] font-bold text-navy leading-tight mb-2">
            <Title title={p.title} red={p.red} />
          </h1>
          <p className="text-gray-500 mb-6 text-base leading-normal">{p.sub}</p>
          <ul className="list-none p-0 mb-6">
            {p.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2.5 py-2 text-[15px] text-navy font-bold">
                <span className="text-red font-bold">&#10003;</span>
                {b}
              </li>
            ))}
          </ul>
          <LeadMagnetForm formId={formId} />
        </div>
      </div>
    </div>
  );
}
