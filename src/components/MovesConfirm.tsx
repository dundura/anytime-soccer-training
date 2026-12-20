'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { UNLOCK_KEY } from './MovesUnlockForm';

// The confirm link from the Skill Moves email lands here with ?t=<token>.
// AST-back checks it, joins the mailing list and sends the welcome email; then
// every move unlocks in this browser (and any other open /moves tab).
const API = 'https://api.anytime-soccer.com';

export default function MovesConfirm() {
  const [state, setState] = useState<'working' | 'done' | 'error'>('working');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('t') || '';
    let gone = false;
    (async () => {
      try {
        const res = await fetch(`${API}/newsletters/moves-unlock/confirm`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ t }),
        });
        const j = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(j.error || 'Something went wrong. Please try again.');
        try { localStorage.setItem(UNLOCK_KEY, '1'); } catch { /* private mode */ }
        if (!gone) { setName(j.firstName || ''); setState('done'); }
      } catch (err) {
        if (!gone) { setError(err instanceof Error ? err.message : 'Something went wrong.'); setState('error'); }
      }
    })();
    return () => { gone = true; };
  }, []);

  if (state === 'working') return <p className="text-navy/80 text-lg">Confirming your email…</p>;
  if (state === 'error') {
    return (
      <>
        <h1 className="mv-display text-4xl text-navy">That link didn&rsquo;t work</h1>
        <p className="text-navy/80 mt-3">{error}</p>
        <Link href="/moves" className="inline-block mt-6 bg-red hover:bg-red-dark text-white font-bold px-6 py-3 rounded-lg">Back to Skill Moves</Link>
      </>
    );
  }
  return (
    <>
      <h1 className="mv-display text-4xl sm:text-5xl text-navy">You&rsquo;re in{name ? `, ${name}` : ''}!</h1>
      <p className="text-navy/80 mt-3 text-lg">Your email is confirmed and every skill move is unlocked. We also sent you a welcome email.</p>
      <Link href="/moves" className="inline-block mt-6 bg-red hover:bg-red-dark text-white font-bold px-6 py-3 rounded-lg">See all the moves →</Link>
    </>
  );
}
