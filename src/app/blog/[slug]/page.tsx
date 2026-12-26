import { notFound } from 'next/navigation';
import ListenButton from '@/components/ListenButton';
import Link from 'next/link';
import Script from 'next/script';
import type { Metadata } from 'next';
import { Oswald, Inter } from 'next/font/google';
import { getPostBySlug, getAllSlugs, formatDate, getExcerpt } from '@/lib/posts';
import { pickFor } from '@/lib/amazon-picks';
import { seoTitle } from '@/lib/seoTitle';
import { ogCardUrl, isStockBlogImage } from '@/lib/ogCard';
import { recommendationsFor } from '@/lib/blogRecs';
import cardMeta from '@/data/blogCardMeta.json';
import {
  numberSections, splitLead, splitBeforeSection, sectionCount, lazyImages, wordCount,
  isGearPost, hasAmazonLinks, decodeText, stripPastedByline, splitNearRatio,
} from '@/lib/blogArticle';
import ArticleCta, { AMAZON_DISCLOSURE } from '@/components/article/ArticleCta';
import ArticleGear from '@/components/article/ArticleGear';
import YouMayAlsoLike from '@/components/article/YouMayAlsoLike';
import ArticleBooks from '@/components/article/ArticleBooks';
import ArticleRankings, { hasRankingsCta } from '@/components/article/ArticleRankings';
import { Fragment, type ReactNode } from 'react';
import './article.css';

// Read-aloud sample on one post first (Neil 2026-12-25); all posts once he OKs it.

/*
 * Blog article template (blog redesign, 2026-12-21, from Neil's Soccer-AEO design pack).
 * One shared layout for every post, old and new; the stored post HTML is not rewritten.
 * Reading order: category tabs, H1, byline, 16:9 lead image, opening paragraph,
 * gear card as a divider ("Before we dive in...", Neil's rule), Free Skill Moves (once),
 * numbered table of contents, numbered sections with a resources row after a useful
 * section, then "You may also like". Nothing after that.
 */

const oswald = Oswald({ subsets: ['latin'], weight: '700', variable: '--font-oswald', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-inter', display: 'swap' });

const SITE = 'https://www.anytime-soccer.com';
const META = cardMeta as Record<string, { short: string; topic: string; audience: string }>;
const AUDIENCE: Record<string, string> = { P: 'Players', F: 'Parents', C: 'Coaches' };
const abs = (u: string) => (u.startsWith('http') ? u : `${SITE}${u.startsWith('/') ? '' : '/'}${u}`);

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
  const url = `${SITE}/blog/${slug}`;
  // Link preview: the post's own image; old posts with a rotating stock photo (Boys1-10.jpg) or
  // none get a title card instead. The article itself still shows its image (2026-12-26).
  const shareImage = isStockBlogImage(post.featuredImage)
    ? { url: ogCardUrl(post.title, 'blog'), width: 1200, height: 630, alt: decodeText(post.title) }
    : { url: post.featuredImage, width: 1200, height: 630, alt: post.title };
  return {
    title: seoTitle(post.title),
    description,
    keywords: post.tags.length ? post.tags.join(', ') : undefined,
    alternates: { canonical: url },
    authors: [{ name: post.author || 'Neil Crawford' }],
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description,
      siteName: 'Anytime Soccer Training',
      publishedTime: post.date,
      authors: [post.author || 'Neil Crawford'],
      tags: post.tags,
      images: [shareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      images: [shareImage.url],
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const title = decodeText(post.title);
  const meta = META[slug];
  // Strip a leading h1/h2 that repeats the title (the page has its own H1).
  const stripped = stripPastedByline(post.content.replace(/^\s*<h[12][^>]*>[\s\S]*?<\/h[12]>\s*/i, '')).html;
  const { toc, html: numbered, level } = numberSections(lazyImages(stripped));
  // A post that ships its own styled contents list (data-custom-toc) keeps it instead.
  const hasCustomTOC = /data-custom-toc/.test(post.content);
  const words = wordCount(post.content);
  const minutes = Math.max(1, Math.round(words / 200));
  const gearPost = isGearPost(post);
  const amazonInBody = hasAmazonLinks(post.content);

  // Opening paragraph, then Free Skill Moves, then the rest.
  const lead = splitLead(numbered);
  const [leadHtml, restHtml] = lead ?? ['', numbered];

  // One promotion after a useful section, never stacked: a whole section must come
  // before it and at least one after it. Very short posts get no extra promotion.
  const sections = level ? sectionCount(restHtml, level) : 0;
  // Gear (Neil keeps affiliate picks on every post) sits right after the opening paragraph
  // as a divider (Neil's rule 2026-12-20, applied 2026-12-24); gear posts show two products,
  // others one. The Free Soccer Resources row still goes before section 4 when two or more
  // sections follow.
  const promoSplit = words >= 400 && level && sections >= 3 ? splitBeforeSection(restHtml, level, 1) : null;
  const resourceSplit = promoSplit && !gearPost && level && sections >= 5 ? splitBeforeSection(promoSplit[1], level, 2) : null;
  const gear = pickFor(`${post.title} ${post.tags.join(' ')}`, gearPost ? 2 : 1, post.title);

  const recs = recommendationsFor(slug);

  const categories = post.categories.filter((c) => c !== 'Uncategorized');
  const tab = meta?.topic || categories.find((c) => c !== 'Blog') || categories[0] || 'Blog';
  const audience = meta?.audience ? meta.audience.split('').map((c) => AUDIENCE[c]).filter(Boolean).join(' & ') : '';

  const url = `${SITE}/blog/${slug}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: title.slice(0, 110),
      description: post.excerpt || getExcerpt(post.content, 160),
      image: post.featuredImage ? [abs(post.featuredImage)] : undefined,
      datePublished: post.date,
      dateModified: post.date,
      author: post.author ? { '@type': 'Organization', name: post.author } : { '@type': 'Person', name: 'Neil Crawford', url: SITE },
      publisher: {
        '@type': 'Organization',
        name: 'Anytime Soccer Training',
        logo: { '@type': 'ImageObject', url: 'https://media.anytime-soccer.com/wp-content/uploads/2026/02/ast_logo_shield_only_blue.png' },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      keywords: post.tags.join(', '),
      articleSection: tab,
      wordCount: words,
      ...(post.isBasedOn ? { isBasedOn: post.isBasedOn } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
        { '@type': 'ListItem', position: 3, name: title, item: url },
      ],
    },
  ];

  // Shown once: after the opening paragraph, or at the end of a post with no usable opening paragraph.
  const gearBlock = gear.length ? <ArticleGear picks={gear} disclosed={amazonInBody} divider /> : null;

  // Rankings callout (Neil 2026-12-23): at the section break nearest the middle of the story
  // (~45% of its text), never on the gear or resources break.
  const showRank = !hasRankingsCta(post.content);
  const textLen = (h: string) => h.replace(/<(style|script)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').length;
  let rankAt: number | null = null;
  if (showRank && level && sections >= 2) {
    const total = textLen(restHtml) || 1;
    let best = Infinity;
    for (let n = 1; n < sections; n++) {
      if ((promoSplit && n === 1) || (resourceSplit && n === 3)) continue;
      const s = splitBeforeSection(restHtml, level, n);
      if (!s) continue;
      const d = Math.abs(textLen(s[0]) / total - 0.45);
      if (d < best) { best = d; rankAt = n; }
    }
  }
  const inserts: { n: number; node: ReactNode }[] = [];
  if (resourceSplit) inserts.push({ n: 3, node: <ArticleCta kind="resources" /> });
  if (rankAt !== null) inserts.push({ n: rankAt, node: <ArticleRankings /> });
  inserts.sort((a, b) => a.n - b.n);
  const story: ReactNode[] = [];
  let rest = restHtml;
  let consumed = 0;
  let rankPlaced = false;
  for (const ins of inserts) {
    const s = level ? splitBeforeSection(rest, level, ins.n - consumed) : null;
    if (!s) continue;
    story.push(<div key={`h${ins.n}`} className="wp-content" dangerouslySetInnerHTML={{ __html: s[0] }} />, <Fragment key={`i${ins.n}`}>{ins.node}</Fragment>);
    if (ins.n === rankAt) rankPlaced = true;
    rest = s[1];
    consumed = ins.n;
  }
  // No usable section break: after the paragraph nearest the middle, else at the end.
  const mid = showRank && !rankPlaced ? splitNearRatio(rest, consumed ? 0.3 : 0.45) : null;
  if (mid) story.push(<div key="m1" className="wp-content" dangerouslySetInnerHTML={{ __html: mid[0] }} />, <ArticleRankings key="rank-mid" />, <div key="m2" className="wp-content" dangerouslySetInnerHTML={{ __html: mid[1] }} />);
  else story.push(<div key="end" className="wp-content" dangerouslySetInnerHTML={{ __html: rest }} />);
  if (showRank && !rankPlaced && !mid) story.push(<ArticleRankings key="rank-end" />);
  if (!leadHtml && gearBlock) story.push(<Fragment key="gear-end">{gearBlock}</Fragment>);

  return (
    <div className={`astpost ${oswald.variable} ${inter.variable}`}>
      <div className="ast-shell">
        <nav className="ast-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/blog">Blog</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>

        <article>
          <header className="ast-head">
            <div className="ast-tabs">
              <span className="ast-eyebrow">{tab}</span>
              {audience && <span className="ast-league">For {audience.toLowerCase()}</span>}
            </div>
            <h1>{title}</h1>
            <p className="ast-meta">
              By <span>{post.author || 'Neil Crawford'}</span>
              <span aria-hidden="true"> · </span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true"> · </span>
              {minutes} min read
              {/* Read-aloud on every post (Neil approved 2026-12-25). */}
              {<>
                <span aria-hidden="true"> · </span>
                <ListenButton variant="discreet" target=".astpost article h1, .astpost .ast-lead, .astpost #article-story > .wp-content" />
              </>}
            </p>
            {amazonInBody && <p className="ast-disclosure">{AMAZON_DISCLOSURE}</p>}
          </header>

          {post.featuredImage && (
            <figure className="ast-cover">
              <img
                className="ast-hero"
                src={post.featuredImage}
                alt={title}
                width={1280}
                height={720}
                fetchPriority="high"
                decoding="async"
              />
            </figure>
          )}

          <div className="ast-body" id="article-body">
            {leadHtml && <div className="wp-content ast-lead" dangerouslySetInnerHTML={{ __html: leadHtml }} />}
            {leadHtml && gearBlock}

            <ArticleCta kind="skill" />

            {!hasCustomTOC && (
              <nav className="ast-contents" aria-label="Table of contents">
                <b>In this article</b>
                <ol>
                  {toc.length ? toc.map(({ id, text }) => (
                    <li key={id}><a href={`#${id}`}>{text}</a></li>
                  )) : (
                    // No headings in the post: one link to the article itself (flagged for headings).
                    <li><a href="#article-story">{meta?.short || title}</a></li>
                  )}
                </ol>
              </nav>
            )}

            <div className="ast-story" id="article-story" tabIndex={-1}>
              {story}
            </div>

            <ArticleBooks disclosed={amazonInBody} />
          </div>
        </article>

        <YouMayAlsoLike recs={recs} />
      </div>

      {/* Instagram embed script for posts with Instagram embeds */}
      {post.content.includes('instagram.com') && <Script src="https://www.instagram.com/embed.js" strategy="lazyOnload" />}
      {/* Budget calculator — loaded only on posts that contain the calculator widget */}
      {post.content.includes('id="sbc-reg"') && (
        <Script src="/js/soccer-budget-calc.js" strategy="afterInteractive" />
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
