import type { Metadata } from 'next';
import DemoRequestForm from '@/components/DemoRequestForm';

export const metadata: Metadata = {
  title: 'Request a Team Demo',
  description: 'See how top coaches use Anytime Soccer Training to develop players faster. Request a free 15-minute demo.',
};

const BENEFITS = [
  { title: 'Assign team & individual homework', desc: 'Send training to your whole team or a plan for one player.' },
  { title: 'Track training volume', desc: 'See who is putting in the work at home.' },
  { title: 'Set contests & challenges', desc: 'Leaderboards and challenges keep players coming back.' },
  { title: '5,000+ training videos', desc: 'Every skill level, from beginner fundamentals to advanced moves.' },
];

// Same one-screen layout as the 7-Day Plan page (/free-soccer-drills-for-kids):
// light background, centered headline, white form card on the right (first on
// phones), white info cards on the left. Copy is the page's existing copy.
export default function TeamDemoPage() {
  return (
    <div className="bg-gray-50">
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 lg:py-8">
        <div className="text-center mb-6 lg:mb-8">
          <h1 className="text-3xl md:text-5xl font-black text-navy leading-tight">
            Give your team <span className="text-red">the edge</span>
          </h1>
          <p className="text-gray-600 text-lg md:text-xl mt-3 max-w-3xl mx-auto">
            See how top coaches use Anytime Soccer Training to develop players faster.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">
          {/* Form: first on phones, right on desktop */}
          <div className="order-1 lg:order-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <h2 className="text-3xl md:text-4xl font-black text-navy mb-2">
              Request A Free <span className="text-red">Demo</span>
            </h2>
            <p className="text-gray-500 mb-6">See how it works for your team in 15 minutes.</p>
            <DemoRequestForm />
            <p className="text-center text-gray-400 text-sm mt-5">We respect your privacy. No spam, ever.</p>
          </div>

          <div className="order-2 lg:order-1 flex flex-col gap-4">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-6">
              <h2 className="text-xl font-black text-navy mb-4">What you get</h2>
              <ul className="space-y-4">
                {BENEFITS.map((b) => (
                  <li key={b.title} className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red text-white text-sm font-bold flex items-center justify-center mt-0.5" aria-hidden>&#10003;</span>
                    <div>
                      <p className="font-bold text-navy">{b.title}</p>
                      <p className="text-gray-600 text-sm">{b.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4 flex-wrap">
              <span className="text-4xl font-black text-red leading-none">$10</span>
              <div>
                <p className="font-bold text-navy">per player, per year</p>
                <p className="text-sm text-gray-600">Unlimited access to all features</p>
              </div>
            </div>

            <a
              href="https://www.youtube.com/watch?v=LOv6Jbk8Bac"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex gap-4 items-center hover:shadow-md transition-shadow"
            >
              <img src="https://img.youtube.com/vi/LOv6Jbk8Bac/mqdefault.jpg" alt="Coach review video" className="w-32 aspect-video object-cover rounded-lg flex-shrink-0" />
              <div>
                <p className="font-bold text-navy">&#9654; Watch a coach review</p>
                <p className="text-sm text-gray-500">A coach on using Anytime Soccer Training with his team.</p>
              </div>
            </a>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 border-l-4 border-l-red">
              <p className="text-gray-700 italic leading-snug">
                &ldquo;Finally, a way to know my players are actually training between practices. The tracking feature alone is worth it.&rdquo;
              </p>
              <p className="text-sm font-bold text-navy mt-2">Club Director, Texas</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
