'use client';

/**
 * Shared building blocks for the AST quizzes: progress bar, answer tiles,
 * confetti, pro avatar with initials fallback, and share buttons.
 */

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const noopSubscribe = () => () => {};

export const bebas = { fontFamily: "'Bebas Neue', sans-serif", letterSpacing: '0.02em' } as const;

export function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = Math.round((step / total) * 100);
  return (
    <div className="w-full" aria-label={`Question ${step} of ${total}`}>
      <div className="flex justify-between text-xs font-bold text-navy/60 mb-1.5">
        <span>
          {step} of {total}
        </span>
        <span>{pct}%</span>
      </div>
      <div className="h-2.5 rounded-full bg-navy/10 overflow-hidden">
        <div className="h-full bg-red rounded-full transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function Tile({
  emoji,
  label,
  sub,
  selected,
  disabled,
  onClick,
}: {
  emoji: string;
  label: string;
  sub?: string;
  selected?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={selected}
      className={`w-full min-h-[60px] flex items-center gap-3 text-left rounded-2xl border-2 px-4 py-3 font-bold text-[17px] transition-all active:scale-[0.98] ${
        selected
          ? 'border-red bg-red text-white shadow-[0_4px_16px_rgba(220,55,62,0.35)]'
          : disabled
            ? 'border-gray-200 bg-white text-navy/30 cursor-not-allowed'
            : 'border-navy/15 bg-white text-navy hover:border-navy/40 hover:-translate-y-0.5'
      }`}
    >
      <span className="text-2xl shrink-0" aria-hidden>
        {emoji}
      </span>
      <span className="flex-1">
        {label}
        {sub && <span className={`block text-sm font-semibold ${selected ? 'text-white/85' : 'text-navy/55'}`}>{sub}</span>}
      </span>
      {selected && (
        <span className="text-xl shrink-0" aria-hidden>
          ✓
        </span>
      )}
    </button>
  );
}

export function ProAvatar({
  name,
  initials,
  src,
  useImage,
  size = 88,
}: {
  name: string;
  initials: string;
  src: string;
  useImage: boolean;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);
  if (useImage && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        onError={() => setFailed(true)}
        className="rounded-full object-cover border-4 border-white shadow-md shrink-0"
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <div
      aria-label={name}
      className="rounded-full bg-navy text-white flex items-center justify-center border-4 border-white shadow-md shrink-0"
      style={{ width: size, height: size, fontSize: size * 0.38, ...bebas }}
    >
      {initials}
    </div>
  );
}

/** Lightweight canvas confetti burst; skipped for reduced-motion users. */
export function Confetti() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      c.width = window.innerWidth * dpr;
      c.height = window.innerHeight * dpr;
    };
    resize();
    const colors = ['#DC373E', '#0F3154', '#FFFFFF', '#FBBF24', '#1a4a7a'];
    const parts = Array.from({ length: 140 }, () => ({
      x: Math.random() * c.width,
      y: -Math.random() * c.height * 0.5,
      w: (6 + Math.random() * 6) * dpr,
      h: (8 + Math.random() * 8) * dpr,
      vy: (2 + Math.random() * 3) * dpr,
      vx: (Math.random() - 0.5) * 2 * dpr,
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      ctx.clearRect(0, 0, c.width, c.height);
      const fade = Math.max(0, 1 - (t - start - 2500) / 1000);
      for (const p of parts) {
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (fade > 0) raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, c.width, c.height);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas ref={ref} className="fixed inset-0 w-full h-full pointer-events-none z-50" aria-hidden />;
}

export function ShareButtons({ url, text, cardUrl }: { url: string; text: string; cardUrl?: string }) {
  const [copied, setCopied] = useState(false);
  const canShare = useSyncExternalStore(noopSubscribe, () => !!navigator.share, () => false);
  const enc = encodeURIComponent;
  const btn =
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-bold text-[15px] transition-all hover:-translate-y-0.5';
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const t = document.createElement('textarea');
      t.value = url;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="flex flex-wrap gap-2.5 justify-center">
      {canShare && (
        <button type="button" className={`${btn} bg-red text-white`} onClick={() => navigator.share({ title: text, text, url }).catch(() => {})}>
          📤 Share
        </button>
      )}
      <button type="button" className={`${btn} bg-navy text-white`} onClick={copy}>
        🔗 {copied ? 'Copied!' : 'Copy link'}
      </button>
      <a className={`${btn} bg-[#1877F2] text-white`} href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener noreferrer">
        Facebook
      </a>
      <a className={`${btn} bg-black text-white`} href={`https://twitter.com/intent/tweet?text=${enc(text)}&url=${enc(url)}`} target="_blank" rel="noopener noreferrer">
        X
      </a>
      <a className={`${btn} bg-[#25D366] text-white`} href={`https://wa.me/?text=${enc(`${text} ${url}`)}`} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      {cardUrl && (
        <a className={`${btn} bg-white text-navy border-2 border-navy/15`} href={cardUrl} target="_blank" rel="noopener noreferrer" download>
          🖼️ Save my card
        </a>
      )}
    </div>
  );
}
