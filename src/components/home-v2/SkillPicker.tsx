'use client';

import { useState } from 'react';

// Homepage 7-day plan skill selector (approved design, Neil 2026-12-25).
// Tabs show the design's still photos; the demo plays the site's real training clip
// for that skill (same Bunny MP4s as TabbedVideoSection), muted and looping.
const SKILLS = [
  { name: 'Ball mastery', thumb: '/ast-home/v2/ball-mastery-240.webp', poster: '/ast-home/v2/ball-mastery.webp', tip: 'Keep the ball close with quick touches using both feet.', mp4: 'https://vz-61d41acf-acf.b-cdn.net/207aad0d-a703-42a8-a6a4-3974a27be429/play_720p.mp4' },
  { name: 'Dribbling', thumb: '/ast-home/v2/skill-strip-240.webp', poster: '/ast-home/v2/skill-strip.webp', tip: 'Change direction at each cone, then accelerate into space.', mp4: 'https://vz-61d41acf-acf.b-cdn.net/fdc38f95-1a3d-48ee-ac06-0aef5c925e1d/play_720p.mp4' },
  { name: 'Juggling', thumb: '/ast-home/v2/juggling-240.webp', poster: '/ast-home/v2/juggling.webp', tip: 'Start with one touch and a catch. Try it with each foot.', mp4: 'https://vz-61d41acf-acf.b-cdn.net/686e7576-4a74-4d42-af05-2a4f73aa362a/play_720p.mp4' },
  { name: 'Passing', thumb: '/ast-home/v2/passing-240.webp', poster: '/ast-home/v2/passing.webp', tip: 'Pass against a wall. Take a soft first touch as the ball comes back.', mp4: 'https://vz-61d41acf-acf.b-cdn.net/d3a89428-ecab-493f-a16e-2fb4b87970c5/play_720p.mp4' },
  { name: '1v1', thumb: '/ast-home/v2/one-v-one-240.webp', poster: '/ast-home/v2/one-v-one.webp', tip: 'Fake one way, then take a quick touch past your defender.', mp4: 'https://vz-61d41acf-acf.b-cdn.net/ab40df6d-b4dc-4825-a632-ad8a5f02f764/play_720p.mp4' },
];

export default function SkillPicker() {
  const [active, setActive] = useState(0);
  const s = SKILLS[active];
  return (
    <div className="training">
      <div className="tabs" role="group" aria-label="Training skills">
        {SKILLS.map((k, i) => (
          <button key={k.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            <img src={k.thumb} alt="" width={240} height={160} loading="lazy" decoding="async" />
            {k.name}
          </button>
        ))}
      </div>
      <div className="demo">
        <video key={s.name} src={s.mp4} poster={s.poster} autoPlay muted loop playsInline preload="metadata" aria-label={`${s.name} training clip`} />
        <div>
          <small>{s.name}</small>
          <strong aria-live="polite">{s.tip}</strong>
        </div>
      </div>
    </div>
  );
}
