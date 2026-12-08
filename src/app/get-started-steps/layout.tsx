import type { Metadata } from 'next';

export const metadata: Metadata = {
  description:
    'Step-by-step coach onboarding for Anytime Soccer Training: book a demo, send your roster, pay your invoice, create your account and team, then notify parents.',
};

export default function GetStartedStepsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
