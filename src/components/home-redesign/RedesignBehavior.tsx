'use client';

import { useEffect } from 'react';
import { landingPageWithCampaign, trackLead } from '@/lib/metaPixel';

// Dialogs and the free workout form for the redesigned homepage and /for-coaches
// (ported from the design's navigation.js; the site header/footer replace its menu).
// YouTube loads only after a click and stops when the dialog closes.
// The workout form files the email under the 'ball-mastery-session' sequence,
// which sends the YouTube link right away (same as /how-it-works did).
const API = 'https://api.anytime-soccer.com';
const YT_ID = /^[A-Za-z0-9_-]{11}$/;

export default function RedesignBehavior({ source }: { source: 'homepage' | 'for-coaches' }) {
  useEffect(() => {
    const roots = Array.from(document.querySelectorAll<HTMLElement>('.ast-home'));
    if (!roots.length) return;
    const $ = <T extends Element>(sel: string) => document.querySelector<T>(sel);
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, ev: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(ev, fn as EventListener);
      cleanups.push(() => el.removeEventListener(ev, fn as EventListener));
    };
    const modified = (e: MouseEvent) => e.ctrlKey || e.metaKey || e.shiftKey || e.altKey;

    // Video dialogs: parent review / app walkthrough (#training-video) and coach review (#coach-review).
    const openers = new Map<HTMLDialogElement, HTMLElement | null>();
    for (const root of roots) {
      for (const link of root.querySelectorAll<HTMLAnchorElement>('a.watch')) {
        const target = link.getAttribute('aria-controls');
        const named = target ? document.getElementById(target) : null;
        const dialog = named instanceof HTMLDialogElement ? named : $<HTMLDialogElement>('#training-video');
        if (!dialog || typeof dialog.showModal !== 'function') continue;
        link.setAttribute('aria-haspopup', 'dialog');
        link.setAttribute('aria-controls', dialog.id);
        on(link, 'click', (e) => {
          if (modified(e)) return;
          const mp4 = link.dataset.mp4 || '';
          let id = '';
          if (!mp4) {
            try { id = new URL(link.href).searchParams.get('v') || ''; } catch { return; }
            if (!YT_ID.test(id)) return;
          }
          e.preventDefault();
          openers.set(dialog, link);
          const title = dialog.querySelector<HTMLElement>('h2');
          if (title && link.dataset.title) title.textContent = link.dataset.title;
          const direct = dialog.querySelector<HTMLAnchorElement>('.yt, .youtube');
          if (direct) {
            direct.href = link.href;
            direct.textContent = mp4 ? 'Open the video in a new tab' : 'Watch on YouTube';
          }
          const player = dialog.querySelector<HTMLElement>('.review-player');
          dialog.showModal();
          if (!player) return;
          if (mp4) {
            // Current hero video (Bunny MP4), loaded only now; paused and removed on close.
            const video = document.createElement('video');
            video.src = mp4;
            video.controls = true;
            video.playsInline = true;
            video.autoplay = true;
            video.preload = 'auto';
            video.style.cssText = 'display:block;width:100%;height:100%;background:#041b32';
            player.replaceChildren(video);
            video.play().catch(() => {});
            return;
          }
          const frame = document.createElement('iframe');
          frame.title = link.dataset.title || title?.textContent || 'Video';
          frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
          frame.referrerPolicy = 'strict-origin-when-cross-origin';
          frame.allowFullscreen = true;
          frame.src = 'https://www.youtube.com/embed/' + id + '?playsinline=1&rel=0&autoplay=1';
          player.replaceChildren(frame);
        });
      }
    }
    for (const dialog of ['#training-video', '#coach-review'].map((s) => $<HTMLDialogElement>(s))) {
      if (!dialog) continue;
      on(dialog, 'click', (e) => { if (e.target === dialog) dialog.close(); });
      on(dialog, 'close', () => {
        const v = dialog.querySelector('video');
        if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
        dialog.querySelector('.review-player')?.replaceChildren();
        openers.get(dialog)?.focus({ preventScroll: true });
      });
    }

    // Free 10-minute workout request
    const open = $<HTMLAnchorElement>('#request-workout');
    const wd = $<HTMLDialogElement>('#workout-dialog');
    if (open && wd && typeof wd.showModal === 'function') {
      const form = wd.querySelector<HTMLFormElement>('#workout-form')!;
      const email = wd.querySelector<HTMLInputElement>('#adult-email')!;
      const submit = form.querySelector<HTMLButtonElement>('button')!;
      const status = wd.querySelector<HTMLElement>('#offer-state')!;
      const details = wd.querySelector<HTMLElement>(':scope > p')!;
      let current = 0;
      open.setAttribute('aria-haspopup', 'dialog');
      open.setAttribute('aria-controls', wd.id);
      on(open, 'click', (e) => {
        if (modified(e)) return;
        e.preventDefault();
        form.reset(); details.hidden = false; form.hidden = false; submit.disabled = false;
        status.textContent = ''; email.setCustomValidity('');
        wd.showModal(); email.focus();
      });
      on(wd, 'click', (e) => { if (e.target === wd) wd.close(); });
      on(wd, 'close', () => { current++; form.reset(); open.focus({ preventScroll: true }); });
      on(email, 'input', () => email.setCustomValidity(''));
      on(form, 'submit', async (e) => {
        e.preventDefault();
        if (submit.disabled) return;
        const address = email.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
          email.setCustomValidity('Enter a complete email address.');
          email.reportValidity();
          return;
        }
        const request = ++current;
        submit.disabled = true;
        status.textContent = 'Sending your request…';
        try {
          const res = await fetch(`${API}/newsletters/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: address, website: '', sequence: 'ball-mastery-session', source, landingPage: landingPageWithCampaign() }),
          });
          if (!res.ok) throw new Error();
        } catch {
          if (current !== request) return;
          status.textContent = 'We couldn’t confirm your request. Please try again.';
          submit.disabled = false;
          return;
        }
        if (current !== request) return;
        trackLead('ball-mastery-session');
        form.reset(); details.hidden = true; form.hidden = true;
        status.textContent = 'Check your inbox for the free 10-minute workout.';
        status.focus();
      });
    }

    // Optional 7-day plan popup, opened only by a direct /#seven-day link.
    const plan = $<HTMLDialogElement>('#seven-day');
    if (plan && typeof plan.showModal === 'function') {
      const show = () => {
        if (plan.open) return;
        // Suppress the timed campaign popup so the two never overlap.
        try { sessionStorage.setItem('ast-popup-dismissed', '1'); } catch {}
        plan.showModal();
      };
      on(plan, 'click', (e) => { if (e.target === plan) plan.close(); });
      on(plan, 'close', () => {
        if (location.hash === '#seven-day') {
          try { history.replaceState(null, '', location.pathname + location.search); } catch {}
        }
      });
      const onHash = () => { if (location.hash === '#seven-day') show(); };
      window.addEventListener('hashchange', onHash);
      cleanups.push(() => window.removeEventListener('hashchange', onHash));
      onHash();
    }

    // Zoom dialog for the three-phone illustrations.
    const arts = Array.from(document.querySelectorAll<HTMLAnchorElement>('.ast-home a.app-art'));
    if (arts.length) {
      const zoom = document.createElement('dialog');
      if (typeof zoom.showModal === 'function') {
        zoom.id = 'phone-zoom';
        zoom.setAttribute('aria-labelledby', 'phone-zoom-title');
        zoom.innerHTML = `
    <div class="zoom-bar">
      <h2 id="phone-zoom-title">Example app screens (illustration)</h2>
      <button type="button" class="zoom-toggle" aria-controls="zoom-image">Full size</button>
      <button type="button" class="zoom-close" aria-label="Close preview" autofocus>
        <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
    </div>
    <div class="zoom-scroll" role="region" aria-label="App screens" tabindex="-1"><img id="zoom-image" alt=""></div>`;
        const host = arts[0].closest<HTMLElement>('.ast-home')!;
        host.append(zoom);
        cleanups.push(() => zoom.remove());
        const image = zoom.querySelector('img')!;
        const view = zoom.querySelector<HTMLElement>('.zoom-scroll')!;
        const toggle = zoom.querySelector<HTMLButtonElement>('.zoom-toggle')!;
        let opener: HTMLElement | null = null;
        const setSize = (full: boolean) => {
          zoom.classList.toggle('full', full);
          toggle.textContent = full ? 'Fit to screen' : 'Full size';
          view.tabIndex = full ? 0 : -1;
          view.scrollLeft = full ? (view.scrollWidth - view.clientWidth) / 2 : 0;
          view.scrollTop = full ? (view.scrollHeight - view.clientHeight) / 2 : 0;
        };
        for (const link of arts) {
          const original = link.querySelector('img');
          if (!original) continue;
          link.setAttribute('aria-haspopup', 'dialog');
          link.setAttribute('aria-controls', zoom.id);
          on(link, 'click', (e) => {
            if (modified(e) || e.defaultPrevented) return;
            e.preventDefault();
            opener = link;
            image.alt = original.alt;
            image.src = original.currentSrc || original.src;
            setSize(false);
            zoom.showModal();
          });
        }
        on(toggle, 'click', () => {
          const full = !zoom.classList.contains('full');
          setSize(full);
          if (full) view.focus({ preventScroll: true });
        });
        on(zoom.querySelector<HTMLElement>('.zoom-close')!, 'click', () => zoom.close());
        on(zoom, 'click', (e) => { if (e.target === zoom) zoom.close(); });
        on(zoom, 'close', () => opener?.focus({ preventScroll: true }));
      }
    }

    return () => cleanups.forEach((f) => f());
  }, [source]);
  return null;
}
