/**
 * "You may also like" picks for the foot of every blog post (blog redesign, 2026-12-21):
 * one podcast episode, two other articles and one free resource, chosen by topic and
 * audience. Everything comes from the site's own records, so each card shows the exact
 * thumbnail its source listing shows:
 *   - episodes: src/data/podcast.json (the list behind /podcast), episode artwork, Spotify link
 *   - articles: src/data/posts.json + blogCardMeta.json (the /blog listing card image + short title)
 *   - resources: the cards on /free-resource-hub (hubContent.ts)
 * Runs at build time (posts are statically generated), so it costs nothing per request.
 */
import postsData from '@/data/posts.json';
import cardMeta from '@/data/blogCardMeta.json';
import episodes from '@/data/podcast.json';
import { HUB_HTML } from '@/app/free-resource-hub/hubContent';
import { REDIRECTED_BLOG_SLUGS } from '@/lib/blogArchive';

export type Rec = { kind: 'Podcast' | 'Article' | 'Free resource'; title: string; href: string; image: string; external?: boolean };

type P = { slug: string; title: string; tags: string[]; categories: string[]; featuredImage: string; date: string };
type Ep = { id: string; title: string; url: string; image: string; summary?: string; date: string };
const META = cardMeta as Record<string, { short: string; topic: string; audience: string }>;

// Slugs that 301 elsewhere (next.config.ts) never appear as a recommendation.
const EXTRA_REDIRECTS = new Set(['the-hidden-problem-with-overcrowded-soccer-practices-2', 'the-idiot-parents-guide-to-training-your-own-child']);

const STOP = new Set(('a an and are as at be but by can do does for from get got has have how i if in into is it its just like make more most my no not of on or our out so than that the their them then there these they this to too up us was we what when where which who why will with you your yours about after all also any because been before being both each even every few here his her him me much must off once only other over own same she should some such through under until very while would could than via vs ' +
  'soccer youth kids kid child children player players parent parents guide tips complete best top ways things know need really ' +
  'anytime training train episode podcast inside scoop part new one two three 10 5').split(/\s+/));

export function decode(s: string): string {
  return s.replace(/&#8217;|&rsquo;/g, '’').replace(/&#8216;|&lsquo;/g, '‘').replace(/&#8220;|&ldquo;/g, '“')
    .replace(/&#8221;|&rdquo;/g, '”').replace(/&#8211;|&ndash;/g, '–').replace(/&#8212;|&mdash;/g, '—')
    .replace(/&#038;|&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;|&#39;/g, "'").replace(/&nbsp;/g, ' ');
}

const stem = (w: string) => w.replace(/(ing|ers|er|es|s)$/, '');
function words(text: string): Set<string> {
  const out = new Set<string>();
  for (const w of decode(text).toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/[\s-]+/)) {
    if (w.length > 2 && !STOP.has(w)) out.add(stem(w));
  }
  return out;
}
const overlap = (a: Set<string>, b: Set<string>) => { let n = 0; for (const w of a) if (b.has(w)) n++; return n; };

// Blog slugs that redirect away in next.config.ts.
const posts = (postsData as P[]).filter((p) => !REDIRECTED_BLOG_SLUGS.has(p.slug) && !EXTRA_REDIRECTS.has(p.slug) && p.featuredImage);
const postBag = new Map(posts.map((p) => [p.slug, {
  title: words(`${p.title} ${META[p.slug]?.short ?? ''}`),
  tags: words(p.tags.join(' ')),
}]));

// Podcast artwork shared by many episodes is the show logo, not episode art; prefer real episode art.
const epList = (episodes as Ep[]).filter((e) => e.url && e.image);
const artCount = new Map<string, number>();
for (const e of epList) artCount.set(e.image, (artCount.get(e.image) ?? 0) + 1);
const epImage = (img: string) => (img.startsWith('assets/podcast/') ? '/ast-pod/podcast/' + img.slice('assets/podcast/'.length) : img);
const epBag = new Map(epList.map((e) => [e.id, { title: words(e.title), summary: words(e.summary ?? '') }]));

// Free resource cards, parsed once from the hub's own markup.
type Res = { id: string; title: string; href: string; image: string; audience: string; tags: Set<string>; titleWords: Set<string> };
const resources: Res[] = [...HUB_HTML.matchAll(/<article class="resource" data-id="([^"]+)" data-audience="([^"]*)" data-tags="([^"]*)">([\s\S]*?)<\/article>/g)]
  .map(([, id, audience, tags, body]) => {
    const href = body.match(/<a class="item" href="([^"]+)"/)?.[1] ?? '';
    const image = body.match(/<img class="thumb" src="([^"]+)"/)?.[1] ?? '';
    const title = decode(body.match(/<h3[^>]*>([\s\S]*?)<\/h3>/)?.[1].replace(/<[^>]+>/g, '').trim() ?? '');
    return { id, title, href, image, audience, tags: words(tags), titleWords: words(title) };
  })
  .filter((r) => r.href && r.image && r.title && !/facebook\.com/.test(r.href));

const AUD: Record<string, string> = { P: 'players', F: 'parents', C: 'coaches' };

export function recommendationsFor(slug: string): Rec[] {
  const me = (postsData as P[]).find((p) => p.slug === slug);
  if (!me) return [];
  const meta = META[slug];
  const myTitle = words(`${me.title} ${meta?.short ?? ''}`);
  const myTags = words(me.tags.join(' '));
  const myAll = new Set([...myTitle, ...myTags, ...words(me.categories.join(' '))]);
  const audiences = (meta?.audience ?? 'PFC').split('').map((c) => AUD[c]).filter(Boolean);

  // Two articles: title words count most, then tags, then same topic and audience.
  const usedImages = new Set<string>([me.featuredImage]);
  const scored = posts.filter((p) => p.slug !== slug).map((p) => {
    const b = postBag.get(p.slug)!;
    const m = META[p.slug];
    let s = overlap(myTitle, b.title) * 3 + overlap(myTitle, b.tags) + overlap(myTags, b.title) + overlap(myTags, b.tags) * 0.5;
    if (meta && m && m.topic && m.topic === meta.topic) s += 2;
    if (meta && m && [...m.audience].some((c) => meta.audience.includes(c))) s += 0.5;
    if (p.categories.some((c) => me.categories.includes(c) && c !== 'Blog' && c !== 'Uncategorized')) s += 1;
    return { p, s: s + new Date(p.date).getTime() / 1e14 }; // newer wins a tie
  }).sort((a, b) => b.s - a.s);
  const articles: Rec[] = [];
  for (const { p } of scored) {
    if (articles.length === 2) break;
    if (usedImages.has(p.featuredImage)) continue; // two cards never share a picture
    usedImages.add(p.featuredImage);
    articles.push({ kind: 'Article', title: META[p.slug]?.short || decode(p.title), href: `/blog/${p.slug}`, image: p.featuredImage });
  }

  // One episode: topic match on title and summary, real episode art preferred.
  // A podcast recap never recommends its own episode (very close title match).
  const epScored = epList.map((e) => {
    const b = epBag.get(e.id)!;
    const same = overlap(myTitle, b.title);
    const isSource = myTitle.size > 0 && same >= Math.max(3, Math.ceil(b.title.size * 0.7));
    let s = same * 3 + overlap(myAll, b.summary) + overlap(myTags, b.title);
    if ((artCount.get(e.image) ?? 0) > 2) s -= 2.5;
    return { e, s: isSource ? -99 : s + new Date(e.date).getTime() / 1e14 };
  }).sort((a, b) => b.s - a.s);
  const ep = epScored[0]?.e;
  const podcast: Rec[] = ep ? [{ kind: 'Podcast', title: decode(ep.title), href: ep.url, image: epImage(ep.image), external: true }] : [];

  // One free resource: tag match, then audience.
  const res = resources.map((r) => {
    let s = overlap(myAll, r.tags) + overlap(myTitle, r.titleWords) * 2;
    if (audiences.some((a) => r.audience.includes(a))) s += 0.5;
    return { r, s };
  }).sort((a, b) => b.s - a.s)[0]?.r;
  const resource: Rec[] = res ? [{ kind: 'Free resource', title: res.title, href: res.href, image: res.image }] : [];

  return [...podcast, ...articles, ...resource];
}
