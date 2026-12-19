// One-screen ad landing layout (Playbook step 12), in the survey-page look.
// Used by /go/beginner-parents and /free-soccer-drills-for-kids.
import SevenDaySlider from '@/components/SevenDaySlider';

const SHIELD = 'https://media.anytime-soccer.com/wp-content/uploads/2026/02/ast_logo_shield_only_blue.png';
const FAMILY = 'https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1788401631615-tv6zjt.png';
const PARENT_REACTIONS = 'https://media.anytime-soccer.com/wp-content/themes/anytime/images/home/review-1.png';

function Stars() {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {[1, 2, 3, 4].map((i) => (
        <span key={i} className="inline-flex items-center justify-center w-5 h-5 bg-[#00b67a] text-white text-[10px] rounded-[3px]">&#9733;</span>
      ))}
      <span className="inline-flex items-center justify-center w-5 h-5 bg-gradient-to-r from-[#00b67a] from-50% to-[#dcdce6] to-50% text-white text-[10px] rounded-[3px]">&#9733;</span>
    </div>
  );
}

export default function BeginnerAdPage() {
  return (
    <div className="min-h-screen bg-[#0f2642] flex flex-col">
      {/* Logo only - nothing to click away to */}
      <div className="max-w-[1100px] w-full mx-auto px-5 pt-4 flex items-center gap-2.5">
        <img src={SHIELD} alt="" className="h-7 w-auto brightness-0 invert" />
        <span className="text-white font-black tracking-wide text-sm">ANYTIME SOCCER TRAINING</span>
      </div>

      <div className="flex-1 max-w-[1100px] w-full mx-auto px-5 py-6 md:py-8">
        {/* Pill + headline, centered */}
        <div className="text-center mb-6 md:mb-8">
          <div className="inline-flex items-center bg-[#DC373E] text-white text-[11px] font-bold tracking-widest uppercase rounded px-3 py-1 mb-4">
            Free 7-Day Plan
          </div>
          <h1 className="text-[clamp(28px,4vw,50px)] font-extrabold text-white leading-tight">
            Your player lacks <span className="text-[#DC373E]">confidence</span> on the ball?
          </h1>
          <p className="text-white/80 text-lg md:text-xl mt-3">
            7 days of follow-along training that builds sharper touches, quicker feet and real confidence on the ball.
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-start gap-6 md:gap-10">
          {/* Slider form: first on phones, right on desktop */}
          <div className="w-full md:w-[440px] flex-shrink-0 order-1 md:order-2 bg-white rounded-2xl shadow-2xl p-6 md:p-7">
            <SevenDaySlider />
          </div>

          {/* Proof */}
          <div className="flex-1 min-w-0 order-2 md:order-1 flex flex-col gap-4">
            <div className="bg-white/10 border border-white/20 rounded-xl p-5 flex gap-4 items-center">
              <img src={FAMILY} alt="Neil Crawford and his two sons" className="w-24 h-24 md:w-28 md:h-28 object-cover rounded-xl flex-shrink-0" />
              <div>
                <p className="text-white leading-snug">
                  &ldquo;When my sons moved from rec to club, they were behind. We trained at home, a few minutes a day. Adam made the Charlotte FC Academy.&rdquo;
                </p>
                <p className="text-sm font-bold text-white/70 mt-2">Neil Crawford, soccer dad and founder</p>
              </div>
            </div>

            <a href="https://www.instagram.com/reel/C0VSBMCr8a4/" target="_blank" rel="noopener noreferrer"
              className="bg-white/10 border border-white/20 rounded-xl p-4 flex gap-4 items-center hover:bg-white/15 transition-colors">
              <img src={PARENT_REACTIONS} alt="Parent reactions" className="w-16 h-20 object-cover rounded-lg flex-shrink-0" />
              <div>
                <p className="font-bold text-white">Watch parent reactions</p>
                <p className="text-sm text-white/70">Real families using Anytime Soccer Training at home.</p>
              </div>
            </a>

            <div className="flex items-center gap-3 flex-wrap px-1">
              <Stars />
              <span className="font-bold text-white">4.9 (9,651)</span>
              <span className="text-white/40">·</span>
              <span className="text-white/70"><strong className="text-white">50,000+ players</strong> in 80+ countries</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
