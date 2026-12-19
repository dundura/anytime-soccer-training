import type { Metadata } from 'next';
import './hub.css';
import HubBehavior from './HubBehavior';
import { HUB_HTML, HUB_JSONLD } from './hubContent';

const TITLE = 'Free Soccer Drills, Training Plans & Guides | Anytime Soccer Training';
const DESC = 'Find 100+ free soccer drills by age, a 7-day training plan, a player scorecard and practical guides for youth soccer parents and coaches.';
const URL = 'https://www.anytime-soccer.com/free-resource-hub';
const IMG = 'https://www.anytime-soccer.com/images/resources/100-free-soccer-drills-v2.jpg';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: URL },
  openGraph: { type: 'website', siteName: 'Anytime Soccer Training', title: TITLE, description: DESC, url: URL, images: [{ url: IMG, alt: '100+ free soccer drills by age group' }] },
  twitter: { card: 'summary', title: TITLE, description: DESC, images: [IMG] },
};

export default function FreeResourceHubPage() {
  return (
    <>
      <link rel="preload" href="/hub/fonts/BarlowCondensed_700Bold.woff" as="font" type="font/woff" crossOrigin="" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: HUB_JSONLD }} />
      <div className="ast-hub" dangerouslySetInnerHTML={{ __html: HUB_HTML }} />
      <HubBehavior />
    </>
  );
}
