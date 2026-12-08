import type { NextConfig } from "next";
import postsData from "./src/data/posts.json";

// Generate redirects for old WordPress blog URLs (root-level) to /blog/slug
const blogRedirects = (postsData as { slug: string }[]).map((post) => ({
  source: `/${post.slug}`,
  destination: `/blog/${post.slug}`,
  permanent: true,
}));

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'd2vm0l3c6tu9qp.cloudfront.net' },
      { protocol: 'https', hostname: 'media.anytime-soccer.com' },
      { protocol: 'https', hostname: 'img.mailinblue.com' },
      { protocol: 'https', hostname: 'pacificfc.org' },
    ],
  },
  async redirects() {
    return [
      {
        source: '/best-youth-soccer-tournaments',
        destination: '/blog/4-best-european-youth-soccer-tournaments',
        permanent: true,
      },
      {
        source: '/blog/best-youth-soccer-tournaments',
        destination: '/blog/4-best-european-youth-soccer-tournaments',
        permanent: true,
      },
      {
        source: '/blog/15-minute-daily-soccer-routine',
        destination: '/blog/the-15-minute-daily-soccer-routine-i-used-to-train-my-sons-rec-to-academy',
        permanent: true,
      },
      {
        source: '/blog/free-7-day-soccer-skills-challenge',
        destination: '/free-soccer-drills-for-kids',
        permanent: true,
      },
      {
        source: '/free-7-day-soccer-skills-challenge',
        destination: '/free-soccer-drills-for-kids',
        permanent: true,
      },
      {
        source: '/start-training-with-anytime-soccer-training',
        destination: '/pricing',
        permanent: true,
      },
      {
        source: '/coming',
        destination: '/pricing',
        permanent: true,
      },
      {
        source: '/podcast/soccer-training-starts-at-home',
        destination: '/blog/soccer-training-starts-at-home-best-practice-happens-before-practice',
        permanent: true,
      },
      {
        source: '/wp-login.php',
        destination: 'https://media.anytime-soccer.com/wp-login.php',
        permanent: false,
      },
      {
        source: '/wp-admin/:path*',
        destination: 'https://media.anytime-soccer.com/wp-admin/:path*',
        permanent: false,
      },
...blogRedirects,
    ];
  },
};

export default nextConfig;
