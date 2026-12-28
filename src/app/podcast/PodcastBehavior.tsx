'use client';
import { useEffect } from 'react';
import { row, clock, title, svg, esc, type PodEpisode } from './podUI';

// Playback, seek, speed, search, tabs and local bookmarks for /podcast.
// Ported from the design package's player.js. The server renders the page; this only enhances it.
export default function PodcastBehavior() {
  useEffect(() => {
    const root = document.querySelector('.ast-pod');
    const dataNode = document.getElementById('episode-data');
    if (!root || !dataNode) return;
    const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
    const all = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll(s)) as T[];
    const { episodes, themes } = JSON.parse(dataNode.textContent || '{}') as { episodes: PodEpisode[]; themes: { slug: string; name: string; ids: number[] }[] };
    if (!episodes?.length) return;

    const audio = $<HTMLAudioElement>('#pod-audio'), query = $<HTMLInputElement>('#pod-search'), rows = $('#pod-rows'),
      more = $<HTMLAnchorElement>('#pod-more'), count = $('#match-count'), empty = $('#pod-empty'),
      themeGrid = $('#pod-themes'), themeHead = $('#pod-theme-head');
    const dock = $('#pod-dock'), mainPlay = $('.head-player .pod-play'), dockPlay = $<HTMLAnchorElement>('#dock-play'),
      scrub = $<HTMLInputElement>('#dock-scrub'), wave = $<HTMLInputElement>('#featured-scrub');
    const key = 'ast.podcast.saved.v1';
    let current = -1, rate = 1, view = 'recent', theme = '', sort = 'new', limit = 6, seenHero = true, showPlayer = false, hasError = false, loading = false;
    let saved = new Set<string>();
    try {
      const ids = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(ids)) saved = new Set(ids.filter((id: unknown) => typeof id === 'string'));
    } catch { /* bookmarks still work in memory */ }
    const catalog = episodes.map((_, i) => i);
    const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ'’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    const library = episodes.map(e => normalize(e.title + ' ' + e.summary + ' ' + e.date));
    const speedList = [1, 1.25, 1.5, 1.75, 2, 0.75];
    const remembered = new Map<number, number>();
    let waitingSeek: number | null = null;
    const match = (s: string, words: string[]) => words.every(w => s.includes(w));

    function latestSave() {
      const button = $('.latest-save'), on = saved.has(episodes[0].id);
      button.setAttribute('aria-pressed', String(on));
      button.title = (on ? 'Unsave' : 'Save') + ' latest episode';
      button.setAttribute('aria-label', button.title);
    }
    // Episodes are listed newest first, so the index is the date order.
    const sorters: Record<string, (a: number, b: number) => number> = {
      new: (a, b) => a - b,
      old: (a, b) => b - a,
      short: (a, b) => episodes[a].duration - episodes[b].duration || a - b,
      long: (a, b) => episodes[b].duration - episodes[a].duration || a - b,
    };
    function draw() {
      latestSave();
      const words = normalize(query.value).split(' ').filter(Boolean);
      const searching = !!words.length;
      const open = view === 'themes' ? themes.find(t => t.slug === theme) : undefined;
      const grid = view === 'themes' && !open;
      let ids = open ? [...open.ids].sort(sorters[sort]) : view === 'saved' ? catalog.filter(i => saved.has(episodes[i].id)) : searching ? catalog : catalog.slice(1);
      if (searching) ids = ids.filter(i => match(library[i], words));
      let total = ids.length;
      if (grid) {
        total = 0;
        all('.pod-theme').forEach(el => { el.hidden = !match(normalize(el.textContent || ''), words); if (!el.hidden) total++; });
      }
      themeGrid.hidden = !grid; rows.hidden = grid; themeHead.hidden = !open;
      if (open) $('#pod-theme-head h3').textContent = open.name;
      rows.innerHTML = grid ? '' : ids.slice(0, limit).map(i => row(episodes[i], i, saved.has(episodes[i].id))).join('');
      $('#reset-search').hidden = !query.value;
      $('#pod-results-label').textContent = $('[data-view][aria-pressed=true]').textContent;
      more.hidden = grid || limit >= total;
      count.hidden = !searching || !total;
      count.textContent = total + ' ' + (grid ? 'theme' : 'episode') + (total === 1 ? '' : 's') + ' found';
      empty.hidden = !!total;
      $('#pod-empty p').textContent = searching ? 'No matches here. Try another name or topic.' : 'Use the bookmark beside an episode to save it on this device.';
      query.placeholder = view === 'saved' ? 'Search saved' : grid ? 'Search themes' : open ? 'Search this theme' : 'Search episodes';
      syncButtons();
    }
    function changeView(name: string) {
      view = name; theme = ''; limit = 6; query.value = '';
      if (location.hash.startsWith('#theme-')) history.replaceState(null, '', location.pathname + location.search);
      all('[data-view]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.view === view)));
      draw();
    }
    function openTheme(slug: string) {
      changeView('themes'); theme = slug; draw();
      history.replaceState(null, '', slug ? '#theme-' + slug : location.pathname + location.search);
    }
    function save(button: HTMLElement) {
      const e = episodes[Number(button.dataset.save)], on = !saved.has(e.id);
      if (on) saved.add(e.id); else saved.delete(e.id);
      try { localStorage.setItem(key, JSON.stringify([...saved])); }
      catch { count.hidden = false; count.textContent = 'Saved changes will only last while this page is open.'; }
      latestSave();
      if (button.matches('.latest-save')) { draw(); return; }
      if (view === 'saved' && !on) {
        const list = all('.ep .ep-save'), idx = list.indexOf(button);
        draw();
        const after = all('.ep .ep-save');
        (after[idx] || after[after.length - 1] || $('[data-view="saved"]')).focus({ preventScroll: true });
        return;
      }
      button.setAttribute('aria-pressed', String(on));
      button.setAttribute('aria-label', (on ? 'Unsave ' : 'Save ') + title(e));
      button.title = on ? 'Remove from saved' : 'Save episode';
    }
    function syncDock() {
      dock.hidden = !showPlayer || (current === 0 && seenHero);
      $('#featured-error').hidden = !(hasError && current === 0);
      $('#media-alert').hidden = !hasError;
    }
    function syncButtons() {
      const running = !audio.paused && !hasError;
      for (const el of all('[data-play]')) {
        const i = Number(el.dataset.play), active = current === i && running;
        const isRow = el.classList.contains('ep-target');
        const node = isRow ? (el.querySelector('.ep-play') as HTMLElement) : el;
        if (isRow) el.closest('.ep')?.classList.toggle('is-playing', active);
        const state = active ? 'pause' : 'play';
        if (node.dataset.glyph !== state) {
          node.innerHTML = svg(state, isRow ? 22 : el === mainPlay ? 32 : 25);
          node.dataset.glyph = state;
        }
        el.classList.toggle('buff', loading && i === current);
        const label = (active ? 'Pause ' : 'Play ') + (el === mainPlay ? 'latest episode' : title(episodes[i]));
        el.setAttribute('aria-label', label); el.title = label;
      }
      syncDock();
    }
    function update() {
      if (current < 0) return;
      const d = Number.isFinite(audio.duration) && audio.duration > 0 ? Math.floor(audio.duration) : episodes[current].duration;
      const n = Math.floor(waitingSeek ?? audio.currentTime);
      const label = clock(n) + ' of ' + clock(d);
      scrub.max = String(d); scrub.value = String(n); scrub.setAttribute('aria-valuetext', label);
      $('#elapsed').textContent = clock(n); $('#total').textContent = clock(d);
      if (current === 0) {
        wave.max = String(d); wave.value = String(n); wave.setAttribute('aria-valuetext', label);
        $('.wave-box').style.setProperty('--played', Math.min((n / Math.max(1, d)) * 100, 100) + '%');
        $('#featured-duration').textContent = clock(Math.max(0, d - n));
      }
    }
    function failed() {
      if (current < 0) return;
      hasError = true; loading = false;
      for (const p of [$('#featured-error'), $('#media-alert')]) {
        p.innerHTML = 'Audio unavailable here. <a target="_blank" rel="noopener" href="' + esc(episodes[current].url) + '">Listen on Spotify ↗</a>';
      }
      syncButtons();
    }
    function prepare(i: number) {
      if (current >= 0 && !hasError) remembered.set(current, audio.ended ? 0 : audio.currentTime);
      audio.pause();
      current = i; hasError = false;
      const e = episodes[i];
      audio.src = e.audio;
      audio.playbackRate = rate;
      waitingSeek = remembered.get(i) || null;
      $<HTMLAnchorElement>('#external-listen').href = e.url;
      $('.dock-meta strong').textContent = title(e);
      dockPlay.href = e.url; dockPlay.dataset.play = String(i); update();
    }
    function play(i: number) {
      if (i === current && !audio.paused && !hasError) { audio.pause(); return; }
      if (current !== i || hasError) prepare(i);
      showPlayer = true; loading = true;
      audio.playbackRate = rate;
      audio.play().catch(err => { if (i === current && err?.name !== 'AbortError') failed(); });
      syncButtons();
    }
    function seek(node: HTMLInputElement, i: number) {
      const n = Number(node.value);
      if (current !== i || hasError) prepare(i);
      if (audio.readyState >= 1) audio.currentTime = n;
      else waitingSeek = n;
      update();
    }

    const off: (() => void)[] = [];
    const on = (el: EventTarget, ev: string, fn: EventListenerOrEventListenerObject, opt?: boolean) => {
      el.addEventListener(ev, fn, opt); off.push(() => el.removeEventListener(ev, fn, opt));
    };

    all('[data-view]').forEach(el => on(el, 'click', () => changeView(el.dataset.view || 'recent')));
    all('.pod-theme').forEach(el => on(el, 'click', () => {
      openTheme(el.dataset.theme || '');
      $('#theme-back').focus({ preventScroll: true });
      $('.pod-library').scrollIntoView({ block: 'start' });
    }));
    on($('#theme-back'), 'click', () => {
      const from = theme; openTheme('');
      all('.pod-theme').find(el => el.dataset.theme === from)?.focus();
    });
    on($('#theme-sort'), 'change', () => { sort = $<HTMLSelectElement>('#theme-sort').value; limit = 6; draw(); });
    on(query, 'input', () => { limit = 6; draw(); });
    on($('#reset-search'), 'click', () => { query.value = ''; limit = 6; draw(); query.focus(); });
    on($('#pod-empty button'), 'click', () => { changeView('recent'); query.focus(); });
    on(more, 'click', e => {
      e.preventDefault(); const before = limit;
      limit += 10; draw();
      const shown = rows.children[before] as HTMLElement | undefined;
      if (shown) { (shown.querySelector('a') as HTMLElement).focus({ preventScroll: true }); shown.scrollIntoView({ block: 'nearest' }); }
    });
    on(rows, 'error', e => {
      const t = e.target as HTMLImageElement;
      if (t.matches?.('img.ep-image') && !t.dataset.fallback) { t.dataset.fallback = 'true'; t.src = $<HTMLImageElement>('#show-name img').src; }
    }, true);
    on(audio, 'loadedmetadata', () => {
      if (waitingSeek !== null) { audio.currentTime = waitingSeek; waitingSeek = null; }
      update();
    });
    on(audio, 'timeupdate', update);
    on(audio, 'error', () => { if (audio.getAttribute('src')) failed(); });
    for (const ev of ['playing', 'pause', 'ended', 'waiting']) on(audio, ev, () => {
      loading = ev === 'waiting' && !audio.paused;
      if (ev === 'ended') { audio.currentTime = 0; update(); }
      syncButtons();
    });
    on(wave, 'input', () => seek(wave, 0));
    on(scrub, 'input', () => seek(scrub, current));
    all('[data-rate]').forEach(el => on(el, 'click', () => {
      rate = speedList[(speedList.indexOf(rate) + 1) % speedList.length];
      audio.playbackRate = rate;
      all('[data-rate]').forEach(node => { node.textContent = rate + '×'; node.setAttribute('aria-label', 'Playback speed, ' + rate + ' times'); });
    }));
    on($('#close-dock'), 'click', () => {
      showPlayer = false; audio.pause(); syncDock();
      ((rows.querySelector('[data-play="' + current + '"]') as HTMLElement) || mainPlay).focus({ preventScroll: true });
    });
    let observer: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => { seenHero = entry.isIntersecting; syncDock(); }, { threshold: 0.4 });
      observer.observe($('#headline-player'));
    }
    on(root, 'click', ev => {
      const e = ev as MouseEvent;
      if (e.ctrlKey || e.shiftKey || e.altKey || e.metaKey || e.button !== 0) return;
      const b = (e.target as Element).closest<HTMLElement>('[data-save],[data-play]'); if (!b) return;
      if (b.hasAttribute('data-save')) save(b);
      else { e.preventDefault(); play(Number(b.dataset.play)); }
    });

    const linked = location.hash.replace(/^#theme-/, '');
    if (location.hash.startsWith('#theme-') && themes.some(t => t.slug === linked)) {
      openTheme(linked); $('.pod-library').scrollIntoView({ block: 'start' });
    } else draw();
    return () => {
      off.forEach(fn => fn());
      observer?.disconnect();
      audio.pause();
    };
  }, []);
  return null;
}
