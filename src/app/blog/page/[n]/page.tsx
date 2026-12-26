import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTotalPages } from '@/lib/blogArchive';
import BlogRedesign from '@/components/blog2/BlogRedesign';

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
  const title = `Youth Soccer Training Blog for Parents & Coaches - Page ${page} | Anytime Soccer Training`;
  const description = `Page ${page} of ${total} of the Anytime Soccer Training blog: soccer drills, training tips and advice for players, parents and coaches.`;
  const url = `${SITE}/blog/page/${page}`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    // Archive pages share with the blog index picture (2026-12-26).
    openGraph: { type: 'website', url, title, description, siteName: 'Anytime Soccer Training', images: [`${SITE}/blog2/blog-2172.webp`] },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE}/blog2/blog-2172.webp`] },
  };
}

export default async function BlogArchivePage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const page = parsePage(n);
  if (!page) notFound();
  return <BlogRedesign page={page} />;
}
