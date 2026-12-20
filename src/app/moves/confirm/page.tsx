import type { Metadata } from 'next';
import MovesConfirm from '@/components/MovesConfirm';
import '../moves.css';

export const metadata: Metadata = {
  title: 'Confirm your email | Skill Moves',
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <section className="max-w-xl mx-auto px-4 py-20 text-center">
      <MovesConfirm />
    </section>
  );
}
