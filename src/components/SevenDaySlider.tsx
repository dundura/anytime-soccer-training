'use client';

import { useRef, useState } from 'react';
import Honeypot, { useHoneypot } from './Honeypot';
import { landingPageWithCampaign, trackLead } from '@/lib/metaPixel';

// Free 7-Day Plan signup as slides: one question per screen (Plan Wizard style).
// Posts exactly like SevenDayForm (same sequence, source, pixel Lead).
const API = 'https://api.anytime-soccer.com';

export default function SevenDaySlider() {
  const hp = useHoneypot();
  const [step, setStep] = useState(0);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const emailRef = useRef<HTMLInputElement>(null);

  const next = () => {
    if (!firstName.trim()) return setError('Please enter your first name.');
    setError('');
    setStep(1);
    setTimeout(() => emailRef.current?.focus({ preventScroll: true }), 350);
  };

  const submit = async () => {
    if (busy) return;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) return setError('Please enter a valid email address.');
    setError('');
    setBusy(true);
    try {
      const res = await fetch(`${API}/newsletters/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: firstName.trim(),
          website: hp.value(),
          lastName: '',
          email: email.trim(),
          sequence: '7-day-plan',
          source: '7-day-plan',
          landingPage: landingPageWithCampaign(),
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || 'Something went wrong. Please try again.');
      trackLead('7-day-plan');
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  if (done) {
    return (
      <div className="text-center py-6">
        <div className="text-5xl mb-3">✅</div>
        <p className="text-2xl font-black text-navy mb-2">Check your inbox, {firstName.trim()}!</p>
        <p className="text-gray-600">Day 1 is on its way to <strong>{email}</strong>. If it&apos;s not there in a minute or two, look in your promotions or spam folder.</p>
      </div>
    );
  }

  const input = 'w-full text-lg border-2 border-gray-200 focus:border-navy rounded-xl px-4 py-3.5 outline-none text-gray-900';
  const button = 'w-full bg-red hover:bg-red-dark text-white font-bold text-lg rounded-xl py-3.5 mt-4 transition-colors disabled:opacity-60';

  return (
    <div>
      <Honeypot inputRef={hp.ref} />
      {/* Progress */}
      <div className="flex items-center gap-2 mb-5">
        {[0, 1].map((i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i <= step ? 'bg-red' : 'bg-gray-200'}`} />
        ))}
        <span className="text-xs font-semibold text-gray-400 ml-1 whitespace-nowrap">Step {step + 1} of 2</span>
      </div>

      <div className="overflow-hidden">
        <div className="flex transition-transform duration-300 ease-out" style={{ transform: `translateX(-${step * 100}%)` }}>
          {/* Slide 1 */}
          <form className="w-full flex-shrink-0 px-0.5" noValidate onSubmit={(e) => { e.preventDefault(); next(); }} aria-hidden={step !== 0}>
            <label className="block text-xl font-bold text-navy mb-3" htmlFor="sd-first">What&apos;s your first name?</label>
            <input id="sd-first" className={input} type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)}
              autoComplete="given-name" placeholder="First name" tabIndex={step === 0 ? 0 : -1} />
            <button type="submit" className={button} tabIndex={step === 0 ? 0 : -1}>Next →</button>
          </form>
          {/* Slide 2 */}
          <form className="w-full flex-shrink-0 px-0.5" noValidate onSubmit={(e) => { e.preventDefault(); submit(); }} aria-hidden={step !== 1}>
            <label className="block text-xl font-bold text-navy mb-3" htmlFor="sd-email">
              Where should we send your plan{firstName.trim() ? `, ${firstName.trim()}` : ''}?
            </label>
            <input id="sd-email" ref={emailRef} className={input} type="email" inputMode="email" value={email}
              onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="you@email.com" tabIndex={step === 1 ? 0 : -1} />
            <button type="submit" className={button} disabled={busy} tabIndex={step === 1 ? 0 : -1}>
              {busy ? 'Sending…' : 'Send My Free Plan'}
            </button>
            <button type="button" onClick={() => { setError(''); setStep(0); }} className="w-full text-sm text-gray-400 hover:text-navy mt-3" tabIndex={step === 1 ? 0 : -1}>← Back</button>
          </form>
        </div>
      </div>

      {error && <p className="text-red text-sm font-semibold mt-3">{error}</p>}
      <p className="text-gray-400 text-xs text-center mt-4">Free. No credit card. Unsubscribe anytime.</p>
    </div>
  );
}
