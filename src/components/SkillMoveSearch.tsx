'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

// "Skill move search" in the main menu: searches the site's own Skill Moves
// library at /moves (first search free, then sign up). Not logged or tracked.
const PLACEHOLDER = 'Search skill moves, e.g. sole roll';

function useOpenSearch() {
  const router = useRouter();
  return (term: string) => {
    const q = term.trim();
    if (!q) return false;
    router.push('/moves?q=' + encodeURIComponent(q));
    // Already on /moves: tell the library to pick up the new term.
    setTimeout(() => window.dispatchEvent(new Event('ast:move-search')), 50);
    return true;
  };
}

const SearchIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="7" strokeWidth={2} />
    <path strokeLinecap="round" strokeWidth={2} d="m20 20-3.5-3.5" />
  </svg>
);

/** Desktop: icon button that expands to an input. */
export function SkillMoveSearchDesktop() {
  const [open, setOpen] = useState(false);
  const [term, setTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wrapRef = useRef<HTMLFormElement>(null);
  const id = useId();
  const openSearch = useOpenSearch();

  useEffect(() => { if (open) inputRef.current?.focus(); }, [open]);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node) && !term) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open, term]);

  const close = () => { setOpen(false); setTerm(''); buttonRef.current?.focus(); };

  if (!open) {
    return (
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search skill moves"
        aria-expanded={false}
        className="text-white/90 hover:text-white p-1 rounded transition-colors"
      >
        <SearchIcon className="w-[18px] h-[18px]" />
      </button>
    );
  }
  return (
    <form
      ref={wrapRef}
      role="search"
      onSubmit={(e) => { e.preventDefault(); if (openSearch(term)) setTerm(''); }}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); close(); } }}
      className="flex items-center gap-1 bg-white/10 rounded-lg pl-2 pr-1 py-1"
    >
      <label htmlFor={id} className="sr-only">Search skill moves</label>
      <SearchIcon className="w-4 h-4 text-white/70 flex-shrink-0" />
      <input
        ref={inputRef}
        id={id}
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder={PLACEHOLDER}
        autoComplete="off"
        maxLength={100}
        className="bg-transparent text-white placeholder:text-white/50 text-sm w-60 outline-none px-1 py-0.5"
      />
      <button type="button" onClick={close} aria-label="Close skill move search" className="text-white/70 hover:text-white px-1 text-lg leading-none">
        &times;
      </button>
    </form>
  );
}

/** Mobile: the same input, always visible inside the mobile menu. */
export function SkillMoveSearchMobile({ onDone }: { onDone?: () => void }) {
  const [term, setTerm] = useState('');
  const id = useId();
  const openSearch = useOpenSearch();
  return (
    <form
      role="search"
      onSubmit={(e) => { e.preventDefault(); if (openSearch(term)) { setTerm(''); onDone?.(); } }}
      onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); setTerm(''); onDone?.(); } }}
      className="mx-3 flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2"
    >
      <label htmlFor={id} className="sr-only">Search skill moves</label>
      <SearchIcon className="w-4 h-4 text-white/70 flex-shrink-0" />
      <input
        id={id}
        type="search"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder={PLACEHOLDER}
        autoComplete="off"
        maxLength={100}
        className="bg-transparent text-white placeholder:text-white/50 text-sm flex-1 min-w-0 outline-none"
      />
      <button type="submit" className="text-white text-sm font-semibold px-1">Search</button>
    </form>
  );
}
