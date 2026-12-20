'use client';

import { useEffect, useMemo, useState } from 'react';
import { PICKS, PICK_CATEGORIES, pickHref, pickIcon, type Pick } from '@/lib/amazon-picks';

/*
 * Our Picks (redesign from Neil's handoff, 2026-12-20).
 * Products come from the shared catalog in src/data/amazon-picks.json, so this page,
 * the blog gear box and Soccer Near Me all recommend the same gear.
 * No prices: Amazon prices change and Associates rules don't allow showing prices we
 * can't keep current, so the handoff's "omit prices until confirmed" option is used.
 */

type Card = Pick & { tip: string; tag: string; store?: string };

// Not on Amazon, so it isn't in the shared catalog. Kept from the old page.
const EXTRA: Card[] = [
  {
    name: 'A-Champs RebounderGo',
    cat: 'goals',
    q: 'a-champs rebounder',
    why: 'Smart rebounder with lights and sensors.',
    best: 'Reaction drills',
    kw: ['rebound', 'reaction', 'passing', 'first touch'],
    href: 'https://a-champs.com/collections/soccer-training-equipment?sca_ref=9165467.J8S7aW63u8&utm_source=uppromote&utm_medium=affiliate&utm_campaign=neil-crawford',
    image: 'https://media.anytime-soccer.com/wp-content/uploads/2025/07/a-champs_rebounder.webp',
    own: true,
    tip: 'Use the light cues to pick a passing target before the ball comes back.',
    tag: 'Reaction drills',
    store: 'A-Champs',
  },
];

// The five "Start here" picks, in order, with Neil's coaching tip for each.
const STARTER: { name: string; tag: string; tip: string }[] = [
  { name: 'Adidas MLS Training Soccer Ball', tag: 'Everyday touches', tip: 'Practice turns with the same size ball your child uses on game day.' },
  { name: 'Disc Training Cones (Set of 40)', tag: 'Dribbling', tip: 'Set two cones a few steps apart for figure eights and tight turns.' },
  { name: 'Soccer Rebounder', tag: 'Solo passing', tip: 'No wall nearby? Pass into the board and take the return across your body.' },
  { name: 'PUGG Pop-Up Soccer Goals (Set of 2)', tag: '1v1 games', tip: 'Set up two goals so your player can change direction and attack either one.' },
  { name: 'Portable Ball Pump', tag: 'Practice prep', tip: "Keep it in the bag so a flat ball doesn't cut practice short." },
];

const STARTER_NAMES = STARTER.map((s) => s.name);

// Catalog products that have our own photo come first, then the rest in catalog order.
const ALL: Card[] = [
  ...PICKS.map((p) => {
    const s = STARTER.find((x) => x.name === p.name);
    return { ...p, tip: s?.tip ?? p.why, tag: s?.tag ?? p.best };
  }),
  ...EXTRA,
].sort((a, b) => {
  const ra = STARTER_NAMES.indexOf(a.name);
  const rb = STARTER_NAMES.indexOf(b.name);
  if (ra !== rb) return (ra < 0 ? 99 : ra) - (rb < 0 ? 99 : rb);
  return (b.image && !b.stock ? 1 : 0) - (a.image && !a.stock ? 1 : 0);
});

const STARTER_CARDS = STARTER_NAMES.map((n) => ALL.find((p) => p.name === n)).filter(Boolean) as Card[];
const CATS = PICK_CATEGORIES.filter((c) => ALL.some((p) => p.cat === c.id)); // empty categories stay hidden
const PAGE = 20;

// Gear buying guides on the blog (2026-12-20)
const GUIDES: [string, string][] = [
  ['best-soccer-rebounders-for-kids', 'Best soccer rebounders for kids'],
  ['what-size-soccer-ball-for-my-child', 'What size soccer ball for my child?'],
  ['best-backyard-soccer-goals-for-kids', 'Best backyard soccer goals'],
  ['best-shin-guards-for-kids', 'Best shin guards for kids'],
  ['soccer-cleats-vs-turf-shoes', 'Soccer cleats vs. turf shoes'],
  ['best-goalkeeper-gloves-for-kids', 'Best goalkeeper gloves for kids'],
  ['home-soccer-training-starter-kit', 'Home soccer starter kit'],
  ['indoor-soccer-training-gear-for-winter', 'Indoor soccer training gear'],
  ['soccer-bag-checklist-game-day', 'Soccer bag checklist for game day'],
  ['best-gifts-for-soccer-players', 'Best gifts for soccer players'],
];

type View = { mode: 'start' | 'all'; cat: string; q: string };

function readView(): View {
  if (typeof window === 'undefined') return { mode: 'start', cat: '', q: '' };
  const u = new URLSearchParams(window.location.search);
  const cat = CATS.some((c) => c.id === u.get('cat')) ? (u.get('cat') as string) : '';
  const q = u.get('q') ?? '';
  return { mode: u.get('view') === 'all' || cat || q ? 'all' : 'start', cat, q };
}

function Arrow() {
  return (
    <svg className="opk-ext" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3.5 8.5l5-5M4.5 3.5h4v4" />
    </svg>
  );
}

function ProductCard({ p }: { p: Card }) {
  const store = p.store ?? 'Amazon';
  return (
    <article className="opk-card">
      {p.image ? (
        <img className="opk-pic" src={p.image} alt="" loading="lazy" />
      ) : (
        <div className="opk-pic opk-icon" aria-hidden="true">{pickIcon(p)}</div>
      )}
      <span className="opk-tag">{p.tag}</span>
      <h3>{p.name}</h3>
      <p>{p.tip}</p>
      <a className="opk-cta" href={pickHref(p)} target="_blank" rel="noopener sponsored" aria-label={`View ${p.name} on ${store} (opens in a new tab)`}>
        View on {store} <Arrow />
      </a>
    </article>
  );
}

export default function OurPicksContent() {
  const [view, setView] = useState<View>({ mode: 'start', cat: '', q: '' });
  const [shown, setShown] = useState(PAGE);

  // Filters live in the URL, so coming back to the page (or sharing it) keeps them.
  useEffect(() => {
    setView(readView());
  }, []);
  useEffect(() => {
    const u = new URLSearchParams();
    if (view.mode === 'all') u.set('view', 'all');
    if (view.cat) u.set('cat', view.cat);
    if (view.q.trim()) u.set('q', view.q.trim());
    const qs = u.toString();
    window.history.replaceState(null, '', window.location.pathname + (qs ? '?' + qs : ''));
  }, [view]);

  const list = useMemo(() => {
    if (view.mode === 'start') return STARTER_CARDS;
    const words = view.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    return ALL.filter((p) => {
      if (view.cat && p.cat !== view.cat) return false;
      if (!words.length) return true;
      const catTitle = CATS.find((c) => c.id === p.cat)?.title ?? '';
      const hay = [p.name, p.tag, p.tip, p.why, catTitle, ...p.kw].join(' ').toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [view]);

  const set = (v: Partial<View>) => {
    setView((cur) => ({ ...cur, ...v }));
    setShown(PAGE);
  };
  const catTitle = CATS.find((c) => c.id === view.cat)?.title;
  const starter = view.mode === 'start';
  const allActive = !starter && !view.cat && !view.q.trim();
  const title = starter ? 'Start here with 5 picks' : catTitle ?? (view.q.trim() ? 'Search results' : 'All gear');
  const sub = starter ? 'A ball and cones are enough to begin. Add the rest as you need it.' : `${list.length} ${list.length === 1 ? 'pick' : 'picks'}`;
  const visible = starter ? list : list.slice(0, shown);

  return (
    <div className="opk">
      <section className="opk-hero">
        <svg className="opk-field" viewBox="0 0 300 280" fill="none" stroke="#0f3154" strokeWidth="3" aria-hidden="true">
          <circle cx="180" cy="160" r="94" />
          <path d="M180 0V300M28 205Q33 40 148 56M126 40L148 56L127 71" strokeDasharray="8 5" />
          <path d="M75 125l25 25m0 -25l-25 25M215 75l25 25m0 -25l-25 25" />
        </svg>
        <div className="opk-wrap opk-hero-in">
          <div>
            <div className="opk-eyebrow">Our picks &nbsp;/&nbsp; Home training</div>
            <h1>
              Soccer gear
              <br />
              <em>we recommend</em>
            </h1>
          </div>
          <div className="opk-note">
            <p>
              When I train with my boys, we start with a ball, a few cones and a little space. Before you buy anything else, ask yourself,
              &ldquo;What does my player want to work on?&rdquo; Here&rsquo;s how I&rsquo;d use each piece of gear.
            </p>
            <div className="opk-by">
              <b>Neil Crawford</b>
              <span>Soccer dad &amp; coach</span>
            </div>
          </div>
        </div>
      </section>

      <main className="opk-wrap" id="browse">
        <div className="opk-tools">
          <button type="button" className={starter ? 'opk-btn on' : 'opk-btn'} aria-pressed={starter} onClick={() => set({ mode: 'start', cat: '', q: '' })}>
            Start here
          </button>
          <button type="button" className={allActive ? 'opk-btn on' : 'opk-btn'} aria-pressed={allActive} onClick={() => set({ mode: 'all', cat: '', q: '' })}>
            All gear
          </button>
          <select className="opk-btn opk-select" aria-label="Browse categories" value={view.cat} onChange={(e) => set({ mode: 'all', cat: e.target.value, q: '' })}>
            <option value="">Categories</option>
            {CATS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
          <input
            className="opk-search"
            type="search"
            placeholder="Search gear or skills"
            aria-label="Search gear or skills"
            value={view.q}
            onChange={(e) => set({ mode: 'all', q: e.target.value })}
          />
        </div>

        <div className="opk-heading">
          <div aria-live="polite">
            <h2>{title}</h2>
            <p>{sub}</p>
          </div>
        </div>

        {visible.length ? (
          <div className="opk-grid">
            {visible.map((p) => (
              <ProductCard key={p.name} p={p} />
            ))}
          </div>
        ) : (
          <div className="opk-empty">No matches. Try &ldquo;passing&rdquo; or &ldquo;ball&rdquo;.</div>
        )}

        <div className="opk-more">
          {starter ? (
            <button type="button" className="opk-btn opk-outline" onClick={() => set({ mode: 'all', cat: '', q: '' })}>
              See all {ALL.length} picks &rarr;
            </button>
          ) : list.length > shown ? (
            <button type="button" className="opk-btn opk-outline" onClick={() => setShown((n) => n + PAGE)}>
              Load more ({list.length - shown} left)
            </button>
          ) : (
            <button
              type="button"
              className="opk-btn opk-outline"
              onClick={() => {
                set({ mode: 'start', cat: '', q: '' });
                document.getElementById('browse')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Back to starter picks &uarr;
            </button>
          )}
        </div>

        <section className="opk-guides" aria-labelledby="opk-guides-h">
          <div className="opk-heading">
            <div>
              <h2 id="opk-guides-h">Gear guides</h2>
              <p>Not sure what to buy? Our short guides help you pick.</p>
            </div>
          </div>
          <ul>
            {GUIDES.map(([slug, t]) => (
              <li key={slug}>
                <a href={`/blog/${slug}`}>{t} &rarr;</a>
              </li>
            ))}
          </ul>
        </section>

        {/* Disclosure as a footnote at the end of the page (Neil, 2026-12-20) */}
        <p className="opk-foot">As an Amazon Associate we earn from qualifying purchases.</p>
      </main>
    </div>
  );
}
