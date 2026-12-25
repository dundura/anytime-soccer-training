'use client';

import { useState } from 'react';
import { landingPageWithCampaign, trackLead } from '@/lib/metaPixel';
import styles from './survey.module.css';

const LEVELS = [
  { group: 'Recreational', options: ['Recreational / Local rec', 'AYSO'] },
  { group: 'Travel / Competitive', options: ['USYS State League', 'US Club Soccer', 'National 1 League (N1)', 'ECNL Regional League (ECRL)', 'ECNL', 'MLS Next', 'USL Academy'] },
  { group: 'High School', options: ['High School varsity'] },
  { group: 'Other', options: ['Other'] },
];

// The 8 hour questions. Each is days/week x hours/day; the answer sent is hours/week.
const HOUR_STEPS = [
  { key: 'outdoor', title: 'Team training', hint: 'How many days a week does your child train with the team, and for how long each day?' },
  { key: 'futsal', title: 'Futsal', hint: 'How many days a week does your child play futsal, and for how long each day?' },
  { key: 'private', title: 'Private 1-on-1 training', hint: 'How many days a week does your child train 1-on-1 with a private coach, and for how long each day?' },
  { key: 'privateGroup', title: 'Private group training', hint: 'How many days a week does your child train in a small group with a coach, and for how long each day?' },
  { key: 'self', title: 'Training at home', hint: 'How many days a week does your child practice at home, like ball work, wall passing or juggling, and for how long each day?' },
  { key: 'indoor', title: 'Gym and fitness', hint: 'How many days a week does your child work on fitness, speed or agility, and for how long each day?' },
  { key: 'games', title: 'Games', hint: 'How many days a week does your child play games, like league, tournament or friendly matches, and for how long each day?' },
  { key: 'freePlay', title: 'Free play', hint: 'How many days a week does your child play on their own or with friends, and for how long each day?' },
] as const;
type HourKey = (typeof HOUR_STEPS)[number]['key'];
const TOTAL_STEPS = HOUR_STEPS.length + 2;

const num = (v: string) => parseFloat(v) || 0;

function ArrowIcon() {
  return (
    <svg width="19" height="16" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M0 8h18M11 1l7 7-7 7" />
    </svg>
  );
}

function YesNo({ label, value, onChange }: { label: string; value: boolean | null; onChange: (v: boolean) => void }) {
  return (
    <div className={styles.profileRow}>
      <span>{label}</span>
      <div className={styles.yesNo}>
        {[{ text: 'Yes', val: true }, { text: 'No', val: false }].map(o => (
          <button key={o.text} type="button" aria-pressed={value === o.val} onClick={() => onChange(o.val)}>{o.text}</button>
        ))}
      </div>
    </div>
  );
}

export default function SurveyForm() {
  const [days, setDays] = useState<Record<HourKey, string>>({ outdoor: '', futsal: '', private: '', privateGroup: '', self: '', indoor: '', games: '', freePlay: '' });
  const [hrs, setHrs] = useState<Record<HourKey, string>>({ outdoor: '', futsal: '', private: '', privateGroup: '', self: '', indoor: '', games: '', freePlay: '' });
  const [beforeSchool, setBeforeSchool] = useState<boolean | null>(null);
  const [beforePractice, setBeforePractice] = useState<boolean | null>(null);
  const [homeschooled, setHomeschooled] = useState<boolean | null>(null);
  const [age, setAge] = useState(10);
  const [level, setLevel] = useState('');
  const [name, setName] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent' | 'error'>('idle');

  // One question per screen by default; "See all questions" shows the full form.
  const [showAll, setShowAll] = useState(false);
  const [step, setStep] = useState(0);

  const weekly = (k: HourKey) => num(days[k]) * num(hrs[k]);
  const canSubmit = email.includes('@') && !!name && !!playerName;

  const submit = async () => {
    if (!canSubmit || status === 'loading') return;
    setStatus('loading');
    try {
      const res = await fetch('/api/survey', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name, playerName, email,
          // Page plus query string, so an ad click (utm_ / fbclid) is saved with the signup.
          landingPage: landingPageWithCampaign(),
          answers: {
            outdoor: weekly('outdoor'), indoor: weekly('indoor'), futsal: weekly('futsal'), private: weekly('private'),
            privateGroup: weekly('privateGroup'), self: weekly('self'), games: weekly('games'), freePlay: weekly('freePlay'),
            beforeSchool, beforePractice, homeschooled, age, level,
          },
        }),
      });
      if (res.ok) trackLead('training-survey');
      setStatus(res.ok ? 'sent' : 'error');
    } catch { setStatus('error'); }
  };

  const privacy = (
    <p className={styles.privacy}>
      <svg width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="1" y="6" width="12" height="9" rx="2" /><path d="M4 6V4a3 3 0 016 0v2M7 9v3" />
      </svg>
      All submissions are anonymous.
    </p>
  );

  if (status === 'sent') {
    return (
      <div className={styles.wrap}>
        <div className={`${styles.card} ${styles.done}`}>
          <h2 className={styles.stepTitle}>Your report is on its way.</h2>
          <p className={styles.hint}>Check your inbox. We sent your free training report PDF.</p>
          <a href="/soccer-training-survey">Take the survey again</a>
        </div>
      </div>
    );
  }

  const hourFields = (k: HourKey) => (
    <div className={styles.calc}>
      <label>Days/week
        <input className={styles.input} type="number" inputMode="numeric" min="0" max="7" step="1" placeholder="0"
          value={days[k]} onChange={e => setDays(d => ({ ...d, [k]: e.target.value }))} />
      </label>
      <i className={styles.op}>×</i>
      <label>Hours/day
        <input className={styles.input} type="number" inputMode="decimal" min="0" max="8" step="0.5" placeholder="0"
          value={hrs[k]} onChange={e => setHrs(h => ({ ...h, [k]: e.target.value }))} />
      </label>
      <i className={styles.op}>=</i>
      <label>Hours/week
        <output className={styles.output}>{weekly(k).toFixed(1)}</output>
      </label>
    </div>
  );

  const steps: { title: string; hint: string; body: React.ReactNode }[] = [
    ...HOUR_STEPS.map(s => ({ title: s.title, hint: s.hint, body: hourFields(s.key) })),
    {
      title: 'Player profile',
      hint: 'Tell us about your child’s usual week.',
      body: (
        <div className={styles.profile}>
          <label>Age
            <input className={styles.field} type="number" inputMode="numeric" min="4" max="18" placeholder="10"
              value={age === 0 ? '' : age} onChange={e => setAge(parseInt(e.target.value) || 10)} />
          </label>
          <label>Level
            <select className={styles.field} value={level} onChange={e => setLevel(e.target.value)}>
              <option value="">Select level...</option>
              {LEVELS.map(g => (
                <optgroup key={g.group} label={g.group}>
                  {g.options.map(o => <option key={o} value={o}>{o}</option>)}
                </optgroup>
              ))}
            </select>
          </label>
          <YesNo label="Trains before school" value={beforeSchool} onChange={setBeforeSchool} />
          <YesNo label="Trains before team practice" value={beforePractice} onChange={setBeforePractice} />
          <YesNo label="Homeschooled" value={homeschooled} onChange={setHomeschooled} />
        </div>
      ),
    },
    {
      title: 'Your free report',
      hint: 'We’ll email you a free PDF that shows how your child compares with other players their age.',
      body: (
        <div className={styles.profile}>
          <label>Parent first name
            <input className={styles.field} type="text" autoComplete="given-name" value={name} onChange={e => setName(e.target.value)} />
          </label>
          <label>Child first name
            <input className={styles.field} type="text" value={playerName} onChange={e => setPlayerName(e.target.value)} />
          </label>
          <label>Email
            <input className={styles.field} type="email" autoComplete="email" value={email}
              onChange={e => { setEmail(e.target.value); if (status === 'error') setStatus('idle'); }} />
          </label>
        </div>
      ),
    },
  ];
  const last = steps.length - 1;

  const sendButton = (
    <button type="button" className={`${styles.next} ${styles.send}`} onClick={submit} disabled={!canSubmit || status === 'loading'}>
      <span>{status === 'loading' ? 'Sending…' : 'Send my report'}</span><ArrowIcon />
    </button>
  );
  const errorLine = status === 'error' && <p className={styles.error}>Something went wrong. Please try again.</p>;

  if (showAll) {
    return (
      <div className={styles.wrap}>
        <div className={styles.card}>
          {steps.map((s, i) => (
            <div key={s.title} className={styles.allBlock}>
              <h2 className={styles.stepTitle}>{i + 1}. {s.title}.</h2>
              <p className={styles.hint}>{s.hint}</p>
              {s.body}
            </div>
          ))}
          <div className={styles.bottom} data-avoid-helpline>
            <button type="button" className={styles.link} onClick={() => setShowAll(false)}>Answer one at a time</button>
            {sendButton}
          </div>
          {errorLine}
        </div>
        {privacy}
      </div>
    );
  }

  const cur = steps[step];
  return (
    <div className={styles.wrap}>
      <form className={styles.card} onSubmit={e => { e.preventDefault(); if (step < last) setStep(step + 1); else submit(); }}>
        <div className={styles.progressLine}>
          <span>Step {step + 1} of {TOTAL_STEPS}</span>
          <div className={styles.track}><div className={styles.fill} style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }} /></div>
        </div>
        <h2 className={styles.stepTitle}>{cur.title}.</h2>
        <p className={styles.hint}>{cur.hint}</p>
        <div key={step}>{cur.body}</div>
        <div className={styles.bottom} data-avoid-helpline>
          <button type="button" className={styles.link} onClick={() => setShowAll(true)}>See all questions</button>
          {step > 0 && <button type="button" className={styles.back} onClick={() => setStep(step - 1)}>Back</button>}
          {step < last
            ? <button type="submit" className={styles.next}><span>Next</span><ArrowIcon /></button>
            : sendButton}
        </div>
        {errorLine}
      </form>
      {privacy}
    </div>
  );
}
