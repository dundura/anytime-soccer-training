import type { Metadata } from 'next';
import PodcastContactForm from '@/components/PodcastContactForm';
import { getPodcastEpisodes } from '@/lib/podcast';
import snapshot from '@/data/podcast.json';
import './podcast.css';
import PodcastBehavior from './PodcastBehavior';
import { renderTop, renderBottom, podcastJsonLd, prepareEpisodes } from './podcastContent';
import { socialMeta } from '@/lib/ogCard';

const TITLE = 'The Inside Scoop Podcast — Anytime Soccer Training';
const DESC = 'A weekly podcast where youth soccer parents and coaches from across the globe break down how the game is played and developed in their corner of the world.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  ...socialMeta({ title: TITLE, description: DESC, image: 'https://www.anytime-soccer.com/ast-pod/podcast/show.webp', width: 920, height: 920 }),
};

export default async function PodcastPage() {
  // Snapshot of all episodes + anything newer in the RSS feed (hourly). Falls back to the snapshot.
  const episodes = prepareEpisodes(await getPodcastEpisodes(snapshot));

  return (
    <div className="ast-pod">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: podcastJsonLd(episodes, TITLE, DESC) }} />
      <div dangerouslySetInnerHTML={{ __html: renderTop(episodes) }} />

      {/* Guest request: the site's existing form and delivery logic, unchanged. */}
      <section className="pod-guest" aria-labelledby="guest-heading">
        <div className="wrap">
          <div className="pod-guest-copy">
            <p className="pod-label">The Inside Scoop</p>
            <h2 id="guest-heading">Be a Guest on This Podcast</h2>
            <p>Have a story to share or expertise to offer? Reach out to appear on The Inside Scoop Podcast.</p>
            <a className="pod-topic" href="mailto:neil@anytime-soccer.com?subject=The%20Inside%20Scoop%20%E2%80%94%20Topic%20suggestion">
              Suggest a topic instead
            </a>
          </div>
          <div className="pod-guest-card">
            <PodcastContactForm />
          </div>
        </div>
      </section>

      <div dangerouslySetInnerHTML={{ __html: renderBottom(episodes) }} />
      <PodcastBehavior />
    </div>
  );
}
