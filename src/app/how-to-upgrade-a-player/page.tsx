import type { Metadata } from 'next';

export const metadata: Metadata = {
  // Coach-only how-to: shared by link, kept out of search results.
  robots: { index: false, follow: true },
  title: 'How to Upgrade a Player',
  description: 'Joining your team is free. Upgrade players for the homework and premium training in five steps.',
  openGraph: {
    title: 'How to Upgrade a Player',
    description: 'Joining your team is free. Upgrade players for the homework and premium training in five steps.',
    images: [{ url: 'https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1774959685241-1scke0.png', width: 1200, height: 630 }],
  },
};

const STEPS = [
  { title: 'Go to any team', body: 'Open any of your teams in the app.' },
  { title: 'Click Buy slots', body: "Only needed if you don't have any slots left." },
  { title: 'Select the number of slots', body: 'One slot upgrades one player.' },
  { title: 'Add your discount code when you pay', body: 'If you have a code, enter it at checkout before you pay.' },
  { title: 'Apply the slots to your players', body: 'Once the purchase is made, click Upgrade next to each player.' },
];

// Coach how-to (Neil, 2026-12-10): the steps first written for Matt Glode, as their own page.
export default function HowToUpgradeAPlayerPage() {
  return (
    <>
      <section className="pt-6 pb-8 md:pt-8 md:pb-10 bg-background">
        <div className="max-w-[700px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-navy rounded-3xl px-6 py-10 md:px-10 md:py-12 relative overflow-hidden text-center">
            <div className="absolute -top-1/2 -right-1/5 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(220,55,62,0.12)_0%,transparent_70%)] pointer-events-none" />
            <div className="relative z-10">
              <h1 className="text-[clamp(28px,5vw,44px)] font-extrabold leading-[1.1] text-white mb-4">How to Upgrade a Player</h1>
              <p className="text-lg text-white/80 max-w-2xl mx-auto">Five steps, a couple of minutes.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-4 bg-background">
        <div className="max-w-[700px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(15,49,84,0.08)] px-6 py-5 border-l-4 border-red">
            <p className="text-navy font-bold m-0 mb-1">Joining your team is free.</p>
            <p className="text-[#3d4f61] text-sm m-0">
              New players get 7 days of all access. After that, they need an upgrade for the homework and premium training.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-12 bg-background">
        <div className="max-w-[700px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-[0_4px_20px_rgba(15,49,84,0.08)] p-6 md:p-8">
            <h2 className="text-xl font-extrabold text-navy m-0 mb-5">To upgrade a player:</h2>
            <ol className="list-none m-0 p-0 space-y-5">
              {STEPS.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-red text-white font-extrabold flex items-center justify-center">{i + 1}</span>
                  <div>
                    <p className="text-navy font-bold m-0">{step.title}</p>
                    <p className="text-[#3d4f61] text-sm m-0 mt-0.5">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <p className="text-center text-[#3d4f61] text-sm mt-6">
            Questions? Email <a className="text-navy font-semibold underline" href="mailto:megan@anytime-soccer.com">megan@anytime-soccer.com</a> or call 803-431-1082
          </p>
        </div>
      </section>
    </>
  );
}
