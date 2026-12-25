'use client';

/**
 * Shared building blocks for the AST quizzes: progress bar, answer tiles,
 * confetti, pro avatar with initials fallback, and share buttons.
 */

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

const noopSubscribe = () => () => {};

/** Headline font (Anton, loaded on the quiz page as --font-anton). */
export const display = { fontFamily: "var(--font-anton), Anton, 'Bebas Neue', sans-serif", fontWeight: 400, textTransform: 'uppercase' } as const;

/** Small bold caps label (POSITION, YOU'RE MOST SIMILAR TO:, ...). */
export const capCls = 'text-[11px] leading-[1.3] font-bold tracking-[1.2px] uppercase';

/** Two red slanted bars with a white gap, above question headings and CTA panels. */
export function SlashMark({ center = false }: { center?: boolean }) {
  return (
    <span
      aria-hidden
      className={`block w-[38px] h-1.5 bg-red -skew-x-[24deg] ${center ? 'mx-auto mb-4' : 'ml-0.5 mb-3'}`}
      style={{ boxShadow: '7px 0 white, 14px 0 #DC373E' }}
    />
  );
}

export function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = Math.round((step / total) * 100);
  return (
    <div className="flex-1 flex items-center gap-3.5" aria-label={`Question ${step} of ${total}`}>
      <div className="flex-1 h-[9px] rounded-full bg-[#d1deea] overflow-hidden">
        <div className="h-full bg-red rounded-full transition-all duration-300" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-sm font-bold whitespace-nowrap">
        {step} of {total}
      </span>
    </div>
  );
}

/** Big single-pick answer row: emoji in a soft square, label (+ sub line), chevron. */
export function Tile({
  emoji,
  label,
  sub,
  selected,
  onClick,
}: {
  emoji: string;
  label: string;
  sub?: string;
  selected?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`w-full min-h-[80px] flex items-center gap-[11px] md:gap-3.5 text-left rounded-2xl border-2 px-3 md:px-[15px] py-3 font-bold text-[17px] leading-[1.32] transition-all active:scale-[0.98] hover:-translate-y-px ${
        selected ? 'border-navy bg-navy text-white' : 'border-transparent bg-white text-navy shadow-[0_3px_0_#d9e3ee]'
      }`}
    >
      <span className={`w-[46px] h-[46px] rounded-[14px] grid place-items-center text-[26px] shrink-0 ${selected ? 'bg-white/10' : 'bg-[#ecf3fb]'}`} aria-hidden>
        {emoji}
      </span>
      <span className="flex-1">
        {label}
        {sub && <span className={`block text-sm font-normal mt-[3px] ${selected ? 'text-white/80' : 'text-[#496583]'}`}>{sub}</span>}
      </span>
      <span className={`ml-auto text-[26px] leading-none font-normal ${selected ? 'text-white/70' : 'text-[#7891a9]'}`} style={{ fontFamily: 'Arial, sans-serif' }} aria-hidden>
        ›
      </span>
    </button>
  );
}

/** Two-column multi-pick chip: navy with a red check when picked, grey when the max is reached. */
export function PickTile({
  emoji,
  label,
  selected,
  disabled,
  onClick,
}: {
  emoji: string;
  label: string;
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
      className={`relative w-full min-h-[65px] flex items-center gap-[7px] text-left rounded-2xl border-2 p-[9px] font-bold text-sm md:text-[15px] leading-[1.32] transition-all active:scale-[0.98] ${
        selected
          ? 'border-navy bg-navy text-white'
          : disabled
            ? 'border-transparent bg-[#dce4ec] text-[#66798e] cursor-default'
            : 'border-transparent bg-white text-navy shadow-[0_3px_0_#d9e3ee] hover:-translate-y-px'
      }`}
    >
      <span className={`w-[30px] text-[23px] text-center shrink-0 ${disabled ? 'grayscale-[0.7] opacity-70' : ''}`} aria-hidden>
        {emoji}
      </span>
      <span className="flex-1">{label}</span>
      {selected && (
        <span
          className="absolute -right-1 -top-[5px] w-[21px] h-[21px] rounded-full bg-red border-2 border-white text-white grid place-items-center text-[12px] font-bold"
          style={{ fontFamily: 'Arial, sans-serif' }}
          aria-hidden
        >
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
  size = 92,
  sizeCls,
}: {
  name: string;
  initials: string;
  src: string;
  useImage: boolean;
  size?: number;
  /** Responsive size classes; when set they replace the fixed pixel size. */
  sizeCls?: string;
}) {
  const [failed, setFailed] = useState(false);
  const ring = 'rounded-full border-4 border-white shrink-0 shadow-[0_0_0_2px_#dbe6f2,0_5px_10px_rgba(15,49,84,0.1)]';
  if (useImage && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        width={size}
        height={size}
        loading="lazy"
        onError={() => setFailed(true)}
        className={`${ring} object-cover bg-[#cdeefa] ${sizeCls ?? ''}`}
        style={sizeCls ? undefined : { width: size, height: size }}
      />
    );
  }
  return (
    <div
      aria-label={name}
      className={`${ring} bg-navy text-white flex items-center justify-center ${sizeCls ?? ''}`}
      style={{ ...(sizeCls ? {} : { width: size, height: size }), fontSize: size * 0.38, ...display }}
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
    'inline-flex items-center justify-center rounded-full px-4 py-3 font-bold text-sm text-white transition-all hover:-translate-y-px hover:brightness-110';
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
    <div className="flex flex-wrap gap-[7px] justify-center mt-2.5">
      {canShare && (
        <button type="button" className={`${btn} bg-red`} onClick={() => navigator.share({ title: text, text, url }).catch(() => {})}>
          Share
        </button>
      )}
      <button type="button" className={`${btn} bg-navy`} onClick={copy}>
        {copied ? 'Copied!' : 'Copy link'}
      </button>
      <a className={`${btn} bg-navy`} href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`} target="_blank" rel="noopener noreferrer">
        Facebook
      </a>
      <a className={`${btn} bg-navy`} href={`https://twitter.com/intent/tweet?text=${enc(text)}&url=${enc(url)}`} target="_blank" rel="noopener noreferrer">
        X
      </a>
      <a className={`${btn} bg-navy`} href={`https://wa.me/?text=${enc(`${text} ${url}`)}`} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
      {cardUrl && (
        <a className={`${btn} bg-navy`} href={cardUrl} target="_blank" rel="noopener noreferrer" download>
          Save my card
        </a>
      )}
    </div>
  );
}
