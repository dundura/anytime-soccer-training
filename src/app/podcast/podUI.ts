// Shared markup helpers for /podcast (ported from the design package's views.js).
// Used on the server to render the page and in PodcastBehavior to redraw the episode list.

export interface PodEpisode {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  duration: number; // seconds
  url: string; // Spotify episode page
  audio: string; // original feed enclosure
  image: string;
  summary: string;
  article?: string; // the episode's blog post, e.g. /blog/slug
}

export const esc = (val: unknown) =>
  String(val).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const paths: Record<string, string> = {
  play: '<path fill="currentColor" stroke="none" d="M6.6 4.8a1.2 1.2 0 0 1 1.8-1L21 11a1.16 1.16 0 0 1 0 2L8.4 20.2a1.2 1.2 0 0 1-1.8-1Z"/>',
  pause: '<path stroke-width="5" stroke-linecap="round" d="M8 6v12M16 6v12"/>',
  heart: '<path d="M6 3.5h12v17L12 17l-6 3.5Z"/>',
  video: '<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="m10 9 5 3-5 3Z" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  top: '<path d="m12 3 2.85 5.92L21.5 10l-4.8 4.6 1.15 6.4L12 18l-5.85 3 1.15-6.4L2.5 10l6.65-1.08Z"/>',
  audio: '<path d="M2 10v4m4-7v10m4-14v18m4-15v12m4-10v8m4-6v4"/>',
  themes: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  down: '<path d="m5 9 7 7 7-7"/>',
  out: '<path d="M6 18 18 6m-11 0h11v11"/>',
  close: '<path d="M5 5l14 14M5 19 19 5"/>',
};

export const svg = (k: string, n = 20) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" width="' + n + '" height="' + n +
  '" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + paths[k] + '</svg>';

export const date = (d: string) =>
  new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

export const clock = (n: number) =>
  [...(n >= 3600 ? [Math.floor(n / 3600)] : []), Math.floor((n % 3600) / 60), Math.floor(n % 60)]
    .map((v, i) => (i ? String(v).padStart(2, '0') : String(v)))
    .join(':');

export const mins = (n: number) =>
  n >= 3600
    ? Math.floor(n / 3600) + ' hr ' + (Math.floor((n % 3600) / 60) || '') + (n % 3600 >= 60 ? ' min' : '')
    : Math.max(1, Math.round(n / 60)) + ' min';

export const title = (e: PodEpisode) => e.title.replace(/\s*\|\s*The Inside Scoop$/i, '');

export const row = (e: PodEpisode, i: number, saved = false) => {
  const t = esc(title(e));
  return `<article class="ep" data-track="${i}">
      <a class="ep-target" data-play="${i}" href="${esc(e.url)}" aria-label="Play ${t}">
        <img class="ep-image" src="${esc(e.image)}" loading="lazy" alt="" width="104" height="104">
        <div class="ep-info"><div class="ep-date"><time datetime="${esc(e.date)}">${date(e.date)}</time><i></i>${svg('clock', 15)} ${mins(e.duration)}</div><h3>${t}</h3></div>
        <span class="ep-play">${svg('play', 22)}</span>
      </a>
      <button type="button" class="ep-save" data-save="${i}" aria-pressed="${saved}" aria-label="${saved ? 'Unsave' : 'Save'} ${t}" title="${saved ? 'Remove from saved' : 'Save episode'}">${svg('heart', 24)}</button>
      ${e.article ? `<a class="ep-read" href="${esc(e.article)}" aria-label="Read the article: ${t}">Read the article ${svg('arrow', 15)}</a>` : ''}
    </article>`;
};
