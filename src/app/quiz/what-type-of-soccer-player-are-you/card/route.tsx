import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import {
  decodeProfile,
  positionLabel,
  skillLabel,
  initials,
  QUIZ_TITLE,
  PLAYER_ART_READY,
  HERO_IMAGE,
  CARD_BG_IMAGE,
  type Pro,
} from '@/data/quiz/playerQuiz';

const FONT_DIR = join(process.cwd(), 'src/app/quiz/what-type-of-soccer-player-are-you/card');
let fontsPromise: Promise<{ name: string; data: Buffer; weight: 400 | 700; style: 'normal' }[]> | null = null;
function loadFonts() {
  fontsPromise ??= Promise.all([
    readFile(join(FONT_DIR, 'BebasNeue-Regular.ttf')).then((data) => ({ name: 'Bebas', data, weight: 400 as const, style: 'normal' as const })),
    readFile(join(FONT_DIR, 'DMSans_400Regular.woff')).then((data) => ({ name: 'DM Sans', data, weight: 400 as const, style: 'normal' as const })),
    readFile(join(FONT_DIR, 'DMSans_700Bold.woff')).then((data) => ({ name: 'DM Sans', data, weight: 700 as const, style: 'normal' as const })),
  ]);
  return fontsPromise;
}
const BEBAS = { fontFamily: 'Bebas', fontWeight: 400 } as const;

/**
 * 1200x630 share card for a Player Profile (used as og:image and "Save my card").
 * With no profile params it renders the general quiz card.
 */

const LOGO = 'https://media.anytime-soccer.com/wp-content/uploads/2026/02/ast_logo_shield_only_blue.png';
const NAVY = '#0F3154';
const RED = '#DC373E';

export async function GET(req: Request) {
  const url = new URL(req.url);
  const p = decodeProfile((k) => url.searchParams.get(k));
  const fonts = await loadFonts();
  const opts = { width: 1200, height: 630, fonts, headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=31536000, immutable' } };
  const abs = (path: string) => `${url.origin}${path}`;
  const avatar = (pro: Pro) =>
    PLAYER_ART_READY ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={abs(`/quiz/players/${pro.slug}.jpg`)} width={96} height={96} alt="" style={{ borderRadius: 999, objectFit: 'cover' }} />
    ) : (
      <div style={{ display: 'flex', width: 96, height: 96, borderRadius: 999, background: NAVY, color: 'white', alignItems: 'center', justifyContent: 'center', fontSize: 44, ...BEBAS }}>
        {initials(pro.name)}
      </div>
    );

  const footer = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, position: 'absolute', left: 56, bottom: 36 }}>
      <div style={{ display: 'flex', background: 'white', borderRadius: 999, padding: 6 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={LOGO} width={44} height={44} alt="" />
      </div>
      <div style={{ display: 'flex', color: 'white', fontSize: 26, fontWeight: 700 }}>Anytime Soccer Training</div>
    </div>
  );

  if (!p) {
    return new ImageResponse(
      (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: NAVY, padding: 56, position: 'relative', fontFamily: 'DM Sans' }}>
          {PLAYER_ART_READY && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={abs(HERO_IMAGE)} width={1200} height={630} alt="" style={{ position: 'absolute', left: 0, top: 0 }} />
          )}
          <div style={{ display: 'flex', color: RED, fontSize: 30, fontWeight: 700, letterSpacing: 4 }}>FREE PLAYER QUIZ</div>
          <div style={{ display: 'flex', color: 'white', fontSize: 128, ...BEBAS, lineHeight: 1, marginTop: 12, maxWidth: 1000 }}>{QUIZ_TITLE}</div>
          <div style={{ display: 'flex', color: 'rgba(255,255,255,0.8)', fontSize: 34, marginTop: 24 }}>Find the pro you play like, and the player you should watch.</div>
          {footer}
        </div>
      ),
      opts,
    );
  }

  const label = (t: string) => <div style={{ display: 'flex', color: RED, fontSize: 19, fontWeight: 700, letterSpacing: 2 }}>{t}</div>;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: NAVY, padding: 56, position: 'relative', fontFamily: 'DM Sans' }}>
        {PLAYER_ART_READY && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={abs(CARD_BG_IMAGE)} width={1200} height={630} alt="" style={{ position: 'absolute', left: 0, top: 0 }} />
        )}
        <div style={{ display: 'flex', flexDirection: 'column', width: 520 }}>
          <div style={{ display: 'flex', color: 'rgba(255,255,255,0.75)', fontSize: 26, fontWeight: 700 }}>
            {p.name ? `${p.name}'s` : 'My'} Player Profile
          </div>
          <div style={{ display: 'flex', color: 'white', fontSize: 120, ...BEBAS, lineHeight: 1, marginTop: 6 }}>{positionLabel(p.position)}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
            {p.strengths.map((s) => (
              <div key={s} style={{ display: 'flex', background: RED, color: 'white', fontSize: 26, fontWeight: 700, borderRadius: 999, padding: '8px 20px' }}>
                {skillLabel(s)}
              </div>
            ))}
          </div>
          {p.improve.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', marginTop: 26 }}>
              {label('WORKING ON')}
              <div style={{ display: 'flex', color: 'white', fontSize: 28, fontWeight: 700, marginTop: 6 }}>{p.improve.map(skillLabel).join(' · ')}</div>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 22, flex: 1, paddingBottom: 60 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, background: 'white', borderRadius: 28, padding: '22px 26px' }}>
            {avatar(p.similar)}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {label("YOU'RE MOST SIMILAR TO:")}
              <div style={{ display: 'flex', color: NAVY, fontSize: 56, ...BEBAS, lineHeight: 1, marginTop: 6 }}>{p.similar.name}</div>
              <div style={{ display: 'flex', color: 'rgba(15,49,84,0.65)', fontSize: 22, fontWeight: 700 }}>{p.similar.title}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, background: 'white', borderRadius: 28, padding: '22px 26px' }}>
            {avatar(p.watch)}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {label('THE PLAYER YOU SHOULD WATCH:')}
              <div style={{ display: 'flex', color: NAVY, fontSize: 56, ...BEBAS, lineHeight: 1, marginTop: 6 }}>{p.watch.name}</div>
              <div style={{ display: 'flex', color: 'rgba(15,49,84,0.65)', fontSize: 22, fontWeight: 700 }}>{p.watch.title}</div>
            </div>
          </div>
        </div>
        {footer}
      </div>
    ),
    opts,
  );
}
