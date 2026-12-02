import type { CoachOnboardingStep } from './coachOnboardingSteps';

// The Coach's Action Plan (Neil, 2026-12-02): what a coach does once onboarding
// is finished, one major workflow per page. Optional, after the FAQs; the coach
// ticks "I've done this" and it saves to their portal login. The same five go
// out in the Action Plan email a coach gets when they create a portal account.
//
// Appended to COACH_ONBOARDING_STEPS, so these are dataIndex 28-32 there.

const card = (n: number, html: string) => `
        <div style="display:flex;gap:14px;align-items:flex-start;background:#ffffff;border:2px solid #bfdbfe;border-radius:12px;padding:14px 16px;margin:0 0 10px;box-shadow:0 1px 2px rgba(15,38,66,0.04);">
          <span style="flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:9px;background:#eff6ff;color:#0F3154;font-weight:800;">${n}</span>
          <p style="margin:4px 0 0;">${html}</p>
        </div>`;

const page = (intro: string, steps: string[], after?: string) => `
      <p>${intro}</p>
      <div style="margin:16px 0;">${steps.map((s, i) => card(i + 1, s)).join('')}
      </div>${after ? `\n      <p>${after}</p>` : ''}
    `;

export const ACTION_PLAN_STEPS: CoachOnboardingStep[] = [
  {
    title: 'Onboard your team',
    // The to-dos are ACTION_PLAN_ITEMS below, each with its own Done / Skip.
    body: `
      <p><strong>Your first 3 weeks:</strong> get every player on your team and give each one full access.</p>
    `,
  },
  {
    title: 'Assign your first homework',
    body: page(
      'Give your players something to train on between practices.',
      [
        'Go to your team and click <strong>Add Homework</strong>.',
        'Pick a <strong>Ready-Made Plan</strong> or choose your own videos and folders.',
        'Set the due date and assign it to your players.',
      ],
      'Start small. A few short videos a week builds the habit faster than a long list.',
    ),
  },
  {
    title: 'Start a team competition',
    body: page(
      'A little friendly competition is the quickest way to get players training.',
      [
        'Go to your team and open <strong>Team Competitions</strong>.',
        'Choose a challenge or team contest and set it up.',
        'Tell your players about it at practice and point them to the <strong>Team Leaderboard</strong>.',
      ],
    ),
  },
  {
    title: 'Check the weekly team report',
    body: page(
      'See who is training and who needs a nudge.',
      [
        'Go to your team and open <strong>Homework Reports</strong>.',
        'Look at who finished their homework this week and who hasn&rsquo;t started.',
        'Pick a day each week to check it, so it becomes part of your routine.',
      ],
    ),
  },
  {
    title: 'Follow up with players and parents',
    body: page(
      'A quick word from the coach makes a big difference.',
      [
        'From the report, use <strong>Remind all</strong> to nudge players who haven&rsquo;t trained.',
        'Give a shout-out at practice to the players who did the most.',
        'Send parents a short update on how the team is doing.',
      ],
    ),
  },
];

// Portal step keys, in order. The email links to each one.
export const ACTION_PLAN_KEYS = ['ap_onboard_team', 'ap_homework', 'ap_competition', 'ap_weekly_report', 'ap_follow_up'];

// A page's to-dos, each with its own Done / Skip (Neil, 2026-12-02). Saved to
// the coach's login as '<page key>.<n>'; the page counts as done once every
// item on it is Done or Skipped. A page with no items here has one Done / Skip
// for the whole page.
export type ActionPlanItem = { title: string; line: string };
export const ACTION_PLAN_ITEMS: Record<string, ActionPlanItem[]> = {
  ap_onboard_team: [
    { title: 'Remind families to join', line: 'Send any family who hasn&rsquo;t joined yet a friendly nudge with the link to join the team.' },
    { title: 'Talk about the app at a team meeting', line: 'Take two minutes at practice or a team meeting to tell players how you&rsquo;ll use it this season.' },
    { title: 'Share our help email with families', line: 'If a family is having trouble joining, point them to <strong>megan@anytime-soccer.com</strong> and we&rsquo;ll sort it out.' },
    { title: 'Set a deadline for joining', line: 'Pick a date for every family to join by, so the whole team starts together.' },
    { title: 'Apply your free team slots', line: 'As players join, open <strong>Coach Tools &rarr; Onboard &amp; Upgrade &rarr; Upgrade Players</strong> and tap <strong>Upgrade</strong> next to each player.' },
    { title: 'Get every player on the app', line: 'Check your roster: once every player has joined, your team is ready to train.' },
    { title: 'Confirm everyone who wants to join has joined', line: 'Not every family will sign up, and that{ title: 'Confirm all your players have joined', line: 'Once every player is on the app, mark this Done to confirm your team is ready to train.' }rsquo;s okay. Once every player who wants to be on the app has joined, mark this Done.' },
  ],
};
export const itemKey = (page: string, n: number) => `${page}.${n + 1}`;
