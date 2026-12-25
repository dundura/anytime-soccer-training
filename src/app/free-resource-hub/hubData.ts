// Free Resource Hub content (ChatGPT "white" redesign, approved by Neil 2026-12-25).
// Links are the live page's links before the redesign. Images live in public/hub/v2.

export type Group = 'players' | 'parents' | 'coaches';
export type Resource = {
  id: string; // kept from v1 so saved bookmarks carry over
  name: string;
  url: string;
  groups: Group[];
  type: 0 | 1 | 2;
  image: string;
  cta: string;
  tags: string;
};

export const TYPES = ['Training plans & tools', 'Guides & ebooks', 'Soccer communities'] as const;

export const RESOURCES: Resource[] = [
  { id: '01-7-day-soccer-training-plan', name: '7-Day Soccer Training Plan', url: '/free-soccer-drills-for-kids', groups: ['players', 'parents', 'coaches'], type: 0, image: '7-day-soccer-training-plan', cta: 'Get it free', tags: 'ball control footwork dribbling individual routine practice schedule at home cone challenge email beginner 10 minute video a day juggling' },
  { id: '03-100-free-soccer-drills', name: '100+ Soccer Drills by Age', url: '/free-soccer-training-videos-100-youtube-drills-by-age-group', groups: ['coaches'], type: 0, image: '100-free-soccer-drills', cta: 'Get it free', tags: 'dribbling juggling passing YouTube videos U6 U7 U8 U9 U10 U11 U12 U13 U14 U15 U16 U17 beginner advanced footwork games finishing ball control free drill collection team practice' },
  { id: '02-compare-soccer-training-hours', name: 'Compare Training Hours', url: '/soccer-training-survey', groups: ['parents', 'players'], type: 0, image: 'compare-soccer-training-hours', cta: 'Get it free', tags: 'weekly report comparison elite benchmark time PDF development hours academy survey routine' },
  { id: '04-soccer-development-scorecard', name: 'Soccer Development Scorecard', url: '/soccer-development-scorecard', groups: ['parents', 'coaches'], type: 0, image: 'soccer-development-scorecard', cta: 'Get it free', tags: 'track evaluate assessment checklist sidelines games player progress performance development game day' },
  { id: '05-most-important-soccer-skill', name: 'The Most Important Skill in Youth Soccer', url: '/the-most-important-skill-in-youth-soccer', groups: ['parents', 'players', 'coaches'], type: 1, image: 'most-important-soccer-skill', cta: 'Get it free', tags: 'number one skill never taught basics player development guide ebook' },
  { id: '06-soccer-training-at-home', name: 'Soccer Training at Home', url: '/must-have-guide-for-serious-soccer-parents', groups: ['players', 'parents'], type: 1, image: 'soccer-training-at-home', cta: 'Get it free', tags: 'in-home garage living room indoor small space homework practice ebook individual guide routine' },
  { id: '07-20-soccer-club-questions', name: '20 Questions to Ask a Soccer Club', url: '/20-questions-every-parent-should-ask', groups: ['parents'], type: 1, image: '20-soccer-club-questions', cta: 'Get it free', tags: 'ask every parent checklist team club tryouts selection coach fees cost ebook' },
  { id: '08-rec-soccer-coaching-guide', name: 'Rec Soccer Coaching Guide', url: '/become-a-rec-coach-superhero', groups: ['coaches', 'parents'], type: 1, image: 'rec-soccer-coaching-guide', cta: 'Get it free', tags: 'recreation recreational volunteer first time superhero team training beginner activities practice plans drills ebook coach' },
  { id: '09-guest-player-guide', name: 'The Guest Player Guide', url: '/everything-you-need-to-know-about-guest-playing', groups: ['players', 'parents', 'coaches'], type: 1, image: 'guest-player-guide', cta: 'Get it free', tags: 'guest playing tournament eligibility usys us club registration pass card Canada ebook' },
  { id: '10-us-youth-soccer-monopoly', name: 'Monopoly in U.S. Youth Soccer', url: '/monopoly-addressing-issues-facing-youth-soccer-ebook', groups: ['parents', 'coaches'], type: 1, image: 'us-youth-soccer-monopoly', cta: 'Get it free', tags: 'cost pay to play american reform system fees club access us soccer ebook' },
  { id: '11-parent-trainers-playbook', name: 'The Parent Trainer’s Playbook', url: '/the-parent-trainers-playbook', groups: ['parents'], type: 1, image: 'parent-trainers-playbook', cta: 'Get it free', tags: 'ebook at home competitive player parent trainer coaching own child dad development tips' },
  { id: '12-soccer-player-card-guide', name: 'Soccer Player Cards Explained', url: '/everything-you-need-to-know-about-player-cards', groups: ['parents', 'coaches', 'players'], type: 1, image: 'soccer-player-card-guide', cta: 'Get it free', tags: 'registration transfers eligibility leagues multiple teams player card pass tournaments ebook' },
  { id: '13-soccer-parents-group', name: 'Anytime Soccer Training Parents', url: 'https://www.facebook.com/groups/anytimesoccerparents', groups: ['parents'], type: 2, image: 'soccer-parents-group', cta: 'Join the group', tags: 'support family facebook parents community group home questions' },
  { id: '14-youth-soccer-coaches-group', name: 'Youth Soccer Coaches', url: 'https://www.facebook.com/groups/youthsoccercoach', groups: ['coaches'], type: 2, image: 'youth-soccer-coaches-group', cta: 'Join the group', tags: 'facebook coaches community group coaching training sessions ideas practice plans' },
  { id: '15-guest-player-opportunities', name: 'Guest Player Opportunities', url: 'https://www.facebook.com/groups/guestplayers', groups: ['players', 'parents', 'coaches'], type: 2, image: 'guest-player-opportunities', cta: 'Join the group', tags: 'guest playing group opportunities games play facebook tournaments team posts roster openings competition spot' },
  { id: '16-my-guest-players-page', name: 'My Guest Players Page', url: 'https://www.facebook.com/profile.php?id=1521655627698465', groups: ['players', 'parents', 'coaches'], type: 2, image: 'my-guest-players-page', cta: 'Follow the page', tags: 'guest player my guest players facebook page tournament openings teams' },
];

// Which three show first for each audience (the design's picks).
export const PICKS: Record<Group | 'all', string[]> = {
  all: ['01-7-day-soccer-training-plan', '06-soccer-training-at-home', '08-rec-soccer-coaching-guide'],
  players: ['01-7-day-soccer-training-plan', '05-most-important-soccer-skill', '09-guest-player-guide'],
  parents: ['06-soccer-training-at-home', '07-20-soccer-club-questions', '11-parent-trainers-playbook'],
  coaches: ['08-rec-soccer-coaching-guide', '03-100-free-soccer-drills', '04-soccer-development-scorecard'],
};

export const TILES: { group: Group; word: string; line: string }[] = [
  { group: 'players', word: 'player', line: 'Get better on the ball.' },
  { group: 'parents', word: 'parent', line: 'Help your child train at home.' },
  { group: 'coaches', word: 'coach', line: 'Plan your next practice.' },
];

// Answers are HTML (internal links only).
export const FAQS: { q: string; a: string }[] = [
  { q: 'What can my player do at home in 10 minutes?', a: 'Start with day one of the <a href="/free-soccer-drills-for-kids">7-day training plan</a>. Clear a small space, grab a ball and follow the ball mastery video. Day two introduces juggling.' },
  { q: 'How do I find drills for my age group?', a: 'Open the <a href="/free-soccer-training-videos-100-youtube-drills-by-age-group">soccer drill library</a> and pick U6, U8, U10, U12 or advanced. Choose one drill that fits the space and number of players you have.' },
  { q: 'Which resources help a first-time coach?', a: 'Start with the <a href="/become-a-rec-coach-superhero">rec coaching guide</a> for a practice plan. Pick a game your team can play, then use the <a href="/soccer-development-scorecard">scorecard</a> to decide what to watch during the next match.' },
  { q: 'How do I get the free resources?', a: 'Choose a resource above and enter your email on its signup page. The training survey also asks about your weekly routine. Community links open Facebook, where you can request to join a group.' },
];

const SITE = 'https://www.anytime-soccer.com';
const abs = (u: string) => (u.startsWith('/') ? SITE + u : u);
const strip = (h: string) => h.replace(/<[^>]+>/g, '');

export function hubJsonLd(url: string, description: string) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage', '@id': url + '#page', url, name: 'Free Soccer Resources', description, inLanguage: 'en-US',
        publisher: { '@type': 'Organization', name: 'Anytime Soccer Training', url: SITE + '/' },
        mainEntity: {
          '@type': 'ItemList', numberOfItems: RESOURCES.length,
          itemListElement: RESOURCES.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.name, url: abs(r.url) })),
        },
      },
      {
        '@type': 'FAQPage', '@id': url + '#faq',
        mainEntity: FAQS.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })),
      },
    ],
  }).replace(/</g, '\\u003c');
}
