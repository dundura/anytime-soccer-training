'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import AppDownloadPopup from './AppDownloadPopup';

// New menu (website redesign v3 kit, Neil 2026-12-20). Dropdown links are always in the HTML
// (shown with CSS), so Google can follow them; the old menu only rendered them after a click.
type Item = { href: string; label: string; app?: boolean };
const trainingDropdown: Item[] = [
  { href: '/for-coaches', label: 'For Coaches' },
  { href: '/our-programs', label: 'Programs' },
  { href: '/moves', label: 'Skill Moves' },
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
            {/* On the navy header the crest sits in a white circle (Neil 2026-12-26); the light homepage header shows it plain. */}
            <span className={light ? 'inline-flex' : 'inline-flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm'}>
              <img src="/brand/ast-crest.png" alt="Anytime Soccer Training" className={light ? 'h-8 w-auto' : 'h-7 w-auto'} />
            </span>
            <span className="text-xl">Anytime Soccer Training</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6" ref={navRef}>
            {/* "Training" renamed Explore; Explore = For Coaches, Programs, Skill Moves (Neil 2026-12-26). */}
            {dropdown('training', 'Explore', trainingDropdown)}
            {dropdown('resources', 'Free Resources', resourcesDropdown)}
            {/* No search in the top menu (Neil 2026-12-26). */}
            {/* Get the app sits just left of Sign in (Neil 2026-12-26). */}
            <Link href="/install" className={link} onClick={(e) => { e.preventDefault(); setInstallOpen(true); }}>Get the app</Link>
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
              {([['Explore', trainingDropdown], ['Free Resources', resourcesDropdown]] as [string, Item[]][]).map(([h, items]) => (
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
              <Link href="/install" className="text-white/90 hover:text-white px-3 py-2 text-sm font-medium" onClick={(e) => { e.preventDefault(); setMobileOpen(false); setInstallOpen(true); }}>Get the app</Link>
              <div className="border-t border-white/10 my-2" />
              <Link href="/pricing" className="bg-red hover:bg-red-dark text-white mx-3 px-4 py-2.5 rounded-lg text-sm font-semibold text-center transition-colors" onClick={() => setMobileOpen(false)}>Start training free</Link>
              <Link href="https://app.anytime-soccer.com/auth/login" className="text-white/90 hover:text-white mx-3 px-4 py-2 text-sm font-medium text-center">Sign in</Link>
            </nav>
          </div>
        )}
      </div>

      {/* Get the app popup: ChatGPT design (Neil 2026-12-26). */}
      {installOpen && <AppDownloadPopup onClose={() => setInstallOpen(false)} />}
    </header>
  );
}
