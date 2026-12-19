import type { Metadata } from 'next';
import '@/components/home-redesign/redesign.css';
import RedesignBehavior from '@/components/home-redesign/RedesignBehavior';
import { COACH_HTML, COACH_JSONLD } from '@/components/home-redesign/content';

const TITLE = 'Soccer Homework for Coaches & Clubs | Anytime Soccer Training';
const DESC = 'Give your team soccer drills to practice at home. Assign a follow-along video, see who finished and plan your next session. Request a coach demo.';
const URL = 'https://www.anytime-soccer.com/for-coaches';
const IMG = 'https://www.anytime-soccer.com/ast-home/coach-2172.webp';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { type: 'website', siteName: 'Anytime Soccer Training', title: TITLE, description: DESC, url: URL, images: [{ url: IMG, width: 2172, height: 724, alt: 'A coach talking with a player after soccer practice.' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [IMG] },
};

// Kept from the previous page: the coach review video (now click-to-load in a dialog).
const videoJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'Coach Review of Anytime Soccer Training',
  description: "A real coach's review of Anytime Soccer Training — how it helps teams assign homework, track progress, and develop players between practices.",
  thumbnailUrl: 'https://img.youtube.com/vi/LOv6Jbk8Bac/maxresdefault.jpg',
  embedUrl: 'https://www.youtube.com/embed/LOv6Jbk8Bac',
  uploadDate: '2024-01-01T09:00:00-05:00',
};

export default function ForCoachesPage() {
  return (
    <>
      <link rel="preload" href="/hub/fonts/BarlowCondensed_700Bold.woff" as="font" type="font/woff" crossOrigin="" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: COACH_JSONLD }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd).replace(/</g, '\\u003c') }} />
      <div className="ast-home trainer" dangerouslySetInnerHTML={{ __html: COACH_HTML }} />
      <RedesignBehavior source="for-coaches" />
    </>
  );
}
