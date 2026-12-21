import { notFound } from 'next/navigation';
import Link from 'next/link';
import Script from 'next/script';
import type { Metadata } from 'next';
import { getPostBySlug, getAllSlugs, formatDate, getExcerpt } from '@/lib/posts';
import { InternalLinkBlock } from '@/components/internal-link-block';
import BlogGear from '@/components/BlogGear';
import BlogInlinePick from '@/components/BlogInlinePick';
import { pickFor } from '@/lib/amazon-picks';
import MovesUnlockForm from '@/components/MovesUnlockForm';
import '../../moves/moves.css';
import { seoTitle } from '@/lib/seoTitle';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

function buildTOC(html: string): { toc: { id: string; text: string }[]; content: string } {
  const toc: { id: string; text: string }[] = [];
  const usedIds = new Map<string, number>();

  const content = html.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (match, attrs, inner) => {
    const rawText = inner.replace(/<[^>]+>/g, '').trim();
    if (!rawText) return match;
    // In-body headings that restate the post title (once <h1>, demoted so the
    // page has a single H1) carry data-toc-skip and stay out of the TOC.
    if (/\bdata-toc-skip\b/.test(attrs)) return match;
    // Strip a leading list number (e.g. "1. ") so numbered listicle headings
    // don't get double-numbered by the auto-numbered "In this article" box.
    const text = rawText.replace(/^\d+\.\s*/, '');
    let id = slugify(text);
    if (usedIds.has(id)) {
      const n = usedIds.get(id)! + 1;
      usedIds.set(id, n);
      id = `${id}-${n}`;
    } else {
      usedIds.set(id, 1);
    }
    toc.push({ id, text });
    return `<h2 id="${id}"${attrs}>${inner}</h2>`;
  });

  return { toc, content };
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: 'Post Not Found' };
  const description = post.excerpt
    ? post.excerpt.length > 160 ? post.excerpt.substring(0, 157) + '...' : post.excerpt
    : getExcerpt(post.content, 160)
      // Video- or form-only posts have no text to excerpt (SEO check 2026-12-20).
      || `${post.title.replace(/&amp;/g, '&')}. Free tips and follow-along soccer training for kids from Anytime Soccer Training.`.slice(0, 160);
  const url = `https://www.anytime-soccer.com/blog/${slug}`;
  return {
    title: seoTitle(post.title),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description,
      siteName: 'Anytime Soccer Training',
      publishedTime: post.date,
      tags: post.tags,
      images: post.featuredImage ? [{ url: post.featuredImage, width: 1200, height: 630, alt: post.title }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      images: post.featuredImage ? [post.featuredImage] : [],
    },
  };
}

/**
 * Splits a post for the mid-article product card at the cleanest break nearest
 * a third of the way down (between 20% and 70%). A break is the start of an <h2>
 * or <section>, or the end of a paragraph or section, at the outermost content
 * level (posts sit inside up to four styled wrappers such as
 * <div class="ast-success-widget">). The wrappers open at the break are closed
 * on the first half and re-opened on the second, so both halves keep the post's
 * styling and no card, list or table is cut in two. null when there is no break:
 * the post then keeps just the gear box at the foot.
 */
const BLOCK = 'div|section|table|ul|ol|blockquote|figure';

function midSplit(html: string): [string, string] | null {
  const at = (re: RegExp, end = false) => [...html.matchAll(re)].map((m) => m.index! + (end ? m[0].length : 0));
  // Neil's rule (2026-12-20): the card goes right after the first real paragraph,
  // so the candidates are paragraph ends, earliest first.
  // Older WordPress posts have no <p> tags: a blank line is their paragraph break.
  // Never inside a style/script block, a paragraph, a heading or any other tag.
  const inside = [...html.matchAll(/<(style|script|p|h[1-6]|iframe|pre)\b[^>]*>[\s\S]*?<\/\1>|<[^>]*>/gi)].map((m) => [m.index!, m.index! + m[0].length]);
  const free = (i: number) => !inside.some(([a, b]) => i > a && i < b);
  const blank = at(/\S[ \t]*\r?\n[ \t]*\r?\n/g).map((i) => i + 1).filter(free);
  const candidates = [...at(/<\/p>/gi, true), ...blank].sort((x, y) => x - y);
  if (!candidates.length) return null;

  // Walk the block tags once, recording the stack of open tags at each candidate.
  const tags = [...html.matchAll(new RegExp(`<(/?)(${BLOCK})\\b[^>]*>`, 'gi'))];
  const stacks: string[][] = [];
  const stack: { name: string; open: string }[] = [];
  let t = 0;
  for (const i of candidates) {
    while (t < tags.length && tags[t].index! < i) {
      const [full, close, name] = tags[t++];
      if (!close) stack.push({ name: name.toLowerCase(), open: full });
      else {
        const k = stack.map((x) => x.name).lastIndexOf(name.toLowerCase());
        if (k >= 0) stack.splice(k);
      }
    }
    stacks.push(stack.map((x) => x.open));
  }

  // Only split inside plain wrappers, never inside a list, table or quote, and only
  // once there is a real paragraph of text above (skips empty or one-word <p>s).
  const ok = (st: string[]) => st.length <= 4 && st.every((o) => /^<(div|section)/i.test(o));
  const textBefore = (i: number) => html.slice(0, i).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
  const best = candidates.findIndex((i, k) => ok(stacks[k]) && textBefore(i) >= 80);
  if (best < 0) return null;

  let i = candidates[best];
  const open = [...stacks[best]];
  // If the paragraph is the last thing in its wrapper (e.g. a styled intro box), split after
  // the wrapper instead, so no empty copy of the box is re-opened below the card.
  for (;;) {
    if (!open.length) break;
    const name = open[open.length - 1].match(/^<(\w+)/)![1];
    const m = html.slice(i).match(new RegExp(`^\\s*</${name}\\s*>`, 'i'));
    if (!m) break;
    i += m[0].length;
    open.pop();
  }
  const closeTags = open.map((o) => `</${o.match(/^<(\w+)/)![1]}>`).reverse().join('');
  return [html.slice(0, i) + closeTags, open.join('') + html.slice(i)];
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { toc, content: contentWithIds } = buildTOC(post.content);
  // A post can ship its own styled table of contents by marking its wrapper with
  // data-custom-toc. Without this, such a post renders two tables of contents:
  // its own, plus the auto-built one below. The h2 ids are still generated
  // either way, so the post's own links keep working.
  const hasCustomTOC = /data-custom-toc/.test(post.content);
  const showTOC = toc.length >= 3 && !hasCustomTOC;
  const body = contentWithIds.replace(/^\s*<h[12][^>]*>[\s\S]*?<\/h[12]>\s*/i, '');
  // Mid-article card gets the best match; the gear box at the foot shows the next three.
  const gear = pickFor(`${post.title} ${post.tags.join(' ')}`, 1, post.title);
  const halves = midSplit(body);

  return (
    <article className="pt-4 pb-12 bg-background">
      <div className="max-w-3xl mx-auto px-0 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 text-sm text-gray px-4 sm:px-0">
          <Link href="/" className="hover:text-navy transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/blog" className="hover:text-navy transition-colors">Blog</Link>
          <span className="mx-2">/</span>
          <span className="text-navy">{post.title}</span>
        </nav>

        <div className="bg-white rounded-none sm:rounded-2xl shadow-[0_4px_20px_rgba(15,49,84,0.08)] p-5 sm:p-8 md:p-12">
          {/* Categories */}
          {post.categories.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.categories.map((cat) => (
                <span key={cat} className="text-xs font-bold text-red uppercase tracking-wider bg-red/10 px-3 py-1 rounded-full">
                  {cat}
                </span>
              ))}
            </div>
          )}

          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-4">{post.title}</h1>
          <p className="text-gray mb-6">{formatDate(post.date)}</p>

          {post.featuredImage && (
            <img
              src={post.featuredImage}
              alt={post.title}
              className="w-full rounded-xl mb-8 shadow-md object-cover"
              style={{ maxHeight: '420px', objectPosition: 'center 30%' }}
            />
          )}

          {/* Table of Contents — shown for posts with 3+ sections */}
          {showTOC && (
            <nav className="rounded-2xl border border-[#e2eaf2] bg-[#f8fafc] px-6 py-5 mb-8">
              <p className="text-xs font-bold text-[#94a3b8] uppercase tracking-widest mb-3">In this article</p>
              <ol className="space-y-2 list-none m-0 p-0">
                {toc.map(({ id, text }, i) => (
                  <li key={id}>
                    <a href={`#${id}`} className="flex items-start gap-3 group no-underline">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red text-white text-xs font-bold flex items-center justify-center mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-[#0f3154] text-[15px] font-medium group-hover:text-red transition-colors leading-snug">
                        {text}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* WordPress content — strip leading h1/h2 to avoid duplicate title */}
          {halves ? (
            <>
              <div className="wp-content" dangerouslySetInnerHTML={{ __html: halves[0] }} />
              <BlogInlinePick pick={gear[0]} divider />
              {/* The free skill moves form in the middle of every post too, not only at the foot (Neil 2026-12-20). */}
              <div className="my-8"><MovesUnlockForm /></div>
              <div className="wp-content" dangerouslySetInnerHTML={{ __html: halves[1] }} />
            </>
          ) : (
            <>
              {/* No paragraph to follow (e.g. a post that is only a video or form): card goes first. */}
              <BlogInlinePick pick={gear[0]} divider />
              <div className="wp-content" dangerouslySetInnerHTML={{ __html: body }} />
            </>
          )}

          {/* Every post carries gear now, not just the 46 that happened to have
              an Amazon link pasted into them. */}
          <BlogGear title={post.title} tags={post.tags} skip={gear[0].name} />

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-10 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="text-xs bg-background text-navy px-3 py-1 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Internal links */}
        <InternalLinkBlock categories={post.categories} />

        {/* Every blog post ends with the Skill Moves free account (Neil 2026-12-20). */}
        <div className="mt-6">
          <MovesUnlockForm />
        </div>

        <div className="mt-6 mb-4 text-center px-4 sm:px-0">
          <Link href="/blog" className="text-red font-semibold hover:text-red-dark transition-colors">
            &larr; Back to Blog
          </Link>
        </div>
      </div>

      {/* Instagram embed script for posts with Instagram embeds */}
      <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" />
      {/* Budget calculator — loaded only on posts that contain the calculator widget */}
      {post.content.includes('id="sbc-reg"') && (
        <Script src="/js/soccer-budget-calc.js" strategy="afterInteractive" />
      )}

      {/* JSON-LD Article schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: post.title,
            description: post.excerpt || getExcerpt(post.content, 160),
            image: post.featuredImage || '',
            datePublished: post.date,
            dateModified: post.date,
            author: {
              '@type': 'Person',
              name: 'Neil Crawford',
              url: 'https://www.anytime-soccer.com',
            },
            publisher: {
              '@type': 'Organization',
              name: 'Anytime Soccer Training',
              logo: {
                '@type': 'ImageObject',
                url: 'https://media.anytime-soccer.com/wp-content/uploads/2026/02/ast_logo_shield_only_blue.png',
              },
            },
            mainEntityOfPage: {
              '@type': 'WebPage',
              '@id': `https://www.anytime-soccer.com/blog/${slug}`,
            },
            keywords: post.tags.join(', '),
          }),
        }}
      />
    </article>
  );
}
