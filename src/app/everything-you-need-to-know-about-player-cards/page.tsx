import ResourceLanding from '@/components/ResourceLanding';
import { RESOURCE_LANDINGS, landingMetadata } from '@/lib/resourceLandings';

// Free resource landing page (redesigned ebook look). Copy lives in lib/resourceLandings.ts.
const SLUG = 'everything-you-need-to-know-about-player-cards';
const page = RESOURCE_LANDINGS[SLUG];

export const metadata = landingMetadata(SLUG);

export default function Page() {
  return <ResourceLanding {...page} />;
}
