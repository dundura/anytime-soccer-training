import type { Metadata } from 'next';

export const metadata: Metadata = {
  description:
    'Getting started guides for coaches, parents and teams on Anytime Soccer Training: onboarding steps, sending your roster, an onboarding checklist and club tools.',
};

export default function TeamsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
