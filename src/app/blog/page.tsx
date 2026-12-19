import type { Metadata } from 'next';
import BlogRedesign from '@/components/blog2/BlogRedesign';

const SITE = 'https://www.anytime-soccer.com';
const TITLE = 'Youth Soccer Training Blog for Parents & Coaches | Anytime Soccer Training';
const DESC = 'Soccer drills, at-home training ideas, coaching tips and honest advice for soccer parents, from a soccer dad who trained his sons at home.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE}/blog` },
  openGraph: { type: 'website', url: `${SITE}/blog`, title: TITLE, description: DESC, siteName: 'Anytime Soccer Training', images: [`${SITE}/blog2/blog-2172.webp`] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [`${SITE}/blog2/blog-2172.webp`] },
};

export default function BlogPage() {
  return <BlogRedesign page={1} />;
}
