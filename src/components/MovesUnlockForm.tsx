'use client';

import { useState } from 'react';
import Honeypot, { useHoneypot } from './Honeypot';
import { landingPageWithCampaign, trackLead } from '@/lib/metaPixel';

// "Account" for the Skill Moves library on the marketing site (Neil 2026-12-20:
// on the website, not the app; email unlock, no password). The parent's name
// and email go to the mailing list (evergreen sequence, source skill-moves),
// and every move unlocks in this browser.
const API = 'https://api.anytime-soccer.com';
export const UNLOCK_KEY = 'ast_moves_unlocked';

export function isUnlocked(): boolean {
  try { return localStorage.getItem(UNLOCK_KEY) === '1'; } catch { return false; }
}

export default function MovesUnlockForm({ total, onUnlocked, compact = false }: { total: number; onUnlocked: () => void; compact?: boolean }) {
  const hp = useHoneypot();
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (busy) return;
    setError('');
    if (!firstName.trim()) return setError('Please enter your first name.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setError('Please enter a valid email address.');
    setBusy(true);
    try {
      const res = await fetch(`${API}/newsletters/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          website: hp.value(),
          email: email.trim(),
          sequence: 'evergreen',
          source: 'skill-moves',
          landingPage: landingPageWithCampaign(),
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || 'Something went wrong. Please try again.');
      trackLead('skill-moves');
      try { localStorage.setItem(UNLOCK_KEY, '1'); } catch { /* private mode: unlocks for this visit only */ }
      onUnlocked();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const field = 'w-full min-w-0 bg-white border-2 border-[#DCE3EA] focus:border-navy outline-none rounded-lg px-4 py-3 text-base text-navy';

  return (
    <form onSubmit={submit} className="relative" noValidate>
      <Honeypot inputRef={hp.ref} />
      {!compact && (
        <>
          <h2 className="mv-display text-3xl sm:text-4xl text-navy leading-tight">See all {total} moves free</h2>
          <p className="text-navy/80 mt-1">Create your free account: just your first name and email. Every move opens right away.</p>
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
