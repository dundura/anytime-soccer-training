import Link from 'next/link';
import HeroVideo from '@/components/HeroVideo';
import HeroHeadline from '@/components/HeroHeadline';
import TabbedVideoSection from '@/components/TabbedVideoSection';
import PopupManager from '@/components/PopupManager';
import CoachBar from '@/components/CoachBar';
import HomeBlogSection from '@/components/HomeBlogSection';
import SaleBannerStrip from '@/components/SaleBannerStrip';

const SITE_URL = 'https://www.anytime-soccer.com';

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
      <PopupManager />
      <SaleBannerStrip />
      {/* ===== HERO ===== */}
      <section className="pt-6 pb-16 md:pt-8 md:pb-10 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-navy rounded-3xl px-6 py-16 md:px-12 md:py-20 relative overflow-hidden">
            <div className="absolute -top-1/2 -right-1/5 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(220,55,62,0.12)_0%,transparent_70%)] pointer-events-none" />
            <div className="grid md:grid-cols-2 gap-16 items-start">
              <div className="relative z-10">
                <HeroHeadline />
                <p className="text-xl text-white/80 mb-8 max-w-[480px]">
                  Structured programs, expert-led follow-along videos, and coach-assigned homework — so players build real skill at home.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/pricing" className="bg-red hover:bg-red-dark text-white px-8 py-4 rounded-full font-bold text-base transition-all hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(220,55,62,0.35)] hover:shadow-[0_6px_25px_rgba(220,55,62,0.45)] inline-flex items-center justify-center gap-2 w-full sm:w-auto text-center">
                    Start Training Free <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
                  </Link>
                  <Link href="/team-demo-request-anytime-soccer-training" className="bg-transparent text-white border-2 border-white/60 px-8 py-4 rounded-full font-bold text-base transition-all hover:bg-white hover:text-navy inline-flex items-center justify-center gap-2 w-full sm:w-auto text-center">
                    Request Team Demo
                  </Link>
                </div>
              </div>
              <div className="relative">
                <HeroVideo />
                <div className="flex items-center gap-5 pt-6 border-t border-white/15 flex-wrap mt-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex gap-0.5">
                      {[1,2,3,4].map((i) => (
                        <span key={i} className="inline-flex items-center justify-center w-6 h-6 bg-[#00b67a] text-white text-xs rounded-[3px]">&#9733;</span>
                      ))}
                      <span className="inline-flex items-center justify-center w-6 h-6 bg-gradient-to-r from-[#00b67a] from-50% to-[#dcdce6] to-50% text-white text-xs rounded-[3px]">&#9733;</span>
                    </div>
                    <span className="text-sm font-semibold text-white">4.9 (9,651)</span>
                  </div>
                  <div className="w-px h-8 bg-white/20 hidden sm:block" />
                  <div className="text-sm text-white/60">
                    <strong className="text-white block">Trusted by 50,000+ players</strong>
                    in 80+ countries worldwide
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== COACH BAR ===== */}
      <CoachBar />

      {/* ===== 7-DAY TABBED VIDEO ===== */}
      <TabbedVideoSection />

      {/* ===== COACHES TABBED SECTION ===== */}

      {/* ===== REVIEWS ===== */}
      <section className="pt-0 pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy text-center mb-12 uppercase tracking-tight">Our Reviews</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Parent Reactions', img: 'https://media.anytime-soccer.com/wp-content/themes/anytime/images/home/review-1.png', href: 'https://www.instagram.com/reel/C0VSBMCr8a4/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
              { title: 'Coach Reactions', img: 'https://media.anytime-soccer.com/wp-content/themes/anytime/images/home/review-2.png', href: 'https://www.instagram.com/reel/C2U6xM6rLug/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==' },
              { title: 'Club Reactions', img: 'https://media.anytime-soccer.com/wp-content/themes/anytime/images/home/review-3.png', href: 'https://www.facebook.com/reel/1273977504005434' },
            ].map((review) => (
              <a key={review.title} href={review.href} target="_blank" rel="noopener noreferrer" className="relative rounded-2xl overflow-hidden group block bg-white shadow-[0_4px_20px_rgba(15,49,84,0.08)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(15,49,84,0.12)] transition-all">
                <img src={review.img} alt={review.title} className="w-full aspect-[4/5] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-red rounded-full flex items-center justify-center text-white text-2xl shadow-[0_4px_20px_rgba(220,55,62,0.4)] group-hover:scale-110 transition-transform">&#9654;</div>
                </div>
                <div className="absolute bottom-6 left-6 text-white font-bold text-lg">{review.title}</div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MUST-HAVE RESOURCES ===== */}
      <section className="pt-0 pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop (≥1024px) */}
          <Link href="/must-have-guide-for-serious-soccer-parents" className="hidden lg:block">
            <img
              src="https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1782427564879-gjwl70.png"
              alt="The Must-Have Guide to In-Home Soccer Training"
              className="w-full rounded-3xl object-cover"
            />
          </Link>
          {/* Tablet (768px–1023px) */}
          <Link href="/must-have-guide-for-serious-soccer-parents" className="hidden md:block lg:hidden">
            <img
              src="https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1782427902043-kelh58.png"
              alt="The Must-Have Guide to In-Home Soccer Training"
              className="w-full rounded-3xl object-cover"
            />
          </Link>
          {/* Mobile (<768px) */}
          <Link href="/must-have-guide-for-serious-soccer-parents" className="block md:hidden">
            <img
              src="https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1782427775223-7varxo.png"
              alt="The Must-Have Guide to In-Home Soccer Training"
              className="w-full rounded-3xl object-cover"
            />
          </Link>
        </div>
      </section>

      {/* ===== THREE EBOOKS ===== */}
      <section className="pt-0 pb-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy text-center mb-12 uppercase tracking-tight">Three Ebooks Every Parent and Coach Should Read!</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Is Your Club Failing Your Players? 20 Questions Every Parent Should Ask', img: 'https://media.anytime-soccer.com/wp-content/themes/anytime/images/ebook/ebook-1.png', cta: 'Download', href: '/20-questions-every-parent-should-ask' },
              { title: 'Never Coached Before? Run Practices Kids Love.', img: 'https://media.anytime-soccer.com/wp-content/themes/anytime/images/ebook/ebook-2.png', cta: 'Show Me How', href: '/become-a-rec-coach-superhero' },
              { title: "The Guest Player Loophole Most Families Don\u2019t Know About", img: 'https://media.anytime-soccer.com/wp-content/themes/anytime/images/ebook/ebook-3.png', cta: 'Get the Guide', href: '/everything-you-need-to-know-about-guest-playing' },
            ].map((ebook) => (
              <div key={ebook.title} className="bg-white rounded-2xl p-8 text-center shadow-[0_4px_20px_rgba(15,49,84,0.08)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(15,49,84,0.12)] transition-all">
                <img src={ebook.img} alt={ebook.title} className="w-full max-w-[200px] mx-auto mb-6" />
                <h3 className="font-bold text-navy text-lg mb-4">{ebook.title}</h3>
                <Link href={ebook.href} className="bg-red hover:bg-red-dark text-white px-6 py-3 rounded-full font-bold transition-all inline-flex items-center gap-2">
                  {ebook.cta} &rarr;
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LATEST FROM THE BLOG ===== */}
      <HomeBlogSection />
    </>
  );
}
