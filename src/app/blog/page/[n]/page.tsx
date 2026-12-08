import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPagePosts, getTotalPages, getListedPosts, FEATURED_COUNT, PER_PAGE } from '@/lib/blogArchive';
import { BlogPostRow, BlogPageLinks } from '@/components/blog/BlogListing';

export const dynamicParams = false;

const SITE = 'https://www.anytime-soccer.com';

function parsePage(n: string): number | null {
  if (!/^\d+$/.test(n)) return null;
  const page = Number(n);
  if (page < 2 || page > getTotalPages()) return null;
  return page;
}

export function generateStaticParams() {
  const total = getTotalPages();
  return Array.from({ length: Math.max(0, total - 1) }, (_, i) => ({ n: String(i + 2) }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }): Promise<Metadata> {
  const { n } = await params;
  const page = parsePage(n);
  if (!page) return { title: 'Page Not Found' };
  const total = getTotalPages();
  const title = `Soccer Training Blog - Page ${page}`;
  const description = `Page ${page} of ${total} of the Anytime Soccer Training blog: soccer drills, training tips and advice for players, parents and coaches.`;
  const url = `${SITE}/blog/page/${page}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title, description, siteName: 'Anytime Soccer Training' },
  };
}

export default async function BlogArchivePage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const page = parsePage(n);
  if (!page) notFound();

  const total = getTotalPages();
  const posts = getPagePosts(page);
  const listedCount = getListedPosts().length;
  const first = FEATURED_COUNT + (page - 1) * PER_PAGE + 1;
  const last = first + posts.length - 1;

  return (
    <>
      <div className="relative bg-navy overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-navy-light opacity-90" />
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ height: '60px' }}>
          <path fill="var(--color-background, #ECF1F7)" d="M0,60 C360,120 1080,0 1440,60 L1440,120 L0,120 Z" />
        </svg>
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-tight leading-tight mb-4">
            Soccer Training Blog - Page {page}
          </h1>
          <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto">
            Tips, drills, and advice for soccer players, parents, and coaches.{' '}
            <Link href="/blog" className="text-white underline hover:text-red">Search all articles</Link>
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <p className="text-sm text-gray font-medium mb-4">
          Articles {first}&ndash;{last} of {listedCount} &middot; Page {page} of {total}
        </p>
        <div className="space-y-3">
          {posts.map((post, i) => (
            <BlogPostRow key={post.id} post={post} index={i} />
          ))}
        </div>
        <BlogPageLinks current={page} total={total} />
      </div>
    </>
  );
}
