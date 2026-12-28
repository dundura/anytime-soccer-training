import SurveyForm from '@/components/SurveyForm';
import type { Metadata } from 'next';
import { Alfa_Slab_One, Anton, Inter } from 'next/font/google';
import styles from '@/components/survey.module.css';

const anton = Anton({ weight: '400', subsets: ['latin'], variable: '--font-anton', display: 'swap' });
// Same heavy block lettering as the blog thumbnails (Neil 2026-12-28).
const slab = Alfa_Slab_One({ weight: '400', subsets: ['latin'], variable: '--font-slab', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: 'How Much Does Your Child Train?',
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
    <main className={`${anton.variable} ${inter.variable} ${slab.variable} ${styles.page}`}>
      <section className={styles.hero}>
        <h1 className={styles.head}>
          <span className={styles.tag}>Free training report</span>{' '}
          <span className={styles.title}>
            <span>How does</span> <span>your child</span> <span>compare?</span>
          </span>
        </h1>
        <svg className={styles.brush} viewBox="0 0 600 26" preserveAspectRatio="none" aria-hidden="true">
          <path d="M4 17C120 7 330 3 596 5c-90 2-170 5-236 9 60-1 110 0 150 2-140-2-330 0-470 8 20-4 46-7 74-9-40 1-76 2-110 2z" fill="#e30613" />
        </svg>
        <p className={styles.lede}>
          See your child&rsquo;s weekly hours next to MLS NEXT, ECNL and Manchester City Academy. We&rsquo;ll email you a free PDF.
        </p>
      </section>
      <SurveyForm />
    </main>
  );
}
