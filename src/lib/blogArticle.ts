/**
 * Template-level helpers for the blog article layout (blog redesign, 2026-12-21).
 * They restructure the stored HTML at render time only; posts.json is never rewritten,
 * so the copy, links and embeds of every post stay exactly as they were.
 */

/** `num` is the two-digit label shown next to the heading; empty when the heading has none. */
export type TocItem = { id: string; text: string; num: string };

// Same slug rule as the old template, so existing #bookmarks keep working.
function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
}

const pad = (n: number) => String(n).padStart(2, '0');

// A post's own number box sitting right before a heading: <div style="...">3</div><h2>.
const OWN_BADGE = /<(div|span|p)\b[^>]*>\s*0?(\d{1,2})\s*<\/\1>\s*(?=<h2\b)/gi;

/**
 * Gives every editorial H2 a stable id (the same ids the old template made, so old
 * #bookmarks still work) and a horizontal 01, 02, 03 badge, and returns the list for the
 * table of contents. A post with no H2s falls back to its H3s. A leading "1. " is dropped from the visible
 * heading, so a listicle doesn't read "01 1. Weekly Plans". Number boxes the post drew itself
 * are dropped so no heading shows two numbers. When those boxes don't line up with the section
 * count (a top 10 whose intro is also an H2), the post's own numbers are the ones shown.
 */
export function numberSections(source: string): { toc: TocItem[]; html: string; level: 2 | 3 | 0 } {
  const html = source.replace(OWN_BADGE, (_m, _tag, num: string) => `<!--own:${num}-->`);
  const hasH2 = /<h2[^>]*>[\s\S]*?\S[\s\S]*?<\/h2>/i.test(html.replace(/<h2[^>]*data-toc-skip[^>]*>[\s\S]*?<\/h2>/gi, ''));
  const level: 2 | 3 = hasH2 ? 2 : 3;
  const toc: TocItem[] = [];
  const used = new Map<string, number>();
  const re = new RegExp(`(?:<!--own:(\\d+)-->)?<h${level}([^>]*)>([\\s\\S]*?)<\\/h${level}>`, 'gi');
  const isSection = (attrs: string, inner: string) => !!inner.replace(/<[^>]+>/g, '').trim() && !/\bdata-toc-skip\b/.test(attrs);
  const own = [...html.matchAll(re)].filter((m) => isSection(m[2], m[3])).map((m) => (m[1] ? Number(m[1]) : 0));
  const useOwn = own.some((num, i) => num > 0 && num !== i + 1);
  const out = html.replace(re, (match, _own: string | undefined, attrs: string, inner: string) => {
    const raw = inner.replace(/<[^>]+>/g, '').trim();
    if (!isSection(attrs, inner)) return match;
    const n = toc.length + 1;
    const num = useOwn ? (own[n - 1] ? pad(own[n - 1]) : '') : pad(n);
    const lead = raw.match(/^(\d+)[.):]\s*/);
    const text = raw.replace(/^\d+\.\s*/, '');
    // The generated id goes first (the browser uses the first id), exactly as before.
    let id = slugify(text) || `section-${n}`;
    if (used.has(id)) { const k = used.get(id)! + 1; used.set(id, k); id = `${id}-${k}`; } else used.set(id, 1);
    toc.push({ id, text: decodeText(text).replace(/\s+/g, ' '), num });
    let body = inner;
    // The badge carries the number, as the contents list already did (it never showed "3.").
    if (lead && /^\d+\.\s/.test(raw)) body = inner.replace(/^(\s*(?:<[^>]+>\s*)*)\d+[.):]\s*/, '$1');
    const cls = /\bclass="/.test(attrs) ? attrs.replace(/\bclass="/, 'class="ast-numbered ') : `${attrs} class="ast-numbered"`;
    return `<h${level} id="${id}"${cls} tabindex="-1">${num ? `<span class="ast-num" aria-hidden="true">${num}</span>` : ''}<span class="ast-htext">${body}</span></h${level}>`;
  });
  return { toc, html: out, level: toc.length ? level : 0 };
}

export function decodeText(s: string): string {
  return s.replace(/&#8217;|&rsquo;/g, '’').replace(/&#8216;|&lsquo;/g, '‘').replace(/&#8220;|&ldquo;/g, '“')
    .replace(/&#8221;|&rdquo;/g, '”').replace(/&#8211;|&ndash;/g, '–').replace(/&#8212;|&mdash;/g, '—')
    .replace(/&#038;|&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;|&#39;/g, "'").replace(/&nbsp;/g, ' ');
}

/** Inline images below the fold load lazily and decode off the main thread. */
export function lazyImages(html: string): string {
  return html.replace(/<img\b(?![^>]*\bloading=)([^>]*)>/gi, '<img loading="lazy" decoding="async"$1>');
}

export function wordCount(html: string): number {
  return html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
}

const BLOCK = 'div|section|table|ul|ol|blockquote|figure';

/**
 * Splits html at one of the candidate offsets, at the outermost content level. Posts
 * sit inside up to four styled wrappers (e.g. <div class="ast-success-widget">); the
 * wrappers open at the break are closed on the first half and re-opened on the
 * second, so both halves keep their styling and no list, table or quote is cut.
 * pickIndex chooses among the usable candidates (in document order); null = no split.
 */
function splitAt(html: string, candidates: number[], pickIndex: (usable: number[]) => number | null, trailing = true): [string, string] | null {
  if (!candidates.length) return null;
  const tags = [...html.matchAll(new RegExp(`<(/?)(${BLOCK})\\b[^>]*>`, 'gi'))];
  const stacks: string[][] = [];
  const stack: { name: string; open: string }[] = [];
  let t = 0;
  for (const i of candidates) {
    while (t < tags.length && tags[t].index! < i) {
      const [full, close, name] = tags[t++];
      if (!close) stack.push({ name: name.toLowerCase(), open: full });
      else {
        const k = stack.map((x) => x.name).lastIndexOf(name.toLowerCase());
        if (k >= 0) stack.splice(k);
      }
    }
    stacks.push(stack.map((x) => x.open));
  }
  const ok = (st: string[]) => st.length <= 4 && st.every((o) => /^<(div|section)/i.test(o));
  const usable = candidates.map((_, k) => k).filter((k) => ok(stacks[k]));
  const chosen = pickIndex(usable.map((k) => candidates[k]));
  if (chosen === null) return null;
  const k = candidates.indexOf(chosen);
  let i = chosen;
  const open = [...stacks[k]];
  // If the break is the last thing in its wrapper, split after the wrapper instead,
  // so no empty copy of the box is re-opened.
  while (trailing && open.length) {
    const name = open[open.length - 1].match(/^<(\w+)/)![1];
    const m = html.slice(i).match(new RegExp(`^\\s*</${name}\\s*>`, 'i'));
    if (!m) break;
    i += m[0].length;
    open.pop();
  }
  // If the break is the first thing in its wrapper (a heading opening a styled section),
  // split before the wrapper instead, so no empty copy of the box is left above.
  while (!trailing && open.length) {
    const last = open[open.length - 1];
    const before = html.slice(0, i).replace(/(?:\s*<(span|a)\b[^>]*>\s*<\/\1>)*\s*$/i, ''); // skip empty anchor spans
    if (!before.endsWith(last)) break;
    i = before.length - last.length;
    open.pop();
  }
  const closeTags = open.map((o) => `</${o.match(/^<(\w+)/)![1]}>`).reverse().join('');
  return [html.slice(0, i) + closeTags, open.join('') + html.slice(i)];
}

/**
 * Splits off the opening paragraph: the end of the first real paragraph (80+ characters
 * of text above it). Older WordPress posts have no <p> tags, so a blank line counts too.
 */
export function splitLead(html: string): [string, string] | null {
  const at = (re: RegExp, end = false) => [...html.matchAll(re)].map((m) => m.index! + (end ? m[0].length : 0));
  const inside = [...html.matchAll(/<(style|script|p|h[1-6]|iframe|pre)\b[^>]*>[\s\S]*?<\/\1>|<[^>]*>/gi)].map((m) => [m.index!, m.index! + m[0].length]);
  const free = (i: number) => !inside.some(([a, b]) => i > a && i < b);
  const blank = at(/\S[ \t]*\r?\n[ \t]*\r?\n/g).map((i) => i + 1).filter(free);
  const candidates = [...at(/<\/p>/gi, true), ...blank].sort((x, y) => x - y);
  const textBefore = (i: number) => html.slice(0, i).replace(/<(style|script)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
  return splitAt(html, candidates, (usable) => usable.find((i) => textBefore(i) >= 80) ?? null);
}

/**
 * Splits after the paragraph nearest `ratio` of the text (for posts with no usable
 * section breaks). Never inside a list, table or quote; null when nothing fits.
 */
export function splitNearRatio(html: string, ratio: number): [string, string] | null {
  const inside = [...html.matchAll(/<(style|script|p|h[1-6]|iframe|pre)\b[^>]*>[\s\S]*?<\/\1>|<[^>]*>/gi)].map((m) => [m.index!, m.index! + m[0].length]);
  const free = (i: number) => !inside.some(([a, b]) => i > a && i < b);
  const ends = [...html.matchAll(/<\/p>/gi)].map((m) => m.index! + m[0].length);
  const blank = [...html.matchAll(/\S[ \t]*\r?\n[ \t]*\r?\n/g)].map((m) => m.index! + 1).filter(free);
  const candidates = [...ends, ...blank].sort((x, y) => x - y);
  const text = (h: string) => h.replace(/<(style|script)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
  const total = text(html) || 1;
  return splitAt(html, candidates, (usable) => {
    let best: number | null = null;
    let bestD = Infinity;
    for (const i of usable) {
      const r = text(html.slice(0, i)) / total;
      if (r < 0.2 || r > 0.85) continue;
      const d = Math.abs(r - ratio);
      if (d < bestD) { bestD = d; best = i; }
    }
    return best;
  });
}

/** Offsets where a numbered section starts (its <h2>, or <h3> for H3-only posts). */
function sectionStarts(html: string, level: 2 | 3): number[] {
  return [...html.matchAll(new RegExp(`<h${level}\\b[^>]*class="[^"]*ast-numbered`, 'gi'))].map((m) => m.index!);
}

/**
 * Splits before the n-th section heading that is a clean break (0-based), so a
 * promotion lands after a whole useful section. null when the post has no such break.
 */
export function splitBeforeSection(html: string, level: 2 | 3, n: number): [string, string] | null {
  return splitAt(html, sectionStarts(html, level), (usable) => usable[n] ?? null, false);
}

export function sectionCount(html: string, level: 2 | 3): number {
  return sectionStarts(html, level).length;
}

/** Gear posts get "Our Gear Picks" in place of the general free-resources strip. */
export function isGearPost(post: { title: string; categories: string[]; slug: string }): boolean {
  if (post.categories.some((c) => /gear/i.test(c))) return true;
  return /(gear|equipment|cleats|turf shoes|shin guards|goalkeeper gloves|rebounders?\b|best soccer balls|size soccer ball|bag checklist|gifts for|backyard soccer goals|starter kit)/i.test(post.title);
}

export const hasAmazonLinks = (html: string) => /amzn\.to|amazon\.com/i.test(html);

/**
 * Newer hand-built posts open with their own category pill and "By Neil Crawford · date"
 * line. The template now shows both above the lead image, so the pasted copies (only
 * when they sit at the very start of the post) are left out of the render.
 */
export function stripPastedByline(html: string): { html: string; stripped: boolean } {
  const head = html.slice(0, 2000);
  const b = head.match(/<p[^>]*>\s*(?:<[^>]+>)*\s*By Neil Crawford[^<]*(?:<[^>]+>[^<]*)*?<\/p>\s*/i);
  if (!b) return { html, stripped: false };
  let start = b.index!;
  const before = html.slice(0, start);
  const pill = before.match(/<p[^>]*text-transform:\s*uppercase[^>]*>[^<]{2,60}<\/p>\s*$/i);
  if (pill) start = pill.index!;
  // Only text-free markup (wrapper openings) may come before the pasted header.
  if (html.slice(0, start).replace(/<[^>]+>/g, '').trim()) return { html, stripped: false };
  return { html: html.slice(0, start) + html.slice(b.index! + b[0].length), stripped: true };
}
