'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import SendRosterForm from '@/components/SendRosterForm';
import PortalSignup from '@/components/PortalSignup';
import { COACH_ONBOARDING_STEPS } from '@/data/coachOnboardingSteps';
import { DIRECTOR_ONBOARDING_STEPS } from '@/data/directorOnboardingSteps';
import CoachStepContent from '@/components/CoachStepContent';
import FaqSearch from '@/components/FaqSearch';
import { ONBOARDING_FAQ } from '@/data/onboardingFaq';
import { ACTION_PLAN_KEYS, ACTION_PLAN_ITEMS, ACTION_PLAN_LABELS, perScreen, itemKey } from '@/data/actionPlanSteps';
import EngagementPredictor from '@/components/EngagementPredictor';


const API = 'https://api.anytime-soccer.com';
const TOKEN_KEY = 'astPortalToken';
// Where the admin's own session waits while they look at a coach's portal.
const ADMIN_RETURN_KEY = 'astPortalAdminReturn';
const ADMIN_RETURN_WHO = 'astPortalAdminReturnWho';

type Audience = 'coach' | 'director';

type Coach = {
  name: string;
  email: string;
  club: string | null;
  teamName: string | null;
  // Absent on accounts created before the director path existed — treated as
  // 'coach' everywhere, so old rows keep the flow they signed up for.
  audience?: Audience;
  checklist: Record<string, boolean | 'skipped'>;
};

type PortalStep = { key: string; title: string; dataIndex: number; section: string; needsTeamName?: boolean; note?: string; info?: boolean; tip?: boolean; faqIndex?: number; final?: boolean; plainNext?: boolean; bonus?: boolean; quiz?: { prompt: string; options: string[] }; checks?: { prompt: string; items: string[] }; ack?: { label: string } };

// Portal steps map onto the full instruction pages (COACH_ONBOARDING_STEPS indices)
const COACH_PORTAL_STEPS: PortalStep[] = [
  // The roster and invoice steps are gone (Neil, 2026-11-13): a coach cannot
  // reach this portal without having sent the roster and paid, so asking again
  // was a step with nothing to do.
  // It asks how a coach will run their season.
  { key: 'expectations', title: 'What are your expectations?', dataIndex: -1, faqIndex: 28, section: 'Onboarding', info: true, quiz: { prompt: 'Which best describes your expectations for your team?', options: ['Training outside practice is an expectation I’ve set — I’m aiming for 75%+ engagement, and if it’s slow I’ll use the competition features to boost it.', 'My team is motivated. It’s optional, but I’m excited to see how they respond, and I’ll do some of the competition features.', 'Optional — if they train, great; if not, no pressure.'] } },
  { key: 'survey', title: 'Take the Coaching Engagement Survey', dataIndex: 3, section: 'Onboarding' },
  { key: 'account', title: 'Create account & team', dataIndex: 4, section: 'Onboarding', quiz: { prompt: 'Confirm before continuing:', options: ['I created my account and team'] } },
  { key: 'intro_email', title: 'Send parents the introduction email', dataIndex: 7, section: 'Onboarding' },
  // Sits immediately before Confirm & Finish: the coach ticks off what they
  // have actually done, so "ready to start" is something the portal records
  // rather than a reply sitting in Megan's inbox.
  { key: 'ready_check', title: 'Confirm what you have done', dataIndex: -1, section: 'FAQs',
    // The choice is a radio, not a fourth checkbox: "ready now" and "ready
    // later" are mutually exclusive, and this answer is what tells us whether
    // to start inviting parents.
    quiz: { prompt: 'Which of these is true?', options: [
      'I am ready to get started',
      'I am completing onboarding but will email Megan when ready',
    ] } },
  { key: 'final_confirm', title: 'Confirm & Finish', dataIndex: 16, section: 'FAQs', final: true },
  { key: 'roster_intro', title: 'Upgrading Players Overview', dataIndex: 22, section: 'FAQs', info: true, ack: { label: 'I understand' } },
  { key: 'club_payment', title: 'How Payment Works - Club Pays', dataIndex: 18, section: 'Bonus', info: true, bonus: true },
  { key: 'renewing', title: 'How Payment Works - Renewing teams', dataIndex: 19, section: 'Bonus', info: true, bonus: true },
  // Same content as the Onboarding step 'seasons', listed again here so a coach
  // looking it up later finds it with the other roster questions.
  { key: 'faq_add_remove_players', title: 'How do I add and remove players?', dataIndex: 25, section: 'FAQs', info: true, ack: { label: 'Got it' } },
  { key: 'faq_invite_players', title: 'How do I invite players to my team?', dataIndex: 27, section: 'FAQs', info: true, ack: { label: 'Got it' } },
  { key: 'faq_team_name', title: 'How do I change my team name?', dataIndex: -1, faqIndex: 34, section: 'Bonus', tip: true, bonus: true },
  { key: 'faq_delete_team', title: 'How do I delete a team?', dataIndex: 26, section: 'FAQs', info: true, ack: { label: 'Got it' } },
  // The Coach's Action Plan (Neil, 2026-12-02): after the FAQs, one page per
  // major workflow. Not needed to onboard -- like everything after Confirm &
  // Finish it is optional -- and "I've done this" saves to the coach's login.
  // The Action Plan email sent when a coach signs up links to each of these.
  { key: 'ap_onboard_team', title: 'Onboard your team', dataIndex: 28, section: 'Action Plan', info: true },
  { key: 'ap_homework', title: 'Assign your first homework', dataIndex: 29, section: 'Action Plan', info: true },
  { key: 'ap_competition', title: 'Start a competition', dataIndex: 30, section: 'Action Plan', info: true },
  { key: 'ap_weekly_report', title: 'Check the weekly team report', dataIndex: 31, section: 'Action Plan', info: true },
  { key: 'ap_follow_up', title: 'Follow up with players and parents', dataIndex: 32, section: 'Action Plan', info: true },
];

// The club-director path. Short on purpose: a director arriving here is
// deciding, not setting up, so it answers what it costs and what expanding
// involves rather than walking them through app configuration. Their coaches
// each get the coach path above once the club commits.
const DIRECTOR_PORTAL_STEPS: PortalStep[] = [
  { key: 'dir_pricing', title: 'How pricing works', dataIndex: 1, section: 'Your Club', ack: { label: 'I understand' } },
  { key: 'dir_payment', title: 'Steps to Get Started', dataIndex: 2, section: 'Your Club' },
  { key: 'dir_onboarding', title: 'How Coach Onboarding Works', dataIndex: 3, section: 'Your Club', info: true, ack: { label: 'I understand' } },
  { key: 'dir_seasons', title: 'Adding and removing players each season', dataIndex: 4, section: 'Your Club', info: true, ack: { label: 'I understand' } },
  { key: 'final_confirm', title: 'Talk to Megan', dataIndex: 5, section: 'Rolling Out', final: true },
];

// Tips are unnumbered; numbered position of the step at index i
// The workflow, as a coach meets it.
//
// COACH_PORTAL_STEPS is the wizard's order and its step numbers, and nothing
// here changes either — the Go buttons point straight into it. What this adds
// is the shape: the roster first, because until the roster is in nothing else
// can happen, and then one heading per thing the coach is actually doing.
//
// A step listed here that does not exist is skipped rather than crashing, so
// the wizard can gain and lose steps without this list having to be right.
// Every page Next walks through after Confirm & Finish -- the FAQs and the
// bonus pages -- in the same order. Derived rather than listed, because a
// hand-kept list here is how three new FAQs existed as pages but never showed
// up on the rail (Neil, 2026-09-15).
const REFERENCE_KEYS = COACH_PORTAL_STEPS
  .slice(COACH_PORTAL_STEPS.findIndex(s => s.key === 'final_confirm') + 1)
  .map(s => s.key);

// Steps nobody has to finish: the bonus pages, and every reference page after
// Confirm & Finish. Those FAQ pages are not flagged bonus, so without this a
// coach who had finished told the portal a new FAQ was "still to do" the day
// it was added (Jeff Aiken, 2026-09-16).
const isOptional = (s: PortalStep) => !!s.bonus || REFERENCE_KEYS.includes(s.key);

const WORKFLOW_GROUPS: { title: string; keys: string[]; reference?: boolean; sub?: { title: string; keys: string[] }[] }[] = [
  { title: 'Set your team up', keys: ['expectations', 'survey', 'account'] },
  { title: 'Tell the parents', keys: ['intro_email'] },
  { title: 'Tell us you are ready', keys: ['ready_check', 'final_confirm'] },
  // Reading, not steps. Nothing waits on these and nothing is locked behind
  // them, so they sit at the bottom out of the run.
  { title: 'FAQs', reference: true, keys: REFERENCE_KEYS.filter(k => !ACTION_PLAN_KEYS.includes(k)),
    // A heading inside the group, over pages that belong together. The pages
    // keep their place in the Next order; the heading sits above the first.
    sub: [
      { title: 'How Payment Works', keys: ['roster_intro', 'club_payment', 'renewing'] },
      { title: 'Managing Team & Roster', keys: ['faq_add_remove_players', 'faq_invite_players', 'faq_team_name', 'faq_delete_team'] },
    ] },
  // After the FAQs: optional, one page per workflow (Neil, 2026-12-02).
  { title: "Coach's Action Plan", reference: true, keys: ACTION_PLAN_KEYS },
];

// Steps whose Go button leaves the wizard.
//
// The roster is not something a coach reads about and ticks — it is a form on
// its own page, and the wizard step for it only ever described that form. Go
// takes them to the form.
// Steps whose Go button leaves the portal. None, currently: the roster form is
// rendered inside its own step instead, so the rail stays on screen through it.
const WORKFLOW_LINKS: Record<string, string> = {};

const stepNumber = (steps: PortalStep[], i: number) => steps.slice(0, i + 1).filter(x => !x.tip && !x.bonus).length;
const numberedTotal = (steps: PortalStep[]) => steps.filter(x => !x.tip && !x.bonus).length;

// A step that is really several steps, walked one at a time inside the page.
//
// `lead` is the thing being done and `items` are what you need to know about
// it, but they all render as one numbered list — the lead just comes first and
// in bold. A section with no lead simply starts at its first item, which is how
// the roster page has always read and what keeps it unchanged here.
type StepSection = {
  heading?: string;
  // Shown INSIDE the blue box, navy, above its list -- how a data step shows a
  // sub-step title. Used instead of the red eyebrow heading.
  boxTitle?: string;
  // A recap that is one confirmation rather than a numbered list.
  recapPlain?: boolean;
  overview?: string;
  lead?: string;
  items: string[];
  note?: string;
  // A closing recap of the whole step, shown on the section that carries it.
  // Three screens in, the sequence is the thing that has to have landed, and
  // the acknowledgement underneath is asking about exactly this list.
  recap?: string[];
  // HTML shown below the list, for a screen that needs more than one list —
  // the same slot a data step calls afterSteps.
  after?: string;
};

const ROSTER_SECTIONS: StepSection[] = [
  { heading: 'Before You Start', items: [
    'Roster templates are for teams joining for the first time and teams with several roster changes.',
    'Renewing members can <strong>submit a roster or add new players inside the app and purchase their slots.</strong>',
    'See the bonus section for roster template FAQs.',
  ] },
];

// Club portal — Steps to Get Started. Three things a club does, in order, one
// screen each. What the invoice covers belongs WITH paying it: "$8 from player
// 76" is the answer to "what am I signing up for", and a club reading the
// invoice step is asking exactly that.
// Each line leads with what it IS in bold, then says what that means. A club
// reading this is scanning for the shape of the commitment, and a wall of
// full sentences makes them read all of it to find any of it.
const PAYMENT_SECTIONS: StepSection[] = [
  {
    heading: 'Submitting Your Rosters',
    overview: 'We provide the roster template &mdash; it&rsquo;s what we use to invite families to join.',
    lead: '<strong>Submit Roster</strong> &mdash; coaches or your club rep send one for each team.',
    items: [
      '<strong>Partial rosters are fine</strong> &mdash; coaches can send theirs at different times.',
      '<strong>Inviting families</strong> &mdash; we send the invites ourselves, once your roster is in.',
    ],
  },
  {
    heading: 'Paying the Invoice',
    overview: 'Pay the invoice online, and we apply free access slots to each coach&rsquo;s profile.',
    lead: '<strong>Pay the Invoice</strong> &mdash; we send it for your first two teams.',
    items: [
      '<strong>Additional players</strong> &mdash; we charge the card on file once they activate their account.',
      '<strong>Pay for players who train</strong> &mdash; you are only charged for the ones actually using the program.',
    ],
  },
  {
    heading: 'Upgrade Your Players',
    overview: 'Coaches apply free access slots to the players on their team.',
    items: [
      '<strong>We add the slots</strong> &mdash; once the invoice is paid, they go on your coach&rsquo;s profile.',
      '<strong>The coach applies them</strong> &mdash; as they join the team.',
    ],
  },
  {
    // The last screen is the sequence itself, ticked off line by line. A single
    // "I understand" under a list is one click that says nothing about whether
    // the list was read; five say which parts were.
    heading: 'I Understand the Steps',
    items: [],
    recap: [
      'Club/Coach submits roster',
      'Club pays invoice',
      'AST adds free access slots',
      'Coach applies the free slots to players on the team',
      'Club is only paying for players who actually use the program',
    ],
  },
];

// Keyed by step, so adding another in-page stepper is one entry here rather
// than another `step.key === ...` special case threaded through the wizard.
// "Upgrading Players: Brand New Team" on two screens rather than one. Neil,
// 2026-09-15: the coach should confirm they understand paying in advance before
// they are shown the in-app option. Screen 3 is how a slot is applied, which
// is the same for both methods.
const UPGRADING_NEW_TEAM_SECTIONS: StepSection[] = [
  {
    boxTitle: 'Method One: Submit your roster and pay the invoice in advance',
    overview: 'You can purchase roster spots in advance or upgrade the players inside the app.',
    items: [
      'The roster template is provided later.',
      'Once paid, we add <strong>free access slots</strong> that you apply to players.',
    ],
    recap: ['I understand I can pay the invoice in advance, and you add free access slots to my account'],
    recapPlain: true,
  },
  {
    boxTitle: 'Method Two: two options',
    items: [
      'Invite players to my team inside the app (<strong>New Player Onboarding</strong>).',
      'Once they join, click <strong>Upgrade</strong> next to their name from the <strong>Upgrade Players</strong> tab.',
    ],
    recap: ['I understand that I can upgrade players inside the app'],
    recapPlain: true,
  },
  // Its own screen (Neil, 2026-09-15): both methods end the same way, so the
  // applying-a-slot steps come after either one rather than under Method Two.
  {
    boxTitle: 'Quick Overview',
    overview: 'Two options &mdash; you pay online and we add <strong>free access slots</strong> to your account, or you buy them in the app &mdash; you always need to <strong>apply a free slot to each player&rsquo;s account</strong>.',
    items: [
      'The player joins your team.',
      'Go to <strong>Upgrade Players</strong> in your team menu.',
      'Apply a slot. That player has <strong>365 days of full access</strong> from that moment.',
    ],
  },
];

const STEP_SECTIONS: Record<string, StepSection[]> = {
  tip_roster: ROSTER_SECTIONS,
  dir_payment: PAYMENT_SECTIONS,
  roster_intro: UPGRADING_NEW_TEAM_SECTIONS,
};

// The notification sequence is served by the backend (GET
// /portal-onboarding/notifications) rather than duplicated here — a second copy
// of each subject went stale the moment a template was edited.
// CRM status vocabulary. The backend owns the list (it validates against its
// own copy and sends it down with the coaches); this only supplies the wording
// and colour, and falls back gracefully so a status added server-side shows up
// here as itself rather than as a blank cell.

type NotificationField = { key: string; label: string; required?: boolean };
type Notification = { key: string; n: number; subject: string; purpose: string; from: string; fields?: NotificationField[] | null };

const NEXT_STEPS = [
  'We’ll invite your parents to join the team',
  'We’ll send you and your parents helpful getting-started information',
  'Neil will give you a call to walk through homework and other team features',
];

// Newsletters, parent onboarding, demos and partners moved to /console.
// Notifications is the last one still written inline below; when it moves,
// the admin screen goes with it and this file is the coach wizard again.

/* What the Onboarding Begins page lists as still to do.
 *
 * "Adding and removing players each season" is deliberately not on it. It is
 * something to know for later -- what happens when the season turns over --
 * not a step in getting set up now, and it sat there as a checkbox nobody
 * could honestly tick in week one while Next waited on all of them. The step
 * itself keeps its place in the run and its own "I understand".
 */
const inBeginsList = (s: PortalStep) =>
  s.section === 'Onboarding' && s.key !== 'onboarding_begins' && s.key !== 'seasons' && !s.tip;

export default function OnboardingPortal() {
  const [token, setToken] = useState<string | null>(null);
  const [coach, setCoach] = useState<Coach | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<'signin' | 'register' | 'forgot' | 'reset'>('signin');
  const [resetToken, setResetToken] = useState('');
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', club: '' });
  const [teamNameInput, setTeamNameInput] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [wizardIndex, setWizardIndex] = useState(0);
  // Which group of Action Plan to-dos is on screen; back to the first on every page change.
  const [itemScreen, setItemScreen] = useState(0);
  // "See all" lists every to-do on the page at once instead of one at a time (Neil, 2026-12-02).
  const [showAllItems, setShowAllItems] = useState(false);
  useEffect(() => { setItemScreen(0); setShowAllItems(false); }, [wizardIndex]);
  // A link or ?step= straight to a later Action Plan page lands on the first one not yet settled instead.
  useEffect(() => {
    const k = STEPS[wizardIndex]?.key;
    const at = k ? ACTION_PLAN_KEYS.indexOf(k) : -1;
    if (at <= 0 || !coach) return;
    const first = ACTION_PLAN_KEYS.findIndex(x => !coach.checklist[x]);
    if (first !== -1 && first < at) {
      const idx = STEPS.findIndex(st => st.key === ACTION_PLAN_KEYS[first]);
      if (idx !== -1) setWizardIndex(idx);
    }
  }, [wizardIndex, coach]);
  const [rosterSection, setRosterSection] = useState(0);
  // Rail sub-categories the coach has opened. Closed until clicked, even when
  // the page you are on is inside one (Neil, 2026-09-15).
  const [openSubs, setOpenSubs] = useState<string[]>([]);
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const [ackChecked, setAckChecked] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<string>('');
  // The roster step finishes on a claim, not on a form submit: requesting the
  // template is not sending the roster, and the coach is the only one who knows
  // which of the two they have actually done.
  const [rosterConfirm, setRosterConfirm] = useState(false);
  // Whether the roster form has actually been submitted. Next waits on it:
  // reading the page is not asking us for anything, and a coach who clicks
  // straight past lands in the confirm popup with nothing true to confirm.
  const [rosterRequested, setRosterRequested] = useState(false);
  // The roster step asks whether they have already sent it: Yes confirms, No shows the page to request the template.
  const [rosterSentAnswer, setRosterSentAnswer] = useState<'no' | null>(null);
  const [rosterClaim, setRosterClaim] = useState('');
  // The number of players, asked for here because it was asked for nowhere
  // else: a coach ticked this step, the email said "I have told you roughly
  // how many players", and the number itself existed in nobody's records
  // (Neil, 2026-09-18). Required, whichever claim they pick.
  const [rosterPlayers, setRosterPlayers] = useState('');
  const [showIntro, setShowIntro] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showFaq, setShowFaq] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);
  const [questionText, setQuestionText] = useState('');
  const [questionSent, setQuestionSent] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [missingSent, setMissingSent] = useState(false);
  const [parentSending, setParentSending] = useState(false);
  const [parentSent, setParentSent] = useState(false);
  const [showIndexInfo, setShowIndexInfo] = useState(false);
  // Which workflow heading is open. One at a time, and none to start with:
  // six open headings is the wall this page was built to replace.
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  // Before We Start has to be read, not scrolled past, so Next waits on it.
  // Skip still goes straight through — an acknowledgement nobody can decline
  // is not an acknowledgement.
  const [extraEmail, setExtraEmail] = useState('');
  const [showAdminEmail, setShowAdminEmail] = useState(false);
  const [pageSent, setPageSent] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [sendingQuestion, setSendingQuestion] = useState(false);

  const firstIncomplete = (c: Coach) => {
    const idx = STEPS.findIndex(s => !c.checklist[s.key] && !isOptional(s));
    // When every required step is done, land on Confirm & Finish (not a bonus page after it).
    return idx === -1 ? STEPS.findIndex(s => s.final) : idx;
  };

  // Restore session (or enter reset mode from an emailed link)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rt = params.get('reset');
    if (rt) {
      setResetToken(rt);
      setMode('reset');
      setLoading(false);
      return;
    }
    if (params.get('view') === 'faq') setShowFaq(true);
    // The Action Plan email carries the coach's email (?email=), so signing in
    // from it only needs the password (Neil, 2026-12-02).
    const linkEmail = params.get('email');
    if (linkEmail) setForm(f => ({ ...f, email: linkEmail }));
    const saved = typeof window !== 'undefined' ? localStorage.getItem(TOKEN_KEY) : null;
    if (typeof window !== 'undefined' && localStorage.getItem('astPortalAdmin') === '1') setIsAdmin(true);
    if (!saved) { setLoading(false); return; }
    fetch(`${API}/portal-onboarding/state`, { headers: { Authorization: saved } })
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(data => {
        setToken(saved);
        setCoach(data.coach);
        setTeamNameInput(data.coach.teamName || '');
        // Stay on the page from the URL after a refresh; otherwise show the welcome page
        // ?step= takes a number or a step key (?step=ap_homework): the Action
        // Plan email links by key, so adding a step never sends it to the wrong page.
        const keyAt = STEPS.findIndex(st => st.key === params.get('step'));
        const stepParam = keyAt >= 0 ? keyAt + 1 : parseInt(params.get('step') || '', 10);
        if (stepParam >= 1 && stepParam <= STEPS.length) {
          setWizardIndex(stepParam - 1);
          setShowIntro(false);
        } else if (params.get('view') === 'steps' || params.get('view') === 'indexinfo') {
          setWizardIndex(firstIncomplete(data.coach));
          setShowIntro(false);
          setShowIndexInfo(true);
        } else if (params.get('view') === 'notifications') {
          setWizardIndex(firstIncomplete(data.coach));
          setShowIntro(false);
          setShowAdmin(true);
        } else {
          setWizardIndex(firstIncomplete(data.coach));
          // Directors have their own path and skip this screen.
          if (data.coach.audience !== 'director') setShowIndexInfo(true);
        }
      })
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setLoading(false));
  }, []);

  /* The roster step is ticked by the roster form, not by the portal.
   *
   * Its Go button leaves for /send-roster, which is public and has no session
   * behind it. Without this the step could never complete: a coach fills the
   * form, comes back, and the portal still says the roster is outstanding with
   * every stage below it locked behind exactly that.
   *
   * Matched on their email server-side. Written back so it survives a reload
   * rather than being re-derived on every visit.
   */
  useEffect(() => {
    if (!token || !coach || coach.checklist.roster) return;
    let cancelled = false;
    fetch(`${API}/roster-request/mine`, { headers: { Authorization: token } })
      .then(r => (r.ok ? r.json() : { request: null }))
      .then(d => {
        if (cancelled || !d.request) return;
        const checklist = { ...coach.checklist, roster: true };
        setCoach(c => (c ? { ...c, checklist } : c));
        return fetch(`${API}/portal-onboarding/checklist`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', Authorization: token },
          body: JSON.stringify({ checklist }),
        });
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [token, coach]);

  useEffect(() => { setRosterSection(0); setQuizAnswer(''); setCheckedItems([]); setAckChecked(false); }, [wizardIndex]);

  // Keep the current step in the URL so a refresh stays on the same page
  useEffect(() => {
    if (!coach || typeof window === 'undefined') return;
    const url = showFaq ? '/onboarding-portal?view=faq' : showAdmin ? '/onboarding-portal?view=notifications' : showIndexInfo ? '/onboarding-portal?view=indexinfo' : showIntro ? '/onboarding-portal' : `/onboarding-portal?step=${wizardIndex + 1}`;
    window.history.replaceState(null, '', url);
  }, [coach, showIntro, showAdmin, showIndexInfo, showFaq, wizardIndex]);

  const submitAuth = async () => {
    setError('');
    setNotice('');
    setBusy(true);
    try {
      const path = mode === 'register' ? 'register' : mode === 'forgot' ? 'forgot' : mode === 'reset' ? 'reset' : 'login';
      const body =
        mode === 'register' ? { name: form.name, email: form.email, password: form.password, club: form.club }
        : mode === 'forgot' ? { email: form.email }
        : mode === 'reset' ? { token: resetToken, password: form.password }
        : { email: form.email, password: form.password };
      const res = await fetch(`${API}/portal-onboarding/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(data.error || 'Something went wrong. Please try again.'); return; }
      if (mode === 'forgot') {
        setNotice(data.message || 'If an account exists for that email, a reset link is on its way.');
        return;
      }
      if (mode === 'reset' && typeof window !== 'undefined') {
        window.history.replaceState(null, '', '/onboarding-portal');
      }
      localStorage.setItem(TOKEN_KEY, data.token);
      if (data.admin) {
        setIsAdmin(true);
        localStorage.setItem('astPortalAdmin', '1');
        if (data.adminToken) localStorage.setItem('astPortalAdminToken', data.adminToken);
      } else {
        setIsAdmin(false);
        localStorage.removeItem('astPortalAdmin');
        localStorage.removeItem('astPortalAdminToken');
      }
      setToken(data.token);
      setCoach(data.coach);
      setTeamNameInput(data.coach.teamName || '');
      // Signed in from an emailed link to a step (?step=ap_onboard_team): land
      // on that step, not the first one still to do.
      const linkedAt = typeof window !== 'undefined' ? STEPS.findIndex(st => st.key === new URLSearchParams(window.location.search).get('step')) : -1;
      setWizardIndex(linkedAt >= 0 ? linkedAt : firstIncomplete(data.coach));
      if (linkedAt >= 0) setShowIntro(false);
      // No route question. A coach is here to onboard their team; the club
      // route is a separate link sent to a director, and asking every coach
      // which of the two they are was a decision they never needed to make.
    } catch {
      setError('Could not reach the server. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  // Admin-only: the email sequence, from the backend.
  const [emailSequence, setEmailSequence] = useState<Notification[]>([]);
  useEffect(() => {
    if (!isAdmin || !token) return;
    fetch(`${API}/portal-onboarding/notifications`, {
      headers: { Authorization: token, 'X-Admin-Token': localStorage.getItem('astPortalAdminToken') || '' },
    })
      .then(r => (r.ok ? r.json() : null))
      // The portal-account reminder is off: its cron is commented out in
      // server.js, so listing it here offers a send for a sequence we have
      // discontinued. The template stays behind it, unsent.
      .then(d => { if (d?.notifications) setEmailSequence(d.notifications.filter((n: Notification) => n.key !== 'reminder')); })
      .catch(() => {});
  }, [isAdmin, token]);

  // Admin-only: expand one notification to read the copy. Fetched from the
  // backend rather than duplicated here, so the preview always matches what
  // the send would actually produce.
  const [openPreview, setOpenPreview] = useState('');
  const [previews, setPreviews] = useState<Record<string, { subject: string; html: string; from: string; replyTo: string | null; to: string; cc: string | null; live: boolean }>>({});
  const [previewLoading, setPreviewLoading] = useState('');
  const togglePreview = async (key: string) => {
    if (openPreview === key) { setOpenPreview(''); return; }
    setOpenPreview(key);
    if (previews[key] || !token) return;
    setPreviewLoading(key);
    try {
      const res = await fetch(`${API}/portal-onboarding/notification-preview?key=${encodeURIComponent(key)}`, {
        headers: { Authorization: token, 'X-Admin-Token': localStorage.getItem('astPortalAdminToken') || '' },
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setPreviews(p => ({ ...p, [key]: data }));
      else setNotifyError({ key, message: data.error || 'Could not load that preview.' });
    } catch {
      setNotifyError({ key, message: 'Could not load that preview.' });
    } finally {
      setPreviewLoading('');
    }
  };

  // Admin-only: create a coach's portal account. The account is created
  // unclaimed (no password) and the welcome email fires in the same action, so
  // the coach still signs up themselves on the same email later.
  const [newCoach, setNewCoach] = useState({ name: '', email: '', club: '', phone: '', masterPassword: '' });
  const [creating, setCreating] = useState(false);
  const [createResult, setCreateResult] = useState('');
  const [createError, setCreateError] = useState('');
  const createCoach = async () => {
    if (creating) return;
    setCreating(true);
    setCreateResult('');
    setCreateError('');
    try {
      const res = await fetch(`${API}/portal-onboarding/admin-create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCoach),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setCreateError(data.error || 'Could not create that account.'); return; }
      setCreateResult(
        data.live
          ? `Created ${data.created} — welcome email sent to them.`
          : `Created ${data.created} — welcome email went to ${data.welcomeSentTo}, NOT to the coach.`
      );
      setNewCoach(c => ({ name: '', email: '', club: '', phone: '', masterPassword: c.masterPassword }));
    } catch {
      setCreateError('Could not create that account.');
    } finally {
      setCreating(false);
    }
  };

  // Set while an admin is looking at somebody else's portal. The CRM opens it
  // from the console; this banner and the way back live here, because here is
  // where you land.
  const [viewingAs, setViewingAs] = useState('');
  useEffect(() => {
    try {
      if (localStorage.getItem(ADMIN_RETURN_KEY)) {
        setViewingAs(localStorage.getItem(ADMIN_RETURN_WHO) || 'another coach');
      }
    } catch { /* private mode: no banner, and no way in either */ }
  }, []);

  const returnToAdmin = () => {
    try {
      const mine = localStorage.getItem(ADMIN_RETURN_KEY);
      if (mine) localStorage.setItem(TOKEN_KEY, mine);
      localStorage.removeItem(ADMIN_RETURN_KEY);
      localStorage.removeItem(ADMIN_RETURN_WHO);
    } catch { /* nothing to restore */ }
    window.location.href = '/console?view=crm';
  };

  // Admin-only: resend one onboarding notification to the coach whose session
  // is open. The admin token is separate from the coach token on purpose — the
  // coach holds the coach token too.
  const [notifySending, setNotifySending] = useState('');
  // Send asks first. These emails go to a real coach the moment the request
  // lands, and the button sits beside View copy on a list of twenty rows.
  const [notifyConfirm, setNotifyConfirm] = useState('');
  // Values typed for a manual email that needs details the coach row does not
  // hold - a team link, a code. Keyed by notification, so switching between two
  // of them does not carry one's link into the other.
  const [notifyFields, setNotifyFields] = useState<Record<string, Record<string, string>>>({});
  const setNotifyField = (key: string, field: string, value: string) =>
    setNotifyFields(f => ({ ...f, [key]: { ...(f[key] || {}), [field]: value } }));
  // Which email was sent, and where it went. It has to be BOTH: holding only
  // the address meant every row in the list matched, so sending one email put
  // "Sent to <coach>" under all eleven and made it look like the whole
  // sequence had just gone out.
  const [notifySent, setNotifySent] = useState<{ key: string; to: string } | null>(null);
  const [notifyError, setNotifyError] = useState<{ key: string; message: string } | null>(null);
  // Who the email goes to. Empty means the coach whose portal this is, which
  // is how it worked before; an admin opening this from the console has no
  // coach session, so they pick one here instead.
  const [notifyCoachEmail, setNotifyCoachEmail] = useState('');
  const [notifyCoaches, setNotifyCoaches] = useState<{ email: string; name: string }[]>([]);
  useEffect(() => {
    const admin = typeof window !== 'undefined' && localStorage.getItem('astPortalAdminToken');
    if (!admin) return;
    fetch(`${API}/portal-onboarding/admin-coaches`, {
      headers: { Authorization: token || '', 'X-Admin-Token': admin },
    })
      .then(r => r.json())
      .then(d => setNotifyCoaches((d?.coaches || []).map((c: { email: string; name?: string }) => ({ email: c.email, name: c.name || c.email }))))
      .catch(() => {});
  }, [token]);
  const sendNotification = async (key: string) => {
    if (!token || notifySending) return;
    if (notifyConfirm !== key) { setNotifyConfirm(key); setNotifySent(null); setNotifyError(null); return; }
    setNotifyConfirm('');
    setNotifySending(key);
    setNotifySent(null);
    setNotifyError(null);
    try {
      const res = await fetch(`${API}/portal-onboarding/notify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: token,
          'X-Admin-Token': localStorage.getItem('astPortalAdminToken') || '',
        },
        body: JSON.stringify({ key, ...(notifyFields[key] || {}), ...(notifyCoachEmail ? { coachEmail: notifyCoachEmail } : {}) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setNotifyError({
          key,
          message: res.status === 403
            ? 'Admin sign-in required — sign out and sign back in with the master password.'
            : (data.error || 'Could not send that email.'),
        });
        return;
      }
      setNotifySent({ key, to: data.sentTo || '' });
    } catch {
      setNotifyError({ key, message: 'Could not send that email.' });
    } finally {
      setNotifySending('');
    }
  };

  const signOut = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem('astPortalAdmin');
    localStorage.removeItem('astPortalAdminToken');
    setIsAdmin(false);
    setToken(null);
    setCoach(null);
    setMode('signin');
    setForm({ name: '', email: '', password: '', club: '' });
  };

  // notify: only the completion popup sends the per-step email. Plain Next
  // navigation saves progress but must never trigger a notification.
  const setStep = async (key: string, value: boolean | 'skipped', advance = false, actionOverride?: string, notify = false, answer?: string) => {
    if (!coach || !token) return;
    const stepDef = STEPS.find(s => s.key === key);
    setError('');
    setSaving(true);
    const checklist = { ...coach.checklist, [key]: value };
    try {
      const res = await fetch(`${API}/portal-onboarding/checklist`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: token },
        body: JSON.stringify({
          checklist,
          completedStep: value === true ? key : null,
          // The backend emails only when both stepAction and stepTitle are present.
          stepAction: notify ? (actionOverride || (value === true ? 'completed' : value === 'skipped' ? 'skipped' : null)) : null,
          stepTitle: notify ? (stepDef ? stepDef.title : key) : null,
          stepAnswer: notify && answer ? answer : null,
        }),
      });
      if (!res.ok) throw new Error();
      setCoach({ ...coach, checklist });
      if (advance && wizardIndex < STEPS.length - 1) setWizardIndex(wizardIndex + 1);
    } catch {
      setError('Could not save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  /* One Action Plan to-do: Done, Skip, or back to open (false). Saves the item
   * and, in the same write, the page: done once every item is Done or Skipped,
   * open again if one is undone. One write, so the two never disagree. */
  const setItem = async (page: string, n: number, value: boolean | 'skipped') => {
    if (!coach || !token) return;
    const items = ACTION_PLAN_ITEMS[page] || [];
    setError('');
    setSaving(true);
    const checklist: Record<string, boolean | 'skipped'> = { ...coach.checklist, [itemKey(page, n)]: value };
    const settled = items.every((_, k) => !!checklist[itemKey(page, k)]);
    checklist[page] = settled;
    try {
      const res = await fetch(`${API}/portal-onboarding/checklist`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: token },
        body: JSON.stringify({
          checklist,
          completedStep: settled && !coach.checklist[page] ? page : null,
          stepAction: value === true ? 'completed' : value === 'skipped' ? 'skipped' : null,
          stepTitle: value ? `${(STEPS.find(st => st.key === page) || { title: page }).title}: ${items[n]?.title || ''}` : null,
          stepAnswer: null,
        }),
      });
      if (!res.ok) throw new Error();
      setCoach({ ...coach, checklist });
      // Wizard: answering moves straight on to the next to-do on the page.
      if (value && !showAllItems && n < items.length - 1 && n === itemScreen) setItemScreen(n + 1);
    } catch {
      setError('Could not save. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  /* Next on the parent step is also the send.
   *
   * The step had a download button to /welcome-email-template. A download
   * leaves no record on either side, so it became an email -- and once it is
   * an email there is nothing for a separate button to do that Next is not
   * already doing. Both language versions travel with it; Megan is cc'd and
   * Neil bcc'd by routeNotification, the same as every send in this sequence.
   *
   * The step is ticked whether or not the mail goes. A coach who has read the
   * page has done their part, and stranding them on it because our mail server
   * had a bad minute helps nobody -- the failure is ours to chase, and the bcc
   * is how we notice.
   */
  const sendParentTemplate = async () => {
    if (!token) return;
    setParentSending(true);
    try {
      const res = await fetch(`${API}/portal-onboarding/parent-template`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: token },
      });
      if (!res.ok) throw new Error();
      setParentSent(true);
      setError('');
    } catch {
      // Only the explicit button surfaces a failure. Next still ticks the step
      // either way: a coach who has read the page has done their part, and the
      // bcc is how we notice the mail did not go.
      setError('Could not send the letters. Please try again.');
    } finally {
      setParentSending(false);
    }
  };

  const emailMissing = async () => {
    if (!coach || !token) return;
    setSaving(true);
    setError('');
    try {
      const missing = STEPS.filter(st => !st.final && !isOptional(st) && coach.checklist[st.key] !== true).map(st => st.title);
      const res = await fetch(`${API}/portal-onboarding/email-missing`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: token },
        body: JSON.stringify({ missing, extraEmail: extraEmail.trim() }),
      });
      if (!res.ok) throw new Error();
      setMissingSent(true);
      setTimeout(() => setMissingSent(false), 6000);
    } catch {
      setError('Could not send. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const emailPage = async () => {
    if (!coach || !token) return;
    setSaving(true);
    setError('');
    try {
      let html = contentRef.current ? contentRef.current.innerHTML : '';
      if (stepData && stepData.ctaHref) {
        html += `<p style="text-align:center;margin-top:16px;"><a href="${stepData.ctaHref}" style="color:#DC373E;font-weight:700;">${stepData.ctaLabel || 'Open link'}</a></p>`;
      }
      const res = await fetch(`${API}/portal-onboarding/email-page`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: token },
        body: JSON.stringify({ title: step.title, html, extraEmail: extraEmail.trim() }),
      });
      if (!res.ok) throw new Error();
      setPageSent(true);
      setTimeout(() => setPageSent(false), 6000);
    } catch {
      setError('Could not send. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const resetProgress = async () => {
    if (!coach || !token) return;
    setError('');
    setSaving(true);
    try {
      const res = await fetch(`${API}/portal-onboarding/checklist`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: token },
        body: JSON.stringify({ checklist: {}, reset: true }),
      });
      if (!res.ok) throw new Error();
      setCoach({ ...coach, checklist: {} });
      setWizardIndex(0);
      setShowIntro(false);
    } catch {
      setError('Could not reset. Please try again.');
    } finally {
      setSaving(false);
      setShowResetConfirm(false);
    }
  };

  const submitQuestion = async () => {
    if (!coach || !token || !questionText.trim()) return;
    setSendingQuestion(true);
    setError('');
    try {
      const res = await fetch(`${API}/portal-onboarding/question`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: token },
        body: JSON.stringify({ question: questionText.trim(), stepTitle: showIntro ? '' : STEPS[wizardIndex].title }),
      });
      if (!res.ok) throw new Error();
      setQuestionText('');
      setShowQuestion(false);
      setQuestionSent(true);
      setTimeout(() => setQuestionSent(false), 6000);
    } catch {
      setError('Could not send your question. Please try again.');
    } finally {
      setSendingQuestion(false);
    }
  };

  // One portal, two audiences. Everything below reads `STEPS` and `STEP_DATA`
  // without caring which path it is on — only these three lines switch.
  const audience: Audience = coach?.audience === 'director' ? 'director' : 'coach';
  const STEPS = audience === 'director' ? DIRECTOR_PORTAL_STEPS : COACH_PORTAL_STEPS;
  const STEP_DATA = audience === 'director' ? DIRECTOR_ONBOARDING_STEPS : COACH_ONBOARDING_STEPS;
  const NUMBERED_TOTAL = numberedTotal(STEPS);

  // Progress is measured against the steps a coach actually has to do. Bonus
  // pages are optional reference, so counting them meant finishing everything
  // required still showed well short of 100%.
  const REQUIRED_STEPS = STEPS.filter(s => !isOptional(s));
  const doneCount = coach ? REQUIRED_STEPS.filter(s => coach.checklist[s.key]).length : 0;
  const othersDone = coach ? STEPS.filter(s => !s.final && !isOptional(s)).every(s => coach.checklist[s.key] === true) : false;
  const allDone = doneCount === REQUIRED_STEPS.length;
  const step = STEPS[wizardIndex];
  const stepState = coach ? coach.checklist[step.key] : undefined;
  const stepDone = !!stepState;
  const stepSkipped = stepState === 'skipped';
  const stepData = step.faqIndex == null ? STEP_DATA[step.dataIndex] : null;
  const stepSections = STEP_SECTIONS[step.key];
  const isSectionStepper = !!stepSections;
  // The Onboarding Begins page lists the steps still to do as checkboxes, and
  // every one has to be ticked. It is a gated step, so like the radio steps it
  // saves straight through rather than opening the confirm popup.
  const beginsItems = step.key === 'onboarding_begins'
    ? STEPS.filter(inBeginsList).map(s2 => s2.title)
    : [];
  const beginsUnmet = !!beginsItems.length && !beginsItems.every(t => checkedItems.includes(t));
  const rosterLast = (stepSections?.length || 1) - 1;
  // The recap on the screen currently showing, and whether it is still
  // outstanding. Next waits on it the same way the checklist steps wait on
  // theirs — a page that asks you to confirm each line has to mean it.
  const activeRecap = isSectionStepper ? stepSections?.[rosterSection]?.recap : undefined;
  const recapUnmet = !!activeRecap?.length && !activeRecap.every(r => checkedItems.includes(r));


  /* The workflow, as a rail.
   *
   * It was a page of its own, which meant checking where you were cost you the
   * step you were on. It travels with the coach now: the same gated list, the
   * same headings, beside whatever they are reading.
   *
   * Narrow screens get it above the content rather than beside it — a 260px
   * column on a phone is neither.
   */
  // The first unsettled step in WORKFLOW order, which is not STEPS order: the
  // wizard still opens on whatever it opened on before, but the rail's "now" has
  // to be the first thing on the rail.
  const workflowOrder = WORKFLOW_GROUPS
    .filter(g => !g.reference)
    .flatMap(g => g.keys)
    .filter(k => STEPS.some(st => st.key === k));
  const workflowNextKey = coach ? (workflowOrder.find(k => !coach.checklist[k]) || null) : null;
  // Where Start lands, and where the rail's first row points.
  const workflowFirstIndex = STEPS.findIndex(st => st.key === (workflowNextKey || workflowOrder[0]));

  /* The gate.
   *
   * One rule, applied where a step actually opens rather than on each of the
   * things that can open one: a locked step bounces to the first unfinished
   * one. That covers a typed ?step=5 as well as it covers Next, which is the
   * point -- a gate only on the buttons is a gate with a URL through it.
   *
   * Only workflow steps are gated. The FAQs and the bonus reading are not on
   * the path and nothing waits on them, so they stay open.
   */
  useEffect(() => {
    if (!coach || showIntro || showAdmin || showIndexInfo || showFaq) return;
    const here = STEPS[wizardIndex]?.key;
    if (!here) return;
    const at = workflowOrder.indexOf(here);
    if (at === -1) return;
    const firstOpen = workflowOrder.findIndex(k => !coach.checklist[k]);
    if (firstOpen === -1 || at <= firstOpen) return;
    const target = STEPS.findIndex(st => st.key === workflowOrder[firstOpen]);
    if (target !== -1 && target !== wizardIndex) setWizardIndex(target);
  }, [coach, wizardIndex, showIntro, showAdmin, showIndexInfo, showFaq]);

  // When the next thing to do moves into another stage, the rail follows it.
  // Finishing the roster and watching "Pay your invoice" stay shut is the rail
  // telling you where you were rather than where you are. A manual toggle still
  // holds until the step under it is settled.
  useEffect(() => { setOpenGroup(null); }, [workflowNextKey]);

  const workflowRail = coach && (() => {
    const nextKey = workflowNextKey;
    const nextGroup = WORKFLOW_GROUPS.find(g => g.keys.includes(nextKey || ''))?.title || null;
    const shownOpen = openGroup === null ? nextGroup : openGroup;

    /* One flat order across the headings, so "the step above" still means the
     * step above when it is the last row of the previous stage. The reference
     * section is not in it: reading is not a step and nothing waits on it.
     *
     * Skipped counts as settled. Skipping is a deliberate act with its own
     * button, and nobody should find the rest of the portal locked behind the
     * one thing they decided not to do.
     */
    const flat = WORKFLOW_GROUPS
      .filter(g => !g.reference)
      .flatMap(g => g.keys)
      .filter(k => STEPS.some(st => st.key === k));
    const settled = (k: string) => Boolean(coach.checklist[k]);
    const lockedAt = flat.findIndex(k => !settled(k));
    const isLocked = (k: string) => lockedAt !== -1 && flat.indexOf(k) > lockedAt;

    let groupsDone = 0;
    let stageTotal = 0;
    const groups = WORKFLOW_GROUPS.map(group => {
      const rows = group.keys
        .map(k => ({ k, i: STEPS.findIndex(st => st.key === k) }))
        .filter(r => r.i !== -1)
        .map(r => ({ ...r, st: STEPS[r.i] }));
      if (!rows.length) return null;

      const complete = rows.every(r => coach.checklist[r.st.key] === true);
      if (!group.reference) {
        stageTotal += 1;
        if (complete) groupsDone += 1;
      }
      const hasNext = rows.some(r => r.st.key === nextKey);
      const open = shownOpen === group.title;

      // A stage with one step is just that step: a plain row that goes straight to it, not a dropdown holding one item.
      if (!group.reference && rows.length === 1) {
        const only = rows[0];
        const lockedOne = isLocked(only.st.key);
        const hereOne = !lockedOne && wizardIndex === only.i && !showIntro && !showAdmin && !showFaq && !showIndexInfo;
        const inner = (
          <>
            <span className={`flex-1 text-[13px] font-extrabold leading-snug ${lockedOne ? 'text-gray-400' : hereOne ? 'text-red' : 'text-navy'}`}>{group.title}</span>
            {complete && <span className="flex-shrink-0 text-xs font-bold text-green-600">&#10003;</span>}
            {!complete && lockedOne && <span className="flex-shrink-0 text-[11px]">🔒</span>}
            {!complete && !lockedOne && hasNext && (
              <span className="flex-shrink-0 rounded-full bg-red px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-white">
                Now
              </span>
            )}
          </>
        );
        return (
          <div key={group.title} className="border-b border-blue-100 last:border-0">
            {lockedOne ? (
              <span title="Finish the step above first" className="flex w-full cursor-not-allowed items-center gap-2 bg-blue-50 px-3 py-2.5 text-left">{inner}</span>
            ) : (
              <a href={WORKFLOW_LINKS[only.st.key] || `/onboarding-portal?step=${only.i + 1}`} className="flex w-full items-center gap-2 bg-blue-50 px-3 py-2.5 text-left transition-colors hover:bg-blue-100">{inner}</a>
            )}
          </div>
        );
      }

      return (
        <div key={group.title} className="border-b border-blue-100 last:border-0">
          <button
            type="button"
            onClick={() => setOpenGroup(open ? '' : group.title)}
            className="flex w-full items-center gap-2 bg-blue-50 px-3 py-2.5 text-left transition-colors hover:bg-blue-100"
          >
            <span className="text-[10px] text-navy/40">{open ? '▾' : '▸'}</span>
            <span className="flex-1 text-[13px] font-extrabold leading-snug text-navy">{group.title}</span>
            {!group.reference && complete && <span className="flex-shrink-0 text-xs font-bold text-green-600">&#10003;</span>}
            {/* The Action Plan keeps a count, so a coach sees how far along they are. */}
            {group.keys === ACTION_PLAN_KEYS && coach && (
              <span className="flex-shrink-0 text-[11px] font-bold text-navy/60">{ACTION_PLAN_KEYS.filter(k => coach.checklist[k] === true).length}/{ACTION_PLAN_KEYS.length}</span>
            )}
            {!group.reference && !complete && hasNext && (
              <span className="flex-shrink-0 rounded-full bg-red px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-white">
                Now
              </span>
            )}
          </button>
          {open && (
            <div className="divide-y divide-gray-100 bg-white">
              {rows.map(({ i, st }) => {
                const subStart = group.sub?.find(sg => sg.keys[0] === st.key);
                const mySub = group.sub?.find(sg => sg.keys.includes(st.key));
                const inSub = !!mySub;
                const subOpen = (sg: { title: string; keys: string[] }) => openSubs.includes(sg.title);
                const rowDone = coach.checklist[st.key] === true;
                const skipped = coach.checklist[st.key] === 'skipped';
                const isNext = st.key === nextKey;
                // Action Plan pages open in order: each waits until the one before is Done or Skipped (Neil, 2026-12-02).
                const apAt = ACTION_PLAN_KEYS.indexOf(st.key);
                const apLocked = apAt > 0 && !ACTION_PLAN_KEYS.slice(0, apAt).every(k => !!coach.checklist[k]);
                const locked = (!group.reference && isLocked(st.key)) || apLocked;
                const here = !locked && wizardIndex === i && !showIntro && !showAdmin && !showFaq && !showIndexInfo;
                return (
                  <Fragment key={st.key}>
                  {subStart && (
                    <button
                      type="button"
                      onClick={() => setOpenSubs(prev => prev.includes(subStart.title) ? prev.filter(t => t !== subStart.title) : [...prev, subStart.title])}
                      className="flex w-full items-center gap-2 bg-gray-50 px-3 py-2 text-left text-[10px] font-extrabold uppercase tracking-wide text-navy/60 hover:bg-gray-100"
                    >
                      <span className="text-navy/40">{subOpen(subStart) ? '▾' : '▸'}</span>
                      {subStart.title}
                    </button>
                  )}
                  {(!mySub || subOpen(mySub)) && (
                  <div className={`flex items-start gap-2 ${inSub ? 'pl-6 pr-3' : 'px-3'} py-2 ${here ? 'bg-navy/5' : isNext ? 'bg-red/5' : ''}`}>
                    {/* A settled row's mark is the way back. Ticking happens on
                        the step's own page, but a step ticked by mistake -- or
                        ticked for the coach, as the roster is -- has to be
                        undoable from wherever it is showing as done. */}
                    {rowDone || skipped ? (
                      <button
                        type="button"
                        onClick={() => setStep(st.key, false)}
                        disabled={saving}
                        title="Mark this as not done"
                        className={`w-4 flex-shrink-0 pt-0.5 text-center text-[11px] font-bold transition-colors hover:text-red disabled:opacity-50 ${rowDone ? 'text-green-600' : 'text-amber-500'}`}
                      >
                        {rowDone ? '✓' : '→'}
                      </button>
                    ) : (
                      <span className="w-4 flex-shrink-0 pt-0.5 text-center text-[11px] font-bold text-gray-300">
                        {locked ? '🔒' : group.reference && group.keys !== ACTION_PLAN_KEYS ? '💡' : '○'}
                      </span>
                    )}
                    {locked ? (
                      <span title="Finish the step above first" className="flex-1 cursor-not-allowed text-[12px] font-semibold leading-snug text-gray-400">
                        {st.title}
                      </span>
                    ) : (
                      <a
                        href={WORKFLOW_LINKS[st.key] || `/onboarding-portal?step=${i + 1}`}
                        className={`flex-1 text-[12px] font-semibold leading-snug hover:underline ${rowDone ? 'text-gray-400' : here ? 'text-red' : 'text-navy'}`}
                      >
                        {st.title}
                      </a>
                    )}
                  </div>
                  )}
                  </Fragment>
                );
              })}
            </div>
          )}
        </div>
      );
    });

    return (
      <aside className="lg:sticky lg:top-6">
        <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">
          <div className="bg-navy px-3 py-3">
            <p className="text-[13px] font-extrabold text-white">Getting your team started</p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-red transition-all" style={{ width: `${stageTotal ? Math.round((groupsDone / stageTotal) * 100) : 0}%` }} />
            </div>
            <p className="mt-1 text-[11px] font-semibold text-white/60">{groupsDone} of {stageTotal} stages complete</p>
          </div>
          {groups}
        </div>
      </aside>
    );
  })();

  const inputClass = 'w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm text-navy placeholder:text-gray focus:outline-none focus:ring-2 focus:ring-red/30 focus:border-red';

  // The portal is a max-w-2xl reading column: right for a wizard, far too
  // narrow for a table. The CRM tab gets the full width of the page instead
  // of being squeezed into the same column as the step list.
  const wideView = false;

  // The rail travels with a signed-in coach on the reading pages. Not on the
  // sign-in screens, and not on the admin screen, which has its own layout.
  const showRail = !!coach && !wideView && !showAdmin && !showFaq;

  return (
    <section className="py-16 bg-background min-h-screen">
      {/* Whose portal this is. Loud on purpose: every control below acts on
          THEIR account, and a checklist ticked by accident is their checklist. */}
      {viewingAs && (
        <div className="fixed top-0 inset-x-0 z-50 bg-amber-500 text-white text-sm font-bold px-4 py-2 flex items-center justify-center gap-3">
          <span>Viewing the portal as {viewingAs}</span>
          <button
            onClick={returnToAdmin}
            className="bg-white/20 hover:bg-white/30 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wide transition-colors"
          >
            Back to my account
          </button>
        </div>
      )}
      {/* The rail sits beside the reading column, so the page has to be wider
          than the column. It only appears once there is a coach to have a
          workflow — the sign-in and the admin tabs keep the old width. */}
      <div className={`${wideView ? 'max-w-[1600px]' : showRail ? 'max-w-5xl' : 'max-w-2xl'} mx-auto px-4 sm:px-6 lg:px-8 ${viewingAs ? 'pt-10' : ''}`}>
        <div className={showRail ? 'grid gap-6 lg:grid-cols-[260px_1fr] lg:items-start' : ''}>
        {showRail && workflowRail}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-br from-navy to-navy-light border-b-4 border-red px-8 py-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => { setShowIntro(false); setShowAdmin(false); setShowFaq(false); setError(''); if (coach) setWizardIndex(firstIncomplete(coach)); setShowIndexInfo(audience !== 'director'); }}
                  className="inline-flex items-center gap-1 bg-red text-white text-xs font-bold uppercase tracking-wide px-3.5 py-1.5 rounded-full shadow-sm hover:bg-red-dark transition-colors"
                >
                  🏠 Home
                </button>
                {coach && isAdmin && !showAdmin && (
                  <button
                    onClick={() => { setShowAdmin(true); setShowIndexInfo(false); setShowFaq(false); setError(''); }}
                    className="inline-flex items-center gap-1 bg-red text-white text-xs font-bold uppercase tracking-wide px-3.5 py-1.5 rounded-full shadow-sm hover:bg-red-dark transition-colors"
                  >
                    Admin
                  </button>
                )}
                {coach && doneCount > 0 && (
                  <button
                    onClick={() => setShowResetConfirm(true)}
                    className="inline-flex items-center gap-1 bg-white/10 border border-white/25 text-white text-xs font-bold uppercase tracking-wide px-3.5 py-1.5 rounded-full hover:bg-white/20 transition-colors"
                  >
                    Reset
                  </button>
                )}
              </div>
              {coach && (
                <button onClick={signOut} className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold px-3.5 py-1.5 rounded-full transition-colors">
                  Sign out
                </button>
              )}
            </div>
            <h1 className="text-white text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight">
              {showFaq ? 'Frequently Asked Questions' : coach && showIntro ? `Welcome, ${coach.name.split(' ')[0]}!` : audience === 'director' ? 'Club Portal' : 'Onboarding Portal'}
            </h1>
            {!coach && (
              <p className="text-white/70 text-sm mt-1">Sign in to walk through your team setup step by step.</p>
            )}
            {coach && !showIntro && !showIndexInfo && !showAdmin && !showFaq && (
              <div className="mt-5 flex items-center gap-3">
                <div className="flex-1 h-2.5 bg-white/20 rounded-full overflow-hidden">
                  <div className="h-full bg-red rounded-full transition-all" style={{ width: `${(doneCount / REQUIRED_STEPS.length) * 100}%` }} />
                </div>
                <span className="flex-shrink-0 bg-white/15 text-white text-xs font-bold rounded-full px-3 py-1">{Math.round((doneCount / REQUIRED_STEPS.length) * 100)}% complete</span>
              </div>
            )}
          </div>

          <div className={`${wideView ? 'px-4 sm:px-6' : 'px-8'} py-8`}>
            {showFaq ? (
              <div>
                <FaqSearch items={ONBOARDING_FAQ} />
                <div className="flex justify-center mt-8">
                  <button
                    onClick={() => setShowFaq(false)}
                    className="inline-block bg-navy hover:bg-navy-light text-white font-bold py-2.5 px-8 rounded-xl transition-colors"
                  >
                    ← Back
                  </button>
                </div>
              </div>
            ) : showAdmin && coach ? (
              /* The step list used to live here. The rail lists every step,
               * marks the settled ones and locks what is not reachable yet,
               * so a second list of the same steps was the same page twice.
               * What is left is the part the rail cannot carry: the admin
               * tools, which is why nothing but the Admin button opens it. */
              <div>
                <h2 className="text-navy text-xl font-extrabold mb-4">Admin</h2>
                <div className="border border-gray-200 rounded-xl overflow-hidden mb-6 divide-y divide-gray-100">
                  {isAdmin && (
                    <>
                      <div className="flex items-center gap-2 px-4 py-2 bg-amber-50">
                        <span className="text-[10px] font-extrabold uppercase tracking-wide text-amber-700">Notifications</span>
                        <span className="text-[10px] font-semibold text-amber-700/70">
                          Admin only · sends to {notifyCoachEmail || coach.email}
                        </span>
                        {notifyCoaches.length > 0 && (
                          <select
                            value={notifyCoachEmail}
                            onChange={ev => setNotifyCoachEmail(ev.target.value)}
                            className="ml-3 text-[11px] border border-gray-300 rounded px-2 py-1 focus:outline-none focus:border-red"
                          >
                            <option value="">This portal ({coach.email})</option>
                            {notifyCoaches.map(c => (
                              <option key={c.email} value={c.email}>{c.name} — {c.email}</option>
                            ))}
                          </select>
                        )}
                      </div>
                      {!emailSequence.length && (
                        <p className="px-4 py-6 text-center text-sm text-gray-500 font-semibold">Loading the sequence…</p>
                      )}
                      {emailSequence.map(e => (
                        <div key={e.n}>
                          <div className="flex items-start gap-3 px-4 py-3">
                            <span className="w-6 text-center font-bold text-xs text-amber-500 pt-0.5">✉</span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-navy">{e.subject}</span>
                              <span className="block text-xs text-gray-500 mt-0.5">{e.purpose}</span>
                              <button
                                onClick={() => togglePreview(e.key)}
                                className="mt-1 text-[10px] font-bold uppercase tracking-wide text-red hover:underline"
                              >
                                {openPreview === e.key ? '▾ Close copy' : '▸ View copy'}
                              </button>
                              {!!e.fields?.length && (
                                <span className="mt-2 block space-y-1.5">
                                  {e.fields.map(f => (
                                    <input
                                      key={f.key}
                                      value={notifyFields[e.key]?.[f.key] || ''}
                                      onChange={ev => setNotifyField(e.key, f.key, ev.target.value)}
                                      placeholder={f.required ? `${f.label} (required)` : f.label}
                                      className="block w-full max-w-md text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:border-red"
                                    />
                                  ))}
                                </span>
                              )}
                            </span>
                            <span className="ml-auto flex-shrink-0 flex flex-col items-end gap-1">
                              <button
                                onClick={() => sendNotification(e.key)}
                                disabled={!!notifySending}
                                className={`text-[10px] font-bold uppercase tracking-wide px-3 py-1 rounded-full text-white transition-colors disabled:opacity-50 ${notifyConfirm === e.key ? 'bg-red hover:bg-red-dark' : 'bg-navy hover:bg-navy-light'}`}
                              >
                                {notifySending === e.key ? 'Sending…' : notifyConfirm === e.key ? `Send to ${notifyCoachEmail || coach.email}?` : 'Send'}
                              </button>
                              {notifyConfirm === e.key && notifySending !== e.key && (
                                <button
                                  onClick={() => setNotifyConfirm('')}
                                  className="text-[10px] font-semibold text-gray-500 hover:underline"
                                >
                                  Cancel
                                </button>
                              )}
                              {notifySent?.key === e.key && notifySending !== e.key && (
                                <span className="text-[10px] font-semibold text-green-700 text-right">✓ Sent to {notifySent.to}</span>
                              )}
                              {notifyError?.key === e.key && (
                                <span className="text-[10px] font-semibold text-red text-right">{notifyError.message}</span>
                              )}
                            </span>
                          </div>
                          {openPreview === e.key && (
                            <div className="px-4 pb-4">
                              {previewLoading === e.key && <p className="text-xs text-gray-500 font-semibold">Loading…</p>}
                              {previews[e.key] && (
                                <div className="border border-gray-200 rounded-lg overflow-hidden">
                                  <div className="bg-gray-50 px-3 py-2 text-[11px] text-gray-600 space-y-0.5">
                                    <p><span className="font-bold text-gray-500">From:</span> {previews[e.key].from}</p>
                                    {previews[e.key].replyTo && <p><span className="font-bold text-gray-500">Reply-To:</span> {previews[e.key].replyTo}</p>}
                                    <p><span className="font-bold text-gray-500">To:</span> {previews[e.key].to}{previews[e.key].cc ? ` · CC ${previews[e.key].cc}` : ''}</p>
                                    <p><span className="font-bold text-gray-500">Subject:</span> {previews[e.key].subject}</p>
                                    {!previews[e.key].live && (
                                      <p className="text-amber-700 font-semibold">Sends are not live — this goes to Neil, not the coach.</p>
                                    )}
                                  </div>
                                  {/* The email is a fixed 600px table, which
                                      overflows this panel. Scale it down rather
                                      than side-scroll: the iframe is laid out
                                      wider than the box and shrunk to fit, so
                                      the whole width is visible at once. */}
                                  <div className="overflow-hidden bg-white" style={{ height: 600 }}>
                                    <iframe
                                      title={`Preview: ${e.subject}`}
                                      srcDoc={previews[e.key].html}
                                      scrolling="no"
                                      className="bg-white border-0"
                                      style={{ width: '143%', height: 858, transform: 'scale(0.7)', transformOrigin: 'top left' }}
                                    />
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </>
                  )}
                </div>
                {isAdmin && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-4 mb-4">
                    <p className="text-xs font-bold uppercase tracking-wide text-amber-700 mb-1">Create a coach&rsquo;s account</p>
                    <p className="text-xs text-amber-800/80 mb-3">Creates the account unclaimed and sends the welcome email. They still sign up themselves on the same email.</p>
                    <div className="grid gap-2 sm:grid-cols-2 mb-2">
                      <input
                        value={newCoach.name}
                        onChange={ev => setNewCoach({ ...newCoach, name: ev.target.value })}
                        placeholder="Coach name"
                        className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-300"
                      />
                      <input
                        type="email"
                        value={newCoach.email}
                        onChange={ev => setNewCoach({ ...newCoach, email: ev.target.value })}
                        placeholder="Coach email"
                        className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-300"
                      />
                      <input
                        value={newCoach.club}
                        onChange={ev => setNewCoach({ ...newCoach, club: ev.target.value })}
                        placeholder="Club (optional)"
                        className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-300"
                      />
                      <input
                        value={newCoach.phone}
                        onChange={ev => setNewCoach({ ...newCoach, phone: ev.target.value })}
                        placeholder="Phone (optional)"
                        className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-300"
                      />
                      <input
                        type="password"
                        value={newCoach.masterPassword}
                        onChange={ev => setNewCoach({ ...newCoach, masterPassword: ev.target.value })}
                        placeholder="Super admin password"
                        className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm text-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-300"
                      />
                    </div>
                    <button
                      onClick={createCoach}
                      disabled={creating || !newCoach.name.trim() || !newCoach.email.trim() || !newCoach.masterPassword}
                      className="bg-navy hover:bg-navy-light text-white font-bold py-2.5 px-6 rounded-xl transition-colors disabled:opacity-50"
                    >
                      {creating ? 'Creating…' : 'Create account & send welcome'}
                    </button>
                    {createResult && <p className="text-green-700 font-semibold text-sm mt-2">✓ {createResult}</p>}
                    {createError && <p className="text-red font-semibold text-sm mt-2">{createError}</p>}
                  </div>
                )}
                {isAdmin && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-4 mb-4 text-center">
                    <p className="text-xs font-bold uppercase tracking-wide text-amber-700 mb-2">Admin</p>
                    <input
                      type="email"
                      value={extraEmail}
                      onChange={e => setExtraEmail(e.target.value)}
                      placeholder="Also send to (optional email)"
                      className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm text-navy placeholder:text-gray-400 mb-3 focus:outline-none focus:ring-2 focus:ring-amber-300"
                    />
                    <button
                      onClick={emailMissing}
                      disabled={saving}
                      className="bg-navy hover:bg-navy-light text-white font-bold py-2.5 px-6 rounded-xl transition-colors disabled:opacity-60"
                    >
                      {saving ? 'Sending…' : '📧 Email Missing Steps to Coach'}
                    </button>
                    {missingSent && <p className="text-green-700 font-semibold text-sm mt-2">✓ Sent to {coach.email}</p>}
                  </div>
                )}
                <div className="flex justify-center">
                  <button
                    onClick={() => setShowAdmin(false)}
                    className="bg-white border-2 border-navy text-navy hover:bg-gray-50 font-bold py-2.5 px-8 rounded-xl transition-colors"
                  >
                    ← Back
                  </button>
                </div>
              </div>
            ) : loading ? (
              <p className="text-gray-700 text-sm">Loading&hellip;</p>
            ) : !coach ? (
              <div>
                {(mode === 'signin' || mode === 'register') ? (
                  <div className="flex border border-gray-200 rounded-lg overflow-hidden mb-6">
                    {(['signin', 'register'] as const).map(m => (
                      <button
                        key={m}
                        onClick={() => { setMode(m); setError(''); setNotice(''); }}
                        className={`flex-1 py-2.5 text-sm font-bold transition-colors ${mode === m ? 'bg-navy text-white' : 'bg-gray-50 text-gray-500 hover:bg-gray-100'}`}
                      >
                        {m === 'signin' ? 'Sign In' : 'Create Account'}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="mb-6">
                    <p className="font-bold text-navy">{mode === 'forgot' ? 'Reset your password' : 'Choose a new password'}</p>
                    <p className="text-gray-600 text-sm mt-1">
                      {mode === 'forgot'
                        ? 'Enter your email and we’ll send you a reset link.'
                        : 'Enter a new password for your portal account.'}
                    </p>
                  </div>
                )}

                <div className="space-y-3">
                  {mode === 'register' && (
                    <>
                      <input className={inputClass} placeholder="Your name" value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })} />
                      <input className={inputClass} placeholder="Club or organization (optional)" value={form.club}
                        onChange={e => setForm({ ...form, club: e.target.value })} />
                    </>
                  )}
                  {mode !== 'reset' && (
                    <input className={inputClass} type="email" placeholder="Email" value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })} />
                  )}
                  {mode !== 'forgot' && (
                    <input className={inputClass} type="password" placeholder={mode === 'register' || mode === 'reset' ? 'Choose a password (6+ characters)' : 'Password'} value={form.password}
                      onChange={e => setForm({ ...form, password: e.target.value })}
                      onKeyDown={e => { if (e.key === 'Enter') submitAuth(); }} />
                  )}

                  {error && <p className="text-red text-sm font-semibold">{error}</p>}
                  {notice && <p className="text-green-700 text-sm font-semibold">{notice}</p>}

                  <button
                    onClick={submitAuth}
                    disabled={busy}
                    className="w-full bg-red hover:bg-red-dark text-white font-bold py-3 rounded-xl transition-colors disabled:opacity-60"
                  >
                    {busy ? 'One moment…'
                      : mode === 'register' ? 'Create Account & Start'
                      : mode === 'forgot' ? 'Send Reset Link'
                      : mode === 'reset' ? 'Set New Password'
                      : 'Sign In'}
                  </button>
                  {mode === 'signin' && (
                    <button onClick={() => { setMode('forgot'); setError(''); setNotice(''); }} className="w-full text-center text-sm text-gray-500 hover:text-navy font-semibold">
                      Forgot password?
                    </button>
                  )}
                  {(mode === 'forgot' || mode === 'reset') && (
                    <button onClick={() => { setMode('signin'); setError(''); setNotice(''); }} className="w-full text-center text-sm text-gray-500 hover:text-navy font-semibold">
                      ← Back to sign in
                    </button>
                  )}
                  <p className="text-gray-500 text-xs text-center">
                    This portal login is separate from your Anytime Soccer Training app account.
                  </p>
                </div>
              </div>
            ) : showIntro ? (
              <div>
                <h2 className="text-navy text-xl font-extrabold mb-3">{audience === 'director' ? 'Bringing Your Club On' : 'Getting Started'}</h2>
                {/* Coach path only — the club path opens straight into what it
                    covers, so the welcome line does not sit above it twice. */}
                {audience !== 'director' && (
                  <p className="text-gray-700 leading-relaxed mb-4">
                    Welcome to <strong className="text-navy font-semibold">Anytime Soccer Training</strong>!
                  </p>
                )}
                <p className="text-gray-700 leading-relaxed mb-3">
                  {audience === 'director' ? 'This covers three things:' : 'Getting set up has two parts:'}
                </p>
                <div className="bg-blue-50 border border-blue-100 rounded-xl px-5 py-5 mb-4">
                  <ol className="space-y-4">
                    {(audience === 'director' ? [
                      <><strong className="text-navy font-semibold">Pricing</strong> — per-player rates, and the club rate.</>,
                      <><strong className="text-navy font-semibold">Team onboarding</strong> — how teams are created and rosters submitted.</>,
                      <><strong className="text-navy font-semibold">Getting set up</strong> — getting your coaches and parents going.</>,
                    ] : [
                      <><strong className="text-navy font-semibold">Onboarding</strong> — the steps that get your team live in the app.</>,
                      <><strong className="text-navy font-semibold">FAQs</strong> — answering common questions.</>,
                    ]).map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-navy text-white font-bold text-sm">{i + 1}</span>
                        <span className="text-gray-700 leading-relaxed pt-1">{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <button
                  onClick={() => {
                    setShowIntro(false);
                    setError('');
                    // Starting means starting at the beginning. wizardIndex is
                    // seeded with the first *incomplete* step, which counts a
                    // skipped step as handled — so someone who skipped page one
                    // and came back via Home was dropped onto page three.
                    // Continue still resumes; only Get Started resets.
                    if (doneCount === 0) setWizardIndex(0);
                    // The club path skips the key-steps page: its three bullets
                    // above already say the same thing, so it read as a repeat.
                    if (audience !== 'director') setShowIndexInfo(true);
                  }}
                  className="w-full bg-red hover:bg-red-dark text-white font-bold py-3 rounded-xl transition-colors mb-3"
                >
                  {doneCount === 0 ? 'Get Started →' : 'Continue →'}
                </button>

              </div>
            ) : showIndexInfo ? (
              /* The workflow moved into the rail, so this page stopped needing
               * to be the list -- and then stopped needing to describe it
               * either. Explaining the shape of the whole thing up front is
               * answering a question nobody has yet; the only thing worth
               * saying on the way in is what to do first. */
              <div>
                <h2 className="text-navy text-xl font-extrabold mb-2">Getting your team started</h2>
                <p className="text-gray-700 text-[15px] leading-relaxed mb-6">
                  First, send us your roster. Once that is done you will be ready to continue.
                </p>
                <button
                  onClick={() => { setWizardIndex(workflowFirstIndex === -1 ? firstIncomplete(coach) : workflowFirstIndex); setShowIndexInfo(false); setError(''); }}
                  className="rounded-xl bg-red px-6 py-2.5 font-bold text-white transition-colors hover:bg-red-dark"
                >
                  Start &rarr;
                </button>
              </div>
            ) : (
              <div>
                {isAdmin && (
                  <div className="-mt-2 mb-2 text-right">
                    <button type="button" onClick={() => setShowAdminEmail(!showAdminEmail)} className="text-xs font-semibold text-amber-700 underline hover:text-amber-900">
                      {showAdminEmail ? 'Hide email to coach' : 'Admin: email this page to coach'}
                    </button>
                  </div>
                )}
                {step.key !== 'roster' && <h2 className="text-navy text-xl font-extrabold mb-4">{step.title}</h2>}

                {false && stepDone && ( // banner removed everywhere (Neil, 2026-12-02)
                  <div className={`${stepSkipped ? 'bg-amber-50 border-amber-200' : 'bg-green-50 border-green-200'} border rounded-lg px-4 py-3 mb-6 flex items-center justify-between gap-3 flex-wrap`}>
                    <p className={`${stepSkipped ? 'text-amber-800' : 'text-green-800'} text-sm font-bold`}>
                      {stepSkipped ? '→ You skipped this step' : '✓ You’ve completed this step'}
                    </p>
                    <span className="flex items-center gap-3">
                      {stepSkipped && (
                        <button onClick={() => setStep(step.key, true)} className="text-xs text-amber-800 hover:text-amber-950 font-semibold underline">Mark complete instead</button>
                      )}
                      <button onClick={() => setStep(step.key, false)} className={`text-xs font-semibold ${stepSkipped ? 'text-amber-700/70 hover:text-amber-900' : 'text-green-700/70 hover:text-green-900'}`}>Undo</button>
                    </span>
                  </div>
                )}

                {/* Full step instructions */}
                <div ref={contentRef}>
                {step.key === 'account' && !stepDone && (
                  <PortalSignup defaults={{ name: coach?.name || '', email: coach?.email || '', teamName: coach?.teamName || '' }} />
                )}
                {/* The roster step IS the roster form. It used to describe the
                    form and link out to it, which meant leaving the portal --
                    and the rail with it -- for the one step everything else
                    waits on. Same form as /send-roster, which stays for the
                    emails and the teams page; only the chrome differs. */}
                {step.key === 'roster' ? (
                  <div className="mb-6">
                    {/* onDone records that the request went in -- it does not
                        tick the step. Submitting this asks us for the template;
                        it does not send us a roster, and marking the step done
                        here would mark done the one thing that had not happened
                        yet. Next still asks. What it buys is the gate below:
                        until one of the two options is picked and sent, there
                        is nothing for the confirm popup to be about. */}
                    {/* By the time a coach is here they have usually sent the roster already, so the step is a
                        question first. Yes confirms it; No brings up the page to request the template. */}
                    {stepDone ? (
                      <p className="text-gray-700 leading-relaxed">You told us your roster has been sent. Thank you.</p>
                    ) : rosterSentAnswer === 'no' ? (
                      <SendRosterForm
                        embedded
                        defaults={{ name: coach.name || '', email: coach.email || '', teamName: coach.teamName || '' }}
                        onDone={() => setRosterRequested(true)}
                      />
                    ) : (
                      <div>
                        <p className="text-navy text-lg font-extrabold mb-1">Have you sent us your roster?</p>
                        <p className="text-gray-600 text-sm mb-4">Pick the one that fits.</p>
                        {/* Same look as the rows on the hub: a pale icon tile, a bold title, a line under it, and a red button. */}
                        {[
                          { icon: '\u2705', title: 'Yes, I sent it', sub: 'Just confirm and we will take it from here.', cta: saving ? 'Saving\u2026' : 'Confirm', run: () => setStep('roster', true, true, undefined, true, 'Confirmed they have sent their roster') },
                          { icon: '\uD83D\uDCCB', title: 'No, not yet', sub: 'We will show you how to send it.', cta: 'Show me', run: () => setRosterSentAnswer('no') },
                        ].map(row => (
                          <button
                            key={row.title}
                            type="button"
                            onClick={row.run}
                            disabled={saving}
                            className="w-full flex items-center gap-3 bg-white border-2 border-blue-200 hover:border-navy rounded-xl px-4 py-3 mb-2.5 text-left transition-colors disabled:opacity-60"
                          >
                            <span className="flex-shrink-0 w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center text-xl" aria-hidden="true">{row.icon}</span>
                            <span className="flex-1 min-w-0">
                              <span className="block text-navy font-bold leading-tight">{row.title}</span>
                              <span className="block text-gray-500 text-sm leading-snug mt-0.5">{row.sub}</span>
                            </span>
                            <span className="flex-shrink-0 bg-red text-white text-sm font-bold rounded-lg px-4 py-1.5">{row.cta}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : isSectionStepper && stepSections ? (
                  <div className="mb-6">
                    {[rosterSection].map(si => {
                      const sec = stepSections[si];
                      return (
                        <div key={si}>
                          {/* Heading and overview sit on the page, not inside
                              the tinted box — same shape as every other step,
                              where the box holds the list and only the list. */}
                          {/* Same treatment as "The Rate" and the other step
                              eyebrows: red, uppercase, 13px, extrabold. */}
                          {sec.heading && (
                            <h3 className="text-[13px] font-extrabold uppercase tracking-wide text-red mb-2.5">{sec.heading.replace('&amp;', '&')}</h3>
                          )}
                          {sec.overview && (
                            <p className="text-gray-700 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: sec.overview }} />
                          )}
                          {(sec.lead || !!sec.items.length) && (
                          <div className="bg-blue-50 border border-blue-100 rounded-xl px-5 py-5 mb-4">
                          {sec.boxTitle && (
                            <p className="font-semibold text-navy mb-3">{sec.boxTitle}</p>
                          )}
                          {/* The lead is line 1 of the same list, not a badge
                              with bullets hanging off it — every line on the
                              screen counts 1, 2, 3, and reads the same weight
                              as the ones after it. */}
                          <ol className="space-y-3">
                            {(sec.lead ? [sec.lead, ...sec.items] : sec.items).map((it, ii) => (
                              <li key={ii} className="flex items-start gap-3">
                                <span className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-full bg-navy text-white font-bold text-sm">{ii + 1}</span>
                                <span className="text-gray-700 leading-relaxed pt-1 [&_strong]:text-navy" dangerouslySetInnerHTML={{ __html: it }} />
                              </li>
                            ))}
                          </ol>
                          {sec.note && (
                            <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 mt-3">
                              <p className="text-sm text-red font-semibold" dangerouslySetInnerHTML={{ __html: sec.note }} />
                            </div>
                          )}
                          </div>
                          )}
                          {sec.after && (
                            <div className="text-gray-700 leading-relaxed mb-4 [&_strong]:text-navy" dangerouslySetInnerHTML={{ __html: sec.after }} />
                          )}
                          {!!sec.recap?.length && (
                            <ol className="space-y-2 mb-4">
                              {sec.recap.map((r, ri) => {
                                const on = checkedItems.includes(r);
                                return (
                                  <li key={ri}>
                                    <label className={`flex items-start gap-3 border-2 rounded-xl px-4 py-3 cursor-pointer transition-colors ${on ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                                      <input
                                        type="radio"
                                        name={`recap-${si}-${ri}`}
                                        checked={on}
                                        onChange={() => setCheckedItems(prev => prev.includes(r) ? prev : [...prev, r])}
                                        className="accent-green-600 w-4 h-4 mt-0.5"
                                      />
                                      {!sec.recapPlain && (
                                        <span className="flex-shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-navy text-white font-bold text-xs">{ri + 1}</span>
                                      )}
                                      <span className="text-navy text-sm font-bold leading-relaxed" dangerouslySetInnerHTML={{ __html: r }} />
                                    </label>
                                  </li>
                                );
                              })}
                            </ol>
                          )}
                        </div>
                      );
                    })}
                    <p className="text-center text-xs text-gray-500 font-semibold">Step {rosterSection + 1} of {stepSections.length}</p>
                  </div>
                ) : step.key === 'account' ? null /* the sign-up form above replaces the how-to steps */ : stepData ? (
                  <CoachStepContent step={stepData} hideCta />
                ) : step.faqIndex != null ? (
                  <div
                    className="mb-6 space-y-3 text-gray-700 leading-relaxed text-base [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_li]:marker:text-red [&_strong]:text-navy [&_strong]:font-semibold"
                    dangerouslySetInnerHTML={{ __html: ONBOARDING_FAQ[step.faqIndex]?.answer || '' }}
                  />
                ) : null}

                {/* Every Action Plan page has a way to ask (Neil, 2026-12-02). It
                    opens the site's Help Line with the coach's name, email and
                    the page they are on filled in; the answer comes back there
                    and by email. */}
                {step.section === 'Action Plan' && coach && step.key === ACTION_PLAN_KEYS[ACTION_PLAN_KEYS.length - 1] && ACTION_PLAN_KEYS.every(k => !!coach.checklist[k]) && !showAllItems && (
                  <div className="mb-6 rounded-2xl border-2 border-green-500 bg-green-50 px-6 py-8 text-center">
                    <div className="text-5xl mb-3">&#127881;</div>
                    <h3 className="text-2xl font-extrabold text-navy mb-2">Congratulations!</h3>
                    <p className="text-navy/80 font-semibold mb-5">You&rsquo;ve completed your Coach&rsquo;s Action Plan.</p>
                    <div className="mx-auto max-w-md rounded-xl bg-white px-5 py-4 text-left">
                      <p className="text-sm font-bold uppercase tracking-wide text-navy/60 mb-2">Your weekly routine</p>
                      <ul className="list-disc pl-5 space-y-1 text-navy font-semibold">
                        <li>Assign homework (recurs automatically).</li>
                        <li>Always have a competition or challenge running.</li>
                        <li>Check Homework Reports once a week.</li>
                        <li>Follow up with a reminder or a shout-out.</li>
                      </ul>
                    </div>
                    <a href="/coach-action-plan.pdf" download className="mt-5 inline-flex items-center gap-2 rounded-xl bg-red px-6 py-3 font-bold text-white hover:bg-red-dark">&#11015; Download your Action Plan (PDF)</a>
                    <p className="mt-5 text-sm text-gray-600">We appreciate you, and we&rsquo;re here if you have any questions.</p>
                    <button type="button" onClick={() => setShowAllItems(true)} className="mt-3 text-sm font-semibold text-navy underline hover:text-red">Review your answers</button>
                  </div>
                )}
                {step.section === 'Action Plan' && coach && step.key === ACTION_PLAN_KEYS[ACTION_PLAN_KEYS.length - 1] && ACTION_PLAN_KEYS.every(k => !!coach.checklist[k]) && !showAllItems ? null : step.section === 'Action Plan' && (ACTION_PLAN_ITEMS[step.key]?.length || 0) > 1 && coach && (
                  <div className="mb-2 flex items-center justify-between text-sm font-bold text-navy/70">
                    <span>{showAllItems ? `All ${ACTION_PLAN_ITEMS[step.key].length} questions` : `Question ${itemScreen + 1} of ${ACTION_PLAN_ITEMS[step.key].length}`}</span>
                    <button type="button" onClick={() => setShowAllItems(!showAllItems)} className="text-navy underline hover:text-red">{showAllItems ? 'One at a time' : 'See all'}</button>
                  </div>
                )}
                {step.section === 'Action Plan' && coach && step.key === ACTION_PLAN_KEYS[ACTION_PLAN_KEYS.length - 1] && ACTION_PLAN_KEYS.every(k => !!coach.checklist[k]) && !showAllItems ? null : step.section === 'Action Plan' && !!ACTION_PLAN_ITEMS[step.key]?.length && coach && (
                  <ol className="mb-6 space-y-3">
                    {ACTION_PLAN_ITEMS[step.key].map((it, n) => {
                      if (Math.floor(n / (showAllItems ? 99 : perScreen(step.key))) !== itemScreen) return null;
                      const v = coach.checklist[itemKey(step.key, n)];
                      return (
                        <li key={n} className={`rounded-xl border-2 px-4 py-3 ${v === true ? 'border-green-500 bg-green-50' : v === 'skipped' ? 'border-amber-300 bg-amber-50' : 'border-blue-200 bg-white'}`}>
                          <div className="flex items-start gap-3">
                            <span className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 text-navy font-extrabold text-sm">{n + 1}</span>
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-navy leading-snug" dangerouslySetInnerHTML={{ __html: it.title }} />
                              {it.line && <p className="text-sm text-gray-600 leading-relaxed mt-0.5 [&_strong]:text-navy" dangerouslySetInnerHTML={{ __html: it.line }} />}
                              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                                {v ? (
                                  <>
                                    <span className={`text-sm font-bold ${v === true ? 'text-green-700' : 'text-amber-700'}`}>{ACTION_PLAN_LABELS[step.key] ? (v === true ? ACTION_PLAN_LABELS[step.key].yes : ACTION_PLAN_LABELS[step.key].no) : v === true ? '\u2713 Done' : 'Skipped'}</span>
                                    <button type="button" onClick={() => setItem(step.key, n, false)} disabled={saving} className="text-xs font-semibold text-gray-500 underline hover:text-red disabled:opacity-40">Undo</button>
                                  </>
                                ) : (
                                  <>
                                    <button type="button" onClick={() => setItem(step.key, n, true)} disabled={saving} className="rounded-lg bg-red px-4 py-1.5 text-sm font-bold text-white hover:bg-red-dark disabled:opacity-40">{ACTION_PLAN_LABELS[step.key]?.yes || '\u2713 Done'}</button>
                                    <button type="button" onClick={() => { setItem(step.key, n, 'skipped'); if (ACTION_PLAN_LABELS[step.key]?.helpOnNo) window.dispatchEvent(new CustomEvent('ast:helpline', { detail: { name: coach?.name, email: coach?.email, draft: `I need help with "${step.title}: ${it.title.replace(/&rsquo;/g, '\u2019')}": ` } })); }} disabled={saving} className="rounded-lg border-2 border-gray-300 px-4 py-1 text-sm font-bold text-navy hover:bg-gray-50 disabled:opacity-40">{ACTION_PLAN_LABELS[step.key]?.no || 'Skip'}</button>
                                    <button type="button" onClick={() => window.dispatchEvent(new CustomEvent('ast:helpline', { detail: { name: coach?.name, email: coach?.email, draft: `Question about "${step.title}: ${it.title.replace(/&rsquo;/g, '\u2019')}": ` } }))} className="rounded-lg border-2 border-gray-300 px-4 py-1 text-sm font-bold text-navy hover:bg-gray-50">&#128172; Ask a question</button>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                )}
                {step.section === 'Action Plan' && (
                  <div className="mb-6">
                    {!ACTION_PLAN_ITEMS[step.key]?.length && (
                    <button
                      type="button"
                      onClick={() => window.dispatchEvent(new CustomEvent('ast:helpline', { detail: { name: coach?.name, email: coach?.email, draft: `Question about "${step.title}": ` } }))}
                      className="mr-3 inline-flex items-center gap-2 rounded-xl border-2 border-navy px-4 py-2.5 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-white"
                    >
                      &#128172; Ask a question
                    </button>
                    )}
                  </div>
                )}
                {step.checks && (
                  <div className="mb-6">
                    <p className="text-navy font-semibold text-base leading-relaxed mb-4">{step.checks.prompt}</p>
                    {stepDone ? (
                      <p className="text-green-700 font-semibold text-sm">✓ Thanks — we have this recorded.</p>
                    ) : (
                      <div className="flex flex-col gap-2">
                        {step.checks.items.map(item => {
                          const on = checkedItems.includes(item);
                          return (
                            <label
                              key={item}
                              className={`flex items-center gap-3 border-2 rounded-xl px-4 py-3 cursor-pointer transition-colors ${on ? 'border-red bg-red-50' : 'border-gray-200 hover:bg-gray-50'}`}
                            >
                              <input
                                type="checkbox"
                                checked={on}
                                onChange={() => setCheckedItems(prev => on ? prev.filter(i => i !== item) : [...prev, item])}
                                className="accent-red-600 w-4 h-4"
                              />
                              <span className="text-sm font-bold text-navy">{item}</span>
                            </label>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
                {/* A radio, not a checkbox: this is an acknowledgement, and a
                    box you can untick invites the reading that it is optional.
                    On a step walked in sections it waits for the last one —
                    asking someone to confirm they understand on screen 1 of 3
                    is asking before they have been told. */}
                {step.ack && !stepDone && (!isSectionStepper || rosterSection === rosterLast) && (
                  <div className="mb-6">
                    <label className={`flex items-start gap-3 border-2 rounded-xl px-4 py-3 cursor-pointer transition-colors ${ackChecked ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                      <input
                        type="radio"
                        name="stepAck"
                        checked={ackChecked}
                        onChange={() => setAckChecked(true)}
                        className="accent-green-600 w-4 h-4 mt-0.5"
                      />
                      <span className="text-sm font-bold text-navy">{step.ack.label}</span>
                    </label>
                  </div>
                )}
                {/* The survey runs here rather than in a new tab.
                  *
                  * It was a red button to /my-coaching-plan, which is a step a
                  * coach leaves the portal to do and does not always come back
                  * from -- and the portal could then only ask them whether
                  * they had. Embedded, finishing it is something the portal
                  * sees, so Next waits on it instead of on a radio button
                  * that asked whether they had. Their name, team and email are
                  * already known and are filled in for them. */}
                {step.key === 'survey' && !stepDone && (
                  <div className="mb-6">
                    <EngagementPredictor
                      embedded
                      prefill={{ coachName: coach?.name, teamName: coach?.teamName, email: coach?.email }}
                      // "Get My Commitment Report" is this page's Next: it
                      // sends the survey, ticks the step and moves on. A
                      // second button underneath saying Next would be asking
                      // them to confirm the thing they just did.
                      onComplete={() => setStep('survey', true, true, undefined, true, 'completed the engagement survey')}
                    />
                  </div>
                )}
                {step.quiz && (
                  <div className="mb-6">
                    {!!step.quiz.prompt && <p className="text-navy font-semibold text-base leading-relaxed mb-4">{step.quiz.prompt}</p>}
                    {stepDone ? (
                      <p className="text-green-700 font-semibold text-sm">✓ Thanks — your answer has been recorded.</p>
                    ) : (
                      <div className="flex flex-col gap-2">
                        {step.quiz.options.map(opt => (
                          <label
                            key={opt}
                            className={`flex items-center gap-3 border-2 rounded-xl px-4 py-3 cursor-pointer transition-colors ${quizAnswer === opt ? 'border-red bg-red-50' : 'border-gray-200 hover:bg-gray-50'}`}
                          >
                            <input
                              type="radio"
                              name="quizAnswer"
                              checked={quizAnswer === opt}
                              onChange={() => setQuizAnswer(opt)}
                              className="accent-red-600 w-4 h-4"
                            />
                            <span className="text-sm font-bold text-navy">{opt}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {step.key === 'onboarding_begins' && (
                  <div className="mb-6 flex flex-col gap-2">
                    {STEPS.filter(inBeginsList).map(s2 => {
                      const on = checkedItems.includes(s2.title);
                      return (
                        <label
                          key={s2.key}
                          className={`flex items-start gap-3 border-2 rounded-xl px-4 py-3 cursor-pointer transition-colors ${on ? 'border-red bg-red-50' : 'border-gray-200 hover:bg-gray-50'}`}
                        >
                          <input
                            type="checkbox"
                            checked={on}
                            onChange={() => setCheckedItems(prev => on ? prev.filter(i => i !== s2.title) : [...prev, s2.title])}
                            className="accent-red-600 w-4 h-4 mt-0.5"
                            disabled={stepDone}
                          />
                          <span className="text-sm font-bold text-navy">{s2.title}</span>
                        </label>
                      );
                    })}
                  </div>
                )}

                {step.note && (
                  <p className="text-navy text-sm bg-blue-50 border border-blue-200 rounded-lg px-4 py-3 mb-4">{step.note}</p>
                )}
                </div>

                {step.needsTeamName && !stepDone && (
                  <input
                    className={`${inputClass} mb-4`}
                    placeholder="Your team name in the app"
                    value={teamNameInput}
                    onChange={e => setTeamNameInput(e.target.value)}
                  />
                )}

                {error && <p className="text-red text-sm font-semibold mb-4">{error}</p>}

                {isAdmin && showAdminEmail && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-4 mb-4">
                    <input
                      type="email"
                      value={extraEmail}
                      onChange={e => setExtraEmail(e.target.value)}
                      placeholder="Also send to (optional email)"
                      className="w-full border border-amber-200 rounded-lg px-3 py-2 text-sm text-navy placeholder:text-gray-400 mb-3 focus:outline-none focus:ring-2 focus:ring-amber-300"
                    />
                    <button
                      onClick={emailPage}
                      disabled={saving}
                      className="w-full bg-navy hover:bg-navy-light text-white font-bold py-2.5 px-6 rounded-xl transition-colors disabled:opacity-60"
                    >
                      {saving ? 'Sending…' : '📧 Email This Page to Coach'}
                    </button>
                    {pageSent && <p className="text-green-700 font-semibold text-sm mt-2 text-center">✓ Sent to {coach.email}</p>}
                  </div>
                )}

                {/* Wizard navigation.
                    Not on the roster step: that step is a form with its own
                    submit, and Back / Skip / Next either walk away from a
                    half-filled form or offer a second way to leave it. */}
                {/* The send is its own button rather than a side effect of
                    Next. Pressing Next to make an email happen is not a thing
                    anyone expects, and a coach who wants a second copy had no
                    way to ask for one. */}
                {step.key === 'intro_email' && (
                  <div className="flex flex-col items-center gap-2 mt-6">
                    <button
                      onClick={sendParentTemplate}
                      disabled={parentSending}
                      className="w-full sm:w-auto bg-navy hover:bg-navy-dark text-white font-bold py-2.5 px-8 rounded-xl transition-colors disabled:opacity-40"
                    >
                      {parentSending ? 'Sending…' : parentSent ? 'Send them again' : 'Send me the letters'}
                    </button>
                    {parentSent && (
                      <p className="text-sm font-bold text-green-600">
                        Sent &mdash; English and Spanish Word files are in your inbox.
                      </p>
                    )}
                  </div>
                )}
                {step.key === 'roster' && (
                  <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mt-6">
                    <button
                      onClick={() => { setShowIndexInfo(true); setError(''); }}
                      className="w-full sm:w-auto bg-white border-2 border-navy text-navy hover:bg-gray-50 font-bold py-2.5 px-8 rounded-xl transition-colors"
                    >
                      &larr; Back
                    </button>
                    {/* No Skip. Every other page can be one that does not apply
                        to you; this one cannot, because nothing downstream can
                        happen without it. */}
                    <button
                      onClick={() => { if (stepDone) { setWizardIndex(wizardIndex + 1); setError(''); return; } setRosterClaim(''); setRosterConfirm(true); setError(''); }}
                      disabled={!stepDone && !rosterRequested}
                      title={stepDone || rosterRequested ? undefined : 'Answer the question above first'}
                      className="w-full sm:w-auto bg-red hover:bg-red-dark text-white font-bold py-2.5 px-8 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      Next &rarr;
                    </button>
                  </div>
                )}
                <div className={`${step.key === 'roster' || (step.key === 'survey' && !stepDone) ? 'hidden' : 'flex'} flex-col sm:flex-row justify-center items-center gap-3 mt-6`}>
                  <button
                    // Inside the Coach's Action Plan, Back stops at its first question (Neil, 2026-12-02).
                    disabled={step.section === 'Action Plan' && STEPS[wizardIndex - 1]?.section !== 'Action Plan' && (showAllItems || itemScreen === 0)}
                    onClick={() => {
                      if (isSectionStepper && rosterSection > 0) { setRosterSection(rosterSection - 1); }
                      else if (step.section === 'Action Plan' && !showAllItems && itemScreen > 0) { setItemScreen(itemScreen - 1); }
                      else if (step.section === 'Action Plan' && STEPS[wizardIndex - 1]?.section !== 'Action Plan') { /* first step of the plan: nowhere further back */ }
                      else if (wizardIndex === 0) { setShowIndexInfo(true); }
                      else { setWizardIndex(wizardIndex - 1); }
                      setError('');
                    }}
                    className="w-full sm:w-auto bg-white border-2 border-navy text-navy hover:bg-gray-50 font-bold py-2.5 px-8 rounded-xl transition-colors disabled:opacity-40"
                  >
                    ← Back
                  </button>
                  {stepData && stepData.ctaHref && step.key !== 'survey' && (
                    <a
                      href={stepData!.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto bg-red hover:bg-red-dark text-white font-bold py-2.5 px-6 rounded-xl transition-colors text-center"
                    >
                      {stepData!.ctaLabel}
                    </a>
                  )}
                  {step.final ? (
                    stepDone ? (
                      <button disabled className="w-full sm:w-auto bg-green-500 text-white font-bold py-2.5 px-8 rounded-xl cursor-default">
                        🎉 Onboarding Confirmed ✓
                      </button>
                    ) : (
                      <button
                        onClick={() => setStep(step.key, true)}
                        disabled={saving || !othersDone}
                        title={othersDone ? undefined : 'Complete every step to unlock'}
                        className="w-full sm:w-auto bg-red hover:bg-red-dark text-white font-bold py-2.5 px-8 rounded-xl transition-colors disabled:opacity-40"
                      >
                        {saving ? 'Saving…' : othersDone ? 'Confirm — Onboarding Complete ✓' : 'Complete All Steps to Confirm'}
                      </button>
                    )
                  ) : isSectionStepper && rosterSection < rosterLast ? (
                    // An in-page stepper: one section per screen, green Next
                    // between them. The step itself is not complete until the
                    // last section, where the normal red Next takes over.
                    <button
                      onClick={() => { setRosterSection(rosterSection + 1); setError(''); }}
                      // A screen with its own confirm has to be confirmed before
                      // the next one opens, or the confirm is decoration.
                      disabled={!stepDone && recapUnmet}
                      className="w-full sm:w-auto bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2.5 px-8 rounded-xl transition-colors"
                    >
                      Next →
                    </button>
                  ) : step.quiz ? (
                    // Quiz page: Next submits the selected answer (goes in the email).
                    <button
                      onClick={() => { if (stepDone) { if (wizardIndex < STEPS.length - 1) { setWizardIndex(wizardIndex + 1); setError(''); } } else { setStep(step.key, true, true, undefined, true, step.checks ? `${quizAnswer}${checkedItems.length ? ' — confirmed: ' + checkedItems.join(', ') : ''}` : step.ack ? `${quizAnswer} — acknowledged: ${step.ack.label}` : quizAnswer); } }}
                      disabled={saving || (!stepDone && (!quizAnswer || (!!step.ack && !ackChecked)))}
                      className="w-full sm:w-auto bg-red hover:bg-red-dark text-white font-bold py-2.5 px-8 rounded-xl transition-colors disabled:opacity-40"
                    >
                      {saving ? 'Saving…' : 'Next →'}
                    </button>
                  ) : step.section === 'Action Plan' && ACTION_PLAN_ITEMS[step.key]?.length ? (
                    // A page with its own to-dos is settled by them, three at a time:
                    // Next shows the next three, then the next page, each only once
                    // the ones on screen are Done or Skipped (Neil, 2026-12-02).
                    (() => {
                      const items = ACTION_PLAN_ITEMS[step.key] || [];
                      const screens = Math.ceil(items.length / (showAllItems ? 99 : perScreen(step.key)));
                      const onScreen = items.map((_, n) => n).filter(n => Math.floor(n / (showAllItems ? 99 : perScreen(step.key))) === itemScreen);
                      const ready = onScreen.every(n => !!coach?.checklist[itemKey(step.key, n)]);
                      const lastScreen = itemScreen >= screens - 1;
                      return (
                        <div className="flex w-full flex-wrap items-center justify-end gap-3">
                          {!ready && <span className="w-full sm:w-auto text-sm font-semibold text-amber-700">{ACTION_PLAN_LABELS[step.key] ? `Answer ${ACTION_PLAN_LABELS[step.key].yes} or ${ACTION_PLAN_LABELS[step.key].no} on each one to continue.` : 'Click Done or Skip on each step to continue.'}</span>}
                          {(!lastScreen || wizardIndex < STEPS.length - 1) && (
                            <button type="button" disabled={!ready} onClick={() => { if (!lastScreen) setItemScreen(itemScreen + 1); else { setWizardIndex(wizardIndex + 1); } setError(''); }} className="w-full sm:w-auto bg-red hover:bg-red-dark text-white font-bold py-2.5 px-8 rounded-xl transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-red">Next &rarr;</button>
                          )}
                        </div>
                      );
                    })()
                  ) : step.section === 'Action Plan' ? (
                    // Action Plan pages: Done or Skip (Neil, 2026-12-02). Either
                    // one saves to the coach's login and moves on; a settled page
                    // says which it was and can be undone.
                    stepState ? (
                      <div className="flex w-full flex-wrap items-center justify-end gap-3">
                        <span className={`text-sm font-bold ${stepSkipped ? 'text-amber-600' : 'text-green-700'}`}>{stepSkipped ? 'Skipped' : '✓ Done'}</span>
                        <button type="button" onClick={() => setStep(step.key, false)} disabled={saving} className="text-sm font-semibold text-gray-500 underline hover:text-red disabled:opacity-40">Undo</button>
                        {wizardIndex < STEPS.length - 1 && (
                          <button type="button" onClick={() => { setWizardIndex(wizardIndex + 1); setError(''); }} className="w-full sm:w-auto bg-red hover:bg-red-dark text-white font-bold py-2.5 px-8 rounded-xl transition-colors">Next →</button>
                        )}
                      </div>
                    ) : (
                      <div className="flex w-full flex-wrap items-center justify-end gap-3">
                        <button type="button" onClick={() => setStep(step.key, 'skipped', true, undefined, true)} disabled={saving} className="w-full sm:w-auto border-2 border-gray-300 text-navy font-bold py-2.5 px-8 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-40">Skip</button>
                        <button type="button" onClick={() => setStep(step.key, true, true, undefined, true)} disabled={saving} className="w-full sm:w-auto bg-red hover:bg-red-dark text-white font-bold py-2.5 px-8 rounded-xl transition-colors disabled:opacity-40">{saving ? 'Saving…' : '✓ Done'}</button>
                      </div>
                    )
                  ) : step.bonus ? (
                    // Bonus reference pages: plain Next to browse, no completion popup.
                    wizardIndex < STEPS.length - 1 ? (
                      <button
                        onClick={() => { setWizardIndex(wizardIndex + 1); setError(''); }}
                        className="w-full sm:w-auto bg-red hover:bg-red-dark text-white font-bold py-2.5 px-8 rounded-xl transition-colors"
                      >
                        Next →
                      </button>
                    ) : null
                  ) : beginsItems.length ? (
                    <button
                      onClick={() => { if (stepDone) { if (wizardIndex < STEPS.length - 1) { setWizardIndex(wizardIndex + 1); setError(''); } } else { setStep(step.key, true, true, undefined, true, `confirmed: ${checkedItems.join(', ')}`); } }}
                      disabled={saving || (!stepDone && beginsUnmet)}
                      className="w-full sm:w-auto bg-red hover:bg-red-dark text-white font-bold py-2.5 px-8 rounded-xl transition-colors disabled:opacity-40"
                    >
                      {saving ? 'Saving…' : 'Next →'}
                    </button>
                  ) : (
                    // Next marks the step done and moves on, with two gates:
                    // an acknowledgement where the step carries one, and the
                    // parent letters, which have to have actually been sent.
                    //
                    // This used to open a confirm dialog with the same two
                    // choices on every page. A modal that asks the identical
                    // question each time stops being read, and pages that need
                    // an actual answer carry their own radio buttons inline —
                    // where the question can be about that page.
                    //
                    // Still notifies, exactly as confirming in the dialog did,
                    // so Megan's view of who has done what is unchanged.
                    <button
                      onClick={async () => {
                        if (stepDone) { if (wizardIndex < STEPS.length - 1) { setWizardIndex(wizardIndex + 1); setError(''); } return; }
                        setStep(step.key, true, true, undefined, true, step.key === 'intro_email' ? 'sent the parent welcome template' : step.ack ? `acknowledged: ${step.ack.label}` : undefined);
                      }}
                      title={!stepDone && step.key === 'intro_email' && !parentSent ? 'Send yourself the letters first' : undefined}
                      disabled={saving || (!stepDone && ((!!step.ack && !ackChecked) || recapUnmet || (step.key === 'intro_email' && !parentSent)))}
                      className="w-full sm:w-auto bg-red hover:bg-red-dark text-white font-bold py-2.5 px-8 rounded-xl transition-colors disabled:opacity-40"
                    >
                      {saving ? 'Saving…' : 'Next →'}
                    </button>
                  )}
                </div>
                <p className="text-center text-xs font-bold text-gray-400 mt-4">{wizardIndex + 1}</p>
              </div>
            )}
          </div>
        </div>

        </div>
      </div>

      {/* What finishing the roster step actually means.
          Two claims, because there are two ways through this step and only the
          coach knows which they took. Neither is ticked for them. */}
      {rosterConfirm && coach && (
        <div
          onClick={() => !saving && setRosterConfirm(false)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
        >
          <div onClick={e => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="px-6 pt-6 pb-2">
              <h2 className="text-navy text-lg font-extrabold mb-1">Before you move on</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">Which of these have you done?</p>
              {[
                'I have emailed my roster to Megan',
                'I have told you roughly how many players',
              ].map(opt => (
                <label
                  key={opt}
                  className={`flex items-center gap-3 border-2 rounded-xl px-4 py-3 mb-2 cursor-pointer transition-colors ${rosterClaim === opt ? 'border-red bg-red-50' : 'border-gray-200 hover:bg-gray-50'}`}
                >
                  <input
                    type="radio"
                    name="rosterClaim"
                    checked={rosterClaim === opt}
                    onChange={() => setRosterClaim(opt)}
                    className="w-4 h-4 accent-red"
                  />
                  <span className="text-sm font-semibold text-navy">{opt}</span>
                </label>
              ))}
              <label className="block mt-4">
                <span className="text-sm font-semibold text-navy">How many players? *</span>
                <input
                  type="number"
                  min={1}
                  value={rosterPlayers}
                  onChange={e => setRosterPlayers(e.target.value)}
                  placeholder="e.g. 18"
                  className="mt-1.5 w-full border-2 border-gray-200 rounded-xl px-4 py-2.5 text-sm font-semibold text-navy focus:border-red focus:outline-none"
                />
                <span className="block mt-1 text-xs text-gray-500">A rough number is fine. We invoice on it, so we need one.</span>
              </label>
            </div>
            <div className="flex gap-3 px-6 py-5">
              <button
                onClick={() => setRosterConfirm(false)}
                disabled={saving}
                className="flex-1 bg-white border-2 border-gray-200 text-navy font-bold py-2.5 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-60"
              >
                Not yet
              </button>
              <button
                onClick={async () => {
                  await setStep('roster', true, true, undefined, true, `${rosterClaim} — ${rosterPlayers} players`);
                  setRosterConfirm(false);
                }}
                disabled={saving || !rosterClaim || !(Number(rosterPlayers) > 0)}
                className="flex-1 bg-red hover:bg-red-dark text-white font-bold py-2.5 rounded-xl transition-colors disabled:opacity-40"
              >
                {saving ? 'Saving\u2026' : 'Confirm'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reset confirmation modal */}
      {showResetConfirm && (
        <div
          onClick={() => !saving && setShowResetConfirm(false)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
        >
          <div onClick={e => e.stopPropagation()} className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden">
            <div className="px-6 pt-6 pb-4 text-center">
              <div className="text-4xl mb-3">🔄</div>
              <h2 className="text-navy text-lg font-extrabold mb-2">Reset your progress?</h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Every step will be marked as not done and you&rsquo;ll start from the beginning. Your account stays — only the checkmarks are cleared.
              </p>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button
                onClick={() => setShowResetConfirm(false)}
                disabled={saving}
                className="flex-1 bg-white border-2 border-gray-200 text-navy font-bold py-2.5 rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                onClick={resetProgress}
                disabled={saving}
                className="flex-1 bg-red hover:bg-red-dark text-white font-bold py-2.5 rounded-xl transition-colors disabled:opacity-60"
              >
                {saving ? 'Resetting…' : 'Reset'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
