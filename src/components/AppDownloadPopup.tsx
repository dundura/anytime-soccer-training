'use client';

import { useEffect } from 'react';

/**
 * "Get the app." popup (ChatGPT design, Neil 2026-12-26): crest, headline, one line, store badges,
 * and a phone mockup on navy with red stripes. Stacks on phones; the art hides on very short screens.
 */
const CSS = `
.adp-wrap{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(5,22,41,.67);backdrop-filter:blur(4px)}
.adp{width:min(744px,calc(100vw - 32px));max-height:calc(100dvh - 32px);border-radius:26px;overflow:auto;overscroll-behavior:contain;color:#0F3154;background:#fff;font:400 16px/1.45 Inter,sans-serif;box-shadow:0 22px 75px #03152c44}
.adp *{box-sizing:border-box}
.adp img{display:block;margin:0}
.adp-frame{display:grid;grid-template-columns:56% 44%;position:relative}
.adp-info{padding:42px 40px;text-align:left}
.adp-shield{height:61px;width:auto}
.adp h2{color:#0F3154;font:850 49px/1.06 Inter,sans-serif;letter-spacing:-.055em;margin:21px 0 13px}
.adp h2 span{color:#DC373E}
.adp p{font:450 17px/1.5 Inter,sans-serif;color:#445870;margin:0;max-width:31ch;text-wrap:balance}
.adp strong{color:#0F3154;font-weight:750}
.adp-links{display:grid;grid-template-columns:3fr 3.36fr;gap:12px;margin-top:27px}
.adp-links a{display:grid;align-items:center;min-height:46px;transition:transform .15s;border-radius:8px}
.adp-links a:hover{transform:translateY(-2px)}
.adp-links img{width:100%;height:auto}
.adp-art{position:relative;overflow:hidden;background:radial-gradient(ellipse at 45% 80%,#31679b,#0F3154 72%)}
.adp-art:before,.adp-art:after{content:"";position:absolute;inset:0}
.adp-art:before{background:linear-gradient(149deg,transparent 54%,#dc373e 54.2% 65%,transparent 65.2% 67%,#dc373e 67.2% 68%,transparent 68.2%)}
.adp-art:after{background:radial-gradient(circle at center,transparent 93px,#ffffff23 94px 95px,transparent 96px),linear-gradient(90deg,transparent calc(50% - 1px),#ffffff23 50%,transparent calc(50% + 1px));transform:rotate(24deg) scale(1.45)}
.adp-phone{width:69%;height:auto;position:absolute;z-index:1;top:14%;left:14%;border-radius:14% 14% 0 0 / 8% 8% 0 0;transform:rotate(7deg);box-shadow:0 10px 28px #03142699}
.adp-close{position:absolute;z-index:2;top:9px;right:9px;display:grid;place-items:center;background:transparent;color:#0F3154;border:none;padding:0;width:46px;height:46px;cursor:pointer}
.adp-close svg{width:33px;height:33px;background:#fff;border-radius:50%;padding:7px}
.adp-close:hover svg{color:#DC373E}
.adp :focus-visible{outline:3px solid #dc373e;outline-offset:2px}
@media(max-width:775px){
 .adp{width:min(390px,calc(100vw - 28px));border-radius:22px}
 .adp-frame{display:flex;flex-direction:column-reverse}
 .adp-art{height:clamp(154px,31dvh,252px)}
 .adp-phone{width:59%;left:19%;top:13%}
 .adp-info{text-align:center;padding:24px 6% 27px}
 .adp-shield{margin:auto;height:48px}
 .adp h2{font-size:clamp(34px,10vw,42px);margin:12px 0 10px}
 .adp p{font-size:16px;margin:auto}
 .adp-links{gap:9px;margin-top:20px}
}
@media(max-height:485px){.adp-art{display:none}.adp-frame{display:block}.adp{width:min(390px,94vw)}.adp-info{padding:16px 24px;text-align:center}.adp-shield,.adp p{margin:auto}.adp h2{font-size:34px;margin:8px 0}.adp-links{margin-top:12px}}
`;

export default function AppDownloadPopup({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.documentElement.style.overflow = prev; window.removeEventListener('keydown', onKey); };
  }, [onClose]);

  return (
    <div className="adp-wrap" onClick={onClose}>
      <style>{CSS}</style>
      <div className="adp" role="dialog" aria-modal="true" aria-labelledby="adp-title" onClick={(e) => e.stopPropagation()}>
        <div className="adp-frame">
          <button type="button" className="adp-close" aria-label="Close" onClick={onClose} autoFocus>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
          </button>
          <div className="adp-info">
            <img className="adp-shield" src="/app-popup/crest.png" alt="Anytime Soccer Training" width={120} height={144} />
            <h2 id="adp-title">Get the app<span>.</span></h2>
            <p><strong>Free forever.</strong> Easy drills to help your child get better.</p>
            <div className="adp-links">
              <a href="https://apps.apple.com/us/app/anytime-soccer-training/id6755527349"><img src="/app-popup/app-store.svg" alt="Download on the App Store" width={120} height={40} /></a>
              <a href="https://play.google.com/store/apps/details?id=com.anytimesoccer"><img src="/app-popup/google-play.png" alt="Get it on Google Play" width={564} height={168} /></a>
            </div>
          </div>
          <div className="adp-art" aria-hidden="true"><img className="adp-phone" src="/app-popup/phone.webp" alt="" width={744} height={1272} /></div>
        </div>
      </div>
    </div>
  );
}
