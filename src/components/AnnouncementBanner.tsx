'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false);
  const pathname = usePathname();
  const isSalePage = pathname === '/memorial-day-sale';

  if (dismissed) return null;

  // Homepage: the approved design's bar (Neil 2026-12-25).
  if (pathname === '/') {
    return (
      <div className="ast-bar">
        <Link href="/free-10-minute-ball-mastery-session">Get your free 10-minute ball mastery session <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline', verticalAlign: '-2px', marginLeft: 4 }}><path d="M4 12h15m-6-6.5L19.5 12 13 18.5" /></svg></Link>
        <button type="button" onClick={() => setDismissed(true)} aria-label="Dismiss banner">×</button>
      </div>
    );
  }

  if (isSalePage) {
    return (
      <div className="bg-red text-white text-center py-2.5 px-12 relative">
        <span className="font-bold text-sm md:text-base">
          Free to join &middot; 50% off upgrades with code <span className="font-extrabold">MDAY2026</span>
        </span>
        <button
          onClick={() => setDismissed(true)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white text-lg font-bold bg-transparent border-none cursor-pointer p-1 leading-none"
          aria-label="Dismiss banner"
        >
          ✕
        </button>
      </div>
    );
  }

  return (
    <div className="bg-red text-white text-center py-2.5 px-12 relative">
      <Link
        href="/free-10-minute-ball-mastery-session"
        className="text-white! no-underline font-bold text-base md:text-lg hover:underline"
      >
        ▶ Get Your FREE 10-Minute Ball Mastery Session
      </Link>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/80 hover:text-white text-lg font-bold bg-transparent border-none cursor-pointer p-1 leading-none"
        aria-label="Dismiss banner"
      >
        ✕
      </button>
    </div>
  );
}
