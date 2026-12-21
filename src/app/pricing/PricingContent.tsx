'use client';

import { useState } from 'react';
import './pricing.css';

// Approved pricing redesign (2026-12-19). Prices are the same production amounts as before,
// kept in integer cents. The Monthly/Annual switch only changes what is shown; both player
// buttons open free registration, as before, so checkout and payments are unchanged.
const RATES = {
  annual: { player: 5998, extra: 1998, unit: 'year', label: 'Annual', hint: 'Billed yearly at $59.98 · Cancel anytime' },
  monthly: { player: 998, extra: 399, unit: 'month', label: 'Monthly', hint: 'Billed monthly · Cancel anytime' },
} as const;
type Billing = keyof typeof RATES;

const money = (cents: number) => '$' + (cents / 100).toFixed(2);
const REGISTER = 'https://app.anytime-soccer.com/auth/registerFree';
const DEMO = '/team-demo-request-anytime-soccer-training';

function Chevron({ className = '' }: { className?: string }) {
  return (
    <svg className={`ic ${className}`} viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
  );
}

export default function PricingContent() {
  const [billing, setBilling] = useState<Billing>('annual');
  const rate = RATES[billing];

  return (
    <div className="prc">
      <div className="wrap">
        <section className="intro" aria-labelledby="page-name">
          <h1 id="page-name">Choose your training plan</h1>
          <p>Coach-led soccer training for players and teams.</p>
          <fieldset className="billing">
            <legend className="sr">All Access billing frequency</legend>
            <label>
              <input type="radio" name="billing" value="monthly" checked={billing === 'monthly'} onChange={() => setBilling('monthly')} />
              <span>Monthly</span>
            </label>
            <label>
              <input type="radio" name="billing" value="annual" checked={billing === 'annual'} onChange={() => setBilling('annual')} />
              <span>Annual <b>Save 49%</b></span>
            </label>
          </fieldset>
        </section>

        <section className="plans" aria-label="Training plans">
          <article aria-labelledby="free-h" className="plan free">
            <div className="photo">
              <img alt="" src="/pricing/free.webp" width={1050} height={348} />
              <h2 id="free-h">Free</h2>
            </div>
            <div className="body">
              <div className="price"><strong>$0</strong><span>forever</span></div>
              <p className="term">No credit card required</p>
              <a className="button light" href={REGISTER}>Start for free</a>
              <ul>
                <li>Free 7-day training plan</li>
                <li>Dozens of follow-along videos</li>
                <li>Ball mastery and dribbling drills</li>
                <li>Games and 1v1 challenges</li>
              </ul>
            </div>
          </article>

          <article aria-labelledby="access-h" className="plan access">
            <div className="photo">
              <img alt="" src="/pricing/access.webp" width={1050} height={347} fetchPriority="high" />
              <span className="badge">Most popular</span>
              <h2 id="access-h">All Access</h2>
            </div>
            <div className="body">
              <div aria-live="polite" aria-atomic="true">
                {billing === 'annual' ? (
                  // $59.98 / 12 = $4.998, shown as $5 a month; the yearly charge is stated right below.
                  <div className="price"><strong>$5</strong><span>/ month</span></div>
                ) : (
                  <div className="price"><strong>{money(rate.player)}</strong><span>/ {rate.unit}</span></div>
                )}
                <p className="term">{rate.hint}</p>
              </div>
              <a className="button primary" href={REGISTER} aria-describedby="enroll-note">Get All Access</a>
              <span id="enroll-note" className="sr">Start by creating a free account.</span>
              <ul>
                <li>5,000+ guided training videos</li>
                <li>100+ skill challenges</li>
                <li>Set goals and track progress</li>
                <li>Complete coach assignments</li>
              </ul>
            </div>
          </article>

          <article aria-labelledby="team-h" className="plan teams">
            <div className="photo">
              <img alt="" src="/pricing/teams.webp" width={1050} height={350} />
              <h2 id="team-h">Teams</h2>
            </div>
            <div className="body">
              <div className="price"><strong>$10</strong><span>/ player / year</span></div>
              <p className="term">10-player minimum · $100 total</p>
              <a className="button light" href={DEMO}>Request a coach demo</a>
              <ul>
                <li>All Access for every player</li>
                <li>Assign team homework</li>
                <li>Track progress and send reminders</li>
                <li>Save 20% with 5 or more teams</li>
              </ul>
            </div>
          </article>
        </section>

        <details className="family" id="family-pricing">
          <summary>
            <svg className="ic people" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="9" cy="8" r="3.5" />
              <path d="M2 20v-1a5.5 5.5 0 0 1 5.5-5.5h3A5.5 5.5 0 0 1 16 19v1m0-15a3.5 3.5 0 0 1 0 6.5m2 2.5c2.6.7 4 2.3 4 5v1" />
            </svg>
            <span className="family-copy">
              <strong>More than one player?</strong>{' '}
              <span aria-live="polite">Add a brother or sister for just {money(rate.extra)} a {rate.unit}.</span>
            </span>
            <span className="explain"><span>Family pricing</span><Chevron className="chev" /></span>
          </summary>
          <div className="family-body" aria-live="polite" aria-atomic="true">
            <div>
              <h2>{rate.label} All Access</h2>
              <p>The first player is {money(rate.player)}. Add up to three more players on the same account.</p>
            </div>
            <dl>
              {[2, 3, 4].map((n) => (
                <div key={n}>
                  <dt>{n} players</dt>
                  <dd>{money(rate.player + (n - 1) * rate.extra)} <small>/ {rate.unit}</small></dd>
                </div>
              ))}
            </dl>
          </div>
        </details>

        <p className="support">Have a question? <a href="/contact">Contact us</a></p>
      </div>
    </div>
  );
}
