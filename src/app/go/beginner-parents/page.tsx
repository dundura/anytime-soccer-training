import type { Metadata } from 'next';
import BeginnerAdPage from '@/components/BeginnerAdPage';

// Ad landing page (Playbook step 12): one screen, one job - get the free 7-Day Plan.
// No menu, banner or footer (HideOnAdPages). Kept out of search: it's for ad traffic only.
export const metadata: Metadata = {
  title: 'Free 7-Day Soccer Training Plan for Beginners | Anytime Soccer Training',
  description: 'Easy follow-along soccer training your player can do at home, a few minutes a day. Free 7-Day Plan.',
  robots: { index: false, follow: false },
};

export default BeginnerAdPage;
