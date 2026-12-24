import type { Metadata } from 'next';
import type { ResourceLandingProps } from '@/components/ResourceLanding';

// Copy for each free resource landing page. Bullets and Neil's notes come from
// the pages they replaced (2026-12-18); no invented testimonials.
export const RESOURCE_LANDINGS: Record<string, ResourceLandingProps & { metaTitle: string; ogImage: string }> = {
  'free-soccer-training-videos-100-youtube-drills-by-age-group': {
    summary: 'A free library of the best YouTube soccer drills, sorted by age.',
    metaTitle: 'Free Soccer Training Videos | 100+ YouTube Drills by Age Group',
    pill: '',
    title: '100+ free soccer drills, sorted by age',
    red: '100+',
    sub: 'The best YouTube drills for U6 to advanced players, in one list.',
    image: '/images/resources/thumbs/03-100-free-soccer-drills.jpg',
    ogImage: 'https://www.anytime-soccer.com/images/resources/100-free-soccer-drills-v2.jpg',
    imageAlt: '100+ free soccer drills: videos by age group',
    bullets: [
      'Save hours of searching YouTube',
      'Drills for U6, U8, U10, U12+',
      'Picked to match your player’s age',
    ],
    formRed: '100+ Drills Library',
    formSub: 'Save hours with individual and team drills, sorted by age.',
    story: 'I spent years searching YouTube for the best drills for my sons. Here they are, sorted by age. This is my free gift to you.',
    sequence: 'youtube-drills', button: 'Send Me The Library', thing: 'library',
  },
  'the-most-important-skill-in-youth-soccer': {
    // Redesigned look (EbookLanding), ChatGPT pack AST-Landing-02, 2026-12-24.
    // storyQuote is PROPOSED copy, waiting on Neil's OK.
    metaTitle: 'Soccer Dribbling for Kids',
    metaDescription: 'This easy-to-use guide helps your child get better at dribbling. Learn when to touch the ball with every step and when to take a longer touch.',
    shareDescription: 'This easy-to-use guide helps your child get better at dribbling. Learn when to touch the ball with every step and when to take a longer touch.',
    pill: '',
    title: 'The most\nimportant skill\nnever taught',
    red: 'Never Taught',
    sub: 'This easy-to-use guide helps your child get better at dribbling. Learn when to touch the ball with every step and when to take a longer touch.',
    heroImage: '/images/landings/most-important-soccer-skill-hero.webp',
    story: 'I used to tell my boys to keep the ball close. How close?',
    storyImage: '/images/landings/neil-and-sons-story.webp',
    byline: 'Neil Crawford, soccer dad and founder',
    summary: 'Here’s how to teach close control at home.',
    bullets: [
      'Start at a walk. Touch the ball with every step.',
      'Try the four-cone weave with both feet.',
      'See how fast your child can go without losing the ball.',
    ],
    image: '/images/landings/most-important-soccer-skill-cover.webp',
    imageAlt: 'The Most Important Skill Never Taught: a player dribbling between red cones',
    ogImage: 'https://www.anytime-soccer.com/images/landings/most-important-soccer-skill-1200x630.jpg',
    formRed: 'Guide',
    formSub: 'I’ll send the guide straight to your inbox.',
    sequence: 'most-important-skill', button: 'Send Me the Guide', thing: 'guide',
  },
  'free-10-minute-ball-mastery-session': {
    summary: 'A follow-along video your player can do at home in 10 minutes.',
    story: 'Ball mastery is where my sons started at home, a few minutes a day. This free session gets your player started too.',
    formRed: 'Session',
    formSub: 'Quicker feet and better ball control.',
    metaTitle: 'Free 10-Minute Ball Mastery Session | Anytime Soccer Training',
    pill: '',
    title: 'Free 10-minute ball mastery session',
    red: '10-minute',
    sub: 'Sharper touches and more confidence', subDesktop: ' on the ball in just 10 minutes.',
    image: '/images/resources/thumbs/16-ten-minute-ball-mastery-v2.jpg',
    ogImage: 'https://img.youtube.com/vi/HFYfpqb1eM8/maxresdefault.jpg',
    imageAlt: 'Free 10-minute ball mastery session',
    bullets: [
      'Sharper touches and control',
      'Follow along, start to finish',
      'Works in a living room or outside',
    ],
    sequence: 'ball-mastery-session', button: 'Send Me The Session', thing: 'session',
  },
  '20-questions-every-parent-should-ask': {
    // Redesigned look (EbookLanding), ChatGPT pack AST-Landing-04, 2026-12-24.
    // storyQuote is PROPOSED copy, waiting on Neil's OK.
    metaTitle: '20 Questions to Ask a Soccer Club',
    metaDescription: 'Before you pay club fees, ask how the coach will help your child get better. Take these questions to tryouts and see what a good answer sounds like.',
    shareDescription: 'Before you pay club fees, ask how the coach will help your child get better. Take these questions to tryouts and see what a good answer sounds like.',
    pill: '',
    title: '20 Questions\nEvery Parent\nShould Ask',
    red: '20 Questions',
    sub: 'Before you pay club fees, ask how the coach will help your child get better. Take these questions to tryouts and see what a good answer sounds like.',
    heroImage: '/images/landings/20-soccer-club-questions-hero.webp',
    story: 'When Adam and Matthew started club soccer, I knew how parents were supposed to behave. I had no idea how to judge a club.',
    storyImage: '/images/landings/neil-and-sons-story.webp',
    byline: 'Neil Crawford, soccer dad and founder',
    summary: 'Every club sells player development. Ask for specifics.',
    bullets: [
      'What happens when a game gets close?',
      'Can I see a week of practice plans?',
      'How will we know my child is getting better?',
    ],
    image: '/images/landings/20-soccer-club-questions-cover.webp',
    imageAlt: '20 Questions Every Parent Should Ask: players in a team huddle',
    ogImage: 'https://www.anytime-soccer.com/images/landings/20-soccer-club-questions-1200x630.jpg',
    formRed: 'Guide',
    formSub: 'I’ll send the guide straight to your inbox.',
    sequence: '20-questions', button: 'Send Me the Guide', thing: 'questions',
  },
  'become-a-rec-coach-superhero': {
    // Redesigned look (EbookLanding), ChatGPT pack AST-Landing-05, 2026-12-24.
    // storyQuote is PROPOSED copy, waiting on Neil's OK.
    metaTitle: 'Rec Soccer Coaching Guide',
    metaDescription: 'Coaching kids ages 5–10? Use this checklist to get kids moving as they arrive, spend less time talking and give kids more time on the ball.',
    shareDescription: 'Coaching kids ages 5–10? Use this checklist to get kids moving as they arrive, spend less time talking and give kids more time on the ball.',
    pill: '',
    title: 'Become a\nRec Coach\nSuperhero',
    red: 'Superhero',
    sub: 'Coaching kids ages 5–10? Use this checklist to get kids moving as they arrive, spend less time talking and give kids more time on the ball.',
    heroImage: '/images/landings/rec-soccer-coaching-guide-hero.webp',
    story: 'At my first practice, I tried to read the plan, talk to parents and set up cones all at once. There went ten minutes.',
    storyImage: '/images/landings/neil-and-sons-story.webp',
    byline: 'Neil Crawford, soccer dad and founder',
    summary: 'Here’s how I’d run that first practice now.',
    bullets: [
      'Set out the balls and cones before anyone arrives.',
      'Start a game of tag as kids show up.',
      'Give them one move to practice at home.',
    ],
    image: '/images/landings/rec-soccer-coaching-guide-cover.webp',
    imageAlt: 'Become a Rec Coach Superhero: a coach kneeling beside a young player at practice',
    ogImage: 'https://www.anytime-soccer.com/images/landings/rec-soccer-coaching-guide-1200x630.jpg',
    formRed: 'Guide',
    formSub: 'I’ll send the guide straight to your inbox.',
    sequence: 'rec-coach-superhero', button: 'Send Me the Guide', thing: 'guide',
  },
  'everything-you-need-to-know-about-guest-playing': {
    // Redesigned look (EbookLanding), ChatGPT pack AST-Landing-06, 2026-12-24.
    // storyQuote is PROPOSED copy, waiting on Neil's OK.
    metaTitle: 'Guest Playing in Youth Soccer',
    metaDescription: 'Want more games for your child without changing clubs? Learn how to find a guest spot, ask about playing time and check the paperwork before you travel.',
    shareDescription: 'Want more games for your child without changing clubs? Learn how to find a guest spot, ask about playing time and check the paperwork before you travel.',
    pill: '',
    title: 'Everything You\nNeed to Know\nAbout Guest Playing',
    red: 'Guest Playing',
    sub: 'Want more games for your child without changing clubs? Learn how to find a guest spot, ask about playing time and check the paperwork before you travel.',
    heroImage: '/images/landings/guest-player-guide-hero.webp',
    story: 'My son’s club was small. He needed more chances to play, so I started the Youth Soccer Guest Player group.',
    storyImage: '/images/landings/neil-and-sons-story.webp',
    byline: 'Neil Crawford, soccer dad and founder',
    summary: 'Before you say yes to a guest spot, ask these questions.',
    bullets: [
      'Does your home coach need to sign off?',
      'Where does the host coach see your child playing?',
      'Which player card will the event accept?',
    ],
    image: '/images/landings/guest-player-guide-cover.webp',
    imageAlt: 'Everything You Need to Know About Guest Playing: young teammates together on the field',
    ogImage: 'https://www.anytime-soccer.com/images/landings/guest-player-guide-1200x630.jpg',
    formRed: 'Guide',
    formSub: 'I’ll send the guide straight to your inbox.',
    sequence: 'guest-playing', button: 'Send Me the Guide', thing: 'guide',
  },
  'monopoly-addressing-issues-facing-youth-soccer-ebook': {
    // Redesigned look (EbookLanding), ChatGPT pack AST-Landing-07, 2026-12-24.
    // storyQuote is PROPOSED copy, waiting on Neil's OK.
    metaTitle: 'Monopoly in US Youth Soccer',
    metaDescription: 'Who gets the fields? Who gets scouted? A soccer dad takes on the cost of youth soccer, the power of big clubs and what he’d change in the US.',
    shareDescription: 'Who gets the fields? Who gets scouted? A soccer dad takes on the cost of youth soccer, the power of big clubs and what he’d change in the US.',
    pill: '',
    title: 'Monopoly\nAddressing Youth\nSoccer in the US',
    red: 'Monopoly',
    sub: 'Who gets the fields? Who gets scouted? A soccer dad takes on the cost of youth soccer, the power of big clubs and what he’d change in the US.',
    heroImage: '/images/landings/us-youth-soccer-monopoly-hero.webp',
    story: 'Watching the US crash out of the 2024 Copa América finally got me to write down what I think is wrong with youth soccer.',
    storyImage: '/images/landings/neil-and-sons-story.webp',
    byline: 'Neil Crawford, soccer dad and founder',
    summary: 'Here’s what I’d change first.',
    bullets: [
      'Make big clubs share fields with smaller ones.',
      'Give kids a shot at being scouted regardless of their club.',
      'Publish the rules for getting into a league and moving up.',
    ],
    image: '/images/landings/us-youth-soccer-monopoly-cover.webp',
    imageAlt: 'Monopoly Addressing Youth Soccer in the US: soccer players above a board game with dice and houses',
    ogImage: 'https://www.anytime-soccer.com/images/landings/us-youth-soccer-monopoly-1200x630.jpg',
    formRed: 'Ebook',
    formSub: 'I’ll send the ebook straight to your inbox.',
    sequence: 'monopoly-ebook', button: 'Send Me the Ebook', thing: 'ebook',
  },
  'the-parent-trainers-playbook': {
    // Redesigned look (EbookLanding), ChatGPT pack AST-Landing-08, 2026-12-24.
    // storyQuote is PROPOSED copy, waiting on Neil's OK.
    metaTitle: 'The Parent Trainer’s Playbook',
    metaDescription: 'How do you help your child get better at soccer without doing all the pushing? Here’s what I tried with my boys, where I pushed and when I backed off.',
    shareDescription: 'How do you help your child get better at soccer without doing all the pushing? Here’s what I tried with my boys, where I pushed and when I backed off.',
    pill: '',
    title: 'The Parent\nTrainer’s\nPlaybook',
    red: 'Playbook',
    sub: 'How do you help your child get better at soccer without doing all the pushing? Here’s what I tried with my boys, where I pushed and when I backed off.',
    heroImage: '/images/landings/parent-trainers-playbook-hero.webp',
    story: 'I wrote down what I actually did with my boys. You’ll probably disagree with me on a few things.',
    storyImage: '/images/landings/neil-and-sons-story.webp',
    byline: 'Neil Crawford, soccer dad and founder',
    summary: 'How hard should you push your own kid?',
    bullets: [
      'Read what I mean when I say I sometimes had to “force” my boys to train.',
      'Use the time before team practice.',
      'Know when to let your child take the lead.',
    ],
    image: '/images/landings/parent-trainers-playbook-cover.webp',
    imageAlt: 'The Parent Trainer’s Playbook: a dad practicing soccer with a child',
    ogImage: 'https://www.anytime-soccer.com/images/landings/parent-trainers-playbook-1200x630.jpg',
    formRed: 'Playbook',
    formSub: 'I’ll send the playbook straight to your inbox.',
    sequence: 'parent-trainers-playbook', button: 'Send Me the Playbook', thing: 'playbook',
  },
  'everything-you-need-to-know-about-player-cards': {
    // Redesigned look (EbookLanding), ChatGPT pack AST-Landing-09, 2026-12-24.
    // storyQuote is PROPOSED copy, waiting on Neil's OK.
    metaTitle: 'Youth Soccer Player Cards',
    metaDescription: 'A player card can be valid and still be wrong for a tournament. Learn which pass to check, who to ask and what to confirm before booking a hotel.',
    shareDescription: 'A player card can be valid and still be wrong for a tournament. Learn which pass to check, who to ask and what to confirm before booking a hotel.',
    pill: '',
    title: 'Everything You\nNeed to Know\nAbout Player Cards',
    red: 'Player Cards',
    sub: 'A player card can be valid and still be wrong for a tournament. Learn which pass to check, who to ask and what to confirm before booking a hotel.',
    heroImage: '/images/landings/soccer-player-card-guide-hero.webp',
    story: 'We made the trip to the Jefferson Cup. My son had a player card and still couldn’t play.',
    storyImage: '/images/landings/neil-and-sons-story.webp',
    byline: 'Neil Crawford, soccer dad and founder',
    summary: 'Check the card before you book the hotel.',
    bullets: [
      'Get this year’s rules for your child’s age group.',
      'Compare the required pass with the one you have.',
      'Ask the registrar to confirm it in writing.',
    ],
    image: '/images/landings/soccer-player-card-guide-cover.webp',
    imageAlt: 'Everything You Need to Know About Player Cards: a parent and player checking a soccer pass',
    ogImage: 'https://www.anytime-soccer.com/images/landings/soccer-player-card-guide-1200x630.jpg',
    formRed: 'Guide',
    formSub: 'I’ll send the guide straight to your inbox.',
    sequence: 'player-cards', button: 'Send Me the Guide', thing: 'ebook',
  },
  'must-have-guide-for-serious-soccer-parents': {
    // Redesigned look (EbookLanding), ChatGPT pack AST-Landing-01, 2026-12-24.
    // storyQuote is PROPOSED copy, waiting on Neil's OK.
    metaTitle: 'In-Home Soccer Training Guide',
    metaDescription: 'An easy-to-use guide to help your child get better at soccer. See how I trained my boys at home, what we practiced and how we found the time.',
    shareDescription: 'An easy-to-use guide to help your child get better at soccer. See how I trained my boys at home, what we practiced and how we found the time.',
    pill: '',
    title: 'The must-have guide\nto in-home\nsoccer training',
    red: 'In-Home',
    sub: 'An easy-to-use guide to help your child get better at soccer. See how I trained my boys at home, what we practiced and how we found the time.',
    heroImage: '/images/landings/in-home-soccer-training-hero.webp',
    story: 'When my sons moved from rec to club, they were behind. We trained at home, a few minutes a day.',
    storyImage: '/images/landings/neil-and-sons-story.webp',
    byline: 'Neil Crawford, soccer dad and founder',
    summary: 'Here’s what a week of training looked like for my son at U13.',
    bullets: [
      'Find practice time in a busy week.',
      'Use 1v1 to try a new move under pressure.',
      'Build your own four-week training plan.',
    ],
    image: '/images/landings/in-home-soccer-training-cover.webp',
    imageAlt: 'The Must-Have Guide to In-Home Soccer Training: a player dribbling through cones in the backyard',
    ogImage: 'https://www.anytime-soccer.com/images/landings/in-home-soccer-training-1200x630.jpg',
    formRed: 'Guide',
    formSub: 'I’ll send the PDF straight to your inbox.',
    sequence: 'must-have-guide', button: 'Send Me the Guide', thing: 'guide',
  },
  'soccer-development-scorecard': {
    // Redesigned look (EbookLanding), ChatGPT pack AST-Landing-03, 2026-12-24.
    // storyQuote is PROPOSED copy, waiting on Neil's OK.
    metaTitle: 'Soccer Development Scorecard',
    metaDescription: 'Is your child getting better at soccer? Print this easy-to-use scorecard, pick one skill to watch and compare games a few weeks apart.',
    shareDescription: 'Is your child getting better at soccer? Print this easy-to-use scorecard, pick one skill to watch and compare games a few weeks apart.',
    pill: '',
    title: 'The Soccer\nDevelopment\nScorecard',
    red: 'Scorecard',
    sub: 'Is your child getting better at soccer? Print this easy-to-use scorecard, pick one skill to watch and compare games a few weeks apart.',
    heroImage: '/images/landings/soccer-development-scorecard-hero.webp',
    story: 'I’ve watched my boys win games and barely touch the ball. A final score won’t tell me if they’re getting better.',
    storyImage: '/images/landings/neil-and-sons-story.webp',
    byline: 'Neil Crawford, soccer dad and founder',
    summary: 'Take the scorecard to your next game.',
    bullets: [
      'Write down minutes, position and opponent.',
      'Pick one skill and tally it the same way each time.',
      'Compare similar games a few weeks apart.',
    ],
    image: '/images/landings/soccer-development-scorecard-cover.webp',
    imageAlt: 'The Soccer Development Scorecard: two players chasing the ball under stadium lights',
    ogImage: 'https://www.anytime-soccer.com/images/landings/soccer-development-scorecard-1200x630.jpg',
    formRed: 'Scorecard',
    formSub: 'I’ll send the scorecard straight to your inbox.',
    hideRating: true,
    sequence: 'development-scorecard', button: 'Send Me the Scorecard', thing: 'scorecard',
  },
};

/**
 * Page metadata for a resource landing. The layout's title template adds
 * " | Anytime Soccer Training" once; social titles get it spelled out.
 */
export function landingMetadata(slug: string): Metadata {
  const p = RESOURCE_LANDINGS[slug];
  const description = p.metaDescription ?? p.sub;
  const share = p.shareDescription ?? description;
  const social = `${p.metaTitle} | Anytime Soccer Training`;
  const local = p.ogImage.startsWith('https://www.anytime-soccer.com/images/landings/');
  return {
    title: p.metaTitle,
    description,
    openGraph: { title: social, description: share, images: [local ? { url: p.ogImage, width: 1200, height: 630 } : { url: p.ogImage }] },
    twitter: { card: 'summary_large_image', title: social, description: share, images: [p.ogImage] },
  };
}
