import type { Metadata } from 'next';
import TabbedVideoSection from '@/components/TabbedVideoSection';
import PopupManager from '@/components/PopupManager';
import SaleBannerStrip from '@/components/SaleBannerStrip';
import '@/components/home-redesign/redesign.css';
import RedesignBehavior from '@/components/home-redesign/RedesignBehavior';
import { HOME_HERO_HTML, HOME_BODY_HTML } from '@/components/home-redesign/content';
import { COACH_STORY_VIDEO_ID } from '@/components/home-redesign/videos';
import SkillMovesStrip from '@/components/home-redesign/SkillMovesStrip';

const HOME_BODY = HOME_BODY_HTML.replaceAll('__COACH_STORY_ID__', COACH_STORY_VIDEO_ID);

const SITE_URL = 'https://www.anytime-soccer.com';

const TITLE = 'Soccer Training at Home for Kids | Anytime Soccer Training';
const DESC = 'Help your child improve their first touch and ball control at home. Get a guided soccer training plan and follow-along videos.';
const IMG = `${SITE_URL}/ast-home/home-2172.webp`;

// title.absolute: the root layout's "%s | Anytime Soccer Training" template would double the brand.
export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: { type: 'website', siteName: 'Anytime Soccer Training', title: TITLE, description: DESC, url: `${SITE_URL}/`, images: [{ url: IMG, width: 2172, height: 853, alt: 'A father watches his son practice soccer in their backyard.' }] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESC, images: [IMG] },
};

// Structured data for the homepage. Every value comes from the site's own code:
// logo from Header, social profiles from Footer, app store links from Header,
// prices from /pricing (PricingContent.tsx). No ratings or counts on purpose.
const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Anytime Soccer Training',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: 'https://media.anytime-soccer.com/wp-content/uploads/2026/02/ast_logo_shield_only_blue.png',
      },
      founder: {
        '@type': 'Person',
        name: 'Neil Crawford',
      },
      sameAs: [
        'https://www.instagram.com/anytimesoccertraining',
        'https://www.youtube.com/@anytimesoccertraining',
        'https://www.tiktok.com/@anytimesoccertraining',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Anytime Soccer Training',
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#app`,
      name: 'Anytime Soccer Training',
      url: SITE_URL,
      applicationCategory: 'SportsApplication',
      operatingSystem: 'iOS, Android, Web',
      installUrl: [
        'https://apps.apple.com/us/app/anytime-soccer-training/id6755527349',
        'https://play.google.com/store/apps/details?id=com.anytimesoccer',
      ],
      publisher: { '@id': `${SITE_URL}/#organization` },
      offers: [
        {
          '@type': 'Offer',
          name: 'Free',
          price: '0',
          priceCurrency: 'USD',
          url: `${SITE_URL}/pricing`,
        },
        {
          '@type': 'Offer',
          name: 'All Access (Monthly)',
          price: '9.89',
          priceCurrency: 'USD',
          url: `${SITE_URL}/pricing`,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '9.89',
            priceCurrency: 'USD',
            billingDuration: 'P1M',
          },
        },
        {
          '@type': 'Offer',
          name: 'All Access (Annual)',
          price: '59.98',
          priceCurrency: 'USD',
          url: `${SITE_URL}/pricing`,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: '59.98',
            priceCurrency: 'USD',
            billingDuration: 'P1Y',
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd).replace(/</g, '\\u003c') }}
      />
      {/* Runs before PopupManager so a direct /#seven-day link suppresses the timed popup. */}
      <RedesignBehavior source="homepage" />
      <PopupManager />
      <SaleBannerStrip />
      <link rel="preload" href="/hub/fonts/BarlowCondensed_700Bold.woff" as="font" type="font/woff" crossOrigin="" />
      <div className="ast-home" dangerouslySetInnerHTML={{ __html: HOME_HERO_HTML }} />
      <SkillMovesStrip />
      {/* The site's existing 5-video 7-day plan selector (real thumbnails + player). */}
      <div id="weekly" className="ast-weekly">
        <TabbedVideoSection />
      </div>
      <div className="ast-home" dangerouslySetInnerHTML={{ __html: HOME_BODY }} />
    </>
  );
}
