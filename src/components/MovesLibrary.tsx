'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Move } from '@/data/moves';

// Skill Moves search (/moves). Browsing the grid and every move page is always
// open (Google must read them); only searching is limited: the first search is
// free, a second different search asks the visitor to sign up free.
const STORE_KEY = 'ast_move_search';
const SIGNUP = 'https://app.anytime-soccer.com/auth/registerFree';

function norm(s: string) {
  return s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
}

function matches(m: Move, q: string) {
  const hay = norm([m.name, m.category, m.level, m.summary, ...m.alsoCalled, ...m.keywords].join(' '));
  return norm(q).split(' ').filter(Boolean).every((w) => hay.includes(w.replace(/s$/, '')));
}

function readUsed(): string | null {
  try { return localStorage.getItem(STORE_KEY); } catch { return null; }
}
function saveUsed(q: string) {
  try { localStorage.setItem(STORE_KEY, q); } catch { /* private mode: no limit */ }
}

export default function MovesLibrary({ moves }: { moves: Move[] }) {
  const [term, setTerm] = useState('');
  const [active, setActive] = useState('');
  const [gated, setGated] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Decide whether a search is allowed; the first distinct search is free.
  function run(raw: string) {
    const q = norm(raw);
    if (q.length < 2) { setActive(''); setGated(false); return; }
    const used = readUsed();
    if (used && used !== q) { setGated(true); setActive(''); return; }
    if (!used) saveUsed(q);
    setGated(false);
    setActive(raw);
  }

  // A search coming from the menu (/moves?q=...). Read after load so the full
  // grid stays in the server HTML for Google.
  useEffect(() => {
    const fromUrl = () => {
      const q = new URLSearchParams(window.location.search).get('q') || '';
      if (q) { setTerm(q); run(q); }
    };
    fromUrl();
    window.addEventListener('ast:move-search', fromUrl);
    return () => window.removeEventListener('ast:move-search', fromUrl);
  }, []);

  function onType(v: string) {
    setTerm(v);
    if (timer.current) clearTimeout(timer.current);
    if (!v.trim()) { setActive(''); setGated(false); return; }
    timer.current = setTimeout(() => run(v), 900);
  }

  const shown = useMemo(() => (active ? moves.filter((m) => matches(m, active)) : moves), [active, moves]);

  return (
    <>
      <div className="bg-navy px-4 pb-12">
      <form
        role="search"
        onSubmit={(e) => { e.preventDefault(); if (timer.current) clearTimeout(timer.current); run(term); }}
        className="flex w-full max-w-2xl mx-auto pt-6"
      >
        <label htmlFor="move-search" className="sr-only">Search soccer skill moves</label>
        <input
          id="move-search"
          type="search"
          value={term}
          onChange={(e) => onType(e.target.value)}
          placeholder="Search moves, e.g. sole roll, pull back, toe taps"
          autoComplete="off"
          maxLength={100}
          enterKeyHint="search"
          className="flex-1 min-w-0 bg-white text-base text-navy px-4 py-3.5 rounded-l-xl border-0 outline-none focus:ring-2 focus:ring-red"
        />
        <button type="submit" className="bg-red hover:bg-red-dark text-white font-bold px-6 rounded-r-xl transition-colors">
          Search
        </button>
      </form>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        {gated ? (
          <div className="max-w-xl mx-auto bg-navy text-white rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-extrabold mb-2">Sign up free to keep searching</h2>
            <p className="text-white/85">
              Your first search is free. Create a free account to search all our moves and get a free training plan
              your player can follow at home.
            </p>
            <a href={SIGNUP} className="inline-block mt-5 bg-red hover:bg-red-dark text-white font-bold px-7 py-3.5 rounded-full transition-colors">
              Sign up free
            </a>
            <p className="mt-4 text-sm text-white/70">You can still browse every move below.</p>
          </div>
        ) : active ? (
          <p className="text-navy/80 mb-6">
            {shown.length} {shown.length === 1 ? 'move' : 'moves'} for &ldquo;{active}&rdquo;
            {' · '}
            <button type="button" className="underline" onClick={() => { setTerm(''); setActive(''); }}>Show all moves</button>
          </p>
        ) : null}

        <h2 id="ball-mastery" className="text-2xl font-extrabold text-navy mb-4 mt-2">Ball Mastery</h2>
        {active && shown.length === 0 ? (
          <p className="text-navy/80">No moves match that yet. We add new moves every week.</p>
        ) : (
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {(gated ? moves : shown).map((m) => (
              <li key={m.slug}>
                <Link href={`/moves/${m.slug}`} className="group block rounded-xl overflow-hidden bg-white border-2 border-transparent hover:border-red shadow-sm transition-colors">
                  <div className="aspect-[9/16] bg-black overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`https://i.ytimg.com/vi/${m.youtubeId}/hqdefault.jpg`}
                      alt={`${m.name} soccer move`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="p-3">
                    <p className="font-bold text-navy leading-snug">{m.name}</p>
                    <p className="text-xs text-navy/60 mt-1">{m.level} · Ages {m.ages.toLowerCase()}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
