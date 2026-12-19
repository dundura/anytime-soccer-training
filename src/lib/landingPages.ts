// Pages built as one-screen landing pages (survey look + slider form).
// They show no site menu, banner, footer or help widget (HideOnAdPages).
export const RESOURCE_LANDING_SLUGS = [
  'free-soccer-drills-for-kids',
  'free-soccer-training-videos-100-youtube-drills-by-age-group',
  'the-most-important-skill-in-youth-soccer',
  'must-have-guide-for-serious-soccer-parents',
  '20-questions-every-parent-should-ask',
  'become-a-rec-coach-superhero',
  'everything-you-need-to-know-about-guest-playing',
  'monopoly-addressing-issues-facing-youth-soccer-ebook',
  'the-parent-trainers-playbook',
  'everything-you-need-to-know-about-player-cards',
  'soccer-development-scorecard',
];

export function isLandingPath(pathname: string | null): boolean {
  if (!pathname) return false;
  if (pathname.startsWith('/go/')) return true;
  return RESOURCE_LANDING_SLUGS.includes(pathname.replace(/^\/|\/$/g, ''));
}
