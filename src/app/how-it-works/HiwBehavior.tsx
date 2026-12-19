'use client';

import { useEffect } from 'react';
import { landingPageWithCampaign, trackLead } from '@/lib/metaPixel';

// Parent review video dialog and the free workout request for /how-it-works
// (ported from the design's navigation.js; the site header replaces its menu).
// The workout form files the email under the 'ball-mastery-session' sequence,
// which sends the YouTube link right away.
const API = 'https://api.anytime-soccer.com';

export default function HiwBehavior() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.ast-how');
    if (!root) return;
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, ev: K, fn: (e: HTMLElementEventMap[K]) => void) => {
      el.addEventListener(ev, fn as EventListener);
      cleanups.push(() => el.removeEventListener(ev, fn as EventListener));
    };

    // Parent review video
    const video = root.querySelector<HTMLDialogElement>('#training-video');
    if (video && video.showModal) {
      const player = video.querySelector<HTMLElement>('.review-player')!;
      const title = video.querySelector<HTMLElement>('#training-title')!;
      const direct = video.querySelector<HTMLAnchorElement>('.yt')!;
      let last: HTMLElement | null = null;
      for (const link of root.querySelectorAll<HTMLAnchorElement>('.watch')) {
        link.setAttribute('aria-haspopup', 'dialog');
        link.setAttribute('aria-controls', video.id);
        on(link, 'click', (e) => {
          if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
          const id = new URL(link.href).searchParams.get('v') || '';
          if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
          e.preventDefault();
          last = link;
          title.textContent = link.dataset.title || '';
          direct.href = link.href;
          video.showModal();
          const frame = document.createElement('iframe');
          frame.title = link.dataset.title || 'Video';
          frame.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture';
          frame.referrerPolicy = 'strict-origin-when-cross-origin';
          frame.allowFullscreen = true;
          frame.src = 'https://www.youtube.com/embed/' + id + '?playsinline=1&rel=0&autoplay=1';
          player.replaceChildren(frame);
        });
      }
      on(video, 'click', (e) => { if (e.target === video) video.close(); });
      on(video, 'close', () => { player.replaceChildren(); last?.focus({ preventScroll: true }); });
    }

    // Free workout request
    const open = root.querySelector<HTMLAnchorElement>('#request-workout');
    const dialog = root.querySelector<HTMLDialogElement>('#workout-dialog');
    if (open && dialog && dialog.showModal) {
      const form = dialog.querySelector<HTMLFormElement>('#workout-form')!;
      const email = dialog.querySelector<HTMLInputElement>('#adult-email')!;
      const submit = form.querySelector<HTMLButtonElement>('button')!;
      const status = dialog.querySelector<HTMLElement>('#offer-state')!;
      const details = dialog.querySelector<HTMLElement>('p')!;
      let current = 0;
      open.setAttribute('aria-haspopup', 'dialog');
      open.setAttribute('aria-controls', dialog.id);
      on(open, 'click', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
        e.preventDefault();
        form.reset(); details.hidden = false; form.hidden = false; submit.disabled = false;
        status.textContent = ''; email.setCustomValidity('');
        dialog.showModal(); email.focus();
      });
      on(dialog, 'click', (e) => { if (e.target === dialog) dialog.close(); });
      on(dialog, 'close', () => { current++; form.reset(); open.focus({ preventScroll: true }); });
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
            body: JSON.stringify({ email: address, website: '', sequence: 'ball-mastery-session', source: 'how-it-works', landingPage: landingPageWithCampaign() }),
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
    return () => cleanups.forEach((f) => f());
  }, []);
  return null;
}
