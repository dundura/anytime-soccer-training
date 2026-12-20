'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { FREE_MOVES, MOVE_GROUPS, type Move } from '@/data/moves';

// Skill Moves library (/moves), v2 design 2026-12-20. Anyone can open the first
// FREE_MOVES moves; the rest show locked and ask for a free account (Neil:
// "they can see some but to see all they have to create an account").
// Every move page still opens from its own link, so Google can read them all.
// Search, group, level and page are kept in the URL so Back returns here.
const SIGNUP = 'https://app.anytime-soccer.com/auth/registerFree';
const LOGIN = 'https://app.anytime-soccer.com/auth/login';
const LEVELS = ['Beginner', 'Intermediate'] as const;

const num = (n: number) => String(n).padStart(2, '0');
const ageLabel = (m: Move) => (m.ages === 'All ages' ? 'All ages' : `Ages ${m.ages.replace(' and up', '+')}`);

function norm(s: string) {
  return s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9+]+/g, ' ').trim();
}
function matches(m: Move, q: string) {
  const hay = norm([m.name, m.level, ageLabel(m), m.summary, ...m.alsoCalled, ...m.keywords].join(' '));
  return norm(q).split(' ').filter(Boolean).every((w) => hay.includes(w.replace(/s$/, '')));
}

/** 2 rows: 4 columns on desktop, 3 on tablet, 2 on phones. */
function usePageSize() {
  const [size, setSize] = useState(8);
  useEffect(() => {
    const calc = () => setSize(window.innerWidth >= 1050 ? 8 : window.innerWidth >= 590 ? 6 : 4);
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);
  return size;
}

export default function MovesLibrary({ moves }: { moves: Move[] }) {
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('all');
  const [level, setLevel] = useState('');
  const [page, setPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const [locked, setLocked] = useState<Move | null>(null);
  const [restored, setRestored] = useState(false);
  const size = usePageSize();

  // Restore from the URL (Back from a move page, or the menu search box).
  const fromUrl = useCallback(() => {
    const p = new URLSearchParams(window.location.search);
    const g = p.get('group') || 'all';
    const l = p.get('level') || '';
    setQ(p.get('q') || '');
    setGroup(MOVE_GROUPS.some((x) => x.id === g) ? g : 'all');
    setLevel((LEVELS as readonly string[]).includes(l) ? l : '');
    setPage(Math.max(1, Number(p.get('page')) || 1));
    setRestored(true);
  }, []);
  useEffect(() => {
    const first = setTimeout(fromUrl, 0);
    window.addEventListener('ast:move-search', fromUrl);
    return () => { clearTimeout(first); window.removeEventListener('ast:move-search', fromUrl); };
  }, [fromUrl]);

  useEffect(() => {
    if (!restored) return; // don't wipe ?page= etc. before it has been read
    const p = new URLSearchParams();
    if (q.trim()) p.set('q', q.trim());
    if (group !== 'all') p.set('group', group);
    if (level) p.set('level', level);
    if (page > 1) p.set('page', String(page));
    const qs = p.toString();
    window.history.replaceState(window.history.state, '', qs ? `/moves?${qs}` : '/moves');
  }, [q, group, level, page, restored]);

  const freeSet = useMemo(() => new Set(moves.slice(0, FREE_MOVES).map((m) => m.slug)), [moves]);
  const groupDef = MOVE_GROUPS.find((g) => g.id === group) ?? MOVE_GROUPS[0];
  const list = useMemo(
    () => moves.filter((m) => groupDef.test(m) && (!level || m.level === level) && (!q.trim() || matches(m, q))),
    [moves, groupDef, level, q],
  );
  const pages = Math.max(1, Math.ceil(list.length / size));
  const current = Math.min(page, pages);
  const shown = list.slice((current - 1) * size, current * size);

  const choose = (id: string) => { setGroup(id); setPage(1); setMenuOpen(false); setQ(''); };
  const toTop = () => document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth' });
  const lockedCount = moves.length - FREE_MOVES;

  const menu = (
    <div>
      <p className="text-xs font-bold tracking-[0.18em] text-navy/60 uppercase mb-3">Browse moves</p>
      <ul className="space-y-1">
        {MOVE_GROUPS.map((g) => {
          const count = moves.filter(g.test).length;
          const active = g.id === group;
          return (
            <li key={g.id}>
              <button
                type="button"
                onClick={() => choose(g.id)}
                aria-pressed={active}
                className={`w-full flex justify-between items-center text-left text-[15px] font-semibold px-3 py-2.5 rounded-lg border-l-4 transition-colors ${active ? 'bg-background border-red text-navy' : 'border-transparent text-navy hover:bg-background'}`}
              >
                {g.label}
                <span className="text-xs font-normal text-navy/50">{count}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="border-t border-[#DCE3EA] my-5" />
      <p className="text-xs font-bold tracking-[0.18em] text-navy/60 uppercase mb-3">Skill level</p>
      <LevelSelect value={level} onChange={(v) => { setLevel(v); setPage(1); }} />
    </div>
  );

  return (
    <>
      <section id="browse" className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:grid md:grid-cols-[210px_minmax(0,1fr)] md:gap-10 scroll-mt-20">
        {/* Desktop menu */}
        <aside className="hidden md:block">
          <div className="sticky top-24">{menu}</div>
        </aside>

        <div>
          {/* Phone: search, Categories button, level */}
          <div className="md:hidden space-y-3 mb-6">
            <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} />
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-expanded={menuOpen}
                className="border-2 border-[#DCE3EA] rounded-xl px-4 py-3 text-left font-bold text-navy bg-white"
              >
                {menuOpen ? '× Close menu' : '≡ Categories'}
              </button>
              <LevelSelect value={level} onChange={(v) => { setLevel(v); setPage(1); }} />
            </div>
            {menuOpen && <div className="bg-white border-2 border-[#DCE3EA] rounded-xl p-4">{menu}</div>}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
            <h2 className="mv-display text-4xl text-navy leading-none">
              {group === 'all' ? 'Ball Mastery' : groupDef.label}
              <span className="font-sans font-normal text-sm text-navy/60 ml-2 tracking-normal">
                {list.length} {list.length === 1 ? 'move' : 'moves'}
              </span>
            </h2>
            <div className="hidden md:block w-full max-w-xs">
              <SearchBox value={q} onChange={(v) => { setQ(v); setPage(1); }} />
            </div>
          </div>

          {shown.length === 0 ? (
            <p className="text-navy/80 py-10">
              No moves match.{' '}
              <button type="button" className="underline font-semibold" onClick={() => { setLevel(''); choose('all'); }}>Clear filters</button>
            </p>
          ) : (
            <ul className="grid grid-cols-2 min-[590px]:grid-cols-3 min-[1050px]:grid-cols-4 gap-x-5 gap-y-7">
              {shown.map((m) => {
                const n = moves.indexOf(m) + 1;
                const free = freeSet.has(m.slug);
                const inner = (
                  <>
                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-navy">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/moves/${m.slug}.jpg`}
                        alt={free ? `${m.name} soccer move` : ''}
                        loading="lazy"
                        width={401}
                        height={540}
                        className={`w-full h-full object-cover transition-transform duration-300 ${free ? 'group-hover:scale-105' : 'blur-[6px] scale-110 opacity-80'}`}
                      />
                      <span className="mv-display mv-italic absolute left-3 bottom-2 text-white text-3xl drop-shadow">{num(n)}</span>
                      {free ? (
                        <span className="absolute right-3 bottom-3 w-9 h-9 rounded-full bg-white text-navy grid place-items-center group-hover:bg-red group-hover:text-white transition-colors" aria-hidden="true">→</span>
                      ) : (
                        <span className="absolute inset-0 grid place-items-center">
                          <span className="bg-white/95 text-navy text-xs font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5">
                            <LockIcon /> Free account
                          </span>
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-bold text-navy leading-snug text-[17px]">{m.name}</h3>
                    <p className="text-sm text-navy/60 mt-1">{m.level} · {ageLabel(m)}</p>
                  </>
                );
                return (
                  <li key={m.slug}>
                    {free ? (
                      <Link href={`/moves/${m.slug}`} className="group block">{inner}</Link>
                    ) : (
                      <button type="button" onClick={() => setLocked(m)} className="group block text-left w-full" aria-label={`${m.name}: create a free account to watch`}>
                        {inner}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {pages > 1 && (
            <nav aria-label="Pages" className="flex justify-center flex-wrap gap-2 mt-10">
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  type="button"
                  aria-label={`Page ${p}`}
                  aria-current={p === current ? 'page' : undefined}
                  onClick={() => { setPage(p); toTop(); }}
                  className={`w-10 h-10 rounded-lg font-bold border-2 transition-colors ${p === current ? 'bg-navy border-navy text-white' : 'bg-white border-[#DCE3EA] text-navy hover:border-navy'}`}
                >
                  {p}
                </button>
              ))}
            </nav>
          )}

          <div className="mt-12 bg-background rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="mv-display text-3xl text-navy leading-tight">See all {moves.length} moves</h2>
              <p className="text-navy/80">The first {FREE_MOVES} are open to everyone. Create a free account to watch the other {lockedCount}.</p>
            </div>
            <div className="flex items-center gap-4 flex-shrink-0">
              <a href={SIGNUP} className="bg-red hover:bg-red-dark text-white font-bold px-6 py-3 rounded-lg transition-colors">Sign up free</a>
              <a href={LOGIN} className="text-navy font-semibold underline">Log in</a>
            </div>
          </div>
        </div>
      </section>

      {locked && (
        <div className="fixed inset-0 z-[60] bg-black/60 grid place-items-center px-4" onClick={() => setLocked(null)}>
          <div role="dialog" aria-modal="true" aria-labelledby="mv-lock-title" className="bg-white rounded-2xl max-w-sm w-full p-7 text-center relative" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setLocked(null)} aria-label="Close" className="absolute top-3 right-4 text-2xl text-gray-400 hover:text-gray-600">&times;</button>
            <div className="mx-auto w-12 h-12 rounded-full bg-background text-navy grid place-items-center mb-3"><LockIcon big /></div>
            <h2 id="mv-lock-title" className="text-xl font-extrabold text-navy">Create a free account to watch {locked.name}</h2>
            <p className="text-navy/75 mt-2 text-[15px]">A free account opens every skill move, plus a free 7-day training plan your player can follow at home.</p>
            <a href={SIGNUP} className="block mt-5 bg-red hover:bg-red-dark text-white font-bold py-3 rounded-lg transition-colors">Sign up free</a>
            <a href={LOGIN} className="block mt-3 text-navy font-semibold underline">I already have an account</a>
          </div>
        </div>
      )}
    </>
  );
}

function SearchBox({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
      <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-navy/50" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" strokeWidth={2} /><path strokeLinecap="round" strokeWidth={2} d="m20 20-3.5-3.5" />
      </svg>
      <input
        type="search"
        aria-label="Search moves or ages"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search moves or ages"
        autoComplete="off"
        maxLength={100}
        enterKeyHint="search"
        className="w-full bg-white border-2 border-[#DCE3EA] focus:border-navy rounded-xl pl-11 pr-4 py-3 text-base text-navy outline-none"
      />
    </form>
  );
}

function LevelSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <select
      aria-label="Skill level"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-white border-2 border-[#DCE3EA] rounded-xl px-4 py-3 font-semibold text-navy"
    >
      <option value="">All levels</option>
      {LEVELS.map((l) => <option key={l}>{l}</option>)}
    </select>
  );
}

function LockIcon({ big = false }: { big?: boolean }) {
  return (
    <svg className={big ? 'w-6 h-6' : 'w-3.5 h-3.5'} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="11" width="14" height="10" rx="2" strokeWidth={2} />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" strokeWidth={2} strokeLinecap="round" />
    </svg>
  );
}
