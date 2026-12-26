'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { SkillMoveSearchDesktop } from './SkillMoveSearch';

// New menu (website redesign v3 kit, Neil 2026-12-20). Dropdown links are always in the HTML
// (shown with CSS), so Google can follow them; the old menu only rendered them after a click.
type Item = { href: string; label: string; app?: boolean };
const trainingDropdown: Item[] = [
  { href: '/#tonight', label: 'How it works' },
  { href: '/our-programs', label: 'Programs' },
  { href: '/install', label: 'Get the app', app: true },
];
const resourcesDropdown: Item[] = [
  { href: '/free-resource-hub', label: 'Free Resources' },
  { href: '/blog', label: 'Blog' },
  { href: '/podcast', label: 'Podcast' },
  { href: '/our-picks', label: 'Our Picks' },
];

export default function Header() {
  // Homepage uses the approved light header (white bar, navy links); every other page keeps navy.
  const light = usePathname() === '/';
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState<'' | 'training' | 'resources'>('');
  const [installOpen, setInstallOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen('');
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const link = 'text-white/90 hover:text-white text-sm font-medium transition-colors';
  const itemCls = 'block px-4 py-2.5 text-sm text-navy hover:bg-background hover:text-red transition-colors font-medium';
  const pick = (it: Item, close: () => void) => (e: React.MouseEvent) => {
    if (it.app) { e.preventDefault(); setInstallOpen(true); }
    close();
  };
  const dropdown = (key: 'training' | 'resources', label: string, items: Item[]) => (
    <div className="relative group">
      <button type="button" aria-expanded={open === key} onClick={() => setOpen(open === key ? '' : key)} className={link + ' flex items-center gap-1'}>
        {label}
        <svg className={`w-3.5 h-3.5 transition-transform ${open === key ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <div className={`absolute top-full left-0 pt-2 w-52 z-50 ${open === key ? 'block' : 'hidden group-hover:block'}`}>
        <div className="bg-white rounded-lg shadow-xl py-2">
          {items.map((it) => (
            <Link key={it.href} href={it.href} className={itemCls} onClick={pick(it, () => setOpen(''))}>{it.label}</Link>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <header className={`bg-navy sticky top-0 z-50 shadow-lg${light ? ' hdr-light' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hdr-row flex items-center justify-between h-16">
          <Link href="/" className="hdr-brand flex items-center gap-2 text-white font-bold text-lg">
            <img src="https://media.anytime-soccer.com/wp-content/uploads/2026/02/ast_logo_shield_only_blue.png" alt="Anytime Soccer Training" className="h-8 w-auto" />
            <span className="text-xl">Anytime Soccer Training</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6" ref={navRef}>
            <Link href="/for-coaches" className={link}>For Coaches</Link>
            {dropdown('training', 'Training', trainingDropdown)}
            <Link href="/moves" className={link}>Skill Moves</Link>
            {dropdown('resources', 'Free Resources', resourcesDropdown)}
            <SkillMoveSearchDesktop />
            <Link href="https://app.anytime-soccer.com/auth/login" className={link}>Sign in</Link>
            <Link href="/pricing" className="bg-red hover:bg-red-dark text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors">
              Start training free
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu: every link listed, grouped under small headings */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-white/10">
            <nav className="flex flex-col gap-1 pt-4">
              {/* No Search in the phone menu (Neil 2026-12-26). */}
              {([['Training', trainingDropdown], ['Free Resources', resourcesDropdown]] as [string, Item[]][]).map(([h, items]) => (
                // Folded by default; tap the heading to open (Neil 2026-12-26).
                <details key={h} className="group flex flex-col">
                  <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#0F3154] [&::-webkit-details-marker]:hidden">
                    {h}
                    <svg className="h-4 w-4 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  {items.map((it) => (
                    <Link key={it.href} href={it.href} className="block text-white/90 hover:text-white px-6 py-2 text-sm font-medium" onClick={(e) => { if (it.app) { e.preventDefault(); setInstallOpen(true); } setMobileOpen(false); }}>{it.label}</Link>
                  ))}
                </details>
              ))}
              <div className="border-t border-white/10 my-2" />
              <Link href="/moves" className="text-white/90 hover:text-white px-3 py-2 text-sm font-medium" onClick={() => setMobileOpen(false)}>Skill Moves</Link>
              <Link href="/for-coaches" className="text-white/90 hover:text-white px-3 py-2 text-sm font-medium" onClick={() => setMobileOpen(false)}>For Coaches</Link>
              <div className="border-t border-white/10 my-2" />
              <Link href="/pricing" className="bg-red hover:bg-red-dark text-white mx-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-center transition-colors" onClick={() => setMobileOpen(false)}>Start training free</Link>
              <Link href="https://app.anytime-soccer.com/auth/login" className="text-white/90 hover:text-white mx-3 px-4 py-2 text-sm font-medium text-center">Sign in</Link>
            </nav>
          </div>
        )}
      </div>

      {/* Install App Modal */}
      {installOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 px-4"
          onClick={() => setInstallOpen(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setInstallOpen(false)}
              className="absolute top-3 right-4 text-gray-400 hover:text-gray-600 text-2xl leading-none"
              aria-label="Close"
            >
              &times;
            </button>

            <div className="text-center mb-6">
              <div className="text-4xl mb-3">📲</div>
              <h3 className="text-xl font-bold text-navy">Get the App</h3>
              <p className="text-sm text-gray-500 mt-1">Train anytime, anywhere.</p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href="https://apps.apple.com/us/app/anytime-soccer-training/id6755527349"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-black text-white rounded-xl px-5 py-3.5 hover:bg-gray-800 transition-colors"
              >
                <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div>
                  <div className="text-[10px] uppercase tracking-wide opacity-80">Download on the</div>
                  <div className="text-lg font-semibold leading-tight">App Store</div>
                </div>
              </a>

              <a
                href="https://play.google.com/store/apps/details?id=com.anytimesoccer&pcampaignid=web_share"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-black text-white rounded-xl px-5 py-3.5 hover:bg-gray-800 transition-colors"
              >
                <svg className="w-7 h-7 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.18 23.67c-.37-.2-.57-.52-.57-.93V1.26c0-.41.2-.73.57-.93l10.85 11.67L3.18 23.67zm1.44-22.37L15.93 12 4.62 22.7 14.25 13.5 4.62 1.3zm13.26 10.13l-2.22-1.2L18.7 12l-3.04 1.77 2.22 1.2 2.9-1.58c.4-.22.4-.56 0-.78l-2.9-1.58zm-2.22 1.2L5.87 22.37l9.79-9.74z" />
                </svg>
                <div>
                  <div className="text-[10px] uppercase tracking-wide opacity-80">Get it on</div>
                  <div className="text-lg font-semibold leading-tight">Google Play</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
