'use client';

import { useEffect, useRef, useState } from 'react';

/** 20-second practice timer under the move video (separate from playback). */
export default function MoveTimer({ seconds = 20 }: { seconds?: number }) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!running) return;
    tick.current = setInterval(() => {
      setLeft((t) => {
        if (t <= 1) { setRunning(false); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => { if (tick.current) clearInterval(tick.current); };
  }, [running]);

  const label = running ? 'Pause' : left === 0 ? 'Again' : left < seconds ? 'Resume' : `Start ${seconds}s`;
  const press = () => {
    if (running) { setRunning(false); return; }
    if (left === 0) setLeft(seconds);
    setRunning(true);
  };
  const reset = () => { setRunning(false); setLeft(seconds); };

  return (
    <div className="bg-navy text-white flex items-center justify-between gap-3 px-4 py-3">
      <strong className="mv-display text-3xl tabular-nums" aria-live="polite" aria-label={`${left} seconds left`}>
        0:{String(left).padStart(2, '0')}
      </strong>
      <div className="flex items-center gap-2">
        <button type="button" onClick={press} className="bg-red hover:bg-red-dark text-white font-bold text-sm px-4 py-2 rounded-lg transition-colors">{label}</button>
        <button type="button" onClick={reset} className="text-white font-bold text-sm px-2 py-2">Reset</button>
      </div>
    </div>
  );
}
