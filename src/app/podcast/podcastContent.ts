// Markup for the redesigned /podcast page, ported from the design package's podcast.mjs.
// Rendered on the server from src/data/podcast.json (+ newer feed items), so every
// episode link works without JavaScript. PodcastBehavior adds playback, search and saving.
import wave from '@/data/podcast-wave.json';
import copy from '@/data/podcast-copy.json';
import { esc as safe, svg, date, clock, row, type PodEpisode } from './podUI';

export const PAGE_URL = 'https://www.anytime-soccer.com/podcast';
const APPLE = 'https://podcasts.apple.com/us/podcast/the-inside-scoop-with-anytime-soccer-training/id1518478885';
const SPOTIFY = 'https://open.spotify.com/show/1NADYi7Hd7kIJQD08Z9Mx6';
const YOUTUBE = 'https://www.youtube.com/@AnytimeSoccerTraining';
const IMG = '/ast-pod/podcast/';

// Six editorial picks (episode GUIDs), from the design.
const PICKS = [
  '48606a53-7ae5-43ac-a085-df574393719d',
  'a6a00131-7606-4638-81a4-e90b4300f35a',
  'd7151e84-1ced-42e2-8b8b-d6b97daf84ce',
  'd68c7fc0-7bb4-46be-8b8d-8e75d6685c2a',
  '15833e1d-567f-443f-8f6d-fd5622faa332',
  '0123cb4c-056e-446e-a765-bbea0341400b',
];

// Same three videos as the previous page. Titles shortened from the YouTube titles.
const VIDEOS: [string, string, string][] = [
  ['gGYWD_uzlZE', 'A FIFA agent’s advice for families hoping to go pro', '43:49'],
  ['ZkkJqZscFso', 'How practice rewires your brain', '1:24'],
  ['l5IWHHn62U0', 'Why is youth soccer so expensive? With Coach Rory', '7:51'],
];

const RELATED = [
  { short: 'The one thing I’d tell every soccer parent', url: '/blog/the-one-thing-10-to-20-minutes-a-day', image: IMG + 'related-0.webp' },
  { short: 'Ball mastery for kids in 10 minutes', url: '/blog/10-minute-ball-mastery-workout', image: IMG + 'related-1.webp' },
  { short: 'Why the best practice starts before team training', url: '/blog/soccer-training-starts-at-home-best-practice-happens-before-practice', image: IMG + 'related-2.webp' },
];

// New titles, summaries, art and article links per episode GUID (Neil, 2026-12-28). They win over the
// snapshot and the feed, so the page can be refreshed without waiting for Spotify.
const COPY: Record<string, { title?: string; summary?: string; image?: string; article?: string }> = copy;

/** Map the design's relative asset paths to the deployed ones, then apply the new copy. */
export function prepareEpisodes<T extends PodEpisode>(list: T[]): PodEpisode[] {
  return list.map((e) => ({
    id: e.id, title: e.title, date: e.date, duration: e.duration, url: e.url, audio: e.audio, summary: e.summary,
    image: e.image.startsWith('assets/podcast/') ? IMG + e.image.slice('assets/podcast/'.length) : e.image,
    ...COPY[e.id],
  }));
}

const platforms = `<div class="pod-platforms">
<a href="${SPOTIFY}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1ed760"/><g stroke="#031c30" fill="none" stroke-linecap="round"><path stroke-width="2.1" d="M5 8.6q7.9-2.35 14 1.3"/><path stroke-width="1.8" d="M5.9 12.3q6.4-2.1 12 1.2"/><path stroke-width="1.55" d="M6.6 15.8q5.4-1.6 10 1"/></g></svg>Spotify</a>
<a href="${APPLE}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="purple" x2="0" y2="1"><stop stop-color="#ed8dfc"/><stop offset="1" stop-color="#9329ec"/></linearGradient></defs><rect x=".3" y=".3" width="23.4" height="23.4" rx="6" fill="url(#purple)"/><circle cx="12" cy="10.7" r="2.1" fill="white"/><path fill="white" d="M9.8 15.1c0-2 4.4-2 4.4 0l-.6 4.65c-.27 1.67-2.93 1.67-3.2 0Z"/><path fill="none" stroke="white" stroke-width="1.35" stroke-linecap="round" d="M8.1 18.1a7.8 7.8 0 1 1 7.8 0M8.3 14.8a5.2 5.2 0 1 1 7.4 0"/></svg>Apple Podcasts</a>
<a href="${YOUTUBE}" target="_blank" rel="noopener"><svg viewBox="0 0 30 24" aria-hidden="true"><rect x="0" y="2" width="30" height="20" rx="5.5" fill="#ff182b"/><path d="M12 7.5 20 12l-8 4.5Z" fill="white"/></svg>YouTube</a></div>`;

const searchIcon = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" class="icon search" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><circle cx="10.6" cy="10.6" r="7.3"/><path d="m16 16 5 5"/></svg>';
const xIcon = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" class="icon x" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="m6 6 12 12M6 18 18 6"/></svg>';

function drawWave(featured: PodEpisode) {
  if (featured.id !== wave.id) return '<span class="pod-line"></span>';
  return '<svg viewBox="0 0 576 48" preserveAspectRatio="none" aria-hidden="true">' +
    wave.heights.map((h, i) => `<rect x="${i * 4}" y="${24 - h / 2}" width="2.6" height="${h}" rx="1.3" fill="currentColor"/>`).join('') + '</svg>';
}

/** Hero, episode library and sidebar (everything above the guest form). */
export function renderTop(episodes: PodEpisode[]) {
  const featured = episodes[0];
  const tabs = [['recent', 'Episodes', 'audio'], ['picks', 'Top picks', 'top'], ['videos', 'Videos', 'video'], ['saved', 'Saved', 'heart']];
  const clips = VIDEOS.map(([id, t, length]) => `<a class="film" href="https://www.youtube.com/watch?v=${id}" data-clip="${id}"><div><img src="${IMG}${id}.webp" width="700" height="394" alt="" loading="lazy"><span>${length}</span></div><h3>${svg('play', 18)}${t}</h3></a>`).join('');
  const reads = RELATED.map((a) => `<a class="pod-read" href="${safe(a.url)}"><img alt="" loading="lazy" src="${a.image}" width="440" height="248"><span>${safe(a.short)}</span></a>`).join('');
  const detail = featured.id === wave.id
    ? 'What do you tell your daughter when she asks why other teams hate your club? Juan Martinez shares his answer with Neil Crawford.'
    : featured.summary;
  return `<section class="pod-hero" aria-labelledby="show-name">
  <div class="wrap pod-hero-inner">
   <h1 id="show-name"><span class="sr">The Inside Scoop Podcast with Neil Crawford</span><img src="${IMG}show.webp" alt="" fetchpriority="high" width="920" height="920"></h1>
   <div class="pod-latest">
    <div class="pod-eyebrow">${svg('audio', 23)} Latest episode <span></span><time datetime="${safe(featured.date)}">${date(featured.date)}</time><button type="button" class="ep-save latest-save" aria-label="Save latest episode" title="Save latest episode" data-save="0" aria-pressed="false">${svg('heart', 23)}</button></div>
    <h2>${safe(featured.title)}</h2>
    ${detail ? `<p>${safe(detail)}</p>` : ''}
    <div class="head-player" id="headline-player">
     <a class="pod-play" href="${safe(featured.url)}" data-play="0" aria-label="Play latest episode">${svg('play', 32)}</a>
     <div class="wave-block"><div class="wave-box"><div class="wave-base">${drawWave(featured)}</div><div class="wave-color">${drawWave(featured)}</div><input type="range" id="featured-scrub" min="0" max="${featured.duration}" value="0" step="1" aria-label="Seek in latest episode"></div></div>
     <span id="featured-duration">${clock(featured.duration)}</span>
     <button type="button" data-rate aria-label="Playback speed, 1 times">1×</button>
    </div>
    <p class="pod-alert" id="featured-error" role="status" hidden></p>
    ${featured.article ? `<a class="ep-read latest-read" href="${safe(featured.article)}">Read the article ${svg('arrow', 16)}</a>` : ''}
    ${platforms}
   </div>
  </div>
 </section>
 <div class="wrap pod-grid" id="listen">
  <section class="pod-library" aria-label="Episode library">
   <div class="pod-bar">
    <div class="pod-tabs" role="group" aria-label="Browse episodes">${tabs.map(([k, n, g], i) => `<button type="button" data-view="${k}" aria-pressed="${!i}" aria-controls="pod-shelf">${svg(g)}${n}</button>`).join('')}</div>
    <div role="search" class="pod-find">${searchIcon}<input aria-label="Search episodes by guest or topic" id="pod-search" placeholder="Search episodes" type="search" maxlength="140"><button id="reset-search" type="button" aria-label="Clear search" hidden>${xIcon}</button></div>
   </div>
   <div id="pod-shelf">
    <h2 class="sr" id="pod-results-label">Recent episodes</h2>
    <div id="match-count" role="status" hidden></div>
    <div id="pod-rows">${episodes.slice(1, 7).map((entry, i) => row(entry, i + 1)).join('')}</div>
    <div id="pod-films" hidden>${clips}</div>
    <div id="pod-empty" hidden><p></p><button type="button">Browse episodes</button></div>
    <a id="pod-more" href="${SPOTIFY}">Show more episodes ${svg('down', 17)}</a>
   </div>
  </section>
  <aside class="pod-side">
   <section class="pod-host" id="host">
    <img src="${IMG}neil.webp" alt="Neil Crawford with his two sons and his soccer coaching board" width="870" height="1016" loading="lazy">
    <div><p class="pod-label">Meet the host</p>
    <h2>Neil Crawford</h2>
    <p>I didn’t grow up playing soccer. I was a dad with two boys, a ball and a lot of questions.</p>
    <p>Each week I ask parents, coaches and players around the world what’s working for them.</p>
    <a class="join" href="#be-a-guest">Be a guest ${svg('arrow')}</a>
    <a class="pod-topic" href="mailto:neil@anytime-soccer.com?subject=The%20Inside%20Scoop%20%E2%80%94%20Topic%20suggestion">Suggest a topic</a>
    </div>
   </section>
   <section class="pod-related"><h2>From the blog</h2>${reads}<a href="/blog" class="pod-blog-link">All articles ${svg('arrow', 17)}</a></section>
  </aside>
 </div>`;
}

/** Free-plan band, video dialog, audio element, sticky player and episode data. */
export function renderBottom(episodes: PodEpisode[]) {
  const featured = episodes[0];
  const data = JSON.stringify({ episodes, picks: PICKS }).replaceAll('<', '\\u003c');
  return `<section class="pod-free"><div class="wrap"><div><h2>Ready to try it with your player?</h2><p>Follow along with a free week of soccer training.</p></div><a class="join" href="/free-soccer-drills-for-kids">Get the free training plan ${svg('arrow')}</a></div></section>
 <dialog id="pod-screen" aria-labelledby="video-name"><div><h2 id="video-name">Watch the episode</h2><form method="dialog"><button aria-label="Close video">${svg('close', 24)}</button></form></div><div class="video-frame"></div><a href="${YOUTUBE}" target="_blank" rel="noopener">Watch on YouTube ${svg('out', 17)}</a></dialog>
 <audio id="pod-audio" preload="none"></audio>
 <div id="pod-dock" role="region" aria-label="Episode player" hidden>
  <div class="wrap dock-content">
    <a class="pod-play" id="dock-play" data-play="0" aria-label="Play" href="${safe(featured.url)}">${svg('play', 25)}</a>
    <div class="dock-meta"><strong></strong><a id="external-listen" target="_blank" rel="noopener" href="${safe(featured.url)}">Open episode ${svg('out', 14)}</a></div>
    <div class="dock-range"><span id="elapsed">0:00</span><input id="dock-scrub" min="0" type="range" step="1" value="0" aria-label="Seek in episode"><span id="total"></span></div>
    <button type="button" data-rate aria-label="Playback speed, 1 times">1×</button><button type="button" id="close-dock" aria-label="Close player">${svg('close', 24)}</button>
   </div><div class="wrap" id="media-alert" role="status" hidden></div>
 </div>
 <script type="application/json" id="episode-data">${data}</script>`;
}

/** WebPage + PodcastSeries with the latest seven episodes (the page had no structured data before). */
export function podcastJsonLd(episodes: PodEpisode[], name: string, description: string) {
  const show = {
    '@type': 'PodcastSeries', '@id': PAGE_URL + '#show', name: 'The Inside Scoop Podcast', url: PAGE_URL,
    author: { '@type': 'Person', name: 'Neil Crawford' },
    image: 'https://www.anytime-soccer.com' + IMG + 'show.webp',
    webFeed: 'https://anchor.fm/s/1f9b165c/podcast/rss', inLanguage: 'en-US', sameAs: [APPLE, SPOTIFY],
    episode: episodes.slice(0, 7).map((e) => ({
      '@type': 'PodcastEpisode', name: e.title, url: e.url, datePublished: e.date,
      partOfSeries: { '@id': PAGE_URL + '#show' }, timeRequired: 'PT' + e.duration + 'S',
      associatedMedia: { '@type': 'AudioObject', contentUrl: e.audio },
      ...(e.summary ? { description: e.summary } : {}),
    })),
  };
  const page = {
    '@context': 'https://schema.org', '@type': 'WebPage', name, url: PAGE_URL, description, inLanguage: 'en-US',
    publisher: { '@type': 'Organization', name: 'Anytime Soccer Training' }, mainEntity: show,
  };
  return JSON.stringify(page).replaceAll('<', '\\u003c');
}
