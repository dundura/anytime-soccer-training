import type { Metadata } from 'next';
import { Anton, Inter } from 'next/font/google';
import './hub.css';
import HubV2 from './HubV2';
import { hubJsonLd } from './hubData';

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--hub-anton', display: 'swap' });
const inter = Inter({ weight: ['400', '700'], subsets: ['latin'], variable: '--hub-inter', display: 'swap' });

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
    <div className={`${anton.variable} ${inter.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: hubJsonLd(URL, DESC) }} />
      <HubV2 />
    </div>
  );
}
