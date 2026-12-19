import type { Metadata } from 'next';
import './hiw.css';
import HiwBehavior from './HiwBehavior';
import { HIW_HTML, HIW_JSONLD } from './hiwContent';

const TITLE = 'How to Help Your Child Practice Soccer at Home | Anytime Soccer Training';
const DESC = 'Help your child practice soccer at home with a plan and short follow-along videos. Get a free 10-minute ball mastery workout with 12 moves.';
const URL = 'https://www.anytime-soccer.com/how-it-works';
const IMG = 'https://www.anytime-soccer.com/hiw/how-2172.webp';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { type: 'website', siteName: 'Anytime Soccer Training', title: TITLE, description: DESC, url: URL, images: [{ url: IMG, alt: 'A young soccer player practicing ball control in the evening.' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [IMG] },
};

export default function HowItWorksPage() {
  return (
    <>
      <link rel="preload" href="/hub/fonts/BarlowCondensed_700Bold.woff" as="font" type="font/woff" crossOrigin="" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: HIW_JSONLD }} />
      <div className="ast-how how" dangerouslySetInnerHTML={{ __html: HIW_HTML }} />
      <HiwBehavior />
    </>
  );
}
