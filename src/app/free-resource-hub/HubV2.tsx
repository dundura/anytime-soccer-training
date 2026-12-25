'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { FAQS, PICKS, RESOURCES, TILES, TYPES, type Group } from './hubData';

// Free Resource Hub: audience tiles, search, type filter, saved bookmarks,
// three picks + "See more". Every card is in the server HTML (extra ones are hidden).
const STORAGE_KEY = 'ast.resourceBookmarks.v1';
const STEP = 3;
const norm = (v: string) => v.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9+]+/g, ' ').trim();
const SEARCH_TEXT = RESOURCES.map(r => norm([r.name, r.tags, r.groups.join(' '), TYPES[r.type]].join(' ')));
const IMG = (name: string, w: number) => `/hub/v2/${name}-${w}.webp`;

const Icon = ({ d, className }: { d: string; className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const SEARCH = 'M10.6 3.3a7.3 7.3 0 1 0 0 14.6 7.3 7.3 0 0 0 0-14.6ZM16 16l5 5';
const MARK = 'M6.5 3.5h11v17L12 16.6l-5.5 3.9Z';
const ARROW = 'M5 12h14M13 6l6 6-6 6';
const X = 'm6 6 12 12M6 18 18 6';

export default function HubV2() {
  const [group, setGroup] = useState<Group | ''>('');
  const [type, setType] = useState('');
  const [query, setQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [count, setCount] = useState(STEP);
  const [announce, setAnnounce] = useState('');
  const picksRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const ids = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      if (Array.isArray(ids)) setSaved(ids.filter((id: string) => RESOURCES.some(r => r.id === id)));
    } catch { /* bookmarks still work for this visit */ }
  }, []);

  const order = useMemo(() => {
    const words = norm(query).split(' ').filter(Boolean);
    const picks = PICKS[group || 'all'];
    const rank = (i: number) => { const p = picks.indexOf(RESOURCES[i].id); return p >= 0 ? p : i + STEP; };
    const matches = RESOURCES.map((_, i) => i).filter(i => {
      const r = RESOURCES[i];
      return (!group || r.groups.includes(group)) && (!savedOnly || saved.includes(r.id)) &&
        (type === '' || r.type === +type) && words.every(w => SEARCH_TEXT[i].includes(w));
    });
    return matches.sort((a, b) => rank(a) - rank(b));
  }, [group, type, query, savedOnly, saved]);

  const shown = new Set(order.slice(0, count));
  const position = new Map(order.map((i, n) => [i, n]));

  function scrollToPicks() { picksRef.current?.scrollIntoView({ behavior: 'smooth' }); }
  function clearAll() { setQuery(''); setGroup(''); setSavedOnly(false); setType(''); setCount(STEP); }
  function pickGroup(g: Group) { clearAll(); setGroup(g); scrollToPicks(); }
  function toggleSaved(id: string, name: string) {
    const marked = saved.includes(id);
    const next = marked ? saved.filter(x => x !== id) : [...saved, id];
    setSaved(next);
    let msg = name + (marked ? ' removed from saved.' : ' saved on this device.');
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { if (!marked) msg = name + ' saved for this visit only.'; }
    setAnnounce(msg);
  }
  function seeMore() {
    const top = (moreRef.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
    setCount(c => c + STEP);
    requestAnimationFrame(() => window.scrollTo({ top: top - 10, behavior: 'smooth' }));
  }

  const title: [string, string] = savedOnly ? ['Saved', 'resources.'] : query.trim() ? ['Search', 'results.'] :
    group ? ['For', group + '.'] : type ? ['Free', 'resources.'] : ['Top', 'picks.'];
  const filtered = !!(group || type || query.trim() || savedOnly);

  return (
    <div className="hub2">
      <header className="h2-hero">
        <img className="h2-banner" src={IMG('free-soccer-resources', 1774)}
          srcSet={`${IMG('free-soccer-resources', 900)} 900w, ${IMG('free-soccer-resources', 1774)} 1774w`}
          sizes="(max-width:900px) 60vw, 55vw" width={1774} height={887} alt="" fetchPriority="high" />
        <h1 className="h2-wrap">Free soccer <br /><em>resources.</em></h1>
      </header>

      <div className="h2-wrap">
        <div className="h2-toolbar">
          <form className="h2-search" role="search" onSubmit={e => { e.preventDefault(); scrollToPicks(); }}>
            <Icon d={SEARCH} />
            <input type="search" aria-label="Search resources" placeholder="Search resources" value={query} enterKeyHint="search"
              onChange={e => { setQuery(e.target.value); setCount(STEP); }} />
            {query && <button type="button" className="h2-clear" aria-label="Clear search" onClick={() => setQuery('')}><Icon d={X} /></button>}
          </form>
          <select className="h2-type" aria-label="Filter by type" value={type} onChange={e => { setType(e.target.value); setCount(STEP); scrollToPicks(); }}>
            <option value="">All types</option>
            {TYPES.map((t, i) => <option key={t} value={i}>{t}</option>)}
          </select>
          <button type="button" className={'h2-saved' + (savedOnly ? ' on' : '')} aria-pressed={savedOnly}
            onClick={() => { const was = savedOnly; clearAll(); setSavedOnly(!was); scrollToPicks(); }}>
            <Icon d={MARK} /><span>Saved{saved.length ? ' ' + saved.length : ''}</span>
          </button>
        </div>

        <div className="h2-tiles">
          {TILES.map(t => (
            <button type="button" key={t.group} className={'h2-tile ' + t.word} aria-pressed={group === t.group} onClick={() => pickGroup(t.group)}>
              <img className="h2-photo" src={IMG(t.word, 800)} srcSet={`${IMG(t.word, 480)} 480w, ${IMG(t.word, 800)} 800w`}
                sizes="(max-width:900px) 52vw, 31vw" width={800} height={800} alt="" />
              <span className="h2-tile-title">I’m a <em>{t.word}.</em></span>
              <span className="h2-tile-line">{t.line}</span>
              <span className="h2-go"><Icon d={ARROW} /></span>
            </button>
          ))}
        </div>
      </div>

      <section className="h2-band" id="picks" ref={picksRef} aria-labelledby="picks-title">
        <div className="h2-bar">
          <h2 id="picks-title">{title[0]} <em>{title[1]}</em></h2>
          {filtered && <button type="button" onClick={clearAll}>All resources</button>}
        </div>
        <div className="sr" role="status" aria-live="polite">{announce}</div>
        <div className="h2-cards">
          {RESOURCES.map((r, i) => {
            const external = r.url.startsWith('http');
            const marked = saved.includes(r.id);
            return (
              <article key={r.id} className="h2-card" hidden={!shown.has(i)} style={{ order: position.get(i) ?? 99 }}>
                <a href={r.url} className="h2-art" tabIndex={-1} aria-hidden="true" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  <img src={IMG(r.image, 800)} srcSet={`${IMG(r.image, 400)} 400w, ${IMG(r.image, 800)} 800w`}
                    sizes="(max-width:680px) 92vw, 31vw" width={800} height={800} loading="lazy" decoding="async" alt="" />
                </a>
                <h3 className="sr">{r.name}</h3>
                <div className="h2-meta">
                  <span>{TYPES[r.type]}</span>
                  <button type="button" className={'h2-flag' + (marked ? ' on' : '')} aria-pressed={marked}
                    aria-label={(marked ? 'Remove ' : 'Save ') + r.name} onClick={() => toggleSaved(r.id, r.name)}><Icon d={MARK} /></button>
                </div>
                <a className="h2-cta" href={r.url} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                  {r.cta}<span className="sr"> · {r.name}{external ? ' (opens in a new tab)' : ''}</span>
                </a>
              </article>
            );
          })}
          {!order.length && (
            <p className="h2-empty">{savedOnly && !saved.length ? 'Tap the bookmark on any resource to save it here.' : 'No matches. Try another search or choose All resources.'}</p>
          )}
        </div>
        {count < order.length && <button type="button" ref={moreRef} className="h2-more" onClick={seeMore}>See more ↓</button>}
      </section>

      <section className="h2-faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Where to <em>start.</em></h2>
        <div>
          {FAQS.map(f => (
            <details key={f.q}><summary>{f.q}</summary><p dangerouslySetInnerHTML={{ __html: f.a }} /></details>
          ))}
        </div>
      </section>
    </div>
  );
}
