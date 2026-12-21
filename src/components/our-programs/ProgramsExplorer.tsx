'use client';

import { useEffect, useRef, useState } from 'react';

/* Video covers use the YouTube thumbnails (Neil 2026-12-20). Our Programs redesign (ChatGPT handoff, Neil 2026-12-20): skill picker, the "See how it works" video and
   the YouTube player popup. Server page renders the rest. */

type Skill = { name: string; img: string; cover: string; tag: string; title: string; copy: string; items: string[]; video: string };

// StoryBrand copy (Neil 2026-12-20): the child's problem, then the step-by-step answer. No promised results.
export const SKILLS: Skill[] = [
  { name: 'Ball Mastery', img: 'touch', cover: 'ball-mastery', tag: 'Keep the ball close', title: '1,000 Touches Everyday', copy: 'Losing the ball under pressure? Short daily sessions help your child keep it close with both feet.', items: ['1,000 Touch Ball Mastery', 'One-cone and two-cone drills', 'Lateral and dynamic footwork'], video: 'JRfulrCeTlM' },
  { name: 'Juggling', img: 'air', cover: 'juggling', tag: 'Control the ball in the air', title: 'Juggling & aerial control', copy: 'Struggling with balls in the air? Your child starts with one touch and a catch, then builds up step by step.', items: ['Beginner to advanced juggling', 'Partner and small-ball juggling', 'Aerial control and finishing'], video: 'COwB5MaoN_c' },
  { name: 'Dribbling & 1v1', img: 'duel', cover: 'dribbling', tag: 'Beat a defender', title: 'Dribbling, 1v1 & finishing', copy: 'Nervous about taking players on? Your child learns one move at a time, then uses it against a defender.', items: ['Freestyle and line-cone dribbling', '1v1 moves and games', 'Running with the ball and finishing'], video: 'l5yHsvwNXfs' },
  { name: 'And More', img: 'partner', cover: 'soccer-mom', tag: 'A parent\'s story', title: 'You don\'t need to know soccer', copy: 'She never played soccer, so she couldn\'t help her kids practice. Now they press play and follow along, and she watches them get better.', items: ['Passing, games and agility too', 'Step-by-step, follow-along videos', 'Train at home, any time'], video: 'fkHIe88Cwqo' },
];

const JOIN = '/pricing'; // Start training free goes to pricing (Neil 2026-12-20)

function usePlayer() {
  const ref = useRef<HTMLDialogElement>(null);
  const [clip, setClip] = useState<{ id: string; title: string } | null>(null);
  useEffect(() => { if (clip) ref.current?.showModal(); }, [clip]);
  const dialog = (
    <dialog ref={ref} className="op-dialog" onClose={() => setClip(null)} aria-label={clip?.title || 'Video'}>
      {clip && (
        <>
          <div className="op-row op-dbar"><span>{clip.title}</span><button type="button" className="op-btn" onClick={() => ref.current?.close()}>Close</button></div>
          <iframe title={clip.title} src={`https://www.youtube-nocookie.com/embed/${clip.id}?autoplay=1`} allow="autoplay; fullscreen" allowFullScreen />
          <a target="_blank" rel="noopener" href={`https://www.youtube.com/watch?v=${clip.id}`}>Open on YouTube ↗</a>
        </>
      )}
    </dialog>
  );
  return { play: (id: string, title: string) => setClip({ id, title }), dialog };
}

export function HowItWorksButton({ video }: { video: string }) {
  const { play, dialog } = usePlayer();
  return (
    <>
      <button type="button" className="op-watch" onClick={() => play(video, 'See how it works')}><span className="op-circle">▶</span>See how it works</button>
      {dialog}
    </>
  );
}

export default function ProgramsExplorer() {
  const [i, setI] = useState(0);
  const { play, dialog } = usePlayer();
  const s = SKILLS[i];
  return (
    <>
      <div className="op-tabs">
        {SKILLS.map((k, j) => (
          <button key={k.name} type="button" aria-pressed={i === j} onClick={() => setI(j)}>
            <img src={`/programs/${k.img}.webp`} alt="" />{k.name}
          </button>
        ))}
      </div>
      <div className="op-panel op-pair" aria-live="polite">
        <button type="button" className="op-cover" aria-label={`Play ${s.name} preview`} onClick={() => play(s.video, s.title)}>
          <img src={`/programs/thumbs/${s.cover}.jpg`} alt="" /><span className="op-circle">▶</span>
        </button>
        <div>
          <div className="op-eyebrow">{s.tag}</div>
          <h2>{s.title}</h2>
          <p>{s.copy}</p>
          <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
          <a className="op-btn" href={JOIN} style={{ marginTop: 6 }}>Start training free &nbsp;→</a>
        </div>
      </div>
      {dialog}
    </>
  );
}
