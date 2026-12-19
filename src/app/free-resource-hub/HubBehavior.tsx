'use client';
import { useEffect } from 'react';

// Search, audience filters and saved bookmarks for the resource hub.
// Ported from the design's hub.js (minus its own header menu: the site header is used instead).
export default function HubBehavior() {
  useEffect(() => {
    const root = document.querySelector('.ast-hub');
    if (!root) return;
    const $ = <T extends Element = HTMLElement>(s: string) => root.querySelector(s) as T;
    const all = <T extends Element = HTMLElement>(s: string) => Array.from(root.querySelectorAll(s)) as T[];
    const query = $<HTMLInputElement>('#query'), saved = $('#saved');
    const storageKey = 'ast.resourceBookmarks.v1';
    const normalize = (v: string) => v.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    const cards = all('.resource').map(el => ({
      el, id: el.dataset.id || '', audience: (el.dataset.audience || '').split(' '),
      button: el.querySelector('.save') as HTMLButtonElement, section: el.closest('section')?.id || '', name: el.querySelector('h3')?.textContent || '',
      text: normalize([el.textContent, el.dataset.tags, el.dataset.audience, (el.dataset.id || '').slice(3), 'free soccer'].join(' ')),
    }));
    let audience = 'all', type = 'all', savedOnly = false, bookmarks = new Set<string>();
    try {
      const ids = JSON.parse(localStorage.getItem(storageKey) || '[]');
      if (Array.isArray(ids)) bookmarks = new Set(ids.filter((id: string) => cards.some(c => c.id === id)));
    } catch { /* bookmarks still work in memory */ }

    function render(message?: string) {
      const words = normalize(query.value).split(' ').filter(Boolean);
      let count = 0;
      for (const { el, id, text, button, section, audience: roles } of cards) {
        const marked = bookmarks.has(id);
        button.setAttribute('aria-pressed', String(marked));
        button.title = marked ? 'Remove from saved' : 'Save on this device';
        el.hidden = (savedOnly && !marked) || (audience !== 'all' && !roles.includes(audience)) || (type !== 'all' && section !== type) || !words.every(w => text.includes(w));
        if (!el.hidden) count++;
      }
      for (const s of all('.collection')) s.hidden = !s.querySelector('.resource:not([hidden])');
      const ts = $('#typeSelect') as HTMLSelectElement | null; if (ts) { ts.value = type; ts.classList.toggle('on', type !== 'all'); }
      for (const b of all('.filter')) b.setAttribute('aria-pressed', String(b.dataset.filter === audience));
      saved.setAttribute('aria-pressed', String(savedOnly));
      $('#num').textContent = String(bookmarks.size);
      $('#clear').hidden = !query.value;
      $('.result').hidden = !query.value && !savedOnly && audience === 'all' && type === 'all';
      const label = count + (savedOnly ? ' saved' : '') + (count === 1 ? ' resource' : ' resources');
      $('#count').textContent = label;
      $('#announce').textContent = message || label;
      $('#empty').hidden = !!count;
      const noSaves = savedOnly && !bookmarks.size;
      $('#empty h2').textContent = noSaves ? 'No saved resources yet' : 'No matching resources';
      $('#empty p').textContent = noSaves ? 'Select the bookmark on any resource to save it on this device.' : 'Try “drills” or “guest player”, or clear your filters.';
    }
    function reset() { query.value = ''; audience = 'all'; type = 'all'; savedOnly = false; render(); }

    for (const { button, id, name, el } of cards) {
      button.onclick = () => {
        const marked = bookmarks.has(id);
        if (marked) bookmarks.delete(id); else bookmarks.add(id);
        let message = name + (marked ? ' removed from saved.' : ' saved on this device.');
        try { localStorage.setItem(storageKey, JSON.stringify([...bookmarks])); }
        catch { if (!marked) message = name + ' saved for this visit only.'; }
        render(message);
        if (el.hidden) saved.focus();
      };
    }
    query.oninput = () => render();
    $<HTMLFormElement>('#search').onsubmit = e => { e.preventDefault(); render(); $('#library').focus(); $('#library').scrollIntoView(); };
    $('#clear').onclick = () => { query.value = ''; render(); query.focus(); };
    $('#reset').onclick = () => { reset(); $('.filter').focus(); };
    for (const b of all('.filter')) b.onclick = () => { audience = b.dataset.filter || 'all'; if (audience === 'all') savedOnly = false; render(); };
    { const ts = $('#typeSelect') as HTMLSelectElement | null; if (ts) ts.onchange = () => { type = ts.value || 'all'; render(); }; }
    saved.onclick = () => { savedOnly = !savedOnly; render(); };
    all('.save, #search, .toolbar').forEach(el => { el.hidden = false; });
    root.classList.add('js');
    render();
  }, []);
  return null;
}
