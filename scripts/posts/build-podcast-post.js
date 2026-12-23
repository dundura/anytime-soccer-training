// Builds an Inside Scoop episode blog post from a small markdown file and adds/updates it in posts.json.
//
//   node scripts/posts/build-podcast-post.js scripts/posts/episodes/ep05.md
//
// File format: front matter, then the body.
//   ---
//   title: Youth Soccer in Germany vs. the US: A Parent's Guide from Kaiserslautern
//   slug: youth-soccer-germany-vs-us-parents-guide-kaiserslautern
//   episode: 5
//   date: Tue, 24 Nov 2026 10:00:00 +0000
//   image: /images/blog/ep05-germany-vs-usa.jpg
//   excerpt: One or two sentences for cards and SEO.
//   categories: Blog, Podcast, Parent Guide
//   tags: the inside scoop, podcast, germany
//   youtube: VIDEO_ID            (optional; embeds the episode near the top)
//   spotify: EPISODE_ID          (optional; Spotify player under the video)
//   ---
//   > Lead answer (shown as the big pull quote)
//   Plain paragraphs. **bold**, [text](url).
//   ## Section heading            (goes in the table of contents)
//   ### Sub heading
//   - bullet
//   1. numbered item
//   | Col | Col | Col |           (table; first row is the header)
//   [[gear:cones]]                (affiliate product box; keys in GEAR below)
//   [[cta]]                       (7-day free trial box)
//   [[img:/images/blog/x.jpg|alt text]]  (full-width in-post image)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');

// Affiliate products (amzn.to links are tagged anytimeamazon-20). Same list as src/components/BlogGear.tsx.
const GEAR = {
  ball:    ['Adidas MLS Training Soccer Ball', 'https://amzn.to/4q6yUY3', 'adidas-mls-soccer-ball.jpg', 'A durable size 4 or 5 ball for every session at home.'],
  ball1:   ['Size One Soccer Ball', 'https://amzn.to/4aM3st9', 'size_one-soccer-balls.jpg', 'A small, light ball for quick feet, thigh taps and kick-and-catch.'],
  cones:   ['Disc Training Cones (Set of 40)', 'https://amzn.to/4soWKzv', 'training-cones.jpg', 'Enough for boxes, weave courses and anything else you set up in the backyard.'],
  goals:   ['PUGG Pop-Up Soccer Goals (Set of 2)', 'https://amzn.to/4qA1Kj9', 'popup-goals.jpg', 'Pop-up goals for small-sided games and finishing at home.'],
  rebounder: ['Soccer Rebounder', 'https://amzn.to/4qFkfD1', 'soccer-rebounder.jpg', 'A passing partner that never gets tired: first touch and passing on your own.'],
  ladder:  ['Agility Ladder Set', 'https://amzn.to/4spLHX1', 'soccer_agility_ladder.jpg', 'Footwork, balance and coordination in five minutes.'],
  pump:    ['Portable Ball Pump', 'https://amzn.to/3YZtSQU', 'portable_ball_pump.jpg', 'Keep every ball properly inflated.'],
  speaker: ['Bluetooth Speaker', 'https://amzn.to/4sGL2Rc', 'blue_tooth_speaker.jpg', 'Play the follow-along video or interval timer out loud in the yard.'],
};
const IMG_BASE = 'https://media.anytime-soccer.com/wp-content/uploads/2026/01/';
// [[pick:Exact Name]] pulls any product from the shared Amazon catalog (src/data/amazon-picks.json).
const CATALOG = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/amazon-picks.json'), 'utf8'));
const PICKBOX = (name) => {
  const p = CATALOG.products.find((x) => x.name === name); if (!p) throw new Error(`Unknown catalog product: ${name}`);
  if (!p.image) throw new Error(`Catalog product has no image: ${name}`);
  const href = p.href || `https://www.amazon.com/s?k=${encodeURIComponent(p.q)}&tag=${CATALOG.tag}`;
  return BOX(p.name, href, p.image, p.why, p.own ? 'See the book &#8594;' : 'See it on Amazon &#8594;', !p.own);
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const md = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (m, t, u) => `<a href="${u}" style="color:#DC373E;font-weight:600;"${/amzn\.to|amazon\.com/.test(u) ? ' target="_blank" rel="sponsored noopener"' : ''}>${t}</a>`);
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const P = (s) => `<p style="font-size:1em;line-height:1.85;color:#374151;">${md(s)}</p>`;
const H2 = (s) => `<span id="${slugify(s)}" style="display:block;position:relative;top:-80px;visibility:hidden;"></span>\n<h2 style="font-size:1.55em;font-weight:800;color:#0F3154;margin:44px 0 14px;line-height:1.3;">${md(s)}</h2>`;
const H3 = (s) => `<h3 style="font-size:1.2em;font-weight:800;color:#0F3154;margin:30px 0 10px;">${md(s)}</h3>`;
const UL = (a) => `<ul style="font-size:1em;line-height:1.85;color:#374151;padding-left:22px;margin:0 0 18px;">${a.map((x) => `<li style="margin-bottom:8px;">${md(x)}</li>`).join('')}</ul>`;
const OL = (a) => `<ol style="font-size:1em;line-height:1.85;color:#374151;padding-left:24px;margin:0 0 18px;">${a.map((x) => `<li style="margin-bottom:10px;">${md(x)}</li>`).join('')}</ol>`;
const QUOTE = (s) => `<div style="background:linear-gradient(135deg,#FFF1F2 0%,#FFE4E6 100%);border-radius:20px;padding:28px 32px;margin:32px 0;border:1px solid #FECDD3;"><p style="font-size:1.15em;font-weight:700;color:#9F1239;margin:0;line-height:1.6;font-style:italic;">${md(s)}</p></div>`;
const TABLE = (rows) => {
  const [head, ...body] = rows;
  const th = head.map((c) => `<th style="text-align:left;padding:10px 12px;background:#0F3154;color:#fff;font-size:0.9em;">${md(c)}</th>`).join('');
  const tr = body.map((r, i) => `<tr style="background:${i % 2 ? '#F9FAFB' : '#fff'};">${r.map((c, j) => `<td style="padding:10px 12px;border-top:1px solid #E5E7EB;font-size:0.9em;color:#374151;vertical-align:top;${j === 0 ? 'font-weight:700;color:#0F3154;' : ''}">${md(c)}</td>`).join('')}</tr>`).join('');
  return `<div style="overflow-x:auto;margin:24px 0;border:1px solid #E5E7EB;border-radius:14px;"><table style="width:100%;border-collapse:collapse;min-width:520px;"><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>`;
};
const BOX = (title, href, img, text, cta, sponsored) => `<div style="background:#F9FAFB;border:1px solid #E5E7EB;border-radius:16px;padding:18px 22px;margin:26px 0;display:flex;gap:16px;align-items:center;"><img src="${img}" alt="${esc(title)}" loading="lazy" style="width:72px;height:72px;object-fit:cover;border-radius:10px;flex-shrink:0;" /><div><p style="font-size:0.75em;font-weight:800;color:#6B7280;text-transform:uppercase;letter-spacing:0.09em;margin:0 0 4px;">Gear that helps</p><p style="font-size:0.98em;font-weight:700;color:#111827;margin:0 0 4px;">${esc(title)}</p><p style="font-size:0.88em;color:#4B5563;margin:0 0 8px;line-height:1.55;">${esc(text)}</p><a href="${href}" target="_blank" rel="${sponsored ? 'sponsored noopener' : 'noopener'}" style="font-size:0.85em;font-weight:700;color:#DC373E;">${cta}</a></div></div>`;
const GEARBOX = (key) => {
  const g = GEAR[key]; if (!g) throw new Error(`Unknown gear key: ${key}`);
  const [title, href, img, text] = g;
  return `<div style="background:#F9FAFB;border:1px solid #E5E7EB;border-radius:16px;padding:18px 22px;margin:26px 0;display:flex;gap:16px;align-items:center;"><img src="${IMG_BASE}${img}" alt="${esc(title)}" style="width:72px;height:72px;object-fit:cover;border-radius:10px;flex-shrink:0;" /><div><p style="font-size:0.75em;font-weight:800;color:#6B7280;text-transform:uppercase;letter-spacing:0.09em;margin:0 0 4px;">Gear that helps</p><p style="font-size:0.98em;font-weight:700;color:#111827;margin:0 0 4px;">${esc(title)}</p><p style="font-size:0.88em;color:#4B5563;margin:0 0 8px;line-height:1.55;">${esc(text)}</p><a href="${href}" target="_blank" rel="sponsored noopener" style="font-size:0.85em;font-weight:700;color:#DC373E;">See it on Amazon &#8594;</a></div></div>`;
};
const CTA = `<div style="background:linear-gradient(135deg,#FFF7ED,#FEF3C7);border:1px solid #FCD34D;border-radius:18px;padding:28px 32px;margin:36px 0;display:flex;flex-direction:column;gap:16px;align-items:flex-start;box-shadow:0 2px 16px rgba(251,191,36,0.15);"><img src="https://media.anytime-soccer.com/wp-content/themes/anytime/images/about/new-chalange-image.png" alt="Free 7-Day Training Plan" style="width:72px;height:72px;object-fit:cover;border-radius:10px;flex-shrink:0;" /><div><p style="font-size:0.78em;font-weight:800;color:#92400e;text-transform:uppercase;letter-spacing:0.09em;margin:0 0 4px;">The Part You Control</p><p style="font-size:1.02em;font-weight:700;color:#78350f;margin:0 0 6px;">Extra Training at Home, Without Guessing What to Do</p><p style="font-size:0.9em;color:#92400e;margin:0 0 14px;line-height:1.6;">Whatever system your child plays in, the extra work usually falls to the family. Anytime Soccer Training gives you 5,000+ follow-along videos (ball mastery, juggling, first touch and more) in a set order, so you always know what to do next.</p><a href="https://www.anytime-soccer.com/pricing" style="display:inline-block;background:#DC373E;color:#fff;font-weight:700;font-size:0.88em;padding:10px 22px;border-radius:10px;text-decoration:none;">Try It Free for 7 Days &#8594;</a></div></div>`;
const DISCLOSURE = `<p style="font-size:0.8em;color:#9CA3AF;line-height:1.6;margin:28px 0 0;">As an Amazon Associate, Anytime Soccer Training earns from qualifying purchases. Gear links in this post are affiliate links; they cost you nothing extra.</p>`;

const file = process.argv[2];
if (!file) { console.error('usage: node build-podcast-post.js <episode.md>'); process.exit(1); }
const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
if (!m) throw new Error('missing front matter');
const meta = Object.fromEntries(m[1].split('\n').filter(Boolean).map((l) => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
for (const k of ['title', 'slug', 'date', 'excerpt']) if (!meta[k]) throw new Error(`front matter needs ${k}`);

// Readability: each "## " section is a card (alternating backgrounds), its first paragraph (the answer-first
// sentence) is a highlighted key-point callout, "**Label.** text" paragraphs become small callout cards, and
// lists sit in a tinted box.
const SECTION_OPEN = (n) => `<section style="background:${n % 2 ? '#F8FAFC' : '#FFFFFF'};border:1px solid #E5E7EB;border-radius:20px;padding:4px 22px 18px;margin:36px 0;box-shadow:0 1px 8px rgba(15,49,84,0.05);">`;
const KEY = (s) => `<div style="background:#EFF6FF;border-left:5px solid #1D4ED8;border-radius:12px;padding:16px 20px;margin:4px 0 20px;"><p style="font-size:0.72em;font-weight:800;color:#1D4ED8;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 6px;">Key point</p><p style="font-size:1.08em;font-weight:700;color:#0F3154;line-height:1.6;margin:0;">${md(s)}</p></div>`;
const LABEL = (s) => `<div style="background:#FFFBEB;border:1px solid #FDE68A;border-left:5px solid #F59E0B;border-radius:12px;padding:14px 18px;margin:16px 0;"><p style="font-size:1em;line-height:1.8;color:#374151;margin:0;">${md(s)}</p></div>`;
const LISTBOX = (html) => `<div style="background:#F0FDF4;border:1px solid #BBF7D0;border-radius:14px;padding:14px 18px 2px;margin:18px 0;">${html}</div>`;

const out = []; const toc = []; let usedGear = false; let inSection = false; let afterH2 = false;
// [[workout]]: the free 10-minute ball mastery workout box (same offer as the homepage).
const CTAROW = (title, action, href, img) => `<aside class="ast-cta"><a class="cta-link" href="${href}"><img alt="" width="110" height="62" src="${img}" loading="lazy" decoding="async" /><b>${title}</b><span>${action} <span aria-hidden="true">&#8594;</span></span></a></aside>`;
const WORKOUT = CTAROW('Free 10-Minute Ball Mastery Workout', 'Request free workout', '/free-10-minute-ball-mastery-session', '/ast-home/ball-mastery-240.webp');
// [[podcast:Title|/blog/slug|image|short text]]: a card for an Inside Scoop episode.
const PODCAST = (title, url, img) => CTAROW(`<span class="cta-pod">Latest podcast · The Inside Scoop</span>${esc(title)}`, 'Listen now', url, img);
// Neil 2026-12-21: no long paragraphs on any blog. A paragraph over ~60 words with 3+ sentences
// is split into chunks of up to 3 sentences / ~50 words. Words are never changed.
const splitLong = (text) => {
  const wc = (s) => s.split(/\s+/).filter(Boolean).length;
  if (wc(text) <= 60) return [text];
  const ss = text.split(/(?<=[.!?]["\u201d\u2019)]?)\s+(?=[A-Z"\u201c0-9*\[])/).filter((s, i, a) => s);
  const merged = [];
  ss.forEach((s) => { const prev = merged[merged.length - 1]; if (prev && /\b(U\.S|Mr|Mrs|Ms|Dr|St|vs|e\.g|i\.e|etc|No|Jr|Sr)\.$/i.test(prev)) merged[merged.length - 1] = prev + ' ' + s; else merged.push(s); });
  if (merged.length < 3) return [text];
  const chunks = []; let cur = [];
  merged.forEach((s) => { if (cur.length && (wc(cur.concat(s).join(' ')) > 50 || cur.length >= 3)) { chunks.push(cur.join(' ')); cur = []; } cur.push(s); });
  if (cur.length) { if (chunks.length && wc(cur.join(' ')) < 12) chunks[chunks.length - 1] += ' ' + cur.join(' '); else chunks.push(cur.join(' ')); }
  return chunks;
};
const lines = m[2].split('\n');
for (let i = 0; i < lines.length;) {
  const l = lines[i].trim();
  if (!l) { i++; continue; }
  if (l.startsWith('## ')) {
    if (inSection) out.push('</section>');
    out.push(SECTION_OPEN(toc.length) + H2(l.slice(3)).replace('margin:44px 0 14px', 'margin:22px 0 14px'));
    toc.push(l.slice(3)); inSection = true; afterH2 = true; i++; continue;
  }
  const first = afterH2; afterH2 = false;
  if (l.startsWith('### ')) { out.push(H3(l.slice(4))); i++; continue; }
  if (l.startsWith('> ')) { out.push(QUOTE(l.slice(2))); i++; continue; }
  if (l === '[[cta]]') { out.push(CTA); i++; continue; }
  if (l === '[[workout]]') { out.push(WORKOUT); i++; continue; }
  // [[youtube:ID|title]]: an inline video (e.g. the latest podcast under its CTA row).
  const yt = l.match(/^\[\[youtube:([\w-]+)\|([^\]]+)\]\]$/); if (yt) { out.push(`<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:14px;margin:18px 0 28px;"><iframe src="https://www.youtube.com/embed/${yt[1]}" title="${esc(yt[2])}" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`); i++; continue; }
  const pc = l.match(/^\[\[podcast:([^|]+)\|([^|]+)\|([^|]+)\|([^\]]+)\]\]$/); if (pc) { out.push(PODCAST(pc[1], pc[2], pc[3])); i++; continue; }
  const im = l.match(/^\[\[img:([^|\]]+)\|([^\]]*)\]\]$/); if (im) { out.push(`<figure style="margin:26px 0;"><img src="${im[1]}" alt="${esc(im[2])}" loading="lazy" style="width:100%;height:auto;display:block;border-radius:16px;box-shadow:0 4px 18px rgba(15,49,84,0.12);" /></figure>`); i++; continue; }
  const pk = l.match(/^\[\[pick:(.+)\]\]$/); if (pk) { out.push(PICKBOX(pk[1])); usedGear = true; i++; continue; }
  // [[link:Title|url|image|short text]]: a product box for a non-Amazon partner link.
  const lk = l.match(/^\[\[link:([^|]+)\|([^|]+)\|([^|]+)\|([^\]]+)\]\]$/); if (lk) { out.push(BOX(lk[1], lk[2], lk[3], lk[4], 'See it &#8594;', true)); i++; continue; }
  const g = l.match(/^\[\[gear:(\w+)\]\]$/); if (g) { out.push(GEARBOX(g[1])); usedGear = true; i++; continue; }
  if (/^[-•] /.test(l)) { const a = []; while (i < lines.length && /^[-•] /.test(lines[i].trim())) a.push(lines[i++].trim().slice(2)); out.push(LISTBOX(UL(a))); continue; }
  if (/^\d+\.\s/.test(l)) { const a = []; while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) a.push(lines[i++].trim().replace(/^\d+\.\s+/, '')); out.push(LISTBOX(OL(a))); continue; }
  if (l.startsWith('|')) { const rows = []; while (i < lines.length && lines[i].trim().startsWith('|')) { const r = lines[i++].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()); if (!r.every((c) => /^:?-+:?$/.test(c))) rows.push(r); } out.push(TABLE(rows)); continue; }
  if (first) out.push(KEY(l));
  else if (/^\*\*[^*]{2,60}\*\*/.test(l)) out.push(LABEL(l));
  else splitLong(l).forEach((x) => out.push(P(x)));
  i++;
}
if (inSection) out.push('</section>');
// "## ... FAQs" section: each "### Question?" + next paragraph becomes FAQPage JSON-LD (for Google and AI answers).
const faqs = []; { let inFaq = false;
  for (let j = 0; j < lines.length; j++) { const l = lines[j].trim();
    if (l.startsWith('## ')) inFaq = /FAQ/i.test(l);
    else if (inFaq && l.startsWith('### ')) { let k = j + 1; while (k < lines.length && !lines[k].trim()) k++; if (lines[k] && !lines[k].trim().startsWith('#')) faqs.push([l.slice(4), lines[k].trim().replace(/\*\*|\[([^\]]+)\]\([^)]+\)/g, (m, t) => t || '')]); } } }
const faqLd = faqs.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }).replace(/</g, '\\u003c')}</script>` : '';
if (/amzn\.to|amazon\.com/.test(m[2])) usedGear = true;

const day = new Date(meta.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
// Non-podcast posts: leave out `episode` and give `label` (e.g. "Ball Mastery · Free Workout").
const tag = meta.episode ? `The Inside Scoop &middot; Episode ${meta.episode}` : esc(meta.label || 'Anytime Soccer Training');
const head = [
  `<p style="font-size:0.85em;font-weight:700;color:#DC373E;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:10px;display:inline-block;background:#FFF1F2;padding:4px 12px;border-radius:20px;">${tag}</p>`,
  `<p style="font-size:0.9em;color:#6B7280;margin:0 0 18px;">By ${esc(meta.author || 'Neil Crawford')} &middot; ${meta.episode ? `The Inside Scoop, Episode ${meta.episode} &middot; ` : ''}${day}</p>`,
];
const tocHtml = toc.length ? `<div data-custom-toc="1" style="background:#F0F9FF;border:1px solid #BAE6FD;border-radius:16px;padding:24px 28px;margin:32px 0;"><p style="font-size:0.78em;font-weight:800;color:#0369A1;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 14px;">In this post</p><ol style="font-size:1em;line-height:1.9;color:#0369A1;margin:0;padding-left:20px;">${toc.map((t) => `<li><a href="#${slugify(t)}" style="color:#0369A1;font-weight:600;">${esc(t)}</a></li>`).join('')}</ol></div>` : '';
const video = meta.youtube ? `<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:14px;margin:28px 0;"><iframe src="https://www.youtube.com/embed/${meta.youtube}" title="${meta.episode ? `The Inside Scoop Episode ${meta.episode}` : esc(meta.title)}" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>` : '';
// Lead quote, then table of contents, then the episode video, then the body.
const firstQuote = out.findIndex((h) => h.includes('linear-gradient(135deg,#FFF1F2'));
// The blog page draws its own "In this article" list from the H2s, so no in-post list here (Neil, 2026-11-24).
// The Spotify episode player, under the video (Neil, 2026-11-27).
const spotify = meta.spotify ? `<iframe data-testid="embed-iframe" style="border-radius:12px;margin:0 0 28px;" src="https://open.spotify.com/embed/episode/${meta.spotify}?utm_source=generator" width="100%" height="352" frameborder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="${meta.episode ? `The Inside Scoop Episode ${meta.episode}` : meta.title} on Spotify"></iframe>` : '';
// Optional second Spotify player, e.g. a follow-up recap episode (Neil, 2026-12-13).
//   spotify2: EPISODE_ID   spotify2_title: Title shown above it
const spotify2 = meta.spotify2 ? `<p style="margin:0 0 10px;font-weight:700;color:#0F3154;">Listen to the follow-up: ${esc(meta.spotify2_title || 'The Quick Recap')}</p><iframe data-testid="embed-iframe" style="border-radius:12px;margin:0 0 28px;" src="https://open.spotify.com/embed/episode/${meta.spotify2}?utm_source=generator" width="100%" height="352" frameborder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" title="${esc(meta.spotify2_title || 'Follow-up episode')} on Spotify"></iframe>` : '';
const media = [video, spotify, spotify2].filter(Boolean).join(String.fromCharCode(10, 10));
const body = firstQuote === 0 ? [out[0], media, ...out.slice(1)] : [media, ...out];
const content = `<div class="post-content">\n\n${[...head, ...body].filter(Boolean).join('\n\n')}${usedGear ? '\n\n' + DISCLOSURE : ''}${faqLd ? '\n\n' + faqLd : ''}\n\n</div>`;

const postsPath = path.join(ROOT, 'src/data/posts.json');
const posts = JSON.parse(fs.readFileSync(postsPath, 'utf8'));
const list = (s, d) => (s ? s.split(',').map((x) => x.trim()).filter(Boolean) : d);
const post = {
  title: meta.title, slug: meta.slug, date: meta.date, content, excerpt: meta.excerpt,
  categories: list(meta.categories, ['Blog', 'Podcast', 'Parent Guide']),
  tags: list(meta.tags, ['the inside scoop', 'podcast']),
  featuredImage: meta.image || 'https://d2vm0l3c6tu9qp.cloudfront.net/Boys10.jpg',
  thumbnailId: '',
  ...(meta.author ? { author: meta.author } : {}),
};
const idx = posts.findIndex((p) => p.slug === post.slug);
if (idx >= 0) posts[idx] = { ...post, id: posts[idx].id };
else posts.unshift({ id: posts.reduce((mx, p) => Math.max(mx, Number(p.id) || 0), 0) + 1, ...post });
fs.writeFileSync(postsPath, JSON.stringify(posts, null, 2));
console.log(`${idx >= 0 ? 'updated' : 'added'} https://www.anytime-soccer.com/blog/${post.slug} (${content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length} words, ${toc.length} sections)`);
