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
  proImage,
  HERO_IMAGE,
  CARD_BG_IMAGE,
  type Pro,
} from '@/data/quiz/playerQuiz';

const FONT_DIR = join(process.cwd(), 'src/app/quiz/what-type-of-soccer-player-are-you/card');
let fontsPromise: Promise<{ name: string; data: Buffer; weight: 400 | 700; style: 'normal' }[]> | null = null;
function loadFonts() {
  fontsPromise ??= Promise.all([
    readFile(join(FONT_DIR, 'Anton-Regular.ttf')).then((data) => ({ name: 'Anton', data, weight: 400 as const, style: 'normal' as const })),
    readFile(join(FONT_DIR, 'DMSans_400Regular.woff')).then((data) => ({ name: 'DM Sans', data, weight: 400 as const, style: 'normal' as const })),
    readFile(join(FONT_DIR, 'DMSans_700Bold.woff')).then((data) => ({ name: 'DM Sans', data, weight: 700 as const, style: 'normal' as const })),
  ]);
  return fontsPromise;
}
const ANTON = { fontFamily: 'Anton', fontWeight: 400, textTransform: 'uppercase' } as const;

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
  // Read the art straight from public/ (works on protected previews too); fall back to the URL.
  const src = async (path: string) => {
    try {
      const buf = await readFile(join(process.cwd(), 'public', path));
      return `data:image/jpeg;base64,${buf.toString('base64')}`;
    } catch {
      return abs(path);
    }
  };
  const imgs: Record<string, string> = {};
  if (PLAYER_ART_READY) {
    const paths = p ? [CARD_BG_IMAGE, proImage(p.similar.slug, true), proImage(p.watch.slug, true)] : [HERO_IMAGE];
    await Promise.all(paths.map(async (x) => (imgs[x] = await src(x))));
  }
  const avatar = (pro: Pro) =>
    PLAYER_ART_READY ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={imgs[proImage(pro.slug, true)]}
        width={116}
        height={116}
        alt=""
        style={{ borderRadius: 999, objectFit: 'cover', border: '4px solid white', boxShadow: '0 0 0 2px #dbe6f2', flexShrink: 0 }}
      />
    ) : (
      <div style={{ display: 'flex', width: 116, height: 116, borderRadius: 999, background: NAVY, color: 'white', alignItems: 'center', justifyContent: 'center', fontSize: 50, flexShrink: 0, ...ANTON }}>
        {initials(pro.name)}
      </div>
    );

  const footer = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, position: 'absolute', left: 60, bottom: 42 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={LOGO} width={48} height={56} alt="" style={{ objectFit: 'contain' }} />
      <div style={{ display: 'flex', color: 'white', fontSize: 22, fontWeight: 700 }}>Anytime Soccer Training</div>
    </div>
  );

  if (!p) {
    return new ImageResponse(
      (
        <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', background: NAVY, padding: '56px 56px 90px', position: 'relative', fontFamily: 'DM Sans' }}>
          {PLAYER_ART_READY && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imgs[HERO_IMAGE]} width={1200} height={630} alt="" style={{ position: 'absolute', left: 0, top: 0 }} />
          )}
          <div style={{ display: 'flex', color: RED, fontSize: 30, fontWeight: 700, letterSpacing: 4 }}>FREE PLAYER QUIZ</div>
          <div style={{ display: 'flex', color: 'white', fontSize: 92, ...ANTON, lineHeight: 1.08, marginTop: 12, maxWidth: 620 }}>{QUIZ_TITLE}</div>
          <div style={{ display: 'flex', color: 'rgba(255,255,255,0.85)', fontSize: 30, marginTop: 20, maxWidth: 600 }}>Find the pro you play like, and the player you should watch.</div>
          {/* hero.jpg already carries the AST shield bottom-left */}
          {!PLAYER_ART_READY && footer}
        </div>
      ),
      opts,
    );
  }

  const cap = (t: string, color = 'white') => <div style={{ display: 'flex', color, fontSize: 17, fontWeight: 700, letterSpacing: 1.5 }}>{t}</div>;
  const proBlock = (heading: string, pro: Pro, divider: boolean) => (
    <div style={{ display: 'flex', flexDirection: 'column', padding: '30px 24px', borderBottom: divider ? '1px solid #dae3ee' : 'none' }}>
      {cap(heading, RED)}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 14 }}>
        {avatar(pro)}
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ display: 'flex', color: NAVY, fontSize: pro.name.length > 16 ? 32 : 39, ...ANTON, lineHeight: 1.12 }}>{pro.name}</div>
          <div style={{ display: 'flex', color: '#496583', fontSize: 18, fontWeight: 700, marginTop: 4 }}>
            {pro.title} · {pro.country}
          </div>
        </div>
      </div>
    </div>
  );

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: NAVY, padding: 60, gap: 32, position: 'relative', fontFamily: 'DM Sans' }}>
        {PLAYER_ART_READY && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={imgs[CARD_BG_IMAGE]} width={1200} height={630} alt="" style={{ position: 'absolute', left: 0, top: 0 }} />
        )}
        <div style={{ display: 'flex', flexDirection: 'column', width: 508 }}>
          <div style={{ display: 'flex', color: 'white', fontSize: 39, ...ANTON, lineHeight: 1.12 }}>{p.name ? `${p.name}'s` : 'My'} Player Profile</div>
          <div style={{ display: 'flex', color: 'white', fontSize: 90, ...ANTON, lineHeight: 1.12, margin: '10px 0 20px' }}>{positionLabel(p.position)}</div>
          {p.strengths.length > 0 && cap('TOP STRENGTHS')}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, margin: '14px 0 24px' }}>
            {p.strengths.map((s) => (
              <div key={s} style={{ display: 'flex', background: RED, color: 'white', fontSize: 19, fontWeight: 700, borderRadius: 999, padding: '8px 14px' }}>
                {skillLabel(s)}
              </div>
            ))}
          </div>
          {p.improve.length > 0 && cap('WORKING ON')}
          {p.improve.length > 0 && <div style={{ display: 'flex', color: 'white', fontSize: 23, marginTop: 10 }}>{p.improve.map(skillLabel).join(' · ')}</div>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', flex: 1 }}>
          <div style={{ display: 'flex', flexDirection: 'column', background: 'white', borderRadius: 22 }}>
            {proBlock("YOU'RE MOST SIMILAR TO:", p.similar, true)}
            {proBlock('THE PLAYER YOU SHOULD WATCH:', p.watch, false)}
          </div>
        </div>
        {footer}
      </div>
    ),
    opts,
  );
}
