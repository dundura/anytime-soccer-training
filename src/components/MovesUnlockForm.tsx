'use client';

import { useState } from 'react';
import Honeypot, { useHoneypot } from './Honeypot';
import { landingPageWithCampaign, trackLead } from '@/lib/metaPixel';

// "Account" for the Skill Moves library on the marketing site (Neil 2026-12-20:
// on the website, not the app; no password). The form only emails a confirm
// link (AST-back /newsletters/moves-unlock). Clicking it opens /moves/confirm,
// which joins the mailing list, sends the welcome email and unlocks every move
// in that browser. Nothing unlocks before the email is confirmed.
const API = 'https://api.anytime-soccer.com';
// Renamed when the confirm step went live, so browsers unlocked without confirming lock again.
export const UNLOCK_KEY = 'ast_moves_confirmed';

/** Calls back when another tab (the confirm link) unlocks the moves. */
export function onUnlockElsewhere(cb: () => void): () => void {
  const h = (e: StorageEvent) => { if (e.key === UNLOCK_KEY && e.newValue === '1') cb(); };
  window.addEventListener('storage', h);
  return () => window.removeEventListener('storage', h);
}

export function isUnlocked(): boolean {
  try { return localStorage.getItem(UNLOCK_KEY) === '1'; } catch { return false; }
}

// onUnlocked is kept for callers; the unlock itself now happens on /moves/confirm,
// and open pages pick it up from the 'storage' event (useUnlockSync).
export default function MovesUnlockForm({ total, compact = false }: { total: number; onUnlocked?: () => void; compact?: boolean }) {
  const hp = useHoneypot();
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState('');
  const [error, setError] = useState('');

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (busy) return;
    setError('');
    if (!firstName.trim()) return setError('Please enter your first name.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setError('Please enter a valid email address.');
    setBusy(true);
    try {
      const res = await fetch(`${API}/newsletters/moves-unlock`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          website: hp.value(),
          email: email.trim(),
          landingPage: landingPageWithCampaign(),
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || 'Something went wrong. Please try again.');
      trackLead('skill-moves');
      setSent(email.trim());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const field = 'w-full min-w-0 bg-white border-2 border-[#DCE3EA] focus:border-navy outline-none rounded-lg px-4 py-3 text-base text-navy';

  if (sent) {
    return (
      <div className="text-center py-2" role="status">
        <p className={`mv-display text-navy leading-tight ${compact ? 'text-2xl' : 'text-3xl sm:text-4xl'}`}>Check your email</p>
        <p className="text-navy/80 mt-2">We sent a confirm link to <b className="break-all">{sent}</b>. Tap it and every move opens.</p>
        <p className="text-xs text-navy/60 mt-3">Not there? Check spam or promotions, or{' '}
          <button type="button" className="underline font-semibold" onClick={() => setSent('')}>try again</button>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="relative" noValidate>
      <Honeypot inputRef={hp.ref} />
      {!compact && (
        <>
          <h2 className="mv-display text-3xl sm:text-4xl text-navy leading-tight">See all {total} moves free</h2>
          <p className="text-navy/80 mt-1">Create your free account: just your first name and email. Confirm your email and every move opens.</p>
        </>
      )}
      <div className={`grid gap-3 ${compact ? '' : 'sm:grid-cols-[1fr_1.3fr_auto] mt-5'}`}>
        <input className={field} type="text" autoComplete="given-name" placeholder="First name" aria-label="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)} maxLength={60} />
        <input className={field} type="email" autoComplete="email" placeholder="Email" aria-label="Email" value={email} onChange={(e) => setEmail(e.target.value)} maxLength={120} />
        <button type="submit" disabled={busy} className="bg-red hover:bg-red-dark disabled:opacity-60 text-white font-bold px-6 py-3 rounded-lg transition-colors whitespace-nowrap">
          {busy ? 'Opening…' : 'Create free account'}
        </button>
      </div>
      {error && <p className="text-red text-sm font-semibold mt-2" role="alert">{error}</p>}
      <p className="text-xs text-navy/60 mt-3">We&rsquo;ll also send you free training tips. Unsubscribe anytime.</p>
    </form>
  );
}
