import type { Metadata } from 'next';

/*
 * Link-preview (Open Graph) images, 2026-12-26.
 * Every page shows its own picture when shared. A page with a real hero/feature image uses it;
 * a page without one gets a branded card with its own title, drawn on request by /og-card.
 * The old site-wide PNG is gone from the root layout.
 *
 * Card backgrounds: /og-card draws public/og-cards/ast-<group>.jpg (1200x630, navy on the left
 * fading into a photo on the right) when that file exists, otherwise plain navy.
 */

export const OG_CARD_GROUPS = ['page', 'program', 'blog'] as const;
export type OgCardGroup = (typeof OG_CARD_GROUPS)[number];

const SITE_NAME = 'Anytime Soccer Training';

const decode = (s: string | undefined | null) =>
  (s || '').replace(/&#8217;|&#039;|&#39;|&rsquo;/g, "'").replace(/&#8220;|&#8221;|&quot;|&ldquo;|&rdquo;/g, '"')
    .replace(/&#8211;|&#8212;|&ndash;|&mdash;/g, '-').replace(/&amp;|&#038;/g, '&').replace(/&nbsp;|&#160;/g, ' ')
    .replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/** Card headline: plain text, no brand suffix, ends with a period (Neil's heading rule). */
export function cardHeadline(raw: string): string {
  let t = decode(raw || '').replace(/\s*[|–-]\s*Anytime Soccer Training$/i, '').trim();
  if (!t) t = SITE_NAME;
  if (t.length > 120) t = t.slice(0, 117).replace(/\s+\S*$/, '') + '...';
  return /[.!?…]$/.test(t) ? t : `${t}.`;
}

/** Relative URL of the generated card; metadataBase makes it absolute. */
export function ogCardUrl(title: string, group: OgCardGroup = 'page'): string {
  return `/og-card?g=${group}&t=${encodeURIComponent(cardHeadline(title))}`;
}

/** Stock images that rotate across old blog posts; they are not a post's own picture. */
export function isStockBlogImage(url: string | undefined | null): boolean {
  return !url || /\/Boys\d+\.jpg$/i.test(url);
}

type SocialInput = {
  title: string | undefined;
  description?: string;
  /** The page's own image. Leave out to use the generated title card. */
  image?: string;
  imageAlt?: string;
  width?: number;
  height?: number;
  group?: OgCardGroup;
  url?: string;
  type?: 'website' | 'article';
};

/** openGraph + twitter metadata for one page, with that page's own preview image. */
export function socialMeta(s: SocialInput): Pick<Metadata, 'openGraph' | 'twitter'> {
  const title = decode(s.title) || SITE_NAME;
  const image = s.image
    ? { url: s.image, ...(s.width && s.height ? { width: s.width, height: s.height } : {}), alt: s.imageAlt || title }
    : { url: ogCardUrl(title, s.group), width: 1200, height: 630, alt: title };
  return {
    openGraph: {
      type: s.type || 'website',
      siteName: SITE_NAME,
      title,
      ...(s.description && { description: s.description }),
      ...(s.url && { url: s.url }),
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      ...(s.description && { description: s.description }),
      images: [image.url],
    },
  };
}
