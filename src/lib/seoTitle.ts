/**
 * Page <title> that fits Google's ~60-character limit (Ahrefs "Title too long", 2026-12-21).
 * The layout template adds " | Anytime Soccer Training". Short titles keep it; longer ones drop
 * the brand; titles still over 60 are cut at a natural break (colon, dash, question mark) or a word.
 * Only the <title> changes: the H1 and social titles keep the full wording.
 */
const BRAND = ' | Anytime Soccer Training';
const MAX = 60;

const decode = (s: string) =>
  s.replace(/&#8217;|&#039;|&rsquo;/g, "'").replace(/&#8220;|&#8221;|&quot;/g, '"')
    .replace(/&#8211;|&#8212;/g, '-').replace(/&amp;|&#038;/g, '&').replace(/<[^>]+>/g, '').trim();

export function seoTitle(raw: string | undefined | null): string | { absolute: string } {
  if (!raw) return 'Anytime Soccer Training';
  const t = decode(raw);
  if ((t + BRAND).length <= MAX) return t;
  if (t.length <= MAX) return { absolute: t };
  // Cut at the last natural break that leaves a meaningful, balanced title.
  const breaks: [string, number][] = [[': ', 0], ['? ', 1], ['. ', 1], [' - ', 0], [' — ', 0], [' | ', 0], [' (', 0]];
  const balanced = (h: string) => (h.match(/\(/g) || []).length === (h.match(/\)/g) || []).length;
  let best = '';
  for (const [b, keep] of breaks) {
    for (let i = t.indexOf(b); i > 0; i = t.indexOf(b, i + 1)) {
      const head = t.slice(0, i + keep).trim();
      if (head.length >= 25 && head.length <= MAX && balanced(head) && head.length > best.length) best = head;
    }
  }
  if (!best) {
    // No clean break: cut at a word, then drop dangling small words so it still reads as a phrase.
    const small = /\s+(a|an|the|and|or|to|of|for|with|in|on|at|by|your|my|it|is|has|you|if|how|what|why|right|now|but|from|than)$/i;
    let cut = t.slice(0, MAX + 1);
    cut = cut.slice(0, cut.lastIndexOf(' '));
    for (let k = 0; k < 4; k++) cut = cut.replace(/[\s,:;\-–—&(]+$/, '').replace(small, '');
    best = cut.trim();
  }
  return { absolute: best };
}
