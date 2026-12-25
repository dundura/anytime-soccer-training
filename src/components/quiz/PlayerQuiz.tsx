'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  PLAYER_ART_READY,
  HERO_IMAGE_WEB,
  CARD_BG_IMAGE_WEB,
  proImage,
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
import { ProgressBar, Tile, PickTile, ProAvatar, Confetti, ShareButtons, SlashMark, display, capCls } from './QuizBits';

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
    <section className="max-w-[660px] mx-auto px-4 pt-[22px] md:pt-[30px] pb-10">
      {step === 0 && (
        <div className={paperCls}>
          <div
            className="relative bg-navy text-white min-h-[216px] md:min-h-[320px] px-3.5 pt-3 pb-12 md:px-[22px] md:pt-[22px] md:pb-[76px]"
            style={{ backgroundImage: `url(${HERO_IMAGE_WEB})`, backgroundSize: '100% 100%', backgroundPosition: 'right center' }}
          >
            <span className={`inline-block bg-red text-white rounded-full px-2 py-1.5 md:px-3 md:py-[7px] text-[9px] md:text-[11px] font-bold tracking-[0.85px] uppercase`}>
              Free player quiz · 2 minutes
            </span>
            <h1 className="mt-3 max-w-[48%] md:max-w-[45%] text-[28px] md:text-[39px] leading-[1.05] md:leading-[1.12] [text-wrap:balance]" style={display}>
              {QUIZ_TITLE}
            </h1>
          </div>
          <form
            className="p-5 md:p-[22px]"
            onSubmit={(e) => {
              e.preventDefault();
              next();
            }}
          >
            <p className="mb-[22px] text-[16px] leading-[1.48]">
              Pick your position and your strengths. Find out which pro you&rsquo;re most similar to, and the player you should watch to get
              even better.
            </p>
            <label className="block text-sm font-bold">
              Your first name (optional, for your card)
              <input
                type="text"
                value={a.name}
                maxLength={20}
                onChange={(e) => setA({ ...a, name: e.target.value })}
                autoComplete="off"
                placeholder="e.g. Sam"
                className="block w-full mt-[7px] mb-[18px] rounded-[13px] border-2 border-[#dae3ee] bg-white p-[13px] text-base font-normal text-navy focus:border-navy outline-none"
              />
            </label>
            <button type="submit" className={primaryCls}>
              Start the quiz ⚽
            </button>
          </form>
        </div>
      )}

      {step > 0 && (
        <>
          <div className="flex items-center gap-3.5 mb-6">
            <button type="button" onClick={back} className="shrink-0 rounded-full bg-white px-[17px] py-2.5 font-bold text-sm text-navy hover:brightness-95">
              Back
            </button>
            <ProgressBar step={step} total={TOTAL} />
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

const paperCls = 'bg-white rounded-[22px] shadow-[0_8px_26px_rgba(15,49,84,0.07)] overflow-hidden';
const ctaCls =
  'min-h-[54px] inline-flex items-center justify-center gap-2 rounded-full bg-red text-white font-bold px-5 shadow-[0_5px_12px_rgba(220,55,62,0.19)] transition-all hover:-translate-y-px hover:brightness-110 disabled:bg-[#dce4ec] disabled:text-[#66798e] disabled:shadow-none disabled:translate-y-0 disabled:brightness-100';
const primaryCls = `${ctaCls} w-full text-[17px]`;
const pitchStyle = { backgroundImage: `url(${CARD_BG_IMAGE_WEB})`, backgroundSize: 'cover', backgroundPosition: 'center' } as const;
const qTitleCls = 'text-[35px] md:text-[44px] leading-[1.12] [text-wrap:balance]';

function Question({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <SlashMark />
      <h2 className={`${qTitleCls} mb-5`} style={display}>
        {title}
      </h2>
      <div className="grid gap-[11px]">{children}</div>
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
      <SlashMark />
      <h2 className={`${qTitleCls} mb-3`} style={display}>
        {title}
      </h2>
      <p className="text-[15px] mb-4">
        {hint} · <b className="text-[#c92730]">{picked.length} picked</b>
      </p>
      <div className="grid grid-cols-2 gap-2.5 md:gap-[11px] mb-5">
        {options.map((o) => {
          const sel = picked.includes(o.key);
          return <PickTile key={o.key} emoji={o.emoji} label={o.label} selected={sel} disabled={full && !sel} onClick={() => onToggle(o.key)} />;
        })}
      </div>
      <button type="button" onClick={onNext} disabled={picked.length === 0} className={primaryCls}>
        {picked.length === 0 ? 'Pick at least 1' : 'Next →'}
      </button>
    </div>
  );
}

/** Static confetti bits beside the trophy (same pattern as the design). */
function Bits() {
  const colors = ['#DC373E', '#0F3154', '#FBBF24'];
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {Array.from({ length: 34 }, (_, i) => (
        <i
          key={i}
          className="absolute w-[5px] h-[11px]"
          style={{ left: `${(i % 2 ? 74 : 1) + ((i * 17) % 24)}%`, top: `${(i * 23) % 53}%`, background: colors[i % 3], transform: `rotate(${i * 71}deg)` }}
        />
      ))}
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
    <section className="max-w-[660px] mx-auto px-4 pt-[22px] md:pt-[30px] pb-10">
      {mine && <Confetti />}
      <div className="relative text-center mb-5">
        {mine ? (
          <>
            <Bits />
            <div className="relative text-[50px] leading-none mb-[5px]" aria-hidden>
              🏆
            </div>
            <p className={`relative ${capCls} text-[#c92730]`}>Quiz complete!</p>
          </>
        ) : (
          <span className="inline-block bg-red text-white rounded-full px-3 py-[7px] text-[11px] font-bold tracking-[0.85px] uppercase">Shared Player Profile</span>
        )}
        <h1 className="relative mt-[9px] text-[34px] md:text-[44px] leading-[1.12] [text-wrap:balance]" style={display}>
          {who} Player Profile
        </h1>
      </div>

      <div className={paperCls}>
        {/* Position + strengths */}
        <div className="bg-navy text-white text-center px-2.5 py-[25px]" style={pitchStyle}>
          <p className={capCls}>Position</p>
          <p className="text-[48px] md:text-[56px] leading-[1.12] mt-[5px] mb-[18px]" style={display}>
            {POSITIONS.find((x) => x.key === p.position)?.emoji} {positionLabel(p.position)}
          </p>
          {p.strengths.length > 0 && (
            <>
              <p className={capCls}>Top strengths</p>
              <div className="flex flex-wrap justify-center gap-[7px] mt-2.5">
                {p.strengths.map((s) => (
                  <span key={s} className="bg-red text-white rounded-full px-2.5 md:px-3 py-[7px] font-bold text-[13px] md:text-sm">
                    {SKILLS.find((x) => x.key === s)?.emoji} {skillLabel(s)}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        <ProBlock label="You're most similar to:" pro={p.similar}>
          <p>{similarWhy(ans, p.similar)}</p>
        </ProBlock>

        <ProBlock label="The player you should watch:" pro={p.watch}>
          <p>
            Great for <strong>{skillLabel(watchInfo.skill).toLowerCase()}</strong>. {watchInfo.why}
          </p>
          <div className="bg-[#eff5fb] rounded-[14px] p-3.5 mt-3.5 text-[15px]">
            <p className="font-bold">Watch for:</p>
            <ul className="list-disc pl-5 mt-[5px] marker:text-red">
              {watchInfo.watchFor.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          </div>
        </ProBlock>

        {p.improve.length > 0 && (
          <div className="px-[18px] py-[21px] md:p-6">
            <p className={`${capCls} text-[#c92730]`}>Working on</p>
            {p.improve.map((k) => {
              const t = TRAINING_AREAS[k];
              return (
                <Link
                  key={k}
                  href={t.href}
                  className="flex items-center gap-2.5 mt-3 rounded-2xl border-2 border-[#e1eaf3] p-3 leading-[1.32] hover:border-navy/30 transition-all"
                >
                  <span className="w-[35px] text-[21px] text-center shrink-0" aria-hidden>
                    {SKILLS.find((x) => x.key === k)?.emoji}
                  </span>
                  <span className="flex-1 font-bold text-[17px]">
                    {skillLabel(k)}
                    <span className="block text-sm font-normal text-[#496583] mt-[3px]">
                      Train it: {t.area}. {t.line}
                    </span>
                  </span>
                  <span className="text-red text-xl ml-auto" aria-hidden>
                    →
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {mine ? (
        <>
          <div className="my-[26px] text-center">
            <p className="font-bold">Share your Player Profile</p>
            <ShareButtons url={shareUrl} text={shareText} cardUrl={cardUrl} />
          </div>
          <div className="bg-navy text-white text-center rounded-[22px] px-4 py-6 md:p-[29px]" style={pitchStyle}>
            <SlashMark center />
            <h2 className="text-[28px] md:text-[32px] leading-[1.12] [text-wrap:balance]" style={display}>
              Get better at it, starting this week.
            </h2>
            <p className="mt-[13px] text-white/90">
              Easy follow-along videos you can do at home. Try the free 7-day plan and start on what you want to improve.
            </p>
            <Link href={FREE_PLAN_HREF} className={`${ctaCls} mt-5 text-base`}>
              Start the free 7-day plan →
            </Link>
          </div>
          <button type="button" onClick={onRestart} className="block mx-auto mt-3 px-5 py-3 font-bold underline">
            Take it again
          </button>
        </>
      ) : (
        <div className="mt-6 bg-navy text-white text-center rounded-[22px] px-4 py-6 md:p-[29px]" style={pitchStyle}>
          <SlashMark center />
          <h2 className="text-[28px] md:text-[32px] leading-[1.12] [text-wrap:balance]" style={display}>
            Which pro do YOU play like?
          </h2>
          <button type="button" onClick={onRestart} className={`${ctaCls} mt-5 text-base`}>
            Take the quiz ⚽
          </button>
        </div>
      )}
    </section>
  );
}

function ProBlock({ label, pro, children }: { label: string; pro: Pro; children: React.ReactNode }) {
  return (
    <div className="px-[18px] py-[21px] md:p-6 border-b border-[#dae3ee]">
      <p className={`${capCls} text-[#c92730]`}>{label}</p>
      <div className="flex items-center gap-3.5 mt-3.5 mb-[13px]">
        <ProAvatar name={pro.name} initials={initials(pro.name)} src={proImage(pro.slug)} useImage={PLAYER_ART_READY} size={80} sizeCls="w-20 h-20 md:w-[92px] md:h-[92px]" />
        <div className="flex-1 min-w-0">
          <p className="text-[27px] md:text-[32px] leading-[1.12]" style={display}>
            {pro.name}
          </p>
          <p className="text-sm font-bold text-[#496583] mt-1">
            {pro.title} · {pro.country}
          </p>
        </div>
      </div>
      {children}
    </div>
  );
}
