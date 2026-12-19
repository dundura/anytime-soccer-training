import type { Metadata } from 'next';
import ResourceLanding from '@/components/ResourceLanding';
import { RESOURCE_LANDINGS } from '@/lib/resourceLandings';

// Free resource landing page (survey look + slider form). Copy lives in lib/resourceLandings.ts.
const { metaTitle, ogImage, ...page } = RESOURCE_LANDINGS['free-10-minute-ball-mastery-session'];

export const metadata: Metadata = {
  title: { absolute: metaTitle },
  description: page.sub,
  openGraph: { title: { absolute: metaTitle }, description: page.sub, images: [{ url: ogImage }] },
  twitter: { card: 'summary_large_image', images: [ogImage] },
};

export default function Page() {
  return <ResourceLanding {...page} />;
}
