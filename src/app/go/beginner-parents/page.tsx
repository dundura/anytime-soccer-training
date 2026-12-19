import type { Metadata } from 'next';
import { SevenDayFormCard } from '@/components/SevenDayForm';

// Ad landing page (Playbook step 12): one screen, one job - get the free 7-Day Plan.
// No menu, banner or footer (HideOnAdPages). Kept out of search: it's for ad traffic only.
export const metadata: Metadata = {
  title: 'Free 7-Day Soccer Training Plan for Beginners | Anytime Soccer Training',
  description: 'Easy follow-along soccer training your player can do at home, a few minutes a day. Free 7-Day Plan.',
  robots: { index: false, follow: false },
};

const SHIELD = 'https://media.anytime-soccer.com/wp-content/uploads/2026/02/ast_logo_shield_only_blue.png';
const FAMILY = 'https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1788401631615-tv6zjt.png';
const PARENT_REACTIONS = 'https://media.anytime-soccer.com/wp-content/themes/anytime/images/home/review-1.png';

function Stars() {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {[1, 2, 3, 4].map((i) => (
        <span key={i} className="inline-flex items-center justify-center w-6 h-6 bg-[#00b67a] text-white text-xs rounded-[3px]">&#9733;</span>
      ))}
      <span className="inline-flex items-center justify-center w-6 h-6 bg-gradient-to-r from-[#00b67a] from-50% to-[#dcdce6] to-50% text-white text-xs rounded-[3px]">&#9733;</span>
    </div>
  );
}

export default function BeginnerParentsAdPage() {
  return (
    <div className="min-h-screen bg-gray-50 lg:h-screen lg:overflow-hidden flex flex-col">
      {/* Logo only - nothing to click away to */}
      <div className="bg-navy">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2.5">
          <img src={SHIELD} alt="" className="h-7 w-auto brightness-0 invert" />
          <span className="text-white font-black tracking-wide text-sm sm:text-base">ANYTIME SOCCER TRAINING</span>
        </div>
      </div>

      <div className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 lg:py-8 flex flex-col">
        {/* Headline names the problem */}
        <div className="text-center mb-6 lg:mb-8">
          <h1 className="text-3xl md:text-5xl font-black text-navy leading-tight">
            Your player lacks <span className="text-red">confidence</span> on the ball?
          </h1>
          <p className="text-gray-600 text-lg md:text-xl mt-3">
            Easy follow-along training at home, a few minutes a day. No experience needed.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">
          {/* Form: first on phones, right on desktop */}
          <div className="order-1 lg:order-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <SevenDayFormCard subtitle="7 days of follow-along training that builds sharper touches, quicker feet and real confidence on the ball." />
          </div>

          {/* Proof */}
          <div className="order-2 lg:order-1 flex flex-col gap-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex gap-4 items-center">
              <img src={FAMILY} alt="Neil Crawford and his two sons" className="w-28 h-28 md:w-32 md:h-32 object-cover rounded-xl flex-shrink-0" />
              <div>
                <p className="text-gray-700 leading-snug">
                  &ldquo;When my sons moved from rec to club, they were behind. We trained at home, a few minutes a day. Adam made the Charlotte FC Academy.&rdquo;
                </p>
                <p className="text-sm font-bold text-navy mt-2">Neil Crawford, soccer dad and founder</p>
              </div>
            </div>

            <a
              href="https://www.instagram.com/reel/C0VSBMCr8a4/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4 items-center hover:shadow-md transition-shadow"
            >
              <img src={PARENT_REACTIONS} alt="Parent reactions" className="w-20 h-24 object-cover rounded-lg flex-shrink-0" />
              <div>
                <p className="font-bold text-navy">Watch parent reactions</p>
                <p className="text-sm text-gray-500">Real families using Anytime Soccer Training at home.</p>
              </div>
            </a>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4 flex-wrap">
              <Stars />
              <span className="font-bold text-navy">4.9 (9,651)</span>
              <span className="w-px h-6 bg-gray-200 hidden sm:block" />
              <span className="text-gray-600"><strong className="text-navy">50,000+ players</strong> in 80+ countries</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
