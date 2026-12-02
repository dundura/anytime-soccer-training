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
      ${intro ? `<p>${intro}</p>` : ''}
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
    // The to-dos are ACTION_PLAN_ITEMS.ap_homework, each with its own Done / Skip.
    body: `
    `,
  },
  {
    title: 'Start a competition',
    // The options are ACTION_PLAN_ITEMS.ap_competition, each with its own Done / Skip.
    body: `
      <p>We recommend setting personal challenges, short-term recurring challenges and a long-term team challenge.</p>
    `,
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
    { title: 'Remind families to join', line: 'Send a quick nudge with the team link.' },
    { title: 'Talk about the app at practice', line: 'Take two minutes to tell players how you&rsquo;ll use it.' },
    { title: 'Share our help email', line: 'Families stuck joining can email <strong>megan@anytime-soccer.com</strong>.' },
    { title: 'Set a deadline for joining', line: 'Pick a date so the whole team starts together.' },
    { title: 'Apply your free team slots', line: '<strong>Coach Tools &rarr; Onboard &amp; Upgrade &rarr; Upgrade Players</strong>, then tap <strong>Upgrade</strong>.' },
    { title: 'Get every player on the app', line: 'Check your roster for anyone missing.' },
    { title: 'Confirm everyone who wants to join has joined', line: 'Not every family will sign up, and that&rsquo;s okay.' },
  ],
  ap_competition: [
    { title: 'I plan to start a personal challenge', line: 'Each player trains toward their own goal.' },
    { title: 'I plan to start a team competition', line: 'Players compete on the team leaderboard.' },
    { title: 'I plan to start a recurring coach&rsquo;s challenge', line: 'A new challenge that automatically recurs each week.' },
    { title: 'I have a question and would like to speak to someone', line: 'Email <strong>neil@anytime-soccer.com</strong> and we&rsquo;ll call and help.' },
    { title: 'I plan to start a quick one-time race', line: 'A short race to see who trains the most.' },
  ],
  ap_homework: [
    { title: 'Assign a folder or a recurring training plan', line: 'Click <strong>Homework Actions</strong> from your coach&rsquo;s board.' },
    { title: 'Talk to your players about the homework', line: 'Mention it at team training. Not meeting this week? Tell them online or send a message.' },
    { title: 'Questions? Email Neil', line: 'Reach out anytime at <strong>neil@anytime-soccer.com</strong>. We&rsquo;ll call and help.' },
  ],
};
// Pages whose to-dos are a yes/no answer rather than Done / Skip (Neil, 2026-12-02).
// Saved the same way: Yes is true, No is 'skipped'.
export const ACTION_PLAN_LABELS: Record<string, { yes: string; no: string }> = {
  ap_competition: { yes: 'Yes', no: 'No' },
};
// Shown this many at a time, with Next between groups (Neil, 2026-12-02).
export const ITEMS_PER_SCREEN = 3;
// A page listed here shows all its items on one screen (Neil, 2026-12-02: the competition options).
const ALL_ON_ONE_SCREEN = ['ap_competition'];
export const perScreen = (page: string) => (ALL_ON_ONE_SCREEN.includes(page) ? 99 : ITEMS_PER_SCREEN);
export const itemKey = (page: string, n: number) => `${page}.${n + 1}`;
