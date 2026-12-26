import type { Metadata } from 'next';
import { SignupLanding, sevenDayMeta } from '@/components/SevenDayLanding';

const SHIELD = '/brand/ast-crest.png';

// Ad landing page (Playbook step 12): one job - get the free Training Plan.
// No menu, banner or footer (HideOnAdPages), just the logo. Kept out of search: it's for ad traffic only.
export const metadata: Metadata = {
  ...sevenDayMeta(
    'Soccer for Beginners at Home',
    'You don’t need to know how to coach. Press play, sit with your child for the first session and let them copy the moves.',
    '/go/beginner-parents',
    'share-beginner-parents.jpg',
  ),
  robots: { index: false, follow: false },
};

export default function BeginnerParentsPage() {
  return (
    <>
      <div className="bg-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2.5">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white"><img src={SHIELD} alt="" className="h-7 w-auto" /></span>
          <span className="text-white font-black tracking-wide text-sm sm:text-base">ANYTIME SOCCER TRAINING</span>
        </div>
      </div>
      <SignupLanding
        image="/images/7-day/hero-beginner-parents.webp"
        white="New to"
        red="Soccer?"
        dot={false}
        introTitle="Your first session"
        intro="You don’t need to know how to coach. Press play, sit with your child for the first session and let them copy the moves."
        bullets={['Get a ball and clear a little space.', 'Watch the first move together.', 'Let your child set the pace.']}
      />
    </>
  );
}
