import Link from 'next/link';
import type { ListedPost } from '@/lib/blogArchive';
import { blogPageHref } from '@/lib/blogArchive';

// No hooks here: these render on the server (archive pages) and inside the
// client-side /blog index alike.

const CARD_COLORS = [
  '#0F3154', '#DC373E', '#1a4a7a', '#2d6a4f', '#7b2d8e', '#b85c1f', '#1b7a8a', '#8b1a2b',
];

export function getCardColor(index: number) {
  return CARD_COLORS[index % CARD_COLORS.length];
}

export function getListingExcerpt(content: string, maxLength = 140): string {
  const cleaned = content
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
    .replace(/\[[\w_]+[^\]]*\][\s\S]*?\[\/[\w_]+\]/g, '')
    .replace(/\[[\w_]+[^\]]*\/?\]/g, '')
    .replace(/\/\/<!\[CDATA\[[\s\S]*?\]\]>/g, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return '';
  if (cleaned.length <= maxLength) return cleaned;
  return cleaned.substring(0, maxLength).replace(/\s\S*$/, '') + '...';
}

export function getReadTime(content: string): string {
  const words = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${mins} min`;
}

export function formatShortDate(dateStr: string): string {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
}

export function BlogPostRow({ post, index }: { post: ListedPost; index: number }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex bg-white rounded-xl border border-gray-200 hover:border-red/30 hover:shadow-lg transition-all overflow-hidden"
    >
      <div className="w-1.5 bg-red self-stretch flex-shrink-0 rounded-l-xl" />
      <div className="flex items-center justify-center flex-shrink-0 p-2 sm:p-4">
        <div
          className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 rounded-lg overflow-hidden flex items-center justify-center bg-cover bg-center"
          style={{
            backgroundImage: post.featuredImage ? `url(${post.featuredImage})` : undefined,
            backgroundColor: post.featuredImage ? undefined : getCardColor(index),
          }}
        >
          {!post.featuredImage && (
            <svg className="w-8 h-8 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
          )}
        </div>
      </div>
      <div className="flex items-start gap-5 sm:gap-6 flex-1 min-w-0 p-5 sm:p-6">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-2">
            {post.categories[0] && (
              <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-700 text-xs font-semibold">{post.categories[0]}</span>
            )}
            <span className="px-3 py-1 rounded-full bg-gray-100 text-gray text-xs font-medium">{getReadTime(post.content)} read</span>
          </div>
          <h3 className="text-xl sm:text-2xl md:text-[1.75rem] font-extrabold text-navy uppercase tracking-tight leading-tight group-hover:text-red transition-colors">
            {post.title}
          </h3>
          <p className="text-xs text-gray mt-1">{formatShortDate(post.date)}</p>
          <p className="text-sm text-navy mt-2.5 line-clamp-2 hidden sm:block leading-relaxed">
            {getListingExcerpt(post.excerpt || post.content, 200)}
          </p>
        </div>
      </div>
      <div className="hidden sm:flex items-center justify-center w-14 md:w-16 flex-shrink-0 bg-navy group-hover:bg-red transition-colors self-stretch rounded-r-xl">
        <span className="text-white text-2xl font-light">&#8250;</span>
      </div>
    </Link>
  );
}

/** Page numbers to show: always first and last, plus a window around the current page. */
function pageWindow(current: number, total: number): (number | 'gap')[] {
  const pages = new Set<number>([1, total]);
  for (let p = current - 3; p <= current + 3; p++) {
    if (p >= 1 && p <= total) pages.add(p);
  }
  const sorted = [...pages].sort((a, b) => a - b);
  const out: (number | 'gap')[] = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) out.push('gap');
    out.push(p);
  });
  return out;
}

const linkBtn = 'px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium hover:bg-gray-100 transition-colors';
const disabledBtn = 'px-4 py-2 rounded-xl border border-gray-200 text-sm font-medium opacity-40 cursor-not-allowed';

/** Crawlable numbered pagination: plain links to /blog and /blog/page/n. */
export function BlogPageLinks({ current, total }: { current: number; total: number }) {
  if (total <= 1) return null;
  return (
    <nav aria-label="Blog pages" className="flex flex-wrap items-center justify-center gap-2 mt-8 bg-white rounded-2xl p-4 shadow-sm">
      {current > 1 ? (
        <Link href={blogPageHref(current - 1)} rel="prev" className={linkBtn}>&larr; Prev</Link>
      ) : (
        <span className={disabledBtn} aria-disabled="true">&larr; Prev</span>
      )}
      {pageWindow(current, total).map((p, i) =>
        p === 'gap' ? (
          <span key={`gap-${i}`} className="px-1 text-gray">&hellip;</span>
        ) : (
          <Link
            key={p}
            href={blogPageHref(p)}
            aria-current={p === current ? 'page' : undefined}
            className={`w-10 h-10 inline-flex items-center justify-center rounded-xl text-sm font-medium transition-colors ${
              p === current ? 'bg-navy text-white' : 'border border-gray-200 hover:bg-gray-100'
            }`}
          >
            {p}
          </Link>
        )
      )}
      {current < total ? (
        <Link href={blogPageHref(current + 1)} rel="next" className={linkBtn}>Next &rarr;</Link>
      ) : (
        <span className={disabledBtn} aria-disabled="true">Next &rarr;</span>
      )}
    </nav>
  );
}
