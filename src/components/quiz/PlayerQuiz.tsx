'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  PLAYER_ART_READY,
  POSITIONS,
  SKILLS,
  IMPROVE_SKILLS,
  STYLE_QUESTIONS,
  TRAINING_AREAS,
  QUIZ_PATH,
  QUIZ_TITLE,
  FREE_PLAN_HREF,
  WATCH,
  DEFAULT_IMPROVE,
  matchSimilar,
  matchWatch,
  similarWhy,
  skillLabel,
  positionLabel,
  initials,
  encodeProfile,
  type Answers,
  type SkillKey,
  type SharedProfile,
  type Pro,
} from '@/data/quiz/playerQuiz';
import { ProgressBar, Tile, ProAvatar, Confetti, ShareButtons, bebas } from './QuizBits';

const SITE = 'https://www.anytime-soccer.com';
const MAX_PICKS = 3;
// Steps: 0 intro, 1 position, 2 strengths, 3 improve, 4.. style questions, then result
const FIRST_STYLE = 4;
const TOTAL = 3 + STYLE_QUESTIONS.length;

const empty: Answers = { name: '', position: null, strengths: [], improve: [], style: {} };

export default function PlayerQuiz({ shared }: { shared: SharedProfile | null }) {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>(empty);
  const [result, setResult] = useState<SharedProfile | null>(null);
  const [viewShared, setViewShared] = useState(!!shared);

  // New question → back to the top so the progress bar and question are in view (matters on phones).
  useEffect(() => {
    if (step > 0) window.scrollTo({ top: 0 });
  }, [step]);

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => Math.max(0, s - 1));

  const finish = (ans: Answers) => {
    const similar = matchSimilar(ans);
    const watch = matchWatch(ans, similar).pro;
    setResult({
      name: ans.name.trim(),
      position: ans.position!,
      strengths: ans.strengths,
      improve: ans.improve,
      similar,
      watch,
    });
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `${QUIZ_PATH}?${encodeProfile({ name: ans.name.trim(), position: ans.position!, strengths: ans.strengths, improve: ans.improve, similar, watch })}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const restart = () => {
    setA(empty);
    setResult(null);
    setViewShared(false);
    setStep(0);
    if (typeof window !== 'undefined') window.history.replaceState(null, '', QUIZ_PATH);
  };

  if (result) return <ProfileView p={result} mine onRestart={restart} />;
  if (viewShared && shared) return <ProfileView p={shared} mine={false} onRestart={restart} />;

  const toggle = (field: 'strengths' | 'improve', k: SkillKey) =>
    setA((prev) => {
      const list = prev[field];
      if (list.includes(k)) return { ...prev, [field]: list.filter((x) => x !== k) };
      if (list.length >= MAX_PICKS) return prev;
      return { ...prev, [field]: [...list, k] };
    });

  return (
    <section className="max-w-xl mx-auto px-4 py-8 md:py-12">
      {step === 0 && (
        <div className="text-center">
          <div className="inline-flex items-center bg-red text-white text-[11px] font-bold tracking-widest uppercase rounded-full px-3 py-1 mb-4">
            Free player quiz · 2 minutes
          </div>
          <h1 className="text-navy text-[44px] md:text-[60px] leading-[0.95] mb-4" style={bebas}>
            {QUIZ_TITLE}
          </h1>
          <p className="text-navy/75 text-lg mb-6">
            Pick your position and your strengths. Find out which pro you&rsquo;re most similar to, and the player you should
            watch to get even better.
          </p>
          <label className="block text-left max-w-sm mx-auto mb-5">
            <span className="text-sm font-bold text-navy/70">Your first name (optional, for your card)</span>
            <input
              type="text"
              value={a.name}
              maxLength={20}
              onChange={(e) => setA({ ...a, name: e.target.value })}
              onKeyDown={(e) => e.key === 'Enter' && next()}
              autoComplete="off"
              placeholder="e.g. Sam"
              className="mt-1 w-full rounded-2xl border-2 border-navy/15 bg-white px-4 py-3 text-lg text-navy focus:border-navy outline-none"
            />
          </label>
          <button
            type="button"
            onClick={next}
            className="inline-block bg-red hover:bg-red-dark text-white px-10 py-4 rounded-full font-bold text-lg shadow-[0_4px_20px_rgba(220,55,62,0.35)] transition-all hover:-translate-y-0.5"
          >
            Start the quiz ⚽
          </button>
        </div>
      )}

      {step > 0 && (
        <>
          <div className="flex items-center gap-3 mb-6">
            <button type="button" onClick={back} className="shrink-0 rounded-full bg-white border-2 border-navy/15 px-4 py-2 font-bold text-navy text-sm">
              Back
            </button>
            <div className="flex-1">
              <ProgressBar step={step} total={TOTAL} />
            </div>
          </div>

          {step === 1 && (
            <Question title="What position do you play?">
              {POSITIONS.map((p) => (
                <Tile
                  key={p.key}
                  emoji={p.emoji}
                  label={p.label}
                  sub={p.blurb}
                  selected={a.position === p.key}
                  onClick={() => {
                    setA({ ...a, position: p.key });
                    next();
                  }}
                />
              ))}
            </Question>
          )}

          {step === 2 && (
            <MultiQuestion
              title="What are your top strengths?"
              hint={`Pick up to ${MAX_PICKS}`}
              picked={a.strengths}
              options={SKILLS.filter((s) => s.key !== 'goalkeeping' || a.position === 'goalkeeper')}
              onToggle={(k) => toggle('strengths', k)}
              onNext={next}
            />
          )}

          {step === 3 && (
            <MultiQuestion
              title="What do you want to improve?"
              hint={`Pick up to ${MAX_PICKS}`}
              picked={a.improve}
              options={SKILLS.filter((s) => IMPROVE_SKILLS.includes(s.key))}
              onToggle={(k) => toggle('improve', k)}
              onNext={next}
            />
          )}

          {step >= FIRST_STYLE && step < FIRST_STYLE + STYLE_QUESTIONS.length && (() => {
            const q = STYLE_QUESTIONS[step - FIRST_STYLE];
            const last = step === FIRST_STYLE + STYLE_QUESTIONS.length - 1;
            return (
              <Question key={q.id} title={q.question}>
                {q.answers.map((ans, i) => (
                  <Tile
                    key={ans.label}
                    emoji={ans.emoji}
                    label={ans.label}
                    selected={a.style[q.id] === i}
                    onClick={() => {
                      const updated = { ...a, style: { ...a.style, [q.id]: i } };
                      setA(updated);
                      if (last) finish(updated);
                      else next();
                    }}
                  />
                ))}
              </Question>
            );
          })()}
        </>
      )}
    </section>
  );
}

function Question({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-navy text-[34px] md:text-[42px] leading-none mb-5" style={bebas}>
        {title}
      </h2>
      <div className="grid gap-3">{children}</div>
    </div>
  );
}

function MultiQuestion({
  title,
  hint,
  picked,
  options,
  onToggle,
  onNext,
}: {
  title: string;
  hint: string;
  picked: SkillKey[];
  options: { key: SkillKey; label: string; emoji: string }[];
  onToggle: (k: SkillKey) => void;
  onNext: () => void;
}) {
  const full = picked.length >= MAX_PICKS;
  return (
    <div>
      <h2 className="text-navy text-[34px] md:text-[42px] leading-none mb-1" style={bebas}>
        {title}
      </h2>
      <p className="text-navy/60 font-semibold mb-4">
        {hint} · {picked.length} picked
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        {options.map((o) => {
          const sel = picked.includes(o.key);
          return <Tile key={o.key} emoji={o.emoji} label={o.label} selected={sel} disabled={full && !sel} onClick={() => onToggle(o.key)} />;
        })}
      </div>
      <button
        type="button"
        onClick={onNext}
        disabled={picked.length === 0}
        className="mt-5 w-full bg-red disabled:bg-navy/20 text-white py-4 rounded-full font-bold text-lg transition-all"
      >
        {picked.length === 0 ? 'Pick at least 1' : 'Next →'}
      </button>
    </div>
  );
}

function ProfileView({ p, mine, onRestart }: { p: SharedProfile; mine: boolean; onRestart: () => void }) {
  const qs = encodeProfile(p);
  const shareUrl = `${SITE}${QUIZ_PATH}?${qs}`;
  const cardUrl = `${QUIZ_PATH}/card?${qs}`;
  const who = p.name ? `${p.name}'s` : mine ? 'Your' : 'Their';
  const shareText = `${p.name || 'I'} ${p.name ? 'plays' : 'play'} like ${p.similar.name}! What type of soccer player are you?`;

  const ans: Answers = { name: p.name, position: p.position, strengths: p.strengths, improve: p.improve, style: {} };
  const watchInfo = useMemo(() => {
    const skill = p.improve[0] ?? DEFAULT_IMPROVE[p.position];
    const w = WATCH[p.position][skill] ?? WATCH[p.position][DEFAULT_IMPROVE[p.position]]!;
    return { skill, why: w.why, watchFor: w.watchFor };
  }, [p.improve, p.position]);

  return (
    <section className="max-w-2xl mx-auto px-4 py-8 md:py-12">
      {mine && <Confetti />}
      <div className="text-center mb-6">
        <div className="text-5xl mb-2" aria-hidden>
          🏆
        </div>
        <p className="text-red font-bold uppercase tracking-widest text-sm">{mine ? 'Quiz complete!' : 'Shared Player Profile'}</p>
        <h1 className="text-navy text-[44px] md:text-[58px] leading-[0.95]" style={bebas}>
          {who} Player Profile
        </h1>
      </div>

      <div className="bg-white rounded-3xl shadow-[0_8px_40px_rgba(15,49,84,0.12)] overflow-hidden">
        {/* Position + strengths */}
        <div className="bg-navy text-white px-6 py-6 text-center">
          <p className="text-white/70 text-xs font-bold uppercase tracking-widest">Position</p>
          <p className="text-[38px] leading-none mt-1" style={bebas}>
            {POSITIONS.find((x) => x.key === p.position)?.emoji} {positionLabel(p.position)}
          </p>
          {p.strengths.length > 0 && (
            <>
              <p className="text-white/70 text-xs font-bold uppercase tracking-widest mt-4 mb-2">Top strengths</p>
              <div className="flex flex-wrap justify-center gap-2">
                {p.strengths.map((s) => (
                  <span key={s} className="bg-red text-white rounded-full px-4 py-1.5 font-bold text-sm">
                    {SKILLS.find((x) => x.key === s)?.emoji} {skillLabel(s)}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        <ProBlock label="You're most similar to:" pro={p.similar}>
          <p className="text-navy/80">{similarWhy(ans, p.similar)}</p>
        </ProBlock>

        <ProBlock label="The player you should watch:" pro={p.watch}>
          <p className="text-navy/80 mb-2">
            Great for <strong>{skillLabel(watchInfo.skill).toLowerCase()}</strong>. {watchInfo.why}
          </p>
          <p className="text-navy font-bold text-sm mb-1">Watch for:</p>
          <ul className="list-disc pl-5 text-navy/80 space-y-0.5">
            {watchInfo.watchFor.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </ProBlock>

        {p.improve.length > 0 && (
          <div className="px-6 py-6 border-t border-navy/10">
            <p className="text-red font-bold uppercase tracking-widest text-xs mb-3">Working on</p>
            <div className="grid gap-2.5">
              {p.improve.map((k) => {
                const t = TRAINING_AREAS[k];
                return (
                  <Link key={k} href={t.href} className="flex items-center gap-3 rounded-2xl border-2 border-navy/10 px-4 py-3 hover:border-navy/30 transition-all">
                    <span className="text-2xl" aria-hidden>
                      {SKILLS.find((x) => x.key === k)?.emoji}
                    </span>
                    <span className="flex-1">
                      <span className="block font-bold text-navy">{skillLabel(k)}</span>
                      <span className="block text-sm text-navy/65">
                        Train it: {t.area}. {t.line}
                      </span>
                    </span>
                    <span className="text-red font-bold" aria-hidden>
                      →
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {mine ? (
        <div className="mt-8 text-center">
          <p className="text-navy font-bold mb-3">Share your Player Profile</p>
          <ShareButtons url={shareUrl} text={shareText} cardUrl={cardUrl} />
        </div>
      ) : (
        <div className="mt-8 text-center">
          <p className="text-navy font-bold text-lg mb-3">Which pro do YOU play like?</p>
          <button
            type="button"
            onClick={onRestart}
            className="inline-block bg-red hover:bg-red-dark text-white px-10 py-4 rounded-full font-bold text-lg shadow-[0_4px_20px_rgba(220,55,62,0.35)]"
          >
            Take the quiz ⚽
          </button>
        </div>
      )}

      {/* CTA */}
      <div className="mt-10 bg-navy rounded-3xl px-6 py-8 text-center text-white">
        <h2 className="text-[34px] leading-none mb-2" style={bebas}>
          Get better at it, starting this week
        </h2>
        <p className="text-white/80 mb-5">
          Easy follow-along videos you can do at home. Try the free 7-day plan and start on what you want to improve.
        </p>
        <Link href={FREE_PLAN_HREF} className="inline-block bg-red hover:bg-red-dark text-white px-8 py-4 rounded-full font-bold text-lg">
          Start the free 7-day plan →
        </Link>
      </div>

      {mine && (
        <div className="mt-6 text-center">
          <button type="button" onClick={onRestart} className="text-navy/70 font-bold underline">
            Take it again
          </button>
        </div>
      )}
    </section>
  );
}

function ProBlock({ label, pro, children }: { label: string; pro: Pro; children: React.ReactNode }) {
  return (
    <div className="px-6 py-6 border-t border-navy/10">
      <p className="text-red font-bold uppercase tracking-widest text-xs mb-3">{label}</p>
      <div className="flex gap-4 items-start">
        <ProAvatar name={pro.name} initials={initials(pro.name)} src={`/quiz/players/${pro.slug}.jpg`} useImage={PLAYER_ART_READY} size={72} />
        <div className="flex-1 min-w-0">
          <p className="text-navy text-[30px] leading-none" style={bebas}>
            {pro.name}
          </p>
          <p className="text-navy/60 font-bold text-sm mb-2">
            {pro.title} · {pro.country}
          </p>
          {children}
        </div>
      </div>
    </div>
  );
}

