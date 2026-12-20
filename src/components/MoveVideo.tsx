'use client';

import { useEffect, useState } from 'react';
import MovesUnlockForm, { isUnlocked } from './MovesUnlockForm';

/**
 * The move's YouTube Short. Moves past the free ones show a blurred poster and
 * the free account form until this browser is unlocked; the page text stays
 * open either way (Google reads the text, not the video).
 */
export default function MoveVideo({ youtubeId, slug, name, free, total }: { youtubeId: string; slug: string; name: string; free: boolean; total: number }) {
  const [open, setOpen] = useState(free);
  useEffect(() => {
    if (free) return;
    const t = setTimeout(() => setOpen(isUnlocked()), 0);
    return () => clearTimeout(t);
  }, [free]);

  if (open) {
    const src = `https://www.youtube.com/embed/${youtubeId}?autoplay=1&mute=1&loop=1&playlist=${youtubeId}&rel=0&playsinline=1&modestbranding=1&cc_load_policy=1`;
    return (
      <div className="aspect-[9/16] bg-black">
        <iframe src={src} title={`${name} soccer move video`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="w-full h-full border-0" />
      </div>
    );
  }
  return (
    <div className="relative aspect-[9/16] bg-navy overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/moves/${slug}.jpg`} alt="" className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-60" />
      <div className="absolute inset-0 flex flex-col justify-center p-5 text-white">
        <p className="font-extrabold text-xl leading-snug">Create a free account to watch {name}</p>
        <p className="text-white/85 text-sm mt-1 mb-4">All {total} skill moves open right away.</p>
        <div className="bg-white rounded-xl p-4 text-navy">
          <MovesUnlockForm compact total={total} onUnlocked={() => setOpen(true)} />
        </div>
      </div>
    </div>
  );
}
