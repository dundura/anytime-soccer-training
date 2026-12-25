/**
 * "What type of soccer player are you?" quiz — all copy, the pro pool and the
 * lookups live here so they are easy to edit or swap.
 *
 * Flow: name (optional) → position → top strengths (up to 3) → want to improve
 * (up to 3) → fun style questions → Player Profile result.
 *
 * Images: every pro has /quiz/players/<slug>.webp (400x400, used on the page)
 * and <slug>.jpg (240x240, used by the next/og share card, which can't read
 * webp). If a file is missing the page falls back to an initials circle.
 */

export const QUIZ_PATH = '/quiz/what-type-of-soccer-player-are-you';
export const QUIZ_TITLE = 'What Type of Soccer Player Are You?';
export const FREE_PLAN_HREF = '/free-soccer-drills-for-kids';
export const HERO_IMAGE = '/quiz/players/hero.jpg'; // 1200x630, share card (next/og)
export const HERO_IMAGE_WEB = '/quiz/players/hero.webp'; // start screen
/** Pro portraits are saved in public/quiz/players/. Set to false to show initials circles instead. */
export const PLAYER_ART_READY = true;
export const CARD_BG_IMAGE = '/quiz/players/card-bg.jpg'; // 1200x630, behind share-card text (next/og)
export const CARD_BG_IMAGE_WEB = '/quiz/players/card-bg.webp'; // pitch panels on the result page

/** Portrait for the page (webp) or for the next/og share card (jpg). */
export const proImage = (slug: string, forCard = false) => `/quiz/players/${slug}.${forCard ? 'jpg' : 'webp'}`;

export type PositionKey = 'goalkeeper' | 'defender' | 'midfielder' | 'winger' | 'striker';
export type SkillKey =
  | 'dribbling'
  | 'speed'
  | 'shooting'
  | 'passing'
  | 'vision'
  | 'defending'
  | 'heading'
  | 'first_touch'
  | 'work_rate'
  | 'leadership'
  | 'both_feet'
  | 'goalkeeping';
export type StyleTag = 'flair' | 'speed' | 'goals' | 'creator' | 'engine' | 'wall' | 'leader' | 'calm';

export const POSITIONS: { key: PositionKey; label: string; emoji: string; blurb: string }[] = [
  { key: 'goalkeeper', label: 'Goalkeeper', emoji: '🧤', blurb: 'Last line, first hero' },
  { key: 'defender', label: 'Defender', emoji: '🛡️', blurb: 'Nobody gets past' },
  { key: 'midfielder', label: 'Midfielder', emoji: '🎯', blurb: 'Runs the show' },
  { key: 'winger', label: 'Winger', emoji: '⚡', blurb: 'Lives on the sideline' },
  { key: 'striker', label: 'Striker', emoji: '🥅', blurb: 'Here for goals' },
];

export const SKILLS: { key: SkillKey; label: string; emoji: string }[] = [
  { key: 'dribbling', label: 'Dribbling', emoji: '🪄' },
  { key: 'speed', label: 'Speed', emoji: '💨' },
  { key: 'shooting', label: 'Shooting', emoji: '🚀' },
  { key: 'passing', label: 'Passing', emoji: '🎯' },
  { key: 'vision', label: 'Vision', emoji: '👀' },
  { key: 'defending', label: 'Defending & tackling', emoji: '🛡️' },
  { key: 'heading', label: 'Heading', emoji: '🙆' },
  { key: 'first_touch', label: 'First touch', emoji: '🧲' },
  { key: 'work_rate', label: 'Work rate', emoji: '🔋' },
  { key: 'leadership', label: 'Leadership', emoji: '📣' },
  { key: 'both_feet', label: 'Both feet', emoji: '🦶' },
  { key: 'goalkeeping', label: 'Goalkeeping & diving', emoji: '🧤' },
];

/** Skills a player can pick under "What do you want to improve?" — only ones with a home-training area. */
export const IMPROVE_SKILLS: SkillKey[] = [
  'dribbling',
  'speed',
  'shooting',
  'passing',
  'vision',
  'defending',
  'heading',
  'first_touch',
  'work_rate',
  'both_feet',
];

/** Each improvement → the Anytime Soccer Training skill area to start training it. */
export const TRAINING_AREAS: Record<string, { area: string; href: string; line: string }> = {
  dribbling: { area: 'Dribbling', href: '/programs/dribbling', line: 'Close control, change of direction and moves.' },
  speed: { area: 'Dribbling', href: '/programs/dribbling', line: 'Speed dribbling: go fast without losing the ball.' },
  shooting: { area: '1v1 & Finishing', href: '/programs/1v1-finishing', line: 'Beat a defender, then finish with either foot.' },
  passing: { area: 'Wall & Passing', href: '/programs/wall-passing', line: 'Clean passes and receiving against a wall.' },
  vision: { area: 'Wall & Passing', href: '/programs/wall-passing', line: 'Learn to look up before the ball arrives.' },
  defending: { area: 'Ball Mastery', href: '/programs/ball-mastery', line: 'Quick feet to stay with any attacker.' },
  heading: { area: 'Juggling & Aerial Control', href: '/programs/juggling', line: 'Get comfortable with the ball in the air.' },
  first_touch: { area: 'Juggling & Aerial Control', href: '/programs/juggling', line: 'Soft touches that kill the ball dead.' },
  work_rate: { area: 'Ball Mastery', href: '/programs/ball-mastery', line: 'Short, nonstop follow-along sessions.' },
  both_feet: { area: 'Ball Mastery', href: '/programs/ball-mastery', line: 'Every touch with left and right.' },
};

export type StyleQuestion = {
  id: string;
  question: string;
  answers: { label: string; emoji: string; tags: StyleTag[] }[];
};

export const STYLE_QUESTIONS: StyleQuestion[] = [
  {
    id: 'moment',
    question: 'Your favorite moment in a game?',
    answers: [
      { label: 'Nutmegging a defender', emoji: '🥜', tags: ['flair'] },
      { label: 'Scoring the winner', emoji: '🥅', tags: ['goals'] },
      { label: 'The pass that sets up a goal', emoji: '🎯', tags: ['creator'] },
      { label: 'A last-second tackle or save', emoji: '🛡️', tags: ['wall'] },
    ],
  },
  {
    id: 'celebrate',
    question: 'You score! How do you celebrate?',
    answers: [
      { label: 'My signature move (practiced in the mirror)', emoji: '🕺', tags: ['goals', 'flair'] },
      { label: 'Point at whoever passed it to me', emoji: '👉', tags: ['creator', 'leader'] },
      { label: 'Sprint to the corner flag at full speed', emoji: '💨', tags: ['speed'] },
      { label: 'Calm high five, back to work', emoji: '✋', tags: ['calm', 'engine'] },
    ],
  },
  {
    id: 'teammates',
    question: 'What do your teammates say about you?',
    answers: [
      { label: '"Give it to them, they\'ll do something crazy"', emoji: '🤯', tags: ['flair'] },
      { label: '"They never stop running"', emoji: '🔋', tags: ['engine'] },
      { label: '"Nobody gets past them"', emoji: '🧱', tags: ['wall'] },
      { label: '"They always know where to pass"', emoji: '🧠', tags: ['creator'] },
      { label: '"They\'re our captain"', emoji: '©️', tags: ['leader'] },
    ],
  },
  {
    id: 'onevone',
    question: "It's 1v1 against a defender. You...",
    answers: [
      { label: 'Try the move I saw a pro do', emoji: '🪄', tags: ['flair'] },
      { label: 'Push it past them and race', emoji: '🏃', tags: ['speed'] },
      { label: 'Look up and pass around them', emoji: '🎯', tags: ['creator', 'calm'] },
      { label: 'Shoot before they get set', emoji: '🚀', tags: ['goals'] },
    ],
  },
  {
    id: 'practice',
    question: 'What do you practice most at home?',
    answers: [
      { label: 'Skill moves and footwork', emoji: '👟', tags: ['flair'] },
      { label: 'Shooting', emoji: '🥅', tags: ['goals'] },
      { label: 'Passing against a wall', emoji: '🧱', tags: ['creator'] },
      { label: 'Juggling', emoji: '⚽', tags: ['calm'] },
      { label: 'Racing my brother, sister or the dog', emoji: '🐕', tags: ['speed', 'engine'] },
    ],
  },
  {
    id: 'song',
    question: 'Pick your walk-out song vibe.',
    answers: [
      { label: 'Loud. Very loud.', emoji: '🔊', tags: ['goals', 'flair'] },
      { label: 'Something calm in my headphones', emoji: '🎧', tags: ['calm'] },
      { label: 'Whatever the team wants', emoji: '🤝', tags: ['leader'] },
      { label: "Fast beat, can't sit still", emoji: '⚡', tags: ['speed', 'engine'] },
    ],
  },
];

export type Pro = {
  slug: string;
  name: string;
  country: string;
  positions: PositionKey[]; // first = main position
  strengths: SkillKey[];
  tags: StyleTag[];
  short?: string; // what people call them (defaults to last name)
  title: string; // fun nickname shown with "most similar to"
  blurb: string; // one line about their style
};

/** Current pros (men and women) across every position. Style only, no club names (transfers date fast). */
export const PROS: Pro[] = [
  // Strikers / forwards
  { slug: 'lionel-messi', name: 'Lionel Messi', country: 'Argentina', positions: ['winger', 'striker', 'midfielder'], strengths: ['dribbling', 'first_touch', 'vision', 'passing'], tags: ['flair', 'creator'], title: 'The Dribbling Wizard', blurb: 'Keeps the ball glued to his left foot and sees passes nobody else sees.' },
  { slug: 'cristiano-ronaldo', name: 'Cristiano Ronaldo', country: 'Portugal', positions: ['striker', 'winger'], strengths: ['shooting', 'heading', 'both_feet', 'work_rate', 'leadership'], tags: ['goals', 'leader'], title: 'The Goal Machine', blurb: 'Shoots with both feet, jumps sky-high for headers and never stops working.' },
  { slug: 'kylian-mbappe', name: 'Kylian Mbappé', country: 'France', positions: ['striker', 'winger'], strengths: ['speed', 'shooting', 'dribbling'], tags: ['speed', 'goals'], title: 'The Speed Demon', blurb: 'One touch past the defender and he is gone.' },
  { slug: 'erling-haaland', name: 'Erling Haaland', country: 'Norway', positions: ['striker'], strengths: ['shooting', 'heading', 'speed'], tags: ['goals', 'speed'], title: 'The Finisher', blurb: 'Lives in the box and finishes almost anything near goal.' },
  { slug: 'alessia-russo', name: 'Alessia Russo', country: 'England', positions: ['striker'], strengths: ['shooting', 'first_touch', 'heading', 'work_rate'], tags: ['goals', 'engine'], title: 'The Complete Striker', blurb: 'Holds the ball up, links play and never stops pressing.' },
  { slug: 'khadija-shaw', name: 'Khadija "Bunny" Shaw', short: 'Bunny Shaw', country: 'Jamaica', positions: ['striker'], strengths: ['shooting', 'heading', 'first_touch'], tags: ['goals', 'calm'], title: 'The Box Boss', blurb: 'Strong, smart and deadly in the air.' },
  { slug: 'mallory-swanson', name: 'Mallory Swanson', country: 'USA', positions: ['striker', 'winger'], strengths: ['speed', 'shooting', 'dribbling'], tags: ['speed', 'goals'], title: 'The Breakaway Queen', blurb: 'Runs in behind at full speed and finishes calmly.' },
  { slug: 'alexia-putellas', name: 'Alexia Putellas', country: 'Spain', positions: ['midfielder', 'striker'], strengths: ['passing', 'shooting', 'leadership', 'first_touch'], tags: ['creator', 'leader'], title: 'The Captain Creator', blurb: 'Leads the team, makes the pass and scores the big ones.' },

  // Wingers
  { slug: 'vinicius-junior', name: 'Vinícius Júnior', short: 'Vini', country: 'Brazil', positions: ['winger'], strengths: ['dribbling', 'speed'], tags: ['flair', 'speed'], title: 'The Showtime Winger', blurb: 'Dances past defenders with tricks and speed.' },
  { slug: 'jeremy-doku', name: 'Jérémy Doku', country: 'Belgium', positions: ['winger'], strengths: ['dribbling', 'speed'], tags: ['flair', 'speed'], title: 'The 1v1 Specialist', blurb: 'Takes on defenders again and again, and again.' },
  { slug: 'lamine-yamal', name: 'Lamine Yamal', country: 'Spain', positions: ['winger'], strengths: ['dribbling', 'passing', 'vision', 'first_touch'], tags: ['flair', 'creator'], title: 'The Teen Magician', blurb: 'Curls passes and shots with the outside of his left foot.' },
  { slug: 'bukayo-saka', name: 'Bukayo Saka', country: 'England', positions: ['winger'], strengths: ['dribbling', 'work_rate', 'shooting'], tags: ['engine', 'creator'], title: 'The All-Rounder', blurb: 'Attacks, tracks back and smiles the whole time.' },
  { slug: 'mohamed-salah', name: 'Mohamed Salah', country: 'Egypt', positions: ['winger', 'striker'], strengths: ['shooting', 'speed', 'dribbling'], tags: ['goals', 'speed'], title: 'The Cut-Inside King', blurb: 'Cuts in from the right and bends it into the corner.' },
  { slug: 'ousmane-dembele', name: 'Ousmane Dembélé', country: 'France', positions: ['winger', 'striker'], strengths: ['both_feet', 'dribbling', 'speed'], tags: ['flair', 'speed'], title: 'The Two-Footed Trickster', blurb: 'Defenders never know which foot he will use.' },
  { slug: 'trinity-rodman', name: 'Trinity Rodman', country: 'USA', positions: ['winger'], strengths: ['speed', 'dribbling', 'work_rate'], tags: ['flair', 'speed'], title: 'The Fearless Flyer', blurb: 'Fast, fearless and always running at defenders.' },
  { slug: 'lauren-james', name: 'Lauren James', country: 'England', positions: ['winger', 'striker'], strengths: ['dribbling', 'first_touch', 'shooting'], tags: ['flair'], title: 'The Silky Touch', blurb: 'Makes the ball do whatever she wants.' },

  // Midfielders
  { slug: 'kevin-de-bruyne', name: 'Kevin De Bruyne', country: 'Belgium', positions: ['midfielder'], strengths: ['passing', 'vision', 'shooting', 'both_feet'], tags: ['creator', 'goals'], title: 'The Playmaker', blurb: 'Sees the pass two seconds before everyone else.' },
  { slug: 'pedri', name: 'Pedri', country: 'Spain', positions: ['midfielder'], strengths: ['passing', 'first_touch', 'vision', 'dribbling'], tags: ['creator', 'calm'], title: 'The Calm Conductor', blurb: 'Never panics, never gives the ball away.' },
  { slug: 'jude-bellingham', name: 'Jude Bellingham', country: 'England', positions: ['midfielder'], strengths: ['work_rate', 'shooting', 'leadership'], tags: ['engine', 'leader', 'goals'], title: 'The Box-to-Box Boss', blurb: 'Defends, attacks and scores big goals.' },
  { slug: 'declan-rice', name: 'Declan Rice', country: 'England', positions: ['midfielder', 'defender'], strengths: ['defending', 'work_rate', 'passing', 'leadership'], tags: ['engine', 'wall'], title: 'The Engine', blurb: 'Wins the ball back and drives the team forward.' },
  { slug: 'rodri', name: 'Rodri', country: 'Spain', positions: ['midfielder'], strengths: ['passing', 'defending', 'vision', 'leadership'], tags: ['calm', 'leader'], title: 'The Anchor', blurb: 'Controls the whole game from the middle.' },
  { slug: 'aitana-bonmati', name: 'Aitana Bonmatí', country: 'Spain', positions: ['midfielder'], strengths: ['passing', 'vision', 'dribbling', 'work_rate'], tags: ['creator', 'engine'], title: 'The Maestro', blurb: 'Small, quick and always two moves ahead.' },
  { slug: 'rose-lavelle', name: 'Rose Lavelle', country: 'USA', positions: ['midfielder'], strengths: ['dribbling', 'first_touch', 'vision'], tags: ['flair', 'creator'], title: 'The Midfield Magician', blurb: 'Slips through tiny gaps with the ball at her feet.' },

  // Defenders
  { slug: 'virgil-van-dijk', name: 'Virgil van Dijk', country: 'Netherlands', positions: ['defender'], strengths: ['defending', 'heading', 'leadership', 'passing'], tags: ['wall', 'leader', 'calm'], title: 'The Rock', blurb: 'Calm, strong and wins everything in the air.' },
  { slug: 'william-saliba', name: 'William Saliba', country: 'France', positions: ['defender'], strengths: ['defending', 'speed', 'first_touch'], tags: ['wall', 'calm'], title: 'The Cool Wall', blurb: 'Fast enough to catch anyone, cool enough to play out.' },
  { slug: 'achraf-hakimi', name: 'Achraf Hakimi', country: 'Morocco', positions: ['defender', 'winger'], strengths: ['speed', 'dribbling', 'work_rate'], tags: ['speed', 'engine'], title: 'The Rocket Fullback', blurb: 'Defends, then flies forward to attack.' },
  { slug: 'lucy-bronze', name: 'Lucy Bronze', country: 'England', positions: ['defender'], strengths: ['defending', 'speed', 'work_rate', 'leadership'], tags: ['engine', 'wall'], title: 'The Warrior', blurb: 'Tough tackles, huge runs, never gives up.' },
  { slug: 'naomi-girma', name: 'Naomi Girma', country: 'USA', positions: ['defender'], strengths: ['defending', 'passing', 'vision'], tags: ['calm', 'wall'], title: 'The Smooth Defender', blurb: 'Reads the game and starts attacks with clean passes.' },

  // Goalkeepers
  { slug: 'alisson-becker', name: 'Alisson Becker', short: 'Alisson', country: 'Brazil', positions: ['goalkeeper'], strengths: ['goalkeeping', 'passing', 'leadership'], tags: ['calm', 'leader'], title: 'The Calm Keeper', blurb: 'Makes saves look easy and starts attacks with his feet.' },
  { slug: 'gianluigi-donnarumma', name: 'Gianluigi Donnarumma', country: 'Italy', positions: ['goalkeeper'], strengths: ['goalkeeping', 'leadership'], tags: ['wall', 'leader'], title: 'The Giant', blurb: 'Huge reach, huge saves, huge in big games.' },
  { slug: 'mary-earps', name: 'Mary Earps', country: 'England', positions: ['goalkeeper'], strengths: ['goalkeeping', 'leadership', 'work_rate'], tags: ['wall', 'leader'], title: 'The Penalty Stopper', blurb: 'Loud, brave and loves a big save.' },
  { slug: 'hannah-hampton', name: 'Hannah Hampton', country: 'England', positions: ['goalkeeper'], strengths: ['goalkeeping', 'passing', 'both_feet'], tags: ['calm'], title: 'The Footwork Keeper', blurb: 'As good with her feet as with her hands.' },
];

/**
 * "The player you should watch": position × improvement → pro slugs (first that
 * isn't already their "most similar" match wins) plus why + what to watch for.
 */
type Watch = { pros: string[]; why: string; watchFor: [string, string] };

export const WATCH: Record<PositionKey, Partial<Record<SkillKey, Watch>>> = {
  striker: {
    dribbling: { pros: ['lionel-messi', 'kylian-mbappe'], why: 'Nobody dribbles in tight spaces like this.', watchFor: ['How many tiny touches he takes when defenders are close', 'How he drops his shoulder before he changes direction'] },
    speed: { pros: ['kylian-mbappe', 'mallory-swanson'], why: 'The fastest way to goal is a big touch into space and a sprint.', watchFor: ['How far the touch goes when there is space to run into', 'When the run starts: just before the pass, not after'] },
    shooting: { pros: ['erling-haaland', 'khadija-shaw'], why: 'Simple, hard, accurate finishes from everywhere in the box.', watchFor: ['How few touches before the shot', 'Where the shots go: low and into the corners'] },
    passing: { pros: ['alessia-russo', 'alexia-putellas'], why: 'Great strikers set up goals too.', watchFor: ['How the back-to-goal pass goes first time to a teammate', 'How the pass is played into a teammate\'s path, not their feet'] },
    vision: { pros: ['lionel-messi', 'alexia-putellas'], why: 'Always knows where everyone is before the ball arrives.', watchFor: ['The quick look over the shoulder before receiving', 'The pass that goes behind the defense'] },
    defending: { pros: ['alessia-russo', 'jude-bellingham'], why: 'Defending starts with the striker pressing.', watchFor: ['How the press curves to cut off one pass', 'How fast the chase starts after losing the ball'] },
    heading: { pros: ['cristiano-ronaldo', 'khadija-shaw'], why: 'Timing the jump beats being the tallest.', watchFor: ['The run that starts late and fast', 'Eyes open, forehead on the ball, aiming down'] },
    first_touch: { pros: ['khadija-shaw', 'alessia-russo'], why: 'A good first touch makes the second touch a shot.', watchFor: ['How the first touch sets the ball up to shoot', 'How the body shields the ball from the defender'] },
    work_rate: { pros: ['alessia-russo', 'cristiano-ronaldo'], why: 'Never stops running, from the first minute to the last.', watchFor: ['How many runs happen without getting the ball', 'Still sprinting in the last five minutes'] },
    both_feet: { pros: ['cristiano-ronaldo', 'ousmane-dembele'], why: 'Shoots just as well with either foot.', watchFor: ['Which foot the shot comes from: whichever is closer', 'No extra touch to switch feet'] },
  },
  winger: {
    dribbling: { pros: ['vinicius-junior', 'jeremy-doku'], why: 'The best 1v1 dribbling in the world right now.', watchFor: ['The step-overs and fakes before the burst', 'How low and balanced he stays when changing direction'] },
    speed: { pros: ['trinity-rodman', 'kylian-mbappe'], why: 'Goes past defenders with pure pace.', watchFor: ['How the ball stays a step ahead at full sprint', 'The quick change of speed: slow, slow, GO'] },
    shooting: { pros: ['mohamed-salah', 'bukayo-saka'], why: 'Cutting inside and bending it in is a winger\'s best weapon.', watchFor: ['The cut inside onto the strong foot', 'Bending the ball to the far corner'] },
    passing: { pros: ['lamine-yamal', 'bukayo-saka'], why: 'Creates chances with passes and crosses.', watchFor: ['The outside-of-the-foot pass', 'Crosses aimed between the keeper and defenders'] },
    vision: { pros: ['lionel-messi', 'lamine-yamal'], why: 'Sees the whole field from the wing.', watchFor: ['Head up while dribbling', 'The pass to a runner nobody else spotted'] },
    defending: { pros: ['achraf-hakimi', 'bukayo-saka'], why: 'The best wingers help their defenders.', watchFor: ['How quickly he sprints back after losing the ball', 'Staying goal-side of the opponent'] },
    heading: { pros: ['cristiano-ronaldo', 'mohamed-salah'], why: 'Attacking the back post is a winger\'s secret goal source.', watchFor: ['The back-post run when the cross comes from the other side', 'Heading down toward the goal line'] },
    first_touch: { pros: ['lauren-james', 'lamine-yamal'], why: 'The first touch already beats the defender.', watchFor: ['How the first touch moves the ball away from pressure', 'Soft touches on long passes'] },
    work_rate: { pros: ['bukayo-saka', 'trinity-rodman'], why: 'Attacks and defends the whole game.', watchFor: ['Runs back to help without being asked', 'Still taking defenders on late in the game'] },
    both_feet: { pros: ['ousmane-dembele', 'cristiano-ronaldo'], why: 'Can go inside or outside because both feet work.', watchFor: ['Dribbles and crosses with either foot', 'Defenders can\'t show him one way'] },
  },
  midfielder: {
    dribbling: { pros: ['rose-lavelle', 'aitana-bonmati'], why: 'Slips through tiny gaps in a crowded midfield.', watchFor: ['The little body fakes before going', 'How close the ball stays in traffic'] },
    speed: { pros: ['jude-bellingham', 'aitana-bonmati'], why: 'Quick to drive forward with the ball.', watchFor: ['Driving into open space after winning the ball', 'Quick feet to get away in the first two steps'] },
    shooting: { pros: ['alexia-putellas', 'kevin-de-bruyne'], why: 'Midfield goals from outside the box win games.', watchFor: ['How clean the strike is: laces through the middle', 'Shooting early when the keeper is screened'] },
    passing: { pros: ['pedri', 'kevin-de-bruyne'], why: 'Every pass goes exactly where it should.', watchFor: ['How the hips open up to pass either way', 'Short, sharp passes that keep the ball moving'] },
    vision: { pros: ['aitana-bonmati', 'kevin-de-bruyne'], why: 'Always knows the next pass before receiving.', watchFor: ['Shoulder checks: count them!', 'The pass that splits two defenders'] },
    defending: { pros: ['declan-rice', 'rodri'], why: 'Wins the ball back and starts the next attack.', watchFor: ['Getting in the passing lane, not just chasing', 'Staying on his feet instead of diving in'] },
    heading: { pros: ['rodri', 'declan-rice'], why: 'Wins headers in the middle of the field.', watchFor: ['Getting under the ball early', 'Heading to a teammate, not just away'] },
    first_touch: { pros: ['pedri', 'aitana-bonmati'], why: 'Receives under pressure and never panics.', watchFor: ['First touch away from the defender', 'Open body to see the field when receiving'] },
    work_rate: { pros: ['jude-bellingham', 'declan-rice'], why: 'Covers every blade of grass.', watchFor: ['Box-to-box runs', 'Pressing straight away after losing the ball'] },
    both_feet: { pros: ['kevin-de-bruyne', 'pedri'], why: 'Passes and shoots with either foot.', watchFor: ['Which foot the pass comes from', 'No time wasted switching feet'] },
  },
  defender: {
    dribbling: { pros: ['william-saliba', 'achraf-hakimi'], why: 'Brave enough to carry the ball out from the back.', watchFor: ['Stepping into space with the ball', 'Head up while carrying'] },
    speed: { pros: ['achraf-hakimi', 'lucy-bronze'], why: 'Recovers fast and flies forward.', watchFor: ['Recovery sprints back toward goal', 'Overlapping runs past the winger'] },
    shooting: { pros: ['lucy-bronze', 'achraf-hakimi'], why: 'Defenders who can shoot are a secret weapon.', watchFor: ['Arriving late to the edge of the box', 'Striking the ball cleanly first time'] },
    passing: { pros: ['virgil-van-dijk', 'naomi-girma'], why: 'Long passes from the back start attacks.', watchFor: ['The long diagonal switch to the other wing', 'Firm passes into the midfielders\' feet'] },
    vision: { pros: ['naomi-girma', 'virgil-van-dijk'], why: 'Reads the game before it happens.', watchFor: ['Stepping in to intercept before the attacker gets it', 'Looking around before every pass'] },
    defending: { pros: ['william-saliba', 'virgil-van-dijk'], why: 'Rarely beaten 1v1.', watchFor: ['Side-on body shape, on the toes', 'Waiting for the right moment instead of diving in'] },
    heading: { pros: ['virgil-van-dijk', 'lucy-bronze'], why: 'Wins almost everything in the air.', watchFor: ['Getting a step early to the ball', 'Heading high and wide out of danger'] },
    first_touch: { pros: ['naomi-girma', 'william-saliba'], why: 'Calm first touch under pressure.', watchFor: ['First touch out of feet, ready to pass', 'Never panics when the striker presses'] },
    work_rate: { pros: ['lucy-bronze', 'declan-rice'], why: 'Up and down the field all game.', watchFor: ['Back in position right after every attack', 'Talking to teammates the whole time'] },
    both_feet: { pros: ['achraf-hakimi', 'william-saliba'], why: 'Comfortable passing with either foot.', watchFor: ['Which foot the pass comes from on each side', 'Passing first time without a setup touch'] },
  },
  goalkeeper: {
    dribbling: { pros: ['hannah-hampton', 'alisson-becker'], why: 'Comfortable on the ball when the striker presses.', watchFor: ['The little touch away from the striker', 'Staying calm with the ball at their feet'] },
    speed: { pros: ['gianluigi-donnarumma', 'mary-earps'], why: 'Lightning reflexes and quick off the line.', watchFor: ['Set position on the toes before the shot', 'Coming off the line fast for through balls'] },
    shooting: { pros: ['hannah-hampton', 'alisson-becker'], why: 'Long, accurate kicks start attacks.', watchFor: ['Where the goal kick lands: on a teammate', 'Low, fast kicks to the wingers'] },
    passing: { pros: ['alisson-becker', 'hannah-hampton'], why: 'Starts attacks with smart passes and throws.', watchFor: ['Quick throws to start a counterattack', 'Short passes into the defenders\' feet'] },
    vision: { pros: ['alisson-becker', 'mary-earps'], why: 'Sees the danger before it happens.', watchFor: ['Positioning before the shot is taken', 'Spotting the quick counterattack pass'] },
    defending: { pros: ['mary-earps', 'gianluigi-donnarumma'], why: 'Organizes the whole defense.', watchFor: ['Shouting instructions before the play', 'Staying big in 1v1s'] },
    heading: { pros: ['gianluigi-donnarumma', 'alisson-becker'], why: 'Owns the box on crosses.', watchFor: ['Calling "Keeper!" early', 'Catching at the highest point'] },
    first_touch: { pros: ['alisson-becker', 'hannah-hampton'], why: 'Clean first touch on back passes.', watchFor: ['Body open to the field when receiving', 'One touch to set, one to pass'] },
    work_rate: { pros: ['mary-earps', 'alisson-becker'], why: 'Switched on for every second.', watchFor: ['Moving with the ball even when it\'s far away', 'Talking to defenders the whole game'] },
    both_feet: { pros: ['hannah-hampton', 'alisson-becker'], why: 'Can pass with either foot when pressed.', watchFor: ['Which foot the pass comes from', 'Clearing with the weaker foot when needed'] },
  },
};

/** Fallback "watch" pick when the player picked no improvements. */
export const DEFAULT_IMPROVE: Record<PositionKey, SkillKey> = {
  goalkeeper: 'passing',
  defender: 'defending',
  midfielder: 'passing',
  winger: 'dribbling',
  striker: 'shooting',
};

// ---------------------------------------------------------------------------
// Scoring
// ---------------------------------------------------------------------------

export type Answers = {
  name: string;
  position: PositionKey | null;
  strengths: SkillKey[];
  improve: SkillKey[];
  style: Record<string, number>; // question id → answer index
};

export function proBySlug(slug: string | null | undefined): Pro | undefined {
  return PROS.find((p) => p.slug === slug);
}

export function skillLabel(k: SkillKey): string {
  return SKILLS.find((s) => s.key === k)?.label ?? k;
}

export function positionLabel(k: PositionKey): string {
  return POSITIONS.find((p) => p.key === k)?.label ?? k;
}

/** "You're most similar to": position + strengths + style answers, scored over the whole pool. */
export function matchSimilar(a: Answers): Pro {
  const pos = a.position ?? 'midfielder';
  const tags: StyleTag[] = [];
  for (const q of STYLE_QUESTIONS) {
    const i = a.style[q.id];
    if (i != null && q.answers[i]) tags.push(...q.answers[i].tags);
  }
  // A pro's first-listed strengths are what they're best known for, so they count more.
  const W = [3, 2.5, 2, 1.5, 1];
  const scored: { p: Pro; score: number }[] = [];
  for (const p of PROS) {
    const isKeeper = p.positions.includes('goalkeeper');
    if ((pos === 'goalkeeper') !== isKeeper) continue; // keepers match keepers only
    const posIdx = p.positions.indexOf(pos);
    let score = posIdx === 0 ? 4 : posIdx > 0 ? 1 : 0;
    p.strengths.forEach((s, i) => {
      if (a.strengths.includes(s)) score += W[i] ?? 1;
    });
    score += tags.filter((t) => p.tags.includes(t)).length;
    scored.push({ p, score });
  }
  const top = Math.max(...scored.map((x) => x.score));
  // Near-ties (within half a point) are split by the answers themselves, so
  // similar pros (e.g. two speedy wingers) both come up, but the same answers
  // always give the same result.
  const close = scored.filter((x) => x.score >= top - 0.5);
  return close[hashAnswers(a) % close.length].p;
}

function hashAnswers(a: Answers): number {
  const key = [a.position, ...a.strengths, ...Object.entries(a.style).sort().map(([k, v]) => k + v)].join('|');
  let h = 0;
  for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
  return h;
}

/** "The player you should watch": position + first improvement. */
export function matchWatch(a: Answers, similar: Pro): { pro: Pro; skill: SkillKey; why: string; watchFor: [string, string] } {
  const pos = a.position ?? 'midfielder';
  const skill = a.improve[0] ?? DEFAULT_IMPROVE[pos];
  const w = WATCH[pos][skill] ?? WATCH[pos][DEFAULT_IMPROVE[pos]]!;
  const slug = w.pros.find((s) => s !== similar.slug) ?? w.pros[0];
  return { pro: proBySlug(slug)!, skill, why: w.why, watchFor: w.watchFor };
}

export function similarWhy(a: Answers, p: Pro): string {
  const shared = a.strengths.filter((s) => p.strengths.includes(s)).map((s) => skillLabel(s).toLowerCase());
  const pos = a.position ? positionLabel(a.position).toLowerCase() : 'player';
  const lead = shared.length
    ? `You're a ${pos} who wins with ${joinList(shared)}, just like ${shortName(p)}.`
    : `You play the game the same way ${shortName(p)} does.`;
  return `${lead} ${p.blurb}`;
}

export function shortName(p: Pro): string {
  if (p.short) return p.short;
  const parts = p.name.split(' ');
  return parts[parts.length - 1];
}

export function joinList(xs: string[]): string {
  if (xs.length <= 1) return xs.join('');
  return `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
}

export function initials(n: string): string {
  return n
    .replace(/".*?"/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

// ---------------------------------------------------------------------------
// Share URL encoding: ?n=Name&p=winger&s=dribbling.speed&i=passing&m=<similar>&w=<watch>
// ---------------------------------------------------------------------------

export type SharedProfile = {
  name: string;
  position: PositionKey;
  strengths: SkillKey[];
  improve: SkillKey[];
  similar: Pro;
  watch: Pro;
};

const SKILL_KEYS = new Set(SKILLS.map((s) => s.key));
const POS_KEYS = new Set(POSITIONS.map((p) => p.key));

export function encodeProfile(p: SharedProfile): string {
  const q = new URLSearchParams();
  if (p.name) q.set('n', p.name.slice(0, 20));
  q.set('p', p.position);
  if (p.strengths.length) q.set('s', p.strengths.join('.'));
  if (p.improve.length) q.set('i', p.improve.join('.'));
  q.set('m', p.similar.slug);
  q.set('w', p.watch.slug);
  return q.toString();
}

export function decodeProfile(get: (k: string) => string | null | undefined): SharedProfile | null {
  const position = get('p') as PositionKey;
  const similar = proBySlug(get('m'));
  const watch = proBySlug(get('w'));
  if (!position || !POS_KEYS.has(position) || !similar || !watch) return null;
  const list = (v: string | null | undefined) =>
    (v ?? '').split('.').filter((k): k is SkillKey => SKILL_KEYS.has(k as SkillKey)).slice(0, 3);
  const name = (get('n') ?? '').replace(/[^\p{L}\p{N} '\-.]/gu, '').slice(0, 20).trim();
  return { name, position, strengths: list(get('s')), improve: list(get('i')), similar, watch };
}
