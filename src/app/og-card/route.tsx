import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { cardHeadline, OG_CARD_GROUPS, type OgCardGroup } from '@/lib/ogCard';

/*
 * Branded link-preview card (1200x630) for pages without an image of their own.
 * /og-card?g=<page|program|blog>&t=<title>. Drawn on request, then cached by the CDN.
 * Background: public/og-cards/ast-<g>.jpg when it exists (navy on the left fading into a photo
 * on the right; artwork from ChatGPT), else plain navy. Title sits on the left half.
 */

export const runtime = 'nodejs';

const NAVY = '#0F3154';
const RED = '#DC373E';

let assets: Promise<{ font: Buffer; logo: string }> | null = null;
function loadAssets() {
  assets ??= Promise.all([
    readFile(join(process.cwd(), 'src/app/og-card/Anton-Regular.ttf')),
    readFile(join(process.cwd(), 'src/app/og-card/ast-logo.png')),
  ]).then(([font, logo]) => ({ font, logo: `data:image/png;base64,${logo.toString('base64')}` }));
  return assets;
}

async function background(origin: string, group: OgCardGroup): Promise<string | null> {
  try {
    const res = await fetch(`${origin}/og-cards/ast-${group}.jpg`, { cache: 'force-cache' });
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !type.startsWith('image/')) return null;
    return `data:${type};base64,${Buffer.from(await res.arrayBuffer()).toString('base64')}`;
  } catch {
    return null;
  }
}

function fontSize(len: number): number {
  if (len <= 28) return 84;
  if (len <= 50) return 72;
  if (len <= 75) return 60;
  if (len <= 100) return 52;
  return 46;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const g = url.searchParams.get('g') as OgCardGroup;
  const group: OgCardGroup = OG_CARD_GROUPS.includes(g) ? g : 'page';
  const title = cardHeadline(url.searchParams.get('t') || '');

  const [{ font, logo }, bg] = await Promise.all([loadAssets(), background(url.origin, group)]);

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', backgroundColor: NAVY }}>
        {bg && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={bg} width={1200} height={630} alt="" style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, objectFit: 'cover' }} />
        )}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 660, height: '100%', padding: '56px 0 52px 64px' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={96} height={120} alt="" />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontFamily: 'Anton', fontSize: fontSize(title.length), lineHeight: 1.08, color: '#FFFFFF', letterSpacing: 0.5 }}>
              {title}
            </div>
            <div style={{ display: 'flex', width: 120, height: 8, backgroundColor: RED, marginTop: 28 }} />
          </div>
          <div style={{ display: 'flex', fontSize: 26, color: 'rgba(255,255,255,0.85)' }}>anytime-soccer.com</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: 'Anton', data: font, weight: 400, style: 'normal' }],
      headers: { 'Cache-Control': 'public, max-age=86400, s-maxage=31536000, stale-while-revalidate=86400' },
    },
  );
}
