import SurveyForm from '@/components/SurveyForm';
import type { Metadata } from 'next';
import { Anton, Inter } from 'next/font/google';
import styles from '@/components/survey.module.css';

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: 'How Much Does Your Child Train? | Anytime Soccer Training',
  description: 'Take our free 2-minute survey and find out how your child\'s soccer training compares to other players their age. Get a personalized PDF report.',
  openGraph: {
    title: 'How does your child\'s training compare to the world\'s elite?',
    description: 'Take our free 2-minute survey and get a personalized PDF showing how your child compares to players their age.',
    images: [{ url: 'https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1789411035321-dyv6yn.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://d2vm0l3c6tu9qp.cloudfront.net/soccer-directory/uploads/1789411035321-dyv6yn.png'],
  },
};

export default function SurveyPage() {
  return (
    <main className={`${anton.variable} ${inter.variable} ${styles.page}`}>
      {/* Same container as the site header and the other heroes (EbookLanding). */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <section className={styles.hero}>
          <div>
            <div className={styles.tag}>Free training report.</div>
            <h1 className={styles.title}>
              See how your child compares to the world&rsquo;s top academies.
            </h1>
            <p className={styles.lede}>
              Enter your child&rsquo;s weekly hours. We&rsquo;ll email you a free PDF that compares their routine by age and activity with MLS NEXT, ECNL and Manchester City Academy.
            </p>
          </div>
          <SurveyForm />
        </section>
      </div>
    </main>
  );
}
