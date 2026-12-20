import type { Metadata } from 'next';
import ResourceLanding from '@/components/ResourceLanding';
import MailingListForm from '@/components/MailingListForm';

const TITLE = 'Join the Mailing List | Anytime Soccer Training';
const DESC = 'Valuable resources I learned over the years helping my sons, sent to your inbox.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  openGraph: { title: TITLE, description: DESC },
};

/**
 * The mailing list signup, in the same one-screen layout as
 * /free-soccer-drills-for-kids (Neil 2026-12-19). Signups land in the
 * evergreen sequence.
 */
export default function JoinMailingListPage() {
  return (
    <ResourceLanding
      pill=""
      title="Join the mailing list"
      red="mailing list"
      sub="Valuable resources I learned over the years helping my sons."
      story
      summary="I’ll share the resources that helped my sons, straight to your inbox."
      image="/images/resources/thumbs/06-soccer-training-at-home.jpg"
      imageAlt="Soccer training at home"
      bullets={[
        'Drills and tips that worked for my sons',
        'Free guides and resources',
        'Unsubscribe anytime',
      ]}
      formRed="Resources"
      formSub="From one soccer parent to another."
      form={<MailingListForm bare />}
      sequence="evergreen"
      button="Join the list"
      thing="newsletter"
    />
  );
}
