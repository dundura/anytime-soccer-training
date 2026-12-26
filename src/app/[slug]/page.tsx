import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getPageBySlug, getCatchAllSlugs, isHiddenFromSearch } from '@/lib/pages';
import { PAGE_DESCRIPTIONS } from '@/data/pageDescriptions';
import { InlineScriptRunner } from '@/components/InlineScriptRunner';
import LeadMagnetForms from '@/components/LeadMagnetForms';
import AgeCalculator from '@/components/AgeCalculator';
import { replaceLeadForms } from '@/lib/leadMagnets';
import { seoTitle } from '@/lib/seoTitle';
import { socialMeta } from '@/lib/ogCard';

// Hero photos of WordPress pages that have no featured image (link previews, 2026-12-26).
const OWN_HERO: Record<string, string> = {
  'for-parents': 'https://media.anytime-soccer.com/wp-content/uploads/2024/04/2024-04-13-23.08.34.jpg',
  partnership: 'https://media.anytime-soccer.com/wp-content/themes/anytime/images/partnership/image-1.png',
};

export async function generateStaticParams() {
  return getCatchAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) return { title: 'Page Not Found' };
  const description = PAGE_DESCRIPTIONS[slug];
  return {
    title: seoTitle(page.title),
    ...(description && { description }),
    // Team-only setup pages and junk/empty WordPress pages stay live but out of search results.
    ...(isHiddenFromSearch(page) && { robots: { index: false, follow: true } }),
    // Each page shares with its own picture: its featured image, else its hero, else a title card.
    ...socialMeta({ title: page.title, description, image: page.featuredImage || OWN_HERO[slug] }),
  };
}

export default async function CatchAllPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getPageBySlug(slug);
  if (!page) notFound();

  // The GHL embeds come out server-side, so the LeadConnector iframe is never
  // requested and there is no flash of the old form before ours mounts.
  const content = replaceLeadForms(page.content);

  const hasOwnLayout = /class="(ast-(ebook|calculator|team-access|aerial|profile|youth-soccer|showcase|recruiting|offball|pyramid|training-landing|dribbling|teamcode|onboarding|agenda|homework|account|team[ "]|7day|leadmagnet|yt-library|video-library|privacy|form-section)|checklist-container)/.test(page.content);

  if (hasOwnLayout) {
    return (
      <article>
        <InlineScriptRunner />
        <LeadMagnetForms />
      <AgeCalculator />
        <div
          className="wp-content"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </article>
    );
  }

  return (
    <article className="py-12">
      <LeadMagnetForms />
      <AgeCalculator />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="mb-6 text-sm text-gray">
          <Link href="/" className="hover:text-navy transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-navy">{page.title}</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-bold text-navy mb-8">{page.title}</h1>

        {page.featuredImage && (
          <img src={page.featuredImage} alt={page.title} className="w-full rounded-xl mb-8 shadow-md" />
        )}

        <div
          className="wp-content prose max-w-none"
          dangerouslySetInnerHTML={{ __html: content }}
        />

        <div className="mt-12 bg-navy text-white rounded-xl p-8 text-center">
          <h3 className="text-xl font-bold mb-2">Ready to start training?</h3>
          <p className="text-white/80 mb-4">Access 5,000+ follow-along training videos.</p>
          <Link href="/pricing" className="bg-red hover:bg-red-dark text-white px-6 py-3 rounded-lg font-semibold transition-colors inline-block">
            Join for Free
          </Link>
        </div>
      </div>
    </article>
  );
}
