'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Pages that never show it: internal tools, the plan page itself, and one-job pages.
const SKIP = ['/admin', '/console', '/onboarding-portal', '/player-portal', '/pre-onboarding', '/teams', '/team-report', '/partner', '/partner-dashboard', '/free-soccer-drills-for-kids', '/moves/confirm', '/unsubscribed', '/r/', '/quiz']; // quizzes: don't interrupt mid-question

const VARIANTS = {
  '7day': {
    image: 'https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1780777965295-ngesx2.png',
    alt: 'Free 7-Day Soccer Training Plan',
    href: '/free-soccer-drills-for-kids',
  },
  'plan-builder': {
    image: 'https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1780778473127-vnm6a6.png',
    alt: 'Free Soccer Training Plan Builder',
    href: '/free-training-plan',
  },
};

export default function PopupManager() {
  const [show, setShow] = useState(false);
  const [variant] = useState<'7day' | 'plan-builder'>('7day');

  const path = usePathname() || '/';
  const skip = SKIP.some((p) => path === p || path.startsWith(p.endsWith('/') ? p : p + '/'));

  useEffect(() => {
    if (skip) return;
    // A direct /#seven-day link opens it straight away.
    const onHash = () => { if (location.hash === '#seven-day') setShow(true); };
    window.addEventListener('hashchange', onHash);
    const now = location.hash === '#seven-day';
    const timer = setTimeout(() => {
      if (now || !sessionStorage.getItem('ast-popup-dismissed')) setShow(true);
    }, now ? 0 : 3000);
    return () => { clearTimeout(timer); window.removeEventListener('hashchange', onHash); };
  }, [skip]);

  const dismiss = () => {
    setShow(false);
    sessionStorage.setItem('ast-popup-dismissed', '1');
  };

  if (!show) return null;

  const v = VARIANTS[variant];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={dismiss}
    >
      <div className="absolute inset-0 bg-black/60" />
      <div
        className="relative max-w-[740px] w-full rounded-2xl overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={dismiss}
          className="absolute top-3 right-3 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-navy/10 hover:bg-navy/20 text-navy text-xl font-bold transition-colors cursor-pointer"
          aria-label="Close"
        >
          &times;
        </button>
        {/* Free-7-Day-Plan design (Neil 2026-12-20) */}
        <div className="bg-white grid md:grid-cols-[40%_60%] md:min-h-[400px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/popup-7day-player-mobile.webp" alt="" className="md:hidden w-full h-44 object-cover object-top" width={560} height={500} />
          <div className="hidden md:block relative">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/popup-7day-player.webp" alt="" className="absolute inset-0 w-full h-full object-cover object-left" width={585} height={944} />
          </div>
          <div className="flex flex-col items-center justify-center text-center px-6 py-8 md:px-8 md:py-12">
            <style>{`@font-face{font-family:'BarlowCond';src:url(/hub/fonts/BarlowCondensed_700Bold.woff) format('woff');font-weight:700;font-display:swap}`}</style>
            <h2 className="uppercase italic leading-[0.95] text-[36px] sm:text-[48px] md:text-[54px]" style={{ fontFamily: "'BarlowCond', 'Arial Narrow', Arial, sans-serif", fontWeight: 700, letterSpacing: '-0.01em' }}>
              <span className="text-navy block">Become the most</span>
              <span className="text-red block">technical player</span>
              <span className="text-navy block">on your team</span>
            </h2>
            <a href={v.href} onClick={dismiss} className="mt-7 bg-red hover:bg-red-dark text-white font-bold text-lg px-8 py-3.5 rounded-xl transition-colors">
              Get my free 7-day plan
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
