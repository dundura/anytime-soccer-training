import Image from 'next/image';
import { type Pick, pickHref, pickIcon, isAmazon } from '@/lib/amazon-picks';

/**
 * One product card in the middle of a blog post (Neil 2026-12-20: products
 * "higher", most readers never reach the gear box at the foot of the post).
 * Shows the post's best-matching pick; BlogGear at the bottom shows the next three.
 */
export default function BlogInlinePick({ pick, divider = false }: { pick: Pick; divider?: boolean }) {
  return (
    <aside className="my-8 not-prose">
      {/* After the first paragraph it doubles as a divider (Neil, 2026-12-20). */}
      {divider && (
        <div className="flex items-center gap-3 mb-3" >
          <span className="h-px flex-1 bg-gray-200" />
          <span className="text-sm font-semibold text-navy text-center">Before we dive in, here&rsquo;s a product we recommend</span>
          <span className="h-px flex-1 bg-gray-200" />
        </div>
      )}
      <a
        href={pickHref(pick)}
        target="_blank"
        rel={isAmazon(pick) ? 'nofollow sponsored noopener noreferrer' : 'noopener'}
        className="group flex items-center gap-4 rounded-2xl border border-gray-200 bg-background p-4 no-underline hover:border-gray-300 transition-colors"
      >
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl overflow-hidden bg-white border border-gray-200 flex items-center justify-center">
          {pick.image ? (
            <Image src={pick.image} alt={pick.name} fill sizes="96px" className="object-contain p-2" />
          ) : (
            <span className="text-4xl" aria-hidden="true">{pickIcon(pick)}</span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-red m-0">Gear for this · {pick.best}</p>
          <p className="text-base font-bold text-navy leading-snug mt-1 mb-0 group-hover:text-red transition-colors">{pick.name}</p>
          <p className="text-sm text-gray-600 leading-snug mt-1 mb-0">{pick.why}</p>
        </div>
        <span className="hidden sm:inline-block shrink-0 rounded-lg bg-red px-4 py-2 text-sm font-bold text-white group-hover:bg-red-dark transition-colors">
          {isAmazon(pick) ? 'View on Amazon' : 'See the book'}
        </span>
      </a>
      {isAmazon(pick) && (
        <p className="text-[11px] text-gray-500 mt-1 mb-0">Affiliate link: we may earn from qualifying purchases.</p>
      )}
      {divider && <div className="h-px bg-gray-200 mt-6" />}
    </aside>
  );
}
