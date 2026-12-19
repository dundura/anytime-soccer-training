'use client';

import { usePathname } from 'next/navigation';

// Ad landing pages (/go/...) are one screen with one job: no menu, banner,
// footer or help widget to click away to.
export default function HideOnAdPages({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/go/') || pathname === '/free-soccer-drills-for-kids') return null;
  return <>{children}</>;
}
