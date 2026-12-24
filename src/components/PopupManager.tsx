'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Anton } from 'next/font/google';

// Live Anton lettering on the popup (7-Day pack v3, 2026-12-24). Not preloaded: most visits never open it.
const anton = Anton({ weight: '400', subsets: ['latin'], display: 'swap', preload: false });
const WEEK = ['Ball Mastery', 'Juggling', 'Dribbling', '1v1 Battles', 'Two-Cone Drills', 'Wall Passing', 'Skills Challenges'];

// Pages that never show it: internal tools, the plan page itself, and one-job pages.
const SKIP = ['/admin', '/console', '/onboarding-portal', '/player-portal', '/pre-onboarding', '/teams', '/team-report', '/partner', '/partner-dashboard', '/free-soccer-drills-for-kids', '/moves/confirm', '/unsubscribed', '/r/'];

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

  // Escape closes it, same as the close button and an outside click.
  useEffect(() => {
    if (!show) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') dismiss(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [show]);

  if (!show) return null;

  const v = VARIANTS[variant];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={dismiss}
    >
      <div className="absolute inset-0 bg-[#051a34b8] backdrop-blur-[6px]" />
      {/* 7-Day pack v3 (Neil 2026-12-24): the main signup hero with live lettering + the schedule. CSS: .sd-pop in globals.css */}
      <div
        className="sd-pop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sd-pop-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sd-pop-cover">
          <button type="button" onClick={dismiss} className="sd-pop-close" aria-label="Close">&times;</button>
          <h2 id="sd-pop-title" className={anton.className}><em>Free 7-Day</em><br />Soccer<br />Plan</h2>
        </div>
        <div className="sd-week" role="list" aria-label="Your 7-day training plan">
          {WEEK.map((d, i) => <div key={d} role="listitem"><b>Day {i + 1}</b>{d}</div>)}
        </div>
        <div className="sd-pop-action">
          <a href={v.href} onClick={dismiss} className="sd-btn">Get My Free 7-Day Plan</a>
        </div>
      </div>
    </div>
  );
}
