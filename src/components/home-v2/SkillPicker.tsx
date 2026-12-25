'use client';

import { useState } from 'react';
import { TABS } from '@/components/TabbedVideoSection';

// Homepage training plan skill selector (Neil 2026-12-25): the approved tab design, with the
// live site's original thumbnails, clips and player from TabbedVideoSection
// (YouTube thumbnails; Bunny MP4 that autoplays muted and loops, no caption).
const NAMES: Record<string, string> = { 'Ball Mastery': 'Ball mastery' };

export default function SkillPicker() {
  const [active, setActive] = useState(0);
  const tab = TABS[active];
  return (
    <div className="training">
      <div className="tabs" role="group" aria-label="Training skills">
        {TABS.map((t, i) => (
          <button key={t.label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            <img src={`https://img.youtube.com/vi/${t.videoId}/mqdefault.jpg`} alt="" width={320} height={180} loading="lazy" decoding="async" />
            {NAMES[t.label] || t.label}
          </button>
        ))}
      </div>
      <div className="demo">
        <video key={tab.label} src={tab.mp4} autoPlay muted loop playsInline />
      </div>
    </div>
  );
}
