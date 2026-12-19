import type { Metadata } from 'next';
import DemoRequestForm from '@/components/DemoRequestForm';

export const metadata: Metadata = {
  title: 'Request a Team Demo',
  description: 'Training homework for the entire season. Assign it to your team, see who did the work and track every player\u2019s training. Request a free demo.',
};

const BENEFITS = [
  { title: 'Assign team & individual homework' },
  { title: 'Track training volume' },
  { title: 'Set contests & challenges' },
  { title: '5,000+ training videos' },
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
            Training homework for <span className="text-red">the entire season</span>
          </h1>
          <p className="text-gray-600 text-lg md:text-xl mt-3 max-w-3xl mx-auto">
            Give the whole team the same plan or give each player their own homework, then see who did the work.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">
          {/* Form: first on phones, right on desktop */}
          <div className="order-1 lg:order-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            <h2 className="text-3xl md:text-4xl font-black text-navy mb-6">
              Request A Free <span className="text-red">Demo</span>
            </h2>
            <DemoRequestForm />
          </div>

          <div className="order-2 lg:order-1 flex flex-col gap-4">
            {/* Neil's story card, same as the free resource pages */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col sm:flex-row gap-4 sm:items-center">
              <img src="/images/resources/neil-and-sons.jpg" alt="Neil Crawford and his two sons" className="w-full sm:w-40 md:w-48 aspect-[1.6] object-cover rounded-xl flex-shrink-0" />
              <div>
                <p className="text-gray-700 leading-snug">
                  &ldquo;I built Anytime Soccer Training to train my sons at home. Now you can give your whole team the same training and see who did the work.&rdquo;
                </p>
                <p className="text-sm font-bold text-navy mt-2">Neil Crawford, soccer dad and founder</p>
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

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex items-center gap-4 flex-wrap">
              <span className="text-4xl font-black text-red leading-none">$10</span>
              <div>
                <p className="font-bold text-navy">per player, per year</p>
                <p className="text-sm text-gray-600">Unlimited access to all features</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 md:p-6">
              <h2 className="text-xl font-black text-navy mb-4">What you get</h2>
              <ul className="space-y-4">
                {BENEFITS.map((b) => (
                  <li key={b.title} className="flex gap-3 items-center">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-red text-white text-sm font-bold flex items-center justify-center " aria-hidden>&#10003;</span>
                    <p className="font-bold text-navy">{b.title}</p>
                  </li>
                ))}
              </ul>
            </div>


          </div>
        </div>
      </div>
    </div>
  );
}
