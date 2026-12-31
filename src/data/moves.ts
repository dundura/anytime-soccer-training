// Skill Moves library (anytime-soccer.com/moves). Generated 2026-12-20 from
// "Skill of the Day shorts - move list.csv" (To Do 7). Each move plays its
// existing YouTube Short. To add a move: append an entry with a new unique slug.
// ages/space/equipment/alsoCalled are first guesses for Neil to check.

export type Move = {
  slug: string;
  name: string;
  day: number;
  /** The YouTube Short. Empty = not on YouTube yet: `video` plays instead. */
  youtubeId: string;
  /** Our own mp4 in /public, used only while youtubeId is empty. */
  video?: string;
  category: string;
  level: 'Beginner' | 'Intermediate';
  summary: string;
  mistakes: string;
  agesLine: string;
  ages: string;
  space: string;
  equipment: string;
  alsoCalled: string[];
  /** Step-by-step cue (draft from the Skill-Moves-v2 design, 2026-12-20). */
  howTo: string;
  /** Coach's tip (only Toe Taps has its own so far). */
  tip: string;
  /** Extra search words (not shown). */
  keywords: string[];
};

export const MOVES: Move[] = [
  {
    "slug": "toe-taps",
    "name": "Toe Taps",
    "day": 1,
    "youtubeId": "OWCMwxTjHjI",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Tap the top of the ball with the bottom of one foot, then the other, staying on the balls of your feet. It builds quick feet, balance and the light touch every other move needs.",
    "mistakes": "Stomping on the ball or standing flat-footed.",
    "agesLine": "Great first move for ages 5 and up.",
    "ages": "5 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [
      "toe touches",
      "ball taps",
      "sole taps"
    ],
    "keywords": [
      "toe touches",
      "ball taps",
      "sole taps"
    ],
    "howTo": "Lightly tap the top of the ball with the sole of one foot, then switch feet. Keep alternating while the ball stays in place.",
    "tip": "Stay on the balls of your feet. If you hear a thump, soften your touch."
  },
  {
    "slug": "tick-tocks",
    "name": "Tick Tocks",
    "day": 2,
    "youtubeId": "G8vAp1Xz6Q8",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Knock the ball side to side between the insides of both feet, keeping it under your body. It trains soft touches with both feet and keeps the ball close in tight spaces.",
    "mistakes": "Pushing the ball too far, or looking down the whole time.",
    "agesLine": "Good for all ages.",
    "ages": "All ages",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [
      "inside touches",
      "bell touches",
      "inside-inside"
    ],
    "keywords": [
      "inside touches",
      "bell touches",
      "inside-inside"
    ],
    "howTo": "Pass the ball back and forth between the insides of your feet. Keep your knees soft and the ball under your hips.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "toe-tap-and-tick-tock-combo",
    "name": "Toe Tap + Tick Tock Combo",
    "day": 3,
    "youtubeId": "cb9aoJiTv7A",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Do a set of toe taps, then switch straight into tick tocks without stopping, and keep switching. Linking two basic moves trains your player to change rhythm while keeping the ball close.",
    "mistakes": "Pausing between the moves or letting the ball roll away on the switch.",
    "agesLine": "Good once toe taps and tick tocks feel easy.",
    "ages": "6 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "toe touches",
      "ball taps",
      "sole taps",
      "inside touches",
      "bell touches",
      "inside-inside"
    ],
    "howTo": "Make two toe taps, then two inside touches. Repeat without stopping.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "toe-tap-pull-back-inside-foot-combination",
    "name": "Toe Tap Pull Back Inside Foot Combination",
    "day": 4,
    "youtubeId": "ps4hdc0v8JQ",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Toe tap, then pull the ball back with the sole and push it across with the inside of the other foot. It teaches the pull back, one of the most useful ways to escape pressure.",
    "mistakes": "Pulling the ball too far back or using only the strong foot.",
    "agesLine": "Good for ages 6 and up.",
    "ages": "6 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "toe touches",
      "ball taps",
      "sole taps",
      "drag back",
      "pull and push"
    ],
    "howTo": "Tap the top of the ball, pull it toward you with your sole and push it across with the inside of your foot.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "tick-tock-and-pull-back-inside-foot",
    "name": "Tick Tock and Pull Back Inside Foot",
    "day": 5,
    "youtubeId": "vjrTtN9fITk",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Do a few tick tocks, then pull the ball back with the sole and play it across with the inside of the other foot. It builds control when changing direction with both feet.",
    "mistakes": "Rushing the pull back or leaning back on the heels.",
    "agesLine": "Good for ages 6 and up.",
    "ages": "6 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "inside touches",
      "bell touches",
      "inside-inside",
      "drag back",
      "pull and push"
    ],
    "howTo": "Take two inside touches. Pull the ball back with your sole and pass it across to the other foot.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "pull-back-to-inside-foot-and-u-pattern",
    "name": "Pull Back to Inside Foot & U Pattern",
    "day": 6,
    "youtubeId": "MYFQ_P2iqfs",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Pull the ball back with the sole, take it across with the inside of the other foot, and keep going so the ball travels in a U shape. It trains turning and protecting the ball in a small space.",
    "mistakes": "Big heavy touches and stopping between steps.",
    "agesLine": "Good for ages 7 and up.",
    "ages": "7 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "drag back",
      "pull and push",
      "U-turn",
      "U drill"
    ],
    "howTo": "Pull the ball back, move it across with the inside of your foot and push it forward to trace a U.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "pull-push-alternating-feet-laces",
    "name": "Pull Push Alternating Feet Laces",
    "day": 7,
    "youtubeId": "Aflif-IJH2E",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Pull the ball back with the sole, then push it forward with the laces, switching feet each time. It builds control moving forward and back, and comfort with both feet.",
    "mistakes": "Pushing the ball too far ahead or only using one foot.",
    "agesLine": "Good for ages 6 and up.",
    "ages": "6 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [
      "pull push",
      "pull and push forward"
    ],
    "keywords": [
      "pull push",
      "pull and push forward"
    ],
    "howTo": "Pull the ball back with your sole and nudge it forward with your laces. Alternate feet.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "toe-tap-pull-back-to-laces-combination",
    "name": "Toe Tap Pull Back to Laces Combination",
    "day": 8,
    "youtubeId": "6Qv195Il3iY",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Toe tap, pull the ball back with the sole, then push it forward with the laces. It mixes three touches into one smooth pattern and trains rhythm and balance.",
    "mistakes": "Losing the rhythm or letting the laces touch go too far.",
    "agesLine": "Good once toe taps and pull backs feel easy.",
    "ages": "6 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "toe touches",
      "ball taps",
      "sole taps",
      "drag back",
      "pull and push",
      "pull push",
      "pull and push forward"
    ],
    "howTo": "Start with a toe tap. Pull the ball back and push it forward with your laces.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "tick-tock-and-pull-back-to-laces",
    "name": "Tick Tock & Pull Back to Laces",
    "day": 9,
    "youtubeId": "eKIetKP4yas",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Do a few tick tocks, then pull the ball back with the sole and push it forward with the laces. It trains your player to switch from side-to-side touches to forward-and-back touches without losing the ball.",
    "mistakes": "Heavy touches and looking down the whole time.",
    "agesLine": "Good for ages 7 and up.",
    "ages": "7 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "inside touches",
      "bell touches",
      "inside-inside",
      "drag back",
      "pull and push",
      "pull push",
      "pull and push forward"
    ],
    "howTo": "Take two inside touches, pull the ball back and push it forward with your laces.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "pull-back-and-u-pattern-with-sole-roll",
    "name": "Pull Back & U Pattern with Sole Roll",
    "day": 10,
    "youtubeId": "DXboHV4aBg0",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Pull the ball back, roll it across your body with the sole, and keep moving it in a U shape. Sole rolls are key for shielding and shifting the ball away from a defender.",
    "mistakes": "Rolling the ball too far or standing flat-footed.",
    "agesLine": "Good for ages 7 and up.",
    "ages": "7 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "drag back",
      "pull and push",
      "sole drag",
      "roll across",
      "side roll",
      "U-turn",
      "U drill"
    ],
    "howTo": "Pull the ball back and across, then push it forward. Roll it sideways with your sole to restart.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "pull-back-sole-roll-and-u-pattern",
    "name": "Pull Back, Sole Roll & U Pattern",
    "day": 11,
    "youtubeId": "aVyj7ulPegA",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Pull the ball back, roll it across with the sole, then finish the U pattern with the other foot. It builds close control and turning in tight spaces.",
    "mistakes": "Stopping between touches and using only the strong foot.",
    "agesLine": "Good for ages 7 and up.",
    "ages": "7 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "drag back",
      "pull and push",
      "sole drag",
      "roll across",
      "side roll",
      "U-turn",
      "U drill"
    ],
    "howTo": "Pull the ball toward you, roll it across with your sole and push it forward to complete the U.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "right-foot-pull-back-and-sole-roll",
    "name": "Right Foot Pull Back & Sole Roll",
    "day": 12,
    "youtubeId": "AnyDSZ2lgz8",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Using only the right foot, pull the ball back and then roll it across your body with the sole. One-foot drills build confidence and control on that side.",
    "mistakes": "Letting the ball get too far from the standing foot or switching feet without meaning to.",
    "agesLine": "Good for ages 6 and up.",
    "ages": "6 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "drag back",
      "pull and push",
      "sole drag",
      "roll across",
      "side roll"
    ],
    "howTo": "Use your right sole to pull the ball back and roll it across your body.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "left-foot-pull-back-and-sole-roll",
    "name": "Left Foot Pull Back & Sole Roll",
    "day": 13,
    "youtubeId": "gpPxRkuTol0",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Using only the left foot, pull the ball back and then roll it across your body with the sole. It's a simple way to build the weak foot for most players.",
    "mistakes": "Going too fast before the touch is clean, or giving up on the weaker side.",
    "agesLine": "Good for ages 6 and up.",
    "ages": "6 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "drag back",
      "pull and push",
      "sole drag",
      "roll across",
      "side roll"
    ],
    "howTo": "Use your left sole to pull the ball back and roll it across your body.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "toe-taps-sole-roll",
    "name": "Toe Taps Sole Roll",
    "day": 14,
    "youtubeId": "TL6kU_ByU7I",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Do a few toe taps, then roll the ball across your body with the sole and keep going. It adds a sideways move to toe taps and builds balance on one leg.",
    "mistakes": "Rolling the ball too far or stomping on it.",
    "agesLine": "Good for ages 6 and up.",
    "ages": "6 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "toe touches",
      "ball taps",
      "sole taps",
      "sole drag",
      "roll across",
      "side roll"
    ],
    "howTo": "Alternate two light toe taps, then roll the ball sideways with your sole.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "tick-tock-sole-roll",
    "name": "Tick Tock Sole Roll",
    "day": 15,
    "youtubeId": "nTgf-U9Uqik",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Do a few tick tocks, then roll the ball across with the sole and carry on with tick tocks. It links inside-foot touches with sole control, both needed to keep the ball close.",
    "mistakes": "Big heavy touches and losing rhythm on the roll.",
    "agesLine": "Good for ages 6 and up.",
    "ages": "6 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "inside touches",
      "bell touches",
      "inside-inside",
      "sole drag",
      "roll across",
      "side roll"
    ],
    "howTo": "Pass the ball between your feet twice, then roll it sideways with your sole.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "toe-taps-with-two-to-three-rolls",
    "name": "Toe Taps with Two to Three Rolls",
    "day": 16,
    "youtubeId": "vLGLK5-wGoM",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Do toe taps, then roll the ball two or three times across your body with the sole before going back to toe taps. It builds longer sole control and balance.",
    "mistakes": "Rolling too far on each touch, or rushing the rolls.",
    "agesLine": "Good for ages 7 and up.",
    "ages": "7 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "toe touches",
      "ball taps",
      "sole taps",
      "sole drag",
      "roll across",
      "side roll"
    ],
    "howTo": "Make two toe taps, then two or three short sole rolls. Change direction and repeat.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "tick-tocks-with-two-to-three-rolls",
    "name": "Tick Tocks with Two to Three Rolls",
    "day": 17,
    "youtubeId": "LlGrTp07DQg",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Do tick tocks, then two or three sole rolls across your body before going back to tick tocks. It trains your player to keep the ball close while it travels sideways.",
    "mistakes": "Losing the ball on the last roll or looking down the whole time.",
    "agesLine": "Good for ages 7 and up.",
    "ages": "7 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "inside touches",
      "bell touches",
      "inside-inside",
      "sole drag",
      "roll across",
      "side roll"
    ],
    "howTo": "Make two inside touches, then roll the ball sideways two or three times.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "toe-taps-and-tick-tocks-combo",
    "name": "Toe Taps & Tick Tocks Combo",
    "day": 18,
    "youtubeId": "vveKpbEDZ64",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Switch back and forth between toe taps and tick tocks in a steady rhythm. It builds quick feet and smooth changes between two basic touches.",
    "mistakes": "Pausing on the switch or letting the ball drift away.",
    "agesLine": "Good for all ages.",
    "ages": "All ages",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "toe touches",
      "ball taps",
      "sole taps",
      "inside touches",
      "bell touches",
      "inside-inside"
    ],
    "howTo": "Alternate a pair of toe taps with a pair of inside touches.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "toe-taps-and-tick-tocks-combo-with-rolls",
    "name": "Toe Taps & Tick Tocks Combo with Rolls",
    "day": 18,
    "youtubeId": "QKROI-Tcx9w",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Switch between toe taps and tick tocks, then add sole rolls across your body. Combining three basic moves builds rhythm, balance and close control.",
    "mistakes": "Rushing and losing the ball on the rolls.",
    "agesLine": "Good once the simple combo feels easy.",
    "ages": "6 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "toe touches",
      "ball taps",
      "sole taps",
      "inside touches",
      "bell touches",
      "inside-inside",
      "sole drag",
      "roll across",
      "side roll"
    ],
    "howTo": "Combine two toe taps and two inside touches, then add a sole roll.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "side-to-side-sole-roll-hop-right-foot",
    "name": "Side to Side Sole Roll Hop - Right Foot",
    "day": 19,
    "youtubeId": "gCTX9F3gOIE",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Roll the ball sideways with the sole of the right foot while hopping to stay with it. It builds balance, footwork and control on the move.",
    "mistakes": "Rolling too far ahead of the hop or landing heavy.",
    "agesLine": "Good for ages 7 and up.",
    "ages": "7 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "sole drag",
      "roll across",
      "side roll",
      "hop and roll",
      "skip roll"
    ],
    "howTo": "Roll the ball from side to side with your right sole. Hop lightly on your left foot.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "side-to-side-sole-roll-hop-left-foot",
    "name": "Side to Side Sole Roll Hop - Left Foot",
    "day": 20,
    "youtubeId": "fZlcXtnBQYo",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Roll the ball sideways with the sole of the left foot while hopping to stay with it. It builds the weak foot and balance at the same time.",
    "mistakes": "Rolling too far or giving up on the weaker side.",
    "agesLine": "Good for ages 7 and up.",
    "ages": "7 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "sole drag",
      "roll across",
      "side roll",
      "hop and roll",
      "skip roll"
    ],
    "howTo": "Roll the ball from side to side with your left sole. Hop lightly on your right foot.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "side-to-side-sole-roll-hop-and-sole-roll",
    "name": "Side to Side Sole Roll Hop & Sole Roll",
    "day": 21,
    "youtubeId": "AKv_WH_xHzY",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Mix the sole roll hop with a regular sole roll, moving the ball side to side. It trains footwork and control while the ball keeps moving.",
    "mistakes": "Losing rhythm between the two rolls and landing heavy.",
    "agesLine": "Good for ages 8 and up.",
    "ages": "8 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "sole drag",
      "roll across",
      "side roll",
      "hop and roll",
      "skip roll"
    ],
    "howTo": "Use a small hop as you roll the ball sideways. Roll it across to switch feet.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "toe-tap-side-to-side-roll-combo",
    "name": "Toe Tap Side to Side Roll Combo",
    "day": 22,
    "youtubeId": "nbg0d4cxa-g",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Do toe taps, then roll the ball side to side with the sole, and keep switching. It combines quick feet with sideways control.",
    "mistakes": "Rolling the ball too far and stopping between moves.",
    "agesLine": "Good for ages 7 and up.",
    "ages": "7 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "toe touches",
      "ball taps",
      "sole taps",
      "sole drag",
      "roll across",
      "side roll"
    ],
    "howTo": "Make two toe taps, then roll the ball from side to side with your sole.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "tick-tock-side-to-side-roll-combo",
    "name": "Tick Tock Side to Side Roll Combo",
    "day": 23,
    "youtubeId": "743ndP8eal4",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Do tick tocks, then roll the ball side to side with the sole, and keep switching. It builds soft touches and sideways control with both feet.",
    "mistakes": "Heavy touches and losing rhythm on the roll.",
    "agesLine": "Good for ages 7 and up.",
    "ages": "7 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "inside touches",
      "bell touches",
      "inside-inside",
      "sole drag",
      "roll across",
      "side roll"
    ],
    "howTo": "Use two inside touches, then roll the ball from side to side with your sole.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "back-to-front-sole-roll-hop-right-foot",
    "name": "Back to Front Sole Roll Hop - Right Foot",
    "day": 24,
    "youtubeId": "SF3c0-aR8d4",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Roll the ball from back to front with the sole of the right foot while hopping to follow it. It builds balance and control moving forward.",
    "mistakes": "Rolling the ball too far ahead or landing flat-footed.",
    "agesLine": "Good for ages 8 and up.",
    "ages": "8 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "sole drag",
      "roll across",
      "side roll",
      "hop and roll",
      "skip roll"
    ],
    "howTo": "Roll the ball backward and forward with your right sole. Hop lightly on your left foot.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "back-to-front-sole-roll-hop-left-foot",
    "name": "Back to Front Sole Roll Hop - Left Foot",
    "day": 25,
    "youtubeId": "PNeKYtvDQgg",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Roll the ball from back to front with the sole of the left foot while hopping to follow it. It builds the weak foot and balance moving forward.",
    "mistakes": "Rolling too far ahead or giving up on the weaker side.",
    "agesLine": "Good for ages 8 and up.",
    "ages": "8 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [],
    "keywords": [
      "sole drag",
      "roll across",
      "side roll",
      "hop and roll",
      "skip roll"
    ],
    "howTo": "Roll the ball backward and forward with your left sole. Hop lightly on your right foot.",
    "tip": "Start slowly. Keep the ball within one step and build speed once you can repeat the pattern."
  },
  {
    "slug": "inside-outside-right-foot-only",
    "name": "Inside Outside - Right Foot Only",
    "day": 26,
    "youtubeId": "DxLrRdqQLmA",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "Push the ball side to side with the inside and then the outside of the right foot. It builds close control and a soft touch on both sides of the foot.",
    "mistakes": "Pushing the ball too far, so you have to chase it.",
    "agesLine": "Great for ages 6 and up.",
    "ages": "6 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [
      "inside outsides",
      "in and outs"
    ],
    "keywords": [
      "inside outside",
      "in out",
      "outside foot",
      "close control"
    ],
    "howTo": "Tap the ball across with the inside of your right foot, then bring it back with the outside of the same foot. Keep it under your body.",
    "tip": "Small touches. The ball should never go wider than your shoulders."
  },
  {
    "slug": "inside-outside-left-foot-only",
    "name": "Inside Outside - Left Foot Only",
    "day": 27,
    "youtubeId": "FRjpCovrsIk",
    "category": "Ball Mastery",
    "level": "Beginner",
    "summary": "The same inside-outside pattern with the left foot only. It builds the weaker foot so your player is comfortable on both sides.",
    "mistakes": "Switching back to the stronger foot when it gets hard.",
    "agesLine": "Great for ages 6 and up.",
    "ages": "6 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [
      "inside outsides",
      "in and outs"
    ],
    "keywords": [
      "inside outside",
      "in out",
      "weak foot",
      "left foot",
      "close control"
    ],
    "howTo": "Tap the ball across with the inside of your left foot, then bring it back with the outside of the same foot. Keep it under your body.",
    "tip": "Go slow on the weak foot first. Speed comes after the touch is clean."
  },
  {
    "slug": "inside-outside-both-feet",
    "name": "Inside Outside - Both Feet",
    "day": 28,
    "youtubeId": "QIT6KHzfkQg",
    "category": "Ball Mastery",
    "level": "Intermediate",
    "summary": "Inside-outside touches with the right foot, then the left, back and forth. It puts both feet together for quick, balanced close control.",
    "mistakes": "Rushing the switch between feet and losing the ball.",
    "agesLine": "Good for ages 7 and up.",
    "ages": "7 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [
      "inside outsides",
      "in and outs"
    ],
    "keywords": [
      "inside outside",
      "in out",
      "both feet",
      "close control"
    ],
    "howTo": "Do an inside-outside with your right foot, then pass it across and do an inside-outside with your left. Keep switching.",
    "tip": "Stay light on your toes so you can switch feet fast."
  },
  {
    "slug": "touch-challenge-toe-taps",
    "name": "12 Touch Challenge: Toe Taps",
    "day": 29,
    "youtubeId": "TO6f2smNQSQ",
    "category": "Touch Challenge",
    "level": "Beginner",
    "summary": "Twelve quick toe tap challenges in a row. Can your player do all 12? A fun way to turn toe taps into a game at home.",
    "mistakes": "Going too fast and losing the rhythm.",
    "agesLine": "Great for ages 5 and up.",
    "ages": "5 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [
      "toe tap challenge"
    ],
    "keywords": [
      "touch challenge",
      "toe taps",
      "12 touches",
      "challenge"
    ],
    "howTo": "Watch each challenge, then copy it. Try to get through all 12 without stopping.",
    "tip": "Count out loud. It keeps the rhythm and makes it a game."
  },
  {
    "slug": "touch-challenge-tick-tocks",
    "name": "12 Touch Challenge: Tick Tocks",
    "day": 30,
    "youtubeId": "u8I3z463PUM",
    "category": "Touch Challenge",
    "level": "Beginner",
    "summary": "Twelve tick tock challenges in a row. Can your player do all 12? It builds quick feet and makes practice feel like a game.",
    "mistakes": "Letting the ball roll away between touches.",
    "agesLine": "Great for ages 5 and up.",
    "ages": "5 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [
      "tick tock challenge"
    ],
    "keywords": [
      "touch challenge",
      "tick tocks",
      "12 touches",
      "challenge"
    ],
    "howTo": "Watch each challenge, then copy it. Try to get through all 12 without stopping.",
    "tip": "Keep the ball between your feet and stay on your toes."
  },
  {
    "slug": "touch-challenge-sole-rolls",
    "name": "12 Touch Challenge: Sole Rolls",
    "day": 31,
    "youtubeId": "LXZFzNNQEWI",
    "category": "Touch Challenge",
    "level": "Beginner",
    "summary": "Twelve sole roll challenges in a row, from right foot only to both feet. Can your player do all 12? It builds a soft touch with the bottom of the foot.",
    "mistakes": "Pressing down too hard, so the ball sticks or runs away.",
    "agesLine": "Great for ages 5 and up.",
    "ages": "5 and up",
    "space": "Small space",
    "equipment": "1 ball",
    "alsoCalled": [
      "sole roll challenge"
    ],
    "keywords": [
      "touch challenge",
      "sole rolls",
      "12 touches",
      "challenge"
    ],
    "howTo": "Watch each challenge, then copy it. Try to get through all 12 without stopping.",
    "tip": "Roll the ball with the front of your foot and keep your knees soft."
  },
  {
    "slug": "wall-passing-one-touch-right-foot-only",
    "name": "Wall Passing: One Touch, Right Foot Only",
    "day": 1,
    "youtubeId": "0XtUcQ8k_7M",
    "category": "Wall Passing",
    "level": "Beginner",
    "summary": "Pass the ball against a wall and send it straight back with one touch, using only the right foot. It builds a cleaner first touch and firmer, more accurate passes.",
    "mistakes": "Leaning back, or swinging at the ball instead of passing through it.",
    "agesLine": "Good for ages 6 and up.",
    "ages": "6 and up",
    "space": "A wall and a few steps of space",
    "equipment": "1 ball and a wall",
    "alsoCalled": [
      "one touch wall pass",
      "wall ball"
    ],
    "keywords": [
      "wall passing",
      "one touch",
      "passing",
      "right foot",
      "first touch",
      "rebound"
    ],
    "howTo": "Stand a few steps from the wall. Pass with the inside of your right foot, then pass it straight back each time it returns.",
    "tip": "Lock your ankle and stay on your toes so you are ready for the next pass."
  },
  {
    "slug": "wall-passing-one-touch-left-foot-only",
    "name": "Wall Passing: One Touch, Left Foot Only",
    "day": 2,
    "youtubeId": "Svs_oOqg1eU",
    "category": "Wall Passing",
    "level": "Beginner",
    "summary": "Pass the ball against a wall and send it straight back with one touch, using only the left foot. It builds a cleaner first touch and firmer, more accurate passes.",
    "mistakes": "Leaning back, or swinging at the ball instead of passing through it.",
    "agesLine": "Good for ages 6 and up.",
    "ages": "6 and up",
    "space": "A wall and a few steps of space",
    "equipment": "1 ball and a wall",
    "alsoCalled": [
      "one touch wall pass",
      "wall ball"
    ],
    "keywords": [
      "wall passing",
      "one touch",
      "passing",
      "left foot",
      "first touch",
      "rebound"
    ],
    "howTo": "Stand a few steps from the wall. Pass with the inside of your left foot, then pass it straight back each time it returns.",
    "tip": "Lock your ankle and stay on your toes so you are ready for the next pass."
  },
  {
    "slug": "ronaldinho-freestyle-dribbling-both-feet",
    "name": "Ronaldinho Freestyle Dribbling, Both Feet",
    "day": 1,
    "youtubeId": "S8Vvkhd6hq8",
    "category": "Dribbling",
    "level": "Beginner",
    "summary": "Dribble freely in a small area, using both feet and changing direction as you like. It builds close control, creativity and confidence on the ball.",
    "mistakes": "Taking big touches, or using only the stronger foot.",
    "agesLine": "Good for ages 6 and up.",
    "ages": "6 and up",
    "space": "Small area",
    "equipment": "1 ball, cones optional",
    "alsoCalled": [
      "freestyle dribbling",
      "free dribbling"
    ],
    "keywords": [
      "dribbling",
      "freestyle",
      "ronaldinho",
      "both feet",
      "close control"
    ],
    "howTo": "Move around your space with small touches. Use the inside, outside and sole of both feet, and change direction often.",
    "tip": "Keep the ball close enough to touch on every step, and look up when you can."
  },
  {
    "slug": "freestyle-maze-dribbling-right-foot-only",
    "name": "Freestyle Maze Dribbling, Right Foot Only",
    "day": 2,
    "youtubeId": "",
    "video": "/moves/videos/freestyle-maze-dribbling.mp4",
    "category": "Dribbling",
    "level": "Beginner",
    "summary": "Dribble through a maze of cones any way you like, using only the right foot. It builds close control and teaches your player to keep the ball in a crowd.",
    "mistakes": "Taking big touches, or looking down the whole time.",
    "agesLine": "Good for ages 6 and up.",
    "ages": "6 and up",
    "space": "Small area",
    "equipment": "1 ball and a few cones",
    "alsoCalled": [
      "maze dribbling",
      "cone maze"
    ],
    "keywords": [
      "dribbling",
      "freestyle",
      "maze",
      "cones",
      "right foot",
      "close control"
    ],
    "howTo": "Scatter a few cones in a small area. Weave between them with small touches, using only your right foot, and change direction often.",
    "tip": "Keep the ball close enough to touch on every step, and look up for the next gap."
  }
];

export function getMove(slug: string): Move | undefined {
  return MOVES.find((m) => m.slug === slug);
}

/**
 * What /moves shows: only the new Day 1 and Day 2 videos in the updated YouTube playlists (Neil 2026-12-31). To show
 * another move, add its slug here. The older moves keep their own pages, so saved links and Google results still open.
 */
const LIBRARY = [
  'toe-taps',
  'wall-passing-one-touch-right-foot-only',
  'ronaldinho-freestyle-dribbling-both-feet',
  'tick-tocks',
  'wall-passing-one-touch-left-foot-only',
  'freestyle-maze-dribbling-right-foot-only',
];
/** The moves on the page use the new preview images (thumbs/<slug>-new.jpg); a move added to LIBRARY needs one too. */
export const moveThumb = (slug: string) => `/moves/thumbs/${slug}${LIBRARY.includes(slug) ? '-new' : ''}.jpg`;
export const LIBRARY_MOVES: Move[] = LIBRARY.map((s) => getMove(s)).filter((m): m is Move => !!m);

/** Open without an account: the first FREE_MOVES on the page, and the older ones that were always open. */
export const isFreeMove = (m: Move) => LIBRARY_MOVES.indexOf(m) >= 0 ? LIBRARY_MOVES.indexOf(m) < FREE_MOVES : MOVES.indexOf(m) < FREE_MOVES;

/** Library menu groups (a move can be in several). */
export const MOVE_GROUPS: { id: string; label: string; test: (m: Move) => boolean }[] = [
  { id: 'all', label: 'All moves', test: () => true },
  { id: 'toe-taps', label: 'Toe Taps', test: (m) => /toe tap/i.test(m.name) },
  { id: 'tick-tocks', label: 'Tick Tocks', test: (m) => /tick tock/i.test(m.name) },
  { id: 'inside-outside', label: 'Inside Outside', test: (m) => /inside outside/i.test(m.name) },
  { id: 'wall-passing', label: 'Wall Passing', test: (m) => m.category === 'Wall Passing' },
  { id: 'dribbling', label: 'Dribbling', test: (m) => m.category === 'Dribbling' },
  { id: 'touch-challenges', label: 'Touch Challenges', test: (m) => m.category === 'Touch Challenge' },
  { id: 'pull-backs', label: 'Pull Backs', test: (m) => /pull/i.test(m.name) },
  { id: 'sole-rolls', label: 'Sole Rolls', test: (m) => /roll/i.test(m.name) },
  { id: 'combinations', label: 'Combinations', test: (m) => m.category === 'Ball Mastery' && /combo|combination| & | and | with |\+|, /i.test(m.name) },
];

/** How many moves anyone can open from the library; the rest need a free account. */
export const FREE_MOVES = 4;

/** The next moves in the library order (wraps around). */
export function nextMoves(slug: string, count = 4): Move[] {
  const i = LIBRARY_MOVES.findIndex((m) => m.slug === slug); // an older move (-1) leads to the first ones on the page
  return Array.from({ length: Math.min(count, LIBRARY_MOVES.length - 1) }, (_, k) => LIBRARY_MOVES[(i + 1 + k) % LIBRARY_MOVES.length]);
}
