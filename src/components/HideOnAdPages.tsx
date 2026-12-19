'use client';

import { usePathname } from 'next/navigation';
import { isLandingPath } from '@/lib/landingPages';

// Landing pages (/go/... and the free resource pages) are one screen with one
// job: no menu, banner, footer or help widget to click away to.
export default function HideOnAdPages({ children }: { children: React.ReactNode }) {
  if (isLandingPath(usePathname())) return null;
  return <>{children}</>;
}
