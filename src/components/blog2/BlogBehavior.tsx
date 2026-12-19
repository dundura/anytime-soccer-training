'use client';
import { useEffect } from 'react';
import type { BlogCard } from './blogIndex';

// Full-archive search, audience/topic filters, sort and saved articles.
// Ported from the design's blog.js. Saved IDs use their own key, so the resource hub bookmarks are untouched.
const KEY = 'ast.blogBookmarks.v2';
const BATCH = 12;
const MARK = '<svg class="icon mark" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1Z"/></svg>';
const esc = (s: string) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function cardHtml(a: BlogCard) {
  return `<article class="post compact"><a href="${esc(a.href)}" class="article-link"><img width="330" height="330" src="${esc(a.image)}" alt="" loading="lazy" decoding="async"><div class="copy">${a.topic ? `<span class="tag">${esc(a.topic)}</span>` : ''}<h3>${esc(a.short)}</h3><div class="meta">${a.iso ? `<time datetime="${a.iso}">${esc(a.date)}</time>` : ''}<span>${a.minutes} min read</span></div></div></a><button type="button" class="save" data-id="${esc(a.id)}" aria-label="Save ${esc(a.short)}" aria-pressed="false">${MARK}</button></article>`;
}

function normalize(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[’']/g, '').replace(/(\d),(?=\d)/g, '$1')
    .replace(/\b(?:under|u)\s*[-‑]?\s*(\d{1,2})\b/g, 'age $1')
    .replace(/\b(\d{1,2})[\s‑-]*years?[\s‑-]*olds?\b/g, 'age $1')
    .replace(/\bages\b/g, 'age').replace(/\b(?:kid|kids|children)\b/g, 'child')
    .replace(/\b(coach|pass|match)es\b/g, '$1')
    .replace(/\b(drill|parent|player|club|tip|skill|team|game|minute|session|video|workout)s\b/g, '$1')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}
function ageBands(value: string) {
  const ages: number[] = [];
  for (const m of value.matchAll(/\b(?:ages?\s+|u\s*)(\d{1,2})\s*(?:[–—‑-]|to)\s*u?(\d{1,2})\b/gi)) {
    for (let i = Number(m[1]); i <= Math.min(21, Number(m[2])); i++) ages.push(i);
  }
  return ages.join(' ');
}

export default function BlogBehavior({ cards }: { cards: BlogCard[] }) {
  useEffect(() => {
    const root = document.querySelector('.ast-blog') as HTMLElement | null;
    if (!root) return;
    const $ = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector(s) as T;
    const all = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(root.querySelectorAll(s)) as T[];
    const query = $<HTMLInputElement>('#query'), sort = $<HTMLSelectElement>('#sort'), topic = $<HTMLSelectElement>('#topic'), saved = $('#saved');
    const results = $('#results'), status = $('#status'), empty = $('#empty'), more = $('#more');
    const filters = all('.filter[data-filter]');
    const validIds = new Set(cards.map((a) => a.id));
    let audience = '', onlySaved = false, limit = BATCH;
    let bookmarks = new Set<string>(), matches: BlogCard[] = [];
    const index = cards.map((a) => { const t = a.short + ' ' + a.title; return { a, text: normalize(t + ' ' + ageBands(t) + ' ' + a.topic + ' ' + a.date) }; });

    const storageUnavailable = () => { const n = $('#notice'); n.textContent = 'This browser blocks storage. Saved articles will only stay in this tab until you reload.'; n.hidden = false; };
    const loadBookmarks = () => {
      try { const d = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(d)) bookmarks = new Set(d.filter((id: string) => validIds.has(id))); }
      catch { storageUnavailable(); }
    };
    const syncButtons = () => {
      $('#num').textContent = String(bookmarks.size);
      saved.setAttribute('aria-pressed', String(onlySaved));
      filters.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === audience)));
      all('.save[data-id]').forEach((b) => {
        const marked = bookmarks.has(b.dataset.id || '');
        b.hidden = false; b.setAttribute('aria-pressed', String(marked));
        b.title = marked ? 'Remove from saved articles' : 'Save on this device';
      });
    };
    // Filter state stays in the page (no URL changes), so nothing new gets indexed.
    const render = () => {
      const active = Boolean(query.value.trim() || audience || onlySaved || topic.value || sort.value !== 'newest');
      $('#base').hidden = active; $('#matches').hidden = !active; $('#clear').hidden = !query.value;
      if (!active) { results.replaceChildren(); status.textContent = 'Showing all articles, newest first.'; syncButtons(); return; }
      const terms = normalize(query.value).split(' ').filter(Boolean);
      matches = index.filter(({ a, text }) => {
        if (onlySaved && !bookmarks.has(a.id)) return false;
        if (audience && !a.audience.includes(audience)) return false;
        if (topic.value && a.topic !== topic.value) return false;
        return terms.every((w) => /^\d+$/.test(w) ? text.split(' ').includes(w) : text.includes(w));
      }).map((x) => x.a);
      if (sort.value === 'oldest') matches.sort((a, b) => a.iso.localeCompare(b.iso));
      if (sort.value === 'shortest') matches.sort((a, b) => a.minutes - b.minutes);
      const n = matches.length;
      $('#result-count').textContent = n + (onlySaved ? ' saved' : '') + (n === 1 ? ' article' : ' articles');
      empty.hidden = n !== 0;
      empty.textContent = onlySaved && !bookmarks.size ? 'Select the bookmark on an article to save it here.' : 'No articles match. Try a different search or clear the filters.';
      results.innerHTML = matches.slice(0, limit).map(cardHtml).join('');
      more.hidden = n <= limit;
      status.textContent = n ? 'Showing ' + Math.min(n, limit) + ' of ' + $('#result-count').textContent : empty.textContent;
      syncButtons();
    };
    const change = () => { limit = BATCH; render(); };
    const browse = () => $('#browse').scrollIntoView({ block: 'start' });

    $<HTMLFormElement>('#search').onsubmit = (e) => { e.preventDefault(); query.blur(); browse(); };
    query.oninput = () => change();
    $('#clear').onclick = () => { query.value = ''; change(); query.focus(); };
    topic.onchange = sort.onchange = () => change();
    filters.forEach((b) => { b.onclick = () => { audience = b.dataset.filter || ''; if (!audience) onlySaved = false; change(); }; });
    saved.onclick = () => { onlySaved = !onlySaved; change(); };
    $('#reset').onclick = () => { topic.value = ''; query.value = ''; audience = ''; sort.value = 'newest'; onlySaved = false; change(); filters[0]?.focus({ preventScroll: true }); browse(); };
    more.onclick = () => {
      const start = results.children.length; limit += BATCH;
      results.insertAdjacentHTML('beforeend', matches.slice(start, limit).map(cardHtml).join(''));
      more.hidden = limit >= matches.length; syncButtons();
      status.textContent = 'Showing ' + results.children.length + ' of ' + matches.length + ' articles.';
      (results.children[start]?.querySelector('a') as HTMLElement | null)?.focus({ preventScroll: true });
    };
    const onClick = (e: MouseEvent) => {
      const button = (e.target as HTMLElement).closest('.save[data-id]') as HTMLElement | null;
      if (!button || !root.contains(button)) return;
      e.preventDefault();
      const id = button.dataset.id || '', marked = bookmarks.has(id);
      if (marked) bookmarks.delete(id); else bookmarks.add(id);
      try { localStorage.setItem(KEY, JSON.stringify([...bookmarks])); } catch { storageUnavailable(); }
      if (onlySaved && marked) render(); else syncButtons();
      status.textContent = marked ? 'Article removed from saved.' : 'Article saved.';
    };
    document.addEventListener('click', onClick);
    root.classList.add('js');
    loadBookmarks(); render();
    return () => document.removeEventListener('click', onClick);
  }, [cards]);
  return null;
}
