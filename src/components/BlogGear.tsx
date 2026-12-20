import Image from 'next/image';
import Link from 'next/link';

/**
 * The gear block that sits at the foot of every blog post.
 *
 * Only 46 of 441 posts carried an Amazon link, so the whole affiliate income
 * rode on those few ranking. This puts three tagged products under every post
 * instead — written once here rather than pasted into 441 bodies, so a dead
 * link or a changed tag is one edit.
 *
 * Chosen by what the post is about (title, then tags) from the 100 picks in
 * src/data/amazon-picks.json: a post about rebounders gets rebounders. A post
 * that matches nothing gets the home-training starter kit.
 *
 * The disclosure is part of the block rather than a line in the footer,
 * because Amazon requires it next to the links and a reader deserves it in the
 * same breath as the recommendation.
 */

import { pickFor, pickHref, pickIcon, isAmazon } from '@/lib/amazon-picks';

export default function BlogGear({ title, tags = [], skip }: { title: string; tags?: string[]; skip?: string }) {
  // Match on the title first and the tags as a tie-breaker, from the 100 picks.
  // skip: the product already shown in the mid-article card.
  const products = pickFor(`${title} ${tags.join(' ')}`, 4, title).filter((p) => p.name !== skip).slice(0, 3);

  return (
    <section className="mt-10 border border-gray-200 rounded-2xl overflow-hidden">
      <div className="bg-background px-5 py-4 border-b border-gray-200">
        <h2 className="text-lg font-bold text-navy m-0">Gear we use for this</h2>
        <p className="text-sm text-gray-600 mt-1 mb-0">
          Picks from our coaches and soccer parents.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5">
        {products.map((p) => (
          <a
            key={p.name}
            href={pickHref(p)}
            target="_blank"
            rel={isAmazon(p) ? 'nofollow sponsored noopener noreferrer' : 'noopener'}
            className="group flex flex-row sm:flex-col gap-3 sm:gap-0 no-underline"
          >
            <div className="relative w-24 h-24 shrink-0 sm:w-full sm:h-auto sm:aspect-square rounded-xl overflow-hidden bg-white border border-gray-200 flex items-center justify-center">
              {p.image ? (
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  sizes="(max-width: 640px) 96px, 33vw"
                  className="object-contain p-2 sm:p-3"
                />
              ) : (
                <span className="text-4xl sm:text-6xl" aria-hidden="true">{pickIcon(p)}</span>
              )}
              <span className="hidden sm:inline-block absolute top-2 left-2 bg-navy text-white text-[11px] font-semibold px-2 py-0.5 rounded-full">
                {p.best}
              </span>
            </div>
            <div className="flex flex-col flex-1 min-w-0">
            <span className="sm:hidden self-start bg-navy text-white text-[11px] font-semibold px-2 py-0.5 rounded-full mb-1">
              {p.best}
            </span>
            <p className="sm:mt-2 text-sm font-semibold text-navy leading-snug group-hover:text-red transition-colors m-0">
              {p.name}
            </p>
            <p className="text-xs text-gray-600 leading-snug mt-1 mb-1">{p.why}</p>
            <span className="text-xs font-bold text-red mt-auto">
              {isAmazon(p) ? 'View on Amazon →' : 'See the book →'}
            </span>
            </div>
          </a>
        ))}
      </div>

      <div className="px-5 pb-5 flex flex-wrap items-center gap-x-4 gap-y-2">
        <Link href="/our-picks" className="text-sm font-bold text-navy underline">
          See everything we recommend
        </Link>
        <p className="text-xs text-gray-500 m-0">
          As an Amazon Associate we earn from qualifying purchases, at no extra cost to you.
        </p>
      </div>
    </section>
  );
}
