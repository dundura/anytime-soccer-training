'use client';

import DemoPortal from './DemoPortal';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

/**
 * The email sequence as one page: each group is a heading, each email a row under it, and the contacts sit on the row
 * they have reached. Contacts move down the rows, emails move up and down and can be deleted, contacts can be hidden and
 * brought back. Moving a contact marks emails as done; it never sends anything.
 */

const API = 'https://api.anytime-soccer.com';

type Email = { key: string; label: string; group: string; auto: boolean; onboarding: boolean };
type Lead = { id: number; name: string | null; email: string | null; organization: string | null; stage: string; seqHiddenAt: string | null; notes?: string | null; sent: string[] };
type LayoutRow = { emailKey: string; groupName: string | null; sortOrder: number; deleted: number };

// The group names the server uses, shown the way the lead drawer shows them, in the order the sequence runs.
const SHOWN: Record<string, string> = {
  'Before anything': 'Before demo',
  'Chasing a quiet lead': 'Chasing to book demo',
  'After Demo Follow-up': 'After Demo',
  'Getting the demo booked': 'Client Contacts Us',
  'Sending Roster Template': 'Roster template sent',
  'After the demo': 'Paid Invoice',
  'Onboarding': 'Invoice Paid - Onboarding Started',
  'Confirming with others FAQ': 'FAQ',
  'Demo Booked': 'Demo booked',
};
export const shown = (g: string) => SHOWN[g] || g;
// Two server groups that are the same stage here.
const ALIAS: Record<string, string> = { 'Confirming with others FAQ': 'FAQ' };
// The Thank you email is the Thank You After Demo stage, and the three chasers after the demo are the emails of Demo conducted - Waiting on Answer (Neil, 2026-12-01); before that they had a sub-section of their own on this page (the server still files them under After Demo Follow-up).
const KEY_GROUP: Record<string, string> = { thank_you_demo: 'Thank You After Demo', renewal_faq_access: 'FAQ: Players and slots', renewal_faq_status: 'FAQ: Players and slots', addPlayers: 'FAQ: Players and slots', upgradePlayers: 'FAQ: Players and slots', invitesSent: 'FAQ: Parents', parentWelcomeTemplate: 'FAQ: Parents', ownLogin: 'FAQ: Parents', recProgramLink: 'FAQ: Parents', seeAllTeams: 'FAQ: Teams', clubInApp: 'FAQ: Teams', pricingOptions: 'FAQ: Pricing and questions', anyQuestions: 'FAQ: Pricing and questions', account_team_check: 'Onboarding', faq_invite_players: 'Follow-up - not received roster yet', faq_pricing: 'FAQ: Pricing and questions',demo_questions_check: 'Demo conducted - Waiting on Answer', demo_tried_calling: 'Demo conducted - Waiting on Answer', demo_still_interested: 'Demo conducted - Waiting on Answer', pricing: 'Getting the demo booked', any_questions: 'Final push', your_timing: 'Final push', final_still_interested: 'Final push', tried_calling: 'Final push', which_are_you: 'Getting the demo booked', quick_demo_today: 'Getting the demo booked', demo_today: 'Chasing a quiet lead', demo_today_tomorrow: 'Chasing a quiet lead', coachReachOut: 'Not the coach', wanted_demo: 'Chasing a quiet lead', cant_make_it: 'Reschedule demo', rebook_later: 'Reschedule demo', rosterNudge: 'Follow-up - not received roster yet', rosterCall: 'Follow-up - not received roster yet', rosterResend: 'Follow-up - not received roster yet', rosterReceived: 'Invoice sent', invoiceReminder: 'Waiting on invoice payment', welcome_received_check: 'Onboarding', onboarding_check_in: 'Onboarding', onboardingComplete: 'Onboarding complete', doItTogether: 'Onboarding', waitingOnCoach: 'Onboarding', paymentReceived: 'Onboarding', first_follow_up: 'First Follow-up' };
// Names on this page that differ from the email's own title.
const LABEL: Record<string, string> = { welcome: 'Yes - Your sending your roster is the first step', book_a_demo: 'Book a demo - emailed us', rosterReceived: 'Thanks for sending your roster - invoice sent' };
const groupOf = (g: string, key?: string) => (key && KEY_GROUP[key]) || ALIAS[g] || g;
const RUN_ORDER = [
  'Manual Add', 'Getting the demo booked', 'Chasing a quiet lead', 'Demo booked', 'Reschedule demo', 'Thank You After Demo', 'Demo conducted - Waiting on Answer', 'After Demo Follow-up', 'Final push',
  'Sending Roster Template', 'Follow-up - not received roster yet', 'Invoice sent', 'Waiting on invoice payment', 'Invoice', 'After the demo', 'Onboarding', 'Onboarding complete', 'First 3 weeks', 'First Follow-up',
];
const END_ORDER = ['Renewal', 'Special offer', 'Not the coach', 'No - Closing Out'];

// Big stages that hold smaller ones as sub-steps (group names as the server has them). Anything not listed stands alone.
const PARENTS: { name: string; subs: string[] }[] = [
  { name: 'Sent Invoice', subs: ['Invoice sent', 'Waiting on invoice payment'] },
  { name: 'Yes - Send Roster', subs: ['Sending Roster Template', 'Follow-up - not received roster yet'] },
  { name: 'No demo booked', subs: ['Getting the demo booked', 'Chasing a quiet lead'] },
  { name: 'Demo Booked', subs: ['Demo booked', 'Reschedule demo'] },
  { name: 'Demo conducted - Yes Waiting on Roster', subs: ['Final push'] },
  { name: 'FAQs', subs: ['FAQ: Tried calling you', 'FAQ: Players and slots', 'FAQ: Parents', 'FAQ: Teams', 'FAQ: Pricing and questions', 'FAQ'] },
  { name: 'Other', subs: ['Sending information to decision makers', 'Sending information to parents', 'Renewal', 'Special offer', 'Not the coach'] },
];
// The big stages shown as headings in the "Where should they go?" popup, with their stages numbered under them.
const POPUP_PARENTS = ['No demo booked', 'Demo Booked', 'Demo conducted - Yes Waiting on Roster'];
// Every FAQ group sits under one FAQ heading (Neil, 2026-11-24).
const isFaq = (g: string) => g === 'FAQ' || g.startsWith('FAQ:');

// The sequences, and which one each stage belongs to. The console's left menu is built from this.
export const SEQUENCES = ['Demo & Invoicing', 'Onboarding', 'First 3 weeks', 'First Follow-up', 'Other', 'No - Closing Out'];
export const seqOf = (name: string) => (name === 'Manual Add' || name === 'No demo booked' || name === 'Demo Booked' || name === 'Thank You After Demo' || name === 'Demo conducted - Waiting on Answer' || name === 'After Demo Follow-up' || name === 'Demo conducted - Yes Waiting on Roster' || name === 'Yes - Send Roster' || name === 'Sent Invoice' ? 'Demo & Invoicing' : name === 'No - Closing Out' ? 'No - Closing Out' : name === 'First 3 weeks' ? 'First 3 weeks' : name === 'First Follow-up' ? 'First Follow-up' : (name === 'Onboarding' || name === 'Onboarding complete') ? 'Onboarding' : 'Other');
const TOP_STAGES = ['Manual Add', 'No demo booked', 'Demo Booked', 'Thank You After Demo', 'Demo conducted - Waiting on Answer', 'After Demo Follow-up', 'Demo conducted - Yes Waiting on Roster', 'Yes - Send Roster', 'Sent Invoice', 'Onboarding', 'Onboarding complete', 'First 3 weeks', 'First Follow-up', 'FAQs', 'Other', 'No - Closing Out'];
export const SEQ_TREE = SEQUENCES.map((name) => ({
  name,
  stages: TOP_STAGES.filter((st) => seqOf(st) === name).map((st) => {
    const p = PARENTS.find((x) => x.name === st);
    return { name: st, label: shown(st), big: !!p, subs: p ? p.subs.map((g) => ({ name: g, label: shown(g) })) : [] };
  }),
}));

// A finished email already draws its own 600px card. A plain one is just paragraphs, so the preview sets it in the same kind of card
// instead of leaving it loose on the page.
const previewDoc = (html: string) => {
  if (/max-width:s*600px|width="600"|<html/i.test(html)) return html;
  return '<!doctype html><html><body style="margin:0;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif">'
    + '<div style="padding:24px 12px"><div style="max-width:560px;margin:0 auto;background:#fff;border-top:5px solid #F97316;border-radius:12px;padding:28px 32px;font-size:16px;line-height:1.6;color:#334155">'
    + html + '</div></div></body></html>';
};

// Sections that sit inside another section: group name -> their title and the emails they hold.
const NESTED: Record<string, { title: string; keys: string[] }[]> = {
  'Onboarding': [{ title: 'Chasing to finish onboarding', keys: ['welcome_received_check', 'onboarding_check_in', 'doItTogether', 'account_team_check', 'waitingOnCoach'] }],
};

const MARK = ' → marked as done, not sent';
// What is written when a contact is moved: the title and the key, because some emails share a title.
const markText = (e: Email) => e.label + ' (' + e.key + ')';

// mode 'leads' is the Leads page: everyone, Not started or Started. 'sequence' is the Coach Onboarding stages.
export default function EmailSequence({ token, mode = 'sequence', sendTab = false }: { token: string | null; mode?: 'sequence' | 'leads'; sendTab?: boolean }) {
  const [emails, setEmails] = useState<Email[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [layout, setLayout] = useState<LayoutRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  // Which sequence is showing; the console's left menu picks it.
  const [sequence, setSequenceState] = useState(() => {
    try { const v = localStorage.getItem('seqSequence'); return v && SEQUENCES.includes(v) ? v : 'Demo & Invoicing'; } catch { return 'Demo & Invoicing'; }
  });
  // A refresh keeps the sequence that was open.
  const setSequence = (v: string) => {
    setSequenceState(v);
    try { localStorage.setItem('seqSequence', v); } catch { /* storage unavailable */ }
  };
  // The left menu picks a sequence, a stage or a section. It leaves the pick in sessionStorage so a page that was not open yet still gets it.
  useEffect(() => {
    const apply = () => {
      let pick: { seq?: string; stage?: string; big?: boolean; panel?: string } | null = null;
      try { pick = JSON.parse(sessionStorage.getItem('seqNav') || 'null'); sessionStorage.removeItem('seqNav'); } catch { /* storage unavailable */ }
      if (!pick) return;
      // The left menu's Hidden contacts and Deleted emails open their panels.
      if (pick.panel === 'hidden') setShowHidden(true);
      if (pick.panel === 'deleted') setShowDeleted(true);
      if (!pick.seq) return;
      setSequence(pick.seq);
      setStagePop(pick.stage || null);
    };
    apply();
    window.addEventListener('seqnav', apply);
    return () => window.removeEventListener('seqnav', apply);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // Opens a stage (a group name) in the sequence it belongs to, and tells the left menu which sequence that is.
  const jumpTo = (groupName: string) => {
    const top = PARENTS.find((x) => x.subs.includes(groupName));
    const seq = seqOf(top ? top.name : groupName);
    if (mode === 'leads') {
      try { sessionStorage.setItem('seqNav', JSON.stringify({ seq, stage: groupName })); window.dispatchEvent(new CustomEvent('seqgo')); } catch { /* storage unavailable */ }
      return;
    }
    setSequence(seq);
    setStagePop(groupName);
    try { window.dispatchEvent(new CustomEvent('seqsync', { detail: seq })); } catch { /* no window */ }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  // The Started list can be narrowed to one stage; the table follows.
  // A person's name opens every field on them (the old Leads page drawer); Move is its own button.
  const [detailId, setDetailId] = useState<number | null>(null);
  // Which stages have their table of leads showing.
  const [leadsOpen, setLeadsOpen] = useState<Record<string, boolean>>({});
  const [startedStage, setStartedStage] = useState('');
  // The Started list shows grouped under its stages, or as one flat list.
  const [startedView, setStartedView] = useState<'stage' | 'flat'>('stage');
  // By stage opens one stage at a time: opening one hides the others until it is closed (Neil, 2026-12-01).
  const [openTop, setOpenTopState] = useState<string | null>(() => { try { return localStorage.getItem('seqOpenTop') || null; } catch { return null; } });
  const setOpenTop = (k: string | null) => { setOpenTopState(k); try { if (k) localStorage.setItem('seqOpenTop', k); else localStorage.removeItem('seqOpenTop'); } catch { /* storage unavailable */ } };
  // Opening a stage opens everything in it; a section inside can still be closed on its own (Neil, 2026-12-01).
  const [closedSubs, setClosedSubs] = useState<string[]>([]);
  // Expand all opens every stage and every stage in it; clicking one heading goes back to one at a time.
  const [expandAll, setExpandAll] = useState(false);
  // "All emails" opens every email, stage by stage, to read or send (Neil, 2026-12-01).
  const [allEmails, setAllEmails] = useState(false);
  const [allEmailsQ, setAllEmailsQ] = useState('');
  const topOf = (groupName: string) => { const p = PARENTS.find((x) => x.subs.includes(groupName)); return p ? p.name : groupName; };
  const stageOfPerson = (l: Lead) => {
    const at = positionOf(l);
    if (at >= 0) { const g = groups.find((x) => x.items.some((e) => e.key === flat[at].key)); return g ? g.name : null; }
    // On the Leads page nobody is "not started": a contact not placed anywhere yet is in the first stage, trying to book the demo.
    return waitingOf(l) || (mode === 'leads' ? 'Getting the demo booked' : null);
  };
  const inSeq = (name: string) => seqOf(name) === sequence;
  const [menuAt, setMenuAt] = useState<{ right: number; top?: number; bottom?: number } | null>(null);
  // A fixed menu would float off its button on scroll, so it closes instead.
  useEffect(() => {
    if (!menu) return;
    const close = () => setMenu(null);
    window.addEventListener('scroll', close, true);
    return () => window.removeEventListener('scroll', close, true);
  }, [menu]);
  const [showHidden, setShowHidden] = useState(false);
  const [showDeleted, setShowDeleted] = useState(false);
  // Which category is showing. Only the picked one is drawn, so the page stays short.
  // Every stage is on the page and shut until it is opened.
  // The stage showing on its own in a popup.
  // An email waiting for a yes before it really goes out.
  const [pickKey, setPickKey] = useState('');
  // The "See all emails" list beside the dropdown: every email by stage, with a Send button on each.
  const [allEmailsFor, setAllEmailsFor] = useState<Lead | null>(null);
  const [emailFind, setEmailFind] = useState('');
  const [emailOpen, setEmailOpen] = useState<Record<string, boolean>>({});
  // The stage picked in the email table's dropdown on the Send an email page ('' = every stage).
  const [emailStage, setEmailStage] = useState('');
  // The Send an email page: the person picked in the list. The email comes from the dropdown above it (pickKey).
  const [sendPerson, setSendPerson] = useState<Lead | null>(null);
  // Send one email to the people in its stage: picked in a popup, then sent one by one (Neil, 2026-12-01).
  const [bulk, setBulk] = useState<{ email: Email; gName: string; chosen: number[]; done: number; sending: boolean; all: boolean; q: string; page: number } | null>(null);
  const [sendAsk, setSendAsk] = useState<{ lead: Lead; email: Email; subject: string; html: string; loading: boolean; preview?: boolean } | null>(null);
  // What is open is remembered on this device, so a refresh puts the page back as it was.
  // In the Move popup, which stage is open. undefined = the one the person is in; the rest start collapsed.
  const [popOpen, setPopOpen] = useState<string | null | undefined>(undefined);
  const [stagePop, setStagePopState] = useState<string | null>(() => {
    try { const v = localStorage.getItem('seqStagePop') || null; return mode === 'leads' && v === '__not_started' ? null : v; } catch { return null; }
  });
  const setStagePop = (v: string | null) => {
    setStagePopState(v);
    try { if (v) localStorage.setItem('seqStagePop', v); else localStorage.removeItem('seqStagePop'); } catch { /* storage unavailable */ }
  };
  const [openGroups, setOpenGroupsState] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem('seqOpenGroups') || '{}') || {}; } catch { return {}; }
  });
  const setOpenGroups = (fn: (o: Record<string, boolean>) => Record<string, boolean>) =>
    setOpenGroupsState((o) => {
      const next = fn(o);
      try { localStorage.setItem('seqOpenGroups', JSON.stringify(next)); } catch { /* storage unavailable */ }
      return next;
    });
  // Find a person: type a name and see which stage they are in.
  const [find, setFind] = useState('');
  const matchFind = (l: Lead) => { const q = find.trim().toLowerCase(); return !q || [contactName(l), l.name, l.email, l.organization].some((x) => (x || '').toLowerCase().indexOf(q) >= 0); };
  // The overview popup: every stage and the people in it.
  const [whoPop, setWhoPop] = useState(false);
  // A big stage's pill asks which of its sections to show: all of them or one.
  const [pillPop, setPillPop] = useState<string | null>(null);
  // One Stages pill holds every stage; it opens a list to pick from.
  const [stagesPop, setStagesPop] = useState(false);
  // The Clients pill asks which list: started in the sequence or not started.
  // Big stages start shut so only the stages show; the arrow opens the sections inside.
  const [bigOpen, setBigOpen] = useState<Record<string, boolean>>(() => {
    try { return JSON.parse(localStorage.getItem('seqBigOpen') || '{}') || {}; } catch { return {}; }
  });
  const toggleAllBig = () => {
    setBigOpen({});
    try { localStorage.setItem('seqBigOpen', '{}'); } catch { /* the page works without it */ }
  };
  const toggleBig = (name: string, open: boolean) => setBigOpen((o) => {
    const next = { ...o, [name]: open };
    try { localStorage.setItem('seqBigOpen', JSON.stringify(next)); } catch { /* the page works without it */ }
    return next;
  });
  // The email whose contacts are showing in the Open popup.
  const [openEmail, setOpenEmail] = useState<Email | null>(null);
  // The move popup: first pick the person, then pick where to put them.
  const [notesFor, setNotesFor] = useState<Lead | null>(null);
  // A small note symbol next to the name of a contact who has notes; it opens them in a popup.
  const noteIcon = (l: Lead) => (l.notes && l.notes.trim() ? (
    <span role="button" tabIndex={0} title="Notes" aria-label="Notes" onClick={(ev) => { ev.stopPropagation(); setNotesFor(l); }} onKeyDown={(ev) => { if (ev.key === 'Enter') { ev.stopPropagation(); setNotesFor(l); } }} className="ml-1.5 cursor-pointer text-[12px] align-middle">{'📝'}</span>
  ) : null);
  const [pop, setPop] = useState<{ lead: Lead | null; search: string; only?: boolean } | null>(null);
  // An envelope next to the name opens the Send an email page with this contact already picked. Picking an email opens
  // the preview; sending it moves them to that email's stage (Neil, 2026-12-05).
  const openSendPage = (l: Lead) => { window.location.assign(`/console?view=send-email&lead=${l.id}`); };
  const mailIcon = (l: Lead) => (l.email ? (
    <span role="button" tabIndex={0} title="Send an email" aria-label="Send an email" onClick={(ev) => { ev.stopPropagation(); openSendPage(l); }} onKeyDown={(ev) => { if (ev.key === 'Enter') { ev.stopPropagation(); openSendPage(l); } }} className="ml-1.5 cursor-pointer text-[12px] align-middle">{'✉️'}</span>
  ) : null);

  const headers = useCallback(
    () => ({
      'Content-Type': 'application/json',
      Authorization: token || '',
      'X-Admin-Token': (typeof window !== 'undefined' && localStorage.getItem('astPortalAdminToken')) || '',
    }),
    [token]
  );
  const flash = (m: string) => { setNote(m); setTimeout(() => setNote(''), 4000); };

  const load = useCallback(async () => {
    setError('');
    try {
      const res = await fetch(`${API}/demo-portal/sequence-board`, { headers: headers() });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || 'Could not load the sequence.');
      setEmails(((d.emails || []) as Email[]).map((e) => (LABEL[e.key] ? { ...e, label: LABEL[e.key] } : e)));
      setLeads(d.leads || []);
      // Opened from a lead's envelope: that lead comes already picked.
      if (sendTab) {
        const want = Number(new URLSearchParams(window.location.search).get('lead'));
        const hit = want ? ((d.leads || []) as Lead[]).find((x) => x.id === want) : null;
        if (hit) setSendPerson(hit);
      }
      setLayout(d.layout || []);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load the sequence.');
    } finally {
      setLoading(false);
    }
  }, [headers, sendTab]);
  useEffect(() => { load(); }, [load]);

  // Groups in order, each with its emails in order, with Neil's saved layout laid over the default.
  const { groups, deleted } = useMemo(() => {
    const saved = new Map(layout.map((r) => [r.emailKey, r]));
    const gone: Email[] = [];
    const byGroup = new Map<string, Email[]>();
    emails.forEach((e) => {
      const s = saved.get(e.key);
      if (s && s.deleted) { gone.push(e); return; }
      const g = groupOf((s && s.groupName) || e.group, e.key);
      byGroup.set(g, [...(byGroup.get(g) || []), e]);
    });
    byGroup.forEach((list, g) => {
      const def = list.map((e) => e.key);
      list.sort((a, b) => {
        const sa = saved.get(a.key);
        const sb = saved.get(b.key);
        if (sa && sb) return sa.sortOrder - sb.sortOrder;
        return def.indexOf(a.key) - def.indexOf(b.key);
      });
      // Payment received opens Invoice Paid - Onboarding Started.
      if (g === 'Onboarding' && !saved.has('paymentReceived')) list.sort((x, y) => Number(y.key === 'paymentReceived') - Number(x.key === 'paymentReceived'));
      // We don't see your account or team yet sits right after Would it help if we did it together?
      if (g === 'Onboarding' && !saved.has('account_team_check')) {
        const at = list.findIndex((x) => x.key === 'account_team_check');
        if (at >= 0) { const [m] = list.splice(at, 1); const after = list.findIndex((x) => x.key === 'doItTogether'); list.splice(after >= 0 ? after + 1 : list.length, 0, m); }
      }
      // The roster resend is number 2 in the roster follow-up.
      if (g === 'Follow-up - not received roster yet' && !saved.has('rosterResend')) {
        const at = list.findIndex((x) => x.key === 'rosterResend');
        if (at >= 0) { const [m] = list.splice(at, 1); list.splice(Math.min(1, list.length), 0, m); }
      }
      // Did you want a quick demo? opens Chasing to book demo.
      if (g === 'Chasing a quiet lead' && !saved.has('wanted_demo')) list.sort((x, y) => Number(y.key === 'wanted_demo') - Number(x.key === 'wanted_demo'));
      // I tried calling you opens Final push.
      if (g === 'Final push' && !saved.has('tried_calling')) list.sort((x, y) => Number(y.key === 'tried_calling') - Number(x.key === 'tried_calling'));
      // Today or tomorrow is number 4 in Before demo.
      if (g === 'Before anything' && !saved.has('demo_today_tomorrow')) {
        const at = list.findIndex((x) => x.key === 'demo_today_tomorrow');
        if (at >= 0) { const [m] = list.splice(at, 1); list.splice(Math.min(3, list.length), 0, m); }
      }
      // Pricing details (auto) is next to last in Client Contacts Us, and Demo, or info for your child? closes it.
      if (g === 'Getting the demo booked' && !saved.has('pricing')) list.sort((x, y) => Number(x.key === 'pricing') - Number(y.key === 'pricing'));
      if (g === 'Getting the demo booked' && !saved.has('which_are_you')) list.sort((x, y) => Number(x.key === 'which_are_you') - Number(y.key === 'which_are_you'));
      // I tried to give you a call closes Chasing to book demo.
      if (g === 'Chasing a quiet lead' && !saved.has('tried_to_call')) list.sort((x, y) => Number(x.key === 'tried_to_call') - Number(y.key === 'tried_to_call'));
      if (g === 'Getting the demo booked' && !saved.has('still_interested_demo')) list.sort((x, y) => Number(x.key === 'still_interested_demo') - Number(y.key === 'still_interested_demo'));
      // Do you have time for a quick demo today? is the very last one.
      if (g === 'Getting the demo booked' && !saved.has('quick_demo_today')) list.sort((x, y) => Number(x.key === 'quick_demo_today') - Number(y.key === 'quick_demo_today'));
      if (g === 'Sending Roster Template') list.sort((x, y) => Number(y.key === 'afterDemo') - Number(x.key === 'afterDemo'));
    });
    // Manual Add sits above No demo booked: contacts Neil adds by hand. No emails, but it always shows (Neil, 2026-12-05).
    if (!byGroup.has('Manual Add')) byGroup.set('Manual Add', []);
    // First Follow-up has no emails yet, but it still shows so one can be moved into it.
    if (!byGroup.has('First Follow-up')) byGroup.set('First Follow-up', []);
    // Stage 3, Demo conducted - Waiting on Answer, a stage of its own: no emails yet, but people can be placed in it (Neil, 2026-12-01).
    if (!byGroup.has('Demo conducted - Waiting on Answer')) byGroup.set('Demo conducted - Waiting on Answer', []);
    // Thank You After Demo sits between Demo booked and Waiting on Answer, and shows even when empty (Neil, 2026-12-01).
    if (!byGroup.has('Thank You After Demo')) byGroup.set('Thank You After Demo', []);
    const names = Array.from(byGroup.keys());
    const known = RUN_ORDER.filter((n) => names.includes(n));
    const end = END_ORDER.filter((n) => names.includes(n));
    const middle = names.filter((n) => !RUN_ORDER.includes(n) && !END_ORDER.includes(n));
    // A group with nothing in it still shows, so an email can be moved into it.
    const order = [...known, ...middle, ...end];
    return { groups: order.map((name) => ({ name, items: byGroup.get(name) || [] })), deleted: gone };
  }, [emails, layout]);

  const flat = useMemo(() => groups.flatMap((g) => g.items), [groups]);

  // Only what was marked on this page counts. Emails that were really sent do not place anyone in the sequence yet.
  // A marker from before the key was added matches the first email with that title, never a later one.
  const alreadySent = useCallback((e: Email, sent: string[]) => {
    if (sent.includes(markText(e) + MARK)) return true;
    const firstWithTitle = flat.findIndex((x) => x.label === e.label) === flat.indexOf(e);
    return firstWithTitle && sent.includes(e.label + MARK);
  }, [flat]);

  // Where this contact is: the email of their latest move on this page, or -1 for none yet. One place only.
  useEffect(() => { setPopOpen(undefined); }, [pop?.lead?.id]);
  const stageMark = (name: string) => 'Stage: ' + name + ' (stage)';
  const placeOf = useCallback((l: Lead) => {
    let at = -1;
    let stage = null as string | null;
    l.sent.forEach((summary) => {
      const i = flat.findIndex((e) => alreadySent(e, [summary]));
      if (i >= 0) { at = i; stage = null; return; }
      const g = groups.find((x) => summary === stageMark(x.name) + MARK);
      if (g) { at = -1; stage = g.name; }
    });
    return { at, stage };
  }, [flat, groups, alreadySent]);
  const positionOf = useCallback((l: Lead) => placeOf(l).at, [placeOf]);
  // In a stage but not on an email yet: they wait above the first email.
  const waitingOf = useCallback((l: Lead) => placeOf(l).stage, [placeOf]);
  const inStage = (l: Lead, g: { name: string; items: Email[] }) => waitingOf(l) === g.name || g.items.some((e) => flat.indexOf(e) === positionOf(l));

  // View expands one stage on the page and hides the rest.
  const NOT_STARTED = '__not_started';
  const PEOPLE = '__people';
  // The stages in order: a big stage sits where its first sub-step was, with its sub-steps gathered under it.
  const stages = useMemo(() => {
    const out: { name: string; big: boolean; subs: typeof groups }[] = [];
    const used = new Set<string>();
    groups.forEach((g) => {
      if (used.has(g.name)) return;
      const p = PARENTS.find((x) => x.subs.includes(g.name));
      if (!p) { out.push({ name: g.name, big: false, subs: [g] }); used.add(g.name); return; }
      const subs = p.subs.map((n) => groups.find((x) => x.name === n)).filter((x): x is (typeof groups)[number] => !!x);
      subs.forEach((x) => used.add(x.name));
      out.push({ name: p.name, big: true, subs });
    });
    return out;
  }, [groups]);
  const rawFocus = stagePop === NOT_STARTED || stagePop === PEOPLE ? stagePop : (stagePop && (groups.some((g) => g.name === stagePop) || stages.some((st) => st.name === stagePop)) ? stagePop : null);
  const focus = mode === 'leads' ? (rawFocus === NOT_STARTED ? NOT_STARTED : PEOPLE) : (rawFocus === NOT_STARTED || rawFocus === PEOPLE ? null : rawFocus);
  // One stage at a time keeps the page quiet: a sequence opens on its first stage, the menu picks the others.
  useEffect(() => {
    if (mode !== 'sequence' || focus || !stages.length) return;
    const first = SEQ_TREE.find((q) => q.name === sequence)?.stages[0];
    if (first && stages.some((st) => st.name === first.name)) setStagePop(first.name);
  }, [mode, focus, stages, sequence]); // eslint-disable-line react-hooks/exhaustive-deps
  const visible = leads.filter((l) => !l.seqHiddenAt);
  const hidden = leads.filter((l) => l.seqHiddenAt);
  // The left menu shows these two counts.
  useEffect(() => {
    try { window.dispatchEvent(new CustomEvent('seqcounts', { detail: { hidden: leads.filter((l) => l.seqHiddenAt).length, deleted: deleted.length } })); } catch { /* no window */ }
  }, [leads, deleted]);
  const notStarted = visible.filter((l) => positionOf(l) < 0 && !waitingOf(l));

  const call = async (path: string, body: object, ok: string) => {
    if (busy) return false;
    setBusy(true);
    try {
      const res = await fetch(`${API}/demo-portal${path}`, { method: 'POST', headers: headers(), body: JSON.stringify(body) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || 'That did not work.');
      flash(ok);
      await load();
      return true;
    } catch (e) {
      flash(e instanceof Error ? e.message : 'That did not work.');
      return false;
    } finally {
      setBusy(false);
      setMenu(null);
    }
  };

  // Every save writes the whole layout, so the order on the page is the order that is stored.
  const saveLayout = (next: { name: string; items: Email[] }[], gone: Email[], ok: string) => {
    const items = [
      ...next.flatMap((g) => g.items.map((e, i) => ({ key: e.key, group: g.name, order: i, deleted: false }))),
      ...gone.map((e) => ({ key: e.key, group: e.group, order: 0, deleted: true })),
    ];
    return call('/sequence-layout', { items }, ok);
  };

  const moveEmail = (gName: string, idx: number, dir: -1 | 1) => {
    const next = groups.map((g) => ({ name: g.name, items: [...g.items] }));
    const g = next.find((x) => x.name === gName);
    if (!g || idx + dir < 0 || idx + dir >= g.items.length) return;
    [g.items[idx], g.items[idx + dir]] = [g.items[idx + dir], g.items[idx]];
    saveLayout(next, deleted, 'Moved');
  };

  const deleteEmail = (e: Email) => {
    const next = groups.map((g) => ({ name: g.name, items: g.items.filter((x) => x.key !== e.key) }));
    saveLayout(next, [...deleted, e], 'Deleted. It is under Deleted emails if you want it back.');
  };

  const restoreEmail = (e: Email) => {
    const next = groups.map((g) => ({ name: g.name, items: g.name === groupOf(e.group, e.key) ? [...g.items, e] : g.items }));
    saveLayout(next, deleted.filter((x) => x.key !== e.key), 'Restored');
  };

  // Moving puts the contact on that one email, up or down. Nothing is sent.
  const moveContactTo = (l: Lead, target: Email) => {
    if (positionOf(l) === flat.indexOf(target)) { flash('They are already there.'); setMenu(null); return Promise.resolve(false); }
    // Once moved, the page shows only that stage.
    return call(`/leads/${l.id}/mark-sent`, { labels: [markText(target)] }, 'Moved to ' + target.label).then((ok) => { if (ok) setStagePop((groups.find((g) => g.items.some((x) => x.key === target.key)) || { name: target.group }).name); return ok; });
  };

  // One step down the list: the next email in the sequence is marked done. Nothing is sent.
  const moveContactDown = (l: Lead) => {
    const next = flat[positionOf(l) + 1];
    if (!next) { flash('They are at the last email.'); return; }
    call(`/leads/${l.id}/mark-sent`, { labels: [markText(next)] }, 'Moved down to ' + next.label);
  };

  // The email as the club will get it, shown before anything is sent. The subject can be edited, same as on the lead card.
  const openSend = async (l: Lead, e: Email, preview = false) => {
    setSendAsk({ lead: l, email: e, subject: '', html: '', loading: true, preview });
    try {
      const url = e.onboarding
        ? `/leads/${l.id}/onboarding-preview?key=${encodeURIComponent(e.key)}`
        : `/template/${encodeURIComponent(e.key)}?leadId=${l.id}`;
      const res = await fetch(`${API}/demo-portal${url}`, { headers: headers() });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || 'Could not build that email.');
      setSendAsk({ lead: l, email: e, subject: d.subject || '', html: d.html || '', loading: false, preview });
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Could not build that email.');
      setSendAsk(null);
    }
  };

  // Sends this email, filled in for the lead, to Neil only. Nothing is logged and nobody moves.
  const sendPreview = async (l: Lead, e: Email) => {
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch(`${API}/demo-portal/leads/${l.id}/send-preview`, { method: 'POST', headers: headers(), body: JSON.stringify({ key: e.key, onboarding: !!e.onboarding }) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || 'Could not send the preview.');
      flash('Preview sent to neil@anytime-soccer.com');
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Could not send the preview.');
    } finally {
      setBusy(false);
    }
  };

  const sendBulk = async () => {
    if (!bulk || bulk.sending || !bulk.chosen.length) return;
    const e = bulk.email;
    const targets = leads.filter((l) => bulk.chosen.includes(l.id) && l.email);
    setBulk({ ...bulk, sending: true, done: 0 });
    let ok = 0;
    const failed: string[] = [];
    for (const l of targets) {
      try {
        let subject = '';
        if (!e.onboarding) {
          const t = await fetch(`${API}/demo-portal/template/${encodeURIComponent(e.key)}?leadId=${l.id}`, { headers: headers() });
          const td = await t.json().catch(() => ({}));
          subject = td.subject || e.label;
        }
        const url = e.onboarding ? `/leads/${l.id}/onboarding-email` : `/leads/${l.id}/email`;
        const body = e.onboarding ? { key: e.key } : { template: e.key, subject };
        const res = await fetch(`${API}/demo-portal${url}`, { method: 'POST', headers: headers(), body: JSON.stringify(body) });
        if (!res.ok) throw new Error('send failed');
        if (positionOf(l) !== flat.indexOf(e)) {
          await fetch(`${API}/demo-portal/leads/${l.id}/mark-sent`, { method: 'POST', headers: headers(), body: JSON.stringify({ labels: [markText(e)] }) });
        }
        ok++;
      } catch {
        failed.push(contactName(l));
      }
      setBulk((b) => (b ? { ...b, done: b.done + 1 } : b));
    }
    flash('Sent to ' + ok + (ok === 1 ? ' contact' : ' contacts') + (failed.length ? '. Not sent: ' + failed.join(', ') : ''));
    setBulk(null);
    await load();
  };
  const allEmailsPopup = () => {
    if (!allEmails) return null;
    const q = allEmailsQ.trim().toLowerCase();
    const sample = leads.find((l) => l.email) || leads[0];
    let n = 0;
    const blocks = groups
      .map((g) => ({ g, items: g.items.filter((e) => !q || (e.label + ' ' + shown(g.name) + ' ' + shown(topOf(g.name))).toLowerCase().includes(q)) }))
      .filter((b) => b.items.length);
    return (
      <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setAllEmails(false)}>
        <div className="bg-white rounded-2xl w-full max-w-xl max-h-[88vh] flex flex-col overflow-hidden" onClick={(ev) => ev.stopPropagation()}>
          <div className="px-5 py-4 bg-gradient-to-br from-[#0f2642] to-[#1e3a5f] text-white flex items-start justify-between gap-3">
            <div>
              <div className="text-base font-black">All emails</div>
              <div className="text-[11px] text-blue-100">{flat.length} emails, in stage order. Preview one, or send it to people.</div>
            </div>
            <button onClick={() => setAllEmails(false)} className="text-white/70 text-xl leading-none">×</button>
          </div>
          <div className="px-4 py-2 border-b border-gray-100">
            <input type="search" value={allEmailsQ} onChange={(ev) => setAllEmailsQ(ev.target.value)} placeholder="Search emails or stages" aria-label="Search emails" className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 text-[12px]" />
          </div>
          <div className="overflow-y-auto">
            {blocks.length === 0 && <p className="px-5 py-4 text-sm text-gray-400">No emails found.</p>}
            {blocks.map(({ g, items }) => {
              const top = topOf(g.name);
              return (
                <div key={g.name}>
                  <div className="px-4 py-1.5 bg-navy text-white text-[11px] font-bold uppercase tracking-wide">{top !== g.name ? shown(top) + ' › ' : ''}{shown(g.name)}</div>
                  {items.map((e, i) => { n++; return (
                    <div key={e.key} className={`flex items-center gap-2 px-4 py-2 ${i % 2 ? 'bg-white' : 'bg-blue-100'}`}>
                      <span className="flex-1 min-w-0 truncate text-[12px] font-semibold text-navy">{g.items.indexOf(e) + 1}. {e.label}</span>
                      {sample && <button type="button" onClick={() => openSend(sample, e, true)} className="shrink-0 px-2.5 py-0.5 rounded-lg border border-gray-300 bg-white text-[10px] font-bold text-navy">Preview</button>}
                      <button type="button" onClick={() => setBulk({ email: e, gName: g.name, chosen: [], done: 0, sending: false, all: false, q: '', page: 1 })} className="shrink-0 px-2.5 py-0.5 rounded-lg bg-red text-white text-[10px] font-bold">Send</button>
                    </div>
                  ); })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };
  const bulkPopup = () => {
    if (!bulk) return null;
    // This stage, or every contact; searched and ten to a page (Neil, 2026-12-01).
    const PER = 10;
    const q = bulk.q.trim().toLowerCase();
    const pool = (bulk.all ? visible : visible.filter((l) => stageOfPerson(l) === bulk.gName))
      .filter((l) => !q || (contactName(l) + ' ' + (l.name || '') + ' ' + (l.email || '')).toLowerCase().includes(q));
    const pages = Math.max(1, Math.ceil(pool.length / PER));
    const page = Math.min(bulk.page, pages);
    const inStageNow = pool.slice((page - 1) * PER, page * PER);
    const shownIds = inStageNow.filter((l) => l.email).map((l) => l.id);
    const allShownOn = shownIds.length > 0 && shownIds.every((id) => bulk.chosen.includes(id));
    const toggle = (id: number) => setBulk({ ...bulk, chosen: bulk.chosen.includes(id) ? bulk.chosen.filter((x) => x !== id) : [...bulk.chosen, id] });
    return (
      <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => !bulk.sending && setBulk(null)}>
        <div className="bg-white rounded-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden" onClick={(ev) => ev.stopPropagation()}>
          <div className="px-5 py-4 bg-gradient-to-br from-[#0f2642] to-[#1e3a5f] text-white flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-base font-black truncate">Send: {bulk.email.label}</div>
              <div className="text-[11px] text-blue-100 truncate">{bulk.all ? 'Any contact.' : 'The people in ' + shown(bulk.gName) + '.'} Tick who gets it.</div>
            </div>
            <button onClick={() => !bulk.sending && setBulk(null)} className="text-white/70 text-xl leading-none">×</button>
          </div>
          <div className="px-4 py-2 border-b border-gray-100 flex items-center gap-2">
            {([[false, 'This stage'], [true, 'All contacts']] as const).map(([v, label]) => (
              <button key={label} type="button" onClick={() => setBulk({ ...bulk, all: v, page: 1 })} className={`shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold border ${bulk.all === v ? 'bg-navy text-white border-navy' : 'bg-white text-navy border-gray-300'}`}>{label}</button>
            ))}
            <input type="search" value={bulk.q} onChange={(ev) => setBulk({ ...bulk, q: ev.target.value, page: 1 })} placeholder="Search name, club, email" aria-label="Search contacts" className="flex-1 min-w-0 px-2.5 py-1 rounded-lg border border-gray-300 text-[12px]" />
          </div>
          <div className="px-5 py-1.5 border-b border-gray-100 flex items-center justify-between">
            <label className="flex items-center gap-2 text-[11px] font-semibold text-navy cursor-pointer">
              <input type="checkbox" disabled={bulk.sending || !shownIds.length} checked={allShownOn} onChange={() => setBulk({ ...bulk, chosen: allShownOn ? bulk.chosen.filter((x) => !shownIds.includes(x)) : Array.from(new Set([...bulk.chosen, ...shownIds])) })} />
              Select all on this page
            </label>
            <span className="text-[11px] text-gray-400">{pool.length} contacts</span>
          </div>
          <div className="overflow-y-auto">
            {inStageNow.length === 0 && <p className="px-5 py-4 text-sm text-gray-400">{q ? 'No one found.' : bulk.all ? 'No contacts.' : 'No one is in this stage.'}</p>}
            {inStageNow.map((l, i) => (
              <label key={l.id} className={`flex items-center gap-3 px-5 py-2.5 ${l.email ? 'cursor-pointer' : 'opacity-50'} ${i % 2 ? 'bg-white' : 'bg-blue-100'}`}>
                <input type="checkbox" disabled={!l.email || bulk.sending} checked={bulk.chosen.includes(l.id)} onChange={() => toggle(l.id)} />
                <span className="flex-1 min-w-0">
                  <span className="block truncate text-[13px] font-semibold text-navy">{contactName(l)}</span>
                  <span className="block truncate text-[10px] text-gray-500">{l.email || 'no email address'}{positionOf(l) >= 0 ? ' · at: ' + flat[positionOf(l)].label : ' · waiting'}</span>
                </span>
                {l.email && <button type="button" disabled={bulk.sending} onClick={(ev) => { ev.preventDefault(); openSend(l, bulk.email, true); }} className="shrink-0 px-2 py-0.5 rounded-lg border border-gray-300 bg-white text-[10px] font-bold text-navy">Preview</button>}
              </label>
            ))}
          </div>
          {pages > 1 && (
            <div className="px-5 py-2 border-t border-gray-100 flex items-center justify-center gap-3">
              <button type="button" disabled={page <= 1} onClick={() => setBulk({ ...bulk, page: page - 1 })} className="px-3 py-1 rounded-lg border border-gray-300 bg-white text-navy text-[11px] font-bold disabled:opacity-40">‹ Back</button>
              <span className="text-[11px] font-semibold text-gray-500">{page} of {pages}</span>
              <button type="button" disabled={page >= pages} onClick={() => setBulk({ ...bulk, page: page + 1 })} className="px-3 py-1 rounded-lg bg-red text-white text-[11px] font-bold disabled:opacity-40">Next ›</button>
            </div>
          )}
          <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between gap-2">
            <span className="text-[11px] text-gray-500">{bulk.sending ? 'Sending ' + bulk.done + ' of ' + bulk.chosen.length + '…' : bulk.chosen.length + ' selected'}</span>
            <span className="flex gap-2">
              <button type="button" disabled={bulk.sending} onClick={() => setBulk(null)} className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-navy text-xs font-bold disabled:opacity-50">Cancel</button>
              <button type="button" disabled={bulk.sending || !bulk.chosen.length} onClick={sendBulk} className="px-3 py-1.5 rounded-lg bg-red text-white text-xs font-bold disabled:opacity-50">Send to {bulk.chosen.length}</button>
            </span>
          </div>
        </div>
      </div>
    );
  };

  // The one place an email really goes out. It runs only from the confirm box; moving a contact never gets here.
  const sendNow = async (l: Lead, e: Email, subject: string) => {
    if (busy) return;
    setBusy(true);
    try {
      const url = e.onboarding ? `/leads/${l.id}/onboarding-email` : `/leads/${l.id}/email`;
      const body = e.onboarding ? { key: e.key } : { template: e.key, subject };
      const res = await fetch(`${API}/demo-portal${url}`, { method: 'POST', headers: headers(), body: JSON.stringify(body) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || 'Could not send that email.');
      if (positionOf(l) !== flat.indexOf(e)) {
        await fetch(`${API}/demo-portal/leads/${l.id}/mark-sent`, { method: 'POST', headers: headers(), body: JSON.stringify({ labels: [markText(e)] }) });
      }
      flash('Sent to ' + (l.email || contactName(l)));
      setSendAsk(null);
      setPop(null);
      await load();
    } catch (err) {
      flash(err instanceof Error ? err.message : 'Could not send that email.');
    } finally {
      setBusy(false);
    }
  };

  const hideContact = (l: Lead, hide: boolean) =>
    call(`/leads/${l.id}/seq-hide`, { hidden: hide }, hide ? 'Hidden from this page' : 'Added back');

  // Deleting is for good, so the first tap only asks; the second one does it.
  const [delAsk, setDelAsk] = useState<Lead | null>(null);
  const deleteContact = (l: Lead) => { setPop(null); return call(`/leads/${l.id}/seq-delete`, {}, 'Deleted'); };
  const deleteBtn = (l: Lead, cls = '') => (
    <button
      type="button"
      disabled={busy}
      onClick={(ev) => { ev.stopPropagation(); setDelAsk(l); }}
      className={`shrink-0 px-2.5 py-1 rounded-lg border border-red text-[11px] font-bold disabled:opacity-50 bg-white text-red ${cls}`}
    >
      Delete
    </button>
  );

  const contactName = (l: Lead) => l.organization || l.name || l.email || 'Lead ' + l.id;

  const Menu = ({ id, children }: { id: string; children: ReactNode }) => (
    <div className="relative shrink-0">
      <button
        type="button"
        onClick={(ev) => {
          ev.stopPropagation();
          const r = ev.currentTarget.getBoundingClientRect();
          // Fixed so no parent can clip it; opens upward when the page ends below the button.
          setMenuAt(window.innerHeight - r.bottom < 220 ? { right: window.innerWidth - r.right, bottom: window.innerHeight - r.top + 4 } : { right: window.innerWidth - r.right, top: r.bottom + 4 });
          setMenu(menu === id ? null : id);
        }}
        className="px-2.5 py-1 rounded-lg bg-gray-100 text-gray-700 text-[11px] font-bold hover:bg-gray-200"
      >
        Actions ▾
      </button>
      {menu === id && (
        <div style={menuAt || undefined} className="fixed z-50 min-w-[190px] rounded-xl border border-gray-200 bg-white shadow-lg py-1" onClick={(ev) => ev.stopPropagation()}>
          {children}
        </div>
      )}
    </div>
  );
  const Item = ({ onClick, children, danger }: { onClick: () => void; children: ReactNode; danger?: boolean }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className={`block w-full text-left px-3 py-2 text-[12px] font-semibold hover:bg-gray-50 disabled:opacity-50 ${danger ? 'text-red' : 'text-navy'}`}
    >
      {children}
    </button>
  );

  const contactChip = (l: Lead) => (
    <button
      key={l.id}
      type="button"
      onClick={(ev) => { ev.stopPropagation(); setPop({ lead: l, search: '' }); }}
      className="rounded-full bg-white border border-blue-300 px-3 py-1 text-[11px] font-bold text-navy truncate max-w-[220px] hover:bg-blue-50"
    >
      {contactName(l)}
    </button>
  );

  // The page has two sections: Leads (who is in these stages) and Sequence (the stages and their emails).
  const [pageOpen, setPageOpen] = useState<{ leads: boolean; sequence: boolean }>({ leads: false, sequence: false });
  const sectionHead = (label: string, note: string, key: 'leads' | 'sequence') => (
    <button
      type="button"
      onClick={() => setPageOpen((o) => ({ ...o, [key]: !o[key] }))}
      className="w-full flex items-center gap-2 px-4 py-2.5 text-left bg-white border border-gray-200 rounded-t-xl"
    >
      <span className="text-[10px] text-gray-400 w-3">{pageOpen[key] ? '▾' : '▸'}</span>
      <span className="flex-1 text-[14px] font-black text-navy">{label}</span>
      <span className="text-[11px] font-normal text-gray-400">{note}</span>
    </button>
  );
  const leadsHere = visible.filter((l) => {
    const g = stageOfPerson(l);
    if (!g) return false;
    if (!inSeq(topOf(g))) return false;
    return !focus || g === focus || topOf(g) === focus;
  });
  const leadsSection = () => (
    <div className="mb-4">
      {sectionHead('Leads', leadsHere.length + (leadsHere.length === 1 ? ' lead' : ' leads'), 'leads')}
      {pageOpen.leads && (
        <div className="border border-t-0 border-gray-200 rounded-b-xl overflow-hidden">
          {leadsHere.length === 0 && <p className="px-4 py-3 text-xs text-gray-400">No one is in {focus ? 'this stage' : 'these stages'} yet.</p>}
          {leadsHere.map((l, i) => {
            const at = positionOf(l);
            const g = stageOfPerson(l) || '';
            return (
              <div key={l.id} className={`flex items-center gap-2 px-4 py-2 ${i % 2 ? 'bg-white' : 'bg-blue-100'}`}>
                <button type="button" onClick={() => setDetailId(l.id)} className="flex-1 min-w-0 text-left">
                  <span className="block truncate text-[13px] font-semibold text-navy">{contactName(l)}{noteIcon(l)}{mailIcon(l)}</span>
                  <span className="block truncate text-[10px] text-gray-500">{l.name}</span>
                </button>
                <span className="shrink-0 max-w-[45%] truncate text-right text-[11px] font-semibold text-red">{shown(g)}{at >= 0 ? ' · ' + flat[at].label : ' · waiting'}</span>
                <button type="button" onClick={() => setPop({ lead: l, search: '' })} className="shrink-0 px-2.5 py-1 rounded-lg bg-navy text-white text-[11px] font-bold">Move</button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const popup = () => {
    if (!pop) return null;
    const close = () => setPop(null);
    const q = pop.search.trim().toLowerCase();
    const list = (pop.only ? notStarted : visible).filter((l) => !q || (contactName(l) + ' ' + (l.name || '') + ' ' + (l.email || '')).toLowerCase().includes(q));
    const lead = pop.lead;
    const at = lead ? positionOf(lead) : -1;
    const curStage = lead ? (waitingOf(lead) || (at >= 0 ? (groups.find((g) => g.items.some((e) => flat.indexOf(e) === at)) || { name: null }).name : null)) : null;
    const openStage = popOpen === undefined ? curStage : popOpen;
    const place = lead ? (at >= 0 ? flat[at].label : (waitingOf(lead) ? shown(waitingOf(lead) as string) + ' (waiting)' : 'Not started')) : '';
    let row = 0;
    return (
      <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={close}>
        <div className="bg-white rounded-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden" onClick={(ev) => ev.stopPropagation()}>
          <div className="px-5 py-4 bg-gradient-to-br from-[#0f2642] to-[#1e3a5f] text-white flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-base font-black">{lead ? 'Where should they go?' : 'Move a contact'}</div>
              <div className="text-[11px] text-blue-100 truncate">{lead ? contactName(lead) + ' · now at: ' + place : 'Pick the person first'}</div>
            </div>
            <button onClick={close} className="text-white/70 text-xl leading-none">×</button>
          </div>
          {!lead ? (
            <>
              <div className="px-4 py-3 border-b border-gray-100">
                <input
                  value={pop.search}
                  onChange={(ev) => setPop({ lead: null, search: ev.target.value, only: pop.only })}
                  placeholder="Search name, club, email"
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm"
                  autoFocus
                />
              </div>
              <div className="overflow-y-auto">
                {list.length === 0 && <p className="px-5 py-4 text-sm text-gray-400">No one found.</p>}
                {list.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setPop({ lead: l, search: '' })}
                    className={`block w-full text-left px-5 py-2.5 text-[13px] font-semibold text-navy ${row++ % 2 ? 'bg-white' : 'bg-blue-100'}`}
                  >
                    {contactName(l)}
                    <span className="block text-[10px] font-normal text-gray-500">{positionOf(l) >= 0 ? 'At: ' + flat[positionOf(l)].label : (waitingOf(l) ? 'Waiting in ' + shown(waitingOf(l) as string) : 'Not started')}</span>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between">
                <button onClick={() => setPop({ lead: null, search: '', only: pop.only })} className="text-[12px] font-bold text-navy">← Pick someone else</button>
                <span className="flex items-center gap-3">
                  <button onClick={() => { hideContact(lead, true); close(); }} disabled={busy} className="text-[12px] font-bold text-red disabled:opacity-50">Hide from this page</button>
                  {deleteBtn(lead)}
                </span>
              </div>
              <div className="overflow-y-auto">
                {groups.filter((g) => g.items.length || g.name === 'Demo conducted - Waiting on Answer' || g.name === 'Thank You After Demo').map((g, gi, shownList) => {
                  // The big stage's heading above its stages, numbered 1, 2... (Neil, 2026-12-01; No demo booked first, the rest once he has seen it).
                  const parent = PARENTS.find((p) => POPUP_PARENTS.includes(p.name) && p.subs.includes(g.name));
                  const sibs = parent ? shownList.filter((x) => parent.subs.includes(x.name)) : [];
                  const num = parent ? sibs.indexOf(g) + 1 : 0;
                  return (
                  <div key={g.name}>
                    {parent && num === 1 && (
                      <div className="px-5 pt-3 pb-1.5 bg-[#0f2642] text-[12px] font-black uppercase tracking-wide text-white">{parent.name}</div>
                    )}
                    <div
                      className={`flex items-center gap-2 pr-3 ${at < 0 && !waitingOf(lead) ? (gi % 2 ? 'py-1.5 bg-white cursor-pointer' : 'py-1.5 bg-blue-100 cursor-pointer') : 'bg-gray-100 cursor-pointer'}`}
                      onClick={at >= 0 || waitingOf(lead) ? () => setPopOpen(openStage === g.name ? null : g.name) : (!busy ? async () => { const ok = await call(`/leads/${lead.id}/mark-sent`, { labels: [stageMark(g.name)] }, 'Placed in ' + shown(g.name)); if (ok) { setStagePop(g.name); close(); } } : undefined)}
                    >
                      <div className={`flex-1 min-w-0 px-5 ${at < 0 && !waitingOf(lead) ? 'py-1.5 text-[13px] font-bold text-navy' : 'py-1.5 text-[10px] font-extrabold uppercase tracking-wide text-gray-500'}`}>{at >= 0 || waitingOf(lead) ? (openStage === g.name ? '▾ ' : '▸ ') : ''}{num ? num + '. ' : ''}{shown(g.name)}</div>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={async (ev) => { ev.stopPropagation(); const ok = await call(`/leads/${lead.id}/mark-sent`, { labels: [stageMark(g.name)] }, 'Placed in ' + shown(g.name)); if (ok) { setStagePop(g.name); close(); } }}
                        className="shrink-0 px-2.5 py-1 rounded-lg bg-red text-white text-[11px] font-bold normal-case tracking-normal disabled:opacity-50"
                      >
                        Place in stage
                      </button>
                    </div>
                    {/* Someone not in the sequence yet is placed in a stage first; the emails show once they are in one. */}
                    {(at >= 0 || waitingOf(lead)) && openStage === g.name && g.items.map((e) => (
                      <div key={e.key} className={`flex items-center gap-2 pr-3 ${row++ % 2 ? 'bg-white' : 'bg-blue-100'}`}>
                        <div className="flex-1 min-w-0 px-5 py-2.5 text-[13px] font-normal text-navy">
                          {e.label}
                          {positionOf(lead) === flat.indexOf(e) && <span className="ml-2 text-[10px] font-bold text-emerald-600">here now</span>}
                        </div>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={async () => { const ok = await moveContactTo(lead, e); if (ok) close(); }}
                          className="shrink-0 px-2.5 py-1 rounded-lg bg-navy text-white text-[11px] font-bold disabled:opacity-50"
                        >
                          Move
                        </button>
                        <button
                          type="button"
                          disabled={busy || !lead.email}
                          onClick={() => openSend(lead, e)}
                          className="shrink-0 px-2.5 py-1 rounded-lg bg-red text-white text-[11px] font-bold disabled:opacity-40"
                        >
                          Send
                        </button>
                      </div>
                    ))}
                  </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  const rows = (g: { name: string; items: Email[] }) => {
    const nested = NESTED[g.name] || [];
    const nestedKeys = new Set(nested.flatMap((n) => n.keys));
    const main = g.items.filter((e) => !nestedKeys.has(e.key));
    // Up and down move an email past its neighbour in the list it is drawn in.
    const swapIn = (list: Email[], i: number, dir: -1 | 1) => {
      const other = list[i + dir];
      if (!other) return;
      const next = groups.map((x) => ({ name: x.name, items: [...x.items] }));
      const t = next.find((x) => x.name === g.name);
      if (!t) return;
      const a = t.items.findIndex((x) => x.key === list[i].key);
      const b = t.items.findIndex((x) => x.key === other.key);
      [t.items[a], t.items[b]] = [t.items[b], t.items[a]];
      saveLayout(next, deleted, 'Moved');
    };
    const emailRows = (list: Email[]) => list.map((e, i) => {
              const at = flat.indexOf(e);
              const people = visible.filter((l) => positionOf(l) === at);
              return (
                <div key={e.key} className={`px-4 py-2.5 ${i % 2 ? 'bg-white' : 'bg-blue-100'}`}>
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 shrink-0 rounded-full bg-navy text-white text-[11px] font-black flex items-center justify-center">{i + 1}</span>
                    <span className="flex-1 min-w-0 text-[13px] font-normal text-navy">
                      {e.label}
                      {e.auto && <span className="ml-1.5 text-[9px] font-bold uppercase tracking-wide text-emerald-600">auto</span>}
                    </span>
                    <Menu id={'e' + e.key}>
                      <Item onClick={() => { const l = visible[0] || leads[0]; if (!l) { flash('Add a contact first, the preview is filled in with one.'); return; } openSend(l, e, true); }}>Preview</Item>
                      <Item onClick={() => swapIn(list, i, -1)}>Move up</Item>
                      <Item onClick={() => swapIn(list, i, 1)}>Move down</Item>
                      <Item danger onClick={() => deleteEmail(e)}>Delete</Item>
                    </Menu>
                    <button
                      type="button"
                      onClick={(ev) => { ev.stopPropagation(); setOpenEmail(openEmail && openEmail.key === e.key ? null : e); }}
                      className={`shrink-0 px-2.5 py-1 rounded-lg text-white text-[11px] font-bold ${people.length ? 'bg-red' : 'bg-blue-600'}`}
                    >
                      Open ({people.length}) {openEmail && openEmail.key === e.key ? '▴' : '▾'}
                    </button>
                  </div>
                  {openEmail && openEmail.key === e.key && (
                    <div className="mt-2 ml-8 rounded-lg border border-blue-200 bg-white overflow-hidden">
                      {people.length === 0 && <p className="px-3 py-2 text-xs text-gray-400">No one is at this email yet.</p>}
                      {people.map((l, n) => (
                        <div key={l.id} className={`flex items-center gap-2 px-3 py-2 ${n % 2 ? 'bg-white' : 'bg-blue-100'}`}>
                          <button type="button" onClick={() => setPop({ lead: l, search: '' })} className="flex-1 min-w-0 text-left text-[12px] font-semibold text-navy">
                            {contactName(l)}
                            <span className="block text-[10px] font-normal text-gray-500 truncate">{[l.name, l.email].filter(Boolean).join(' · ')}</span>
                          </button>
                          <button type="button" onClick={() => moveContactDown(l)} disabled={busy} className="shrink-0 px-2.5 py-1 rounded-lg bg-navy text-white text-[11px] font-bold disabled:opacity-50">Move down ↓</button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
    });
    return (
          <div className="divide-y divide-gray-100 border-t border-gray-100">
            {g.items.length === 0 && <p className="px-4 py-3 text-xs text-gray-400">No emails here.</p>}
            {visible.filter((l) => waitingOf(l) === g.name).map((l) => (
              <div key={l.id} className="flex items-center gap-2 px-4 py-2 bg-red/10">
                <span className="flex-1 min-w-0 text-[13px] font-semibold text-navy">
                  <span className="block truncate">{contactName(l)}{noteIcon(l)}{mailIcon(l)}</span>
                  <span className="block truncate text-[10px] font-normal text-gray-500">{[l.name, l.email].filter(Boolean).join(' · ')}</span>
                </span>
                <span className="shrink-0 text-[10px] font-bold uppercase tracking-wide text-red">Waiting for placement</span>
                <button type="button" onClick={() => setPop({ lead: l, search: '' })} className="shrink-0 px-2.5 py-1 rounded-lg bg-navy text-white text-[11px] font-bold">Move</button>
                <button type="button" disabled={busy} onClick={() => hideContact(l, true)} className="shrink-0 px-2.5 py-1 rounded-lg bg-red text-white text-[11px] font-bold disabled:opacity-50">Hide</button>
                {deleteBtn(l)}
              </div>
            ))}
            {emailRows(main)}
            {nested.map((n) => {
              const list = g.items.filter((e) => n.keys.includes(e.key));
              if (!list.length) return null;
              const k = 'nested:' + g.name + ':' + n.title;
              const open = openGroups[k] === true;
              return (
                <div key={k}>
                  <button type="button" onClick={() => setOpenGroups((o) => ({ ...o, [k]: !open }))} className="flex w-full items-center gap-2 pl-8 pr-4 py-2.5 text-left bg-gray-50">
                    <span className="text-[10px] text-gray-400 w-3">{open ? '▾' : '▸'}</span>
                    <span className="flex-1 text-[13px] font-bold text-navy">{n.title}</span>
                    <span className="text-[11px] font-normal text-gray-400">{list.length} {list.length === 1 ? 'email' : 'emails'}</span>
                  </button>
                  {open && <div className="ml-4 border-l-2 border-blue-200 divide-y divide-gray-100">{emailRows(list)}</div>}
                </div>
              );
            })}
          </div>
    );
  };


  const groupBlock = (g: (typeof groups)[number], gi: number, sub: boolean) => {
          const isOpen = focus === g.name || openGroups[g.name] === true;
          return (
          <div key={g.name} className="border-b border-gray-100 last:border-0">
            <div className={`flex items-center gap-2 pr-3 ${gi % 2 ? 'bg-blue-100' : 'bg-white'}`}>
              <button
                type="button"
                onClick={() => setOpenGroups((o) => ({ ...o, [g.name]: !isOpen }))}
                className="flex-1 min-w-0 flex items-center gap-2 px-4 py-2.5 text-left"
              >
                <span className="text-[10px] text-gray-400 w-3">{isOpen ? '▾' : '▸'}</span>
                <span className="flex-1 text-[13px] font-bold text-navy">{shown(g.name)}{g.name === 'Getting the demo booked' ? ' (Auto)' : ''}</span>
                <span className="text-[11px] font-normal text-gray-400">{g.items.length} {g.items.length === 1 ? 'email' : 'emails'}</span>
              </button>
              <button
                type="button"
                onClick={() => setStagePop(focus === g.name ? null : g.name)}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-white text-[11px] font-bold ${visible.some((l) => inStage(l, g)) ? 'bg-red' : 'bg-blue-600'}`}
              >
                {focus === g.name ? 'Show all' : 'View'}
              </button>
            </div>
            {isOpen && (
            rows(g)
            )}
          </div>
          );
  };

  // Every email for one person, under its stage heading: a navy bar per stage with the count and a fold arrow, then
  // alternating rows with a line under each name and a Send button that opens the preview. Used inline on the Send an
  // email page (headings open) and in the "See all emails" popup on a lead card (headings folded until searched).
  const emailTable = (lead: Lead | null, afterPick: () => void, openByDefault: boolean) => {
    const q = emailFind.trim().toLowerCase();
    const sentKeys = lead ? (leads.find((x) => x.id === lead.id) || lead).sent || [] : [];
    const blocks = groups
      .filter((g) => !emailStage || g.name === emailStage)
      .map((g) => ({ g, items: g.items.filter((e) => !q || e.label.toLowerCase().includes(q) || shown(g.name).toLowerCase().includes(q)) }))
      .filter((b) => b.items.length);
    if (!blocks.length) return <p className="px-5 py-4 text-sm text-gray-400">No emails match.</p>;
    // All FAQ groups go under one FAQ heading, each as a subheading, where the first of them would have been.
    const faq = blocks.filter((b) => isFaq(b.g.name));
    const faqOrder = (n: string) => { const i = (PARENTS.find((p) => p.name === 'FAQs') || { subs: [] as string[] }).subs.indexOf(n); return i < 0 ? 99 : i; };
    faq.sort((a, b) => faqOrder(a.g.name) - faqOrder(b.g.name));
    const firstFaq = blocks.findIndex((b) => isFaq(b.g.name));
    const rows: ({ kind: 'group'; b: (typeof blocks)[number] } | { kind: 'faq' })[] = [];
    blocks.forEach((b, i) => { if (!isFaq(b.g.name)) rows.push({ kind: 'group', b }); else if (i === firstFaq) rows.push({ kind: 'faq' }); });
    return rows.map((r) => {
      if (r.kind === 'faq') {
        const open = !!q || !!emailStage || (emailOpen['__FAQ'] ?? openByDefault);
        return (
          <div key="__FAQ">
            <button type="button" onClick={() => setEmailOpen((m) => ({ ...m, __FAQ: !open }))} className={`flex w-full items-center gap-2 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-left ${open ? 'bg-navy text-white' : 'bg-blue-100 text-navy border-b border-white'}`}>
              <span className="flex-1">FAQ</span>
              <span className="font-normal opacity-80">{faq.reduce((n, b) => n + b.items.length, 0)}</span>
              <span aria-hidden="true">{open ? '▾' : '▸'}</span>
            </button>
            {open && faq.map((b) => (
              <div key={b.g.name}>
                <div className="px-6 py-1 text-[11px] font-bold text-navy bg-orange-100 border-l-4 border-orange-400">{shown(b.g.name).replace(/^FAQ:\s*/, '') || 'General'} <span className="font-normal opacity-70">· {b.items.length}</span></div>
                {emailRows(b.g, b.items, lead, afterPick, sentKeys)}
              </div>
            ))}
          </div>
        );
      }
      const { g, items } = r.b;
      // Collapsed unless searched, or one stage is picked in the dropdown. A collapsed heading is light, an open one navy.
      const open = !!q || !!emailStage || (emailOpen[g.name] ?? openByDefault);
      return (
        <div key={g.name}>
          <button type="button" onClick={() => setEmailOpen((m) => ({ ...m, [g.name]: !open }))} className={`flex w-full items-center gap-2 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-left ${open ? 'bg-navy text-white' : 'bg-blue-100 text-navy border-b border-white'}`}>
            <span className="flex-1">{shown(g.name)}</span>
            <span className="font-normal opacity-80">{items.length}</span>
            <span aria-hidden="true">{open ? '▾' : '▸'}</span>
          </button>
          {open && emailRows(g, items, lead, afterPick, sentKeys)}
        </div>
      );
    });
  };

  // The rows under one heading: the email name, its stage, and a Send button that opens the preview.
  const emailRows = (g: { name: string }, items: Email[], lead: Lead | null, afterPick: () => void, sentKeys: string[]) => (
    <>
          {items.map((e, i) => (
            <div key={e.key} className={`flex items-center ${i % 2 ? 'bg-white' : 'bg-blue-100'}`}>
              <span className="flex-1 min-w-0 px-4 py-2.5 text-[13px] font-normal text-navy">
                <span className="block truncate">{e.label}</span>
                <span className="block truncate text-[10px] text-gray-500">{shown(g.name)}{sentKeys.includes(e.key) ? ' · Already sent' : ''}</span>
              </span>
              <span className="shrink-0 mr-3">
                <button
                  type="button"
                  disabled={!lead || !lead.email}
                  onClick={() => { if (!lead) return; afterPick(); openSend(lead, e); }}
                  className="px-2.5 py-1 rounded-lg bg-red text-white text-[11px] font-bold disabled:opacity-50"
                >
                  Send
                </button>
              </span>
            </div>
          ))}
    </>
  );

  if (loading) return <div className="p-6 text-sm text-gray-500">Loading…</div>;

  return (
    <div className="p-4 sm:p-6" onClick={() => setMenu(null)}>
      {detailId !== null && (() => {
        const dl = leads.find((x) => x.id === detailId);
        const at = dl ? positionOf(dl) : -1;
        const gname = dl ? (at >= 0 ? (groups.find((g) => g.items.some((e) => e.key === flat[at].key)) || { name: '' }).name : (waitingOf(dl) || '')) : '';
        return (
          <DemoPortal
            token={token}
            openOnly={detailId}
            onClose={() => { setDetailId(null); load(); }}
            extra={dl ? (
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wide text-gray-400 mb-2">The sequence, for this lead</div>
                <div className="rounded-xl border border-gray-200 px-3 py-2.5 text-[13px] text-navy">
                  {gname ? (<><span className="font-bold">{shown(gname)}</span>{at >= 0 ? ' · ' + flat[at].label : ' · waiting'}</>) : 'Not started'}
                </div>
                <div className="mt-2 flex gap-2">
                  <button type="button" onClick={() => { setDetailId(null); setPop({ lead: dl, search: '' }); }} className="px-3 py-1.5 rounded-lg bg-navy text-white text-[11px] font-bold">Move</button>
                  {gname && <button type="button" onClick={() => { setDetailId(null); jumpTo(gname); }} className="px-3 py-1.5 rounded-lg border border-gray-200 text-[11px] font-bold text-navy">See this stage</button>}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wide text-gray-400 mt-4 mb-2">Send an email</div>
                <div className="flex gap-2">
                  <select value={pickKey} onChange={(ev) => setPickKey(ev.target.value)} className="min-w-0 flex-1 px-2 py-1.5 rounded-lg border border-gray-200 text-[12px] text-navy bg-white">
                    <option value="">Pick an email…</option>
                    {groups.map((g) => (
                      <optgroup key={g.name} label={shown(g.name)}>
                        {g.items.map((e) => <option key={e.key} value={e.key}>{e.label}</option>)}
                      </optgroup>
                    ))}
                  </select>
                  <button type="button" disabled={!pickKey || !dl.email} onClick={() => { const em = flat.find((x) => x.key === pickKey); if (em) openSend(dl, em); }} className="shrink-0 px-3 py-1.5 rounded-lg bg-red text-white text-[11px] font-bold disabled:opacity-50">Preview and send</button>
                </div>
                <button type="button" onClick={() => { setEmailFind(''); setAllEmailsFor(dl); }} className="mt-2 px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-[11px] font-bold text-navy">See all emails ({flat.length})</button>
              </div>
            ) : null}
          />
        );
      })()}
      {popup()}
      {allEmailsPopup()}
      {bulkPopup()}
      {allEmailsFor && (() => {
        const lead = allEmailsFor;
        return (
          <div className="fixed inset-0 z-[80] bg-black/40 flex items-center justify-center p-4" onClick={() => setAllEmailsFor(null)}>
            <div className="bg-white rounded-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden" onClick={(ev) => ev.stopPropagation()}>
              <div className="px-5 py-4 bg-gradient-to-br from-[#0f2642] to-[#1e3a5f] text-white flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-base font-black">Send an email</div>
                  <div className="text-[11px] text-blue-100 truncate">To {lead.name || lead.email || 'this contact'}{lead.email ? ' · ' + lead.email : ''}</div>
                </div>
                <button onClick={() => setAllEmailsFor(null)} className="text-white/70 text-xl leading-none">×</button>
              </div>
              <div className="px-4 py-2.5 border-b border-gray-100">
                <input type="search" value={emailFind} onChange={(ev) => setEmailFind(ev.target.value)} placeholder="Search emails" aria-label="Search emails" className="w-full px-2.5 py-1.5 rounded-lg border border-gray-300 bg-white text-[12px] font-normal text-navy" />
              </div>
              <div className="overflow-y-auto">
                {emailTable(lead, () => setAllEmailsFor(null), false)}
              </div>
            </div>
          </div>
        );
      })()}
      {stagesPop && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setStagesPop(false)}>
          <div className="bg-white rounded-2xl w-full max-w-sm max-h-[85vh] flex flex-col overflow-hidden" onClick={(ev) => ev.stopPropagation()}>
            <div className="px-5 py-4 bg-gradient-to-br from-[#0f2642] to-[#1e3a5f] text-white flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="text-base font-black">Stages</div>
                <div className="text-[11px] text-blue-100">Pick one to see just that stage</div>
              </div>
              <button onClick={() => setStagesPop(false)} className="text-white/70 text-xl leading-none">×</button>
            </div>
            <div className="overflow-y-auto">
              <button type="button" onClick={() => { setStagePop(null); setStagesPop(false); }} className="block w-full text-left px-5 py-3 text-[13px] font-bold text-white bg-red">All stages</button>
              {stages.filter((st) => inSeq(st.name)).map((st, i) => {
                const n = visible.filter((l) => st.subs.some((g) => inStage(l, g))).length;
                return (
                  <button
                    key={st.name}
                    type="button"
                    onClick={() => { setStagesPop(false); if (st.big) setPillPop(st.name); else setStagePop(st.name); }}
                    className={`flex w-full items-center gap-2 text-left px-5 py-2.5 text-[13px] font-normal text-navy ${i % 2 ? 'bg-white' : 'bg-blue-100'}`}
                  >
                    <span className="flex-1 min-w-0">{i + 1}. {shown(st.name)}{st.big ? ' ▸' : ''}</span>
                    <span className={`shrink-0 text-[11px] font-bold ${n ? 'text-red' : 'text-gray-400'}`}>{n} {n === 1 ? 'person' : 'people'}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {pillPop && (() => {
        const st = stages.find((x) => x.name === pillPop);
        if (!st) return null;
        const pick = (name: string | null) => { setStagePop(name); setPillPop(null); };
        return (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setPillPop(null)}>
            <div className="bg-white rounded-2xl w-full max-w-sm max-h-[85vh] flex flex-col overflow-hidden" onClick={(ev) => ev.stopPropagation()}>
              <div className="px-5 py-4 bg-gradient-to-br from-[#0f2642] to-[#1e3a5f] text-white flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-base font-black">{shown(st.name)}</div>
                  <div className="text-[11px] text-blue-100">Show all of it, or just one section</div>
                </div>
                <button onClick={() => setPillPop(null)} className="text-white/70 text-xl leading-none">×</button>
              </div>
              <div className="overflow-y-auto">
                <button type="button" onClick={() => pick(st.name)} className="block w-full text-left px-5 py-3 text-[13px] font-bold text-white bg-red">All sections</button>
                {st.subs.map((g, i) => {
                  const n = visible.filter((l) => inStage(l, g)).length;
                  return (
                    <button key={g.name} type="button" onClick={() => pick(g.name)} className={`flex w-full items-center gap-2 text-left px-5 py-2.5 text-[13px] font-normal text-navy ${i % 2 ? 'bg-white' : 'bg-blue-100'}`}>
                      <span className="flex-1 min-w-0">{shown(g.name)}</span>
                      <span className={`shrink-0 text-[11px] font-bold ${n ? 'text-red' : 'text-gray-400'}`}>{n} {n === 1 ? 'person' : 'people'}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })()}
      {whoPop && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setWhoPop(false)}>
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden" onClick={(ev) => ev.stopPropagation()}>
            <div className="px-5 py-4 bg-gradient-to-br from-[#0f2642] to-[#1e3a5f] text-white flex items-start justify-between gap-3">
              <div className="text-base font-black">Who is where</div>
              <button onClick={() => setWhoPop(false)} className="text-white/70 text-xl leading-none">×</button>
            </div>
            <div className="overflow-y-auto">
              {(() => {
                let row = 0;
                const stages = groups
                  .map((g) => ({ name: shown(g.name), people: visible.filter((l) => inStage(l, g)) }))
                  .filter((st) => st.people.length > 0);
                return (
                  <>
                    <button
                      type="button"
                      onClick={() => { setWhoPop(false); setPop({ lead: null, search: '', only: true }); }}
                      className={`flex w-full items-center justify-between px-5 py-2.5 text-left text-[13px] ${row++ % 2 ? 'bg-white' : 'bg-blue-100'}`}
                    >
                      <span className="font-bold text-red">Not started</span>
                      <span className="text-[11px] text-gray-500">{notStarted.length} people</span>
                    </button>
                    {stages.length === 0 && <p className="px-5 py-4 text-sm text-gray-400">No one has been moved into a stage yet.</p>}
                    {stages.map((st) => (
                      <div key={st.name}>
                        <div className={`flex items-center justify-between px-5 py-2.5 ${row++ % 2 ? 'bg-white' : 'bg-blue-100'}`}>
                          <span className="text-[13px] font-bold text-navy">{st.name}</span>
                          <span className="text-[11px] text-gray-500">{st.people.length} {st.people.length === 1 ? 'person' : 'people'}</span>
                        </div>
                        {st.people.map((l) => (
                          <button
                            key={l.id}
                            type="button"
                            onClick={() => { setWhoPop(false); setPop({ lead: l, search: '' }); }}
                            className={`block w-full text-left pl-9 pr-5 py-2 text-[13px] font-normal text-navy ${row++ % 2 ? 'bg-white' : 'bg-blue-100'}`}
                          >
                            {contactName(l)}
                            <span className="block text-[10px] text-gray-500">At: {flat[positionOf(l)].label}</span>
                          </button>
                        ))}
                      </div>
                    ))}
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      )}
      {sendAsk && (
        <div className="fixed inset-0 z-[60] bg-black/50 flex items-center justify-center p-4" onClick={() => setSendAsk(null)}>
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto" onClick={(ev) => ev.stopPropagation()}>
            <div className="px-5 py-4 border-b border-gray-100">
              <div className="text-[10px] font-bold uppercase tracking-wide text-gray-400">{sendAsk.preview ? 'Preview, filled in for ' + contactName(sendAsk.lead) + '. Nothing is sent.' : 'To ' + sendAsk.lead.email}</div>
              {sendAsk.email.onboarding || sendAsk.preview ? (
                <div className="mt-1 px-2 py-1.5 text-sm font-semibold text-navy">{sendAsk.subject || sendAsk.email.label}</div>
              ) : (
                <input
                  value={sendAsk.subject}
                  onChange={(ev) => setSendAsk({ ...sendAsk, subject: ev.target.value })}
                  className="w-full mt-1 px-2 py-1.5 rounded-lg border border-gray-200 text-sm font-semibold"
                />
              )}
            </div>
            {sendAsk.loading ? (
              <div className="px-6 py-8 text-sm text-gray-400">Loading the email…</div>
            ) : (
              <iframe title="Email preview" srcDoc={previewDoc(sendAsk.html)} sandbox="" className="block w-full border-0 bg-white" style={{ height: '65vh' }} />
            )}
            <div className="px-5 py-4 border-t border-gray-100 flex justify-end gap-2">
              <button onClick={() => setSendAsk(null)} className="px-3 py-2 rounded-lg border border-gray-200 text-xs font-bold text-gray-600">{sendAsk.preview ? 'Close' : 'Cancel'}</button>
              <button onClick={() => sendPreview(sendAsk.lead, sendAsk.email)} disabled={busy || sendAsk.loading} className="px-3 py-2 rounded-lg border border-red text-red text-xs font-bold disabled:opacity-50">Send preview to Neil</button>
              {!sendAsk.preview && <button onClick={() => sendNow(sendAsk.lead, sendAsk.email, sendAsk.subject)} disabled={busy || sendAsk.loading} className="px-4 py-2 rounded-lg bg-red text-white text-xs font-bold disabled:opacity-50">
                {busy ? 'Sending…' : 'Send'}
              </button>}
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h2 className="text-lg font-black text-navy">{mode === 'leads' ? '👥 Leads' : '📬 Coach Onboarding: ' + sequence}</h2>
        </div>
      </div>


      {delAsk && (
        <div onClick={() => setDelAsk(null)} className="fixed inset-0 z-[100] bg-black/40 flex items-center justify-center p-4">
          <div onClick={(ev) => ev.stopPropagation()} className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <div className="text-sm font-bold text-navy mb-1">Delete {contactName(delAsk)}?</div>
            <p className="text-[13px] text-gray-600 mb-4">This removes the contact and their history for good. It cannot be undone.</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => setDelAsk(null)} className="flex-1 px-3 py-2 rounded-lg border border-gray-300 bg-white text-navy text-xs font-bold">Cancel</button>
              <button type="button" disabled={busy} onClick={() => { const l = delAsk; setDelAsk(null); deleteContact(l); }} className="flex-1 px-3 py-2 rounded-lg bg-red text-white text-xs font-bold disabled:opacity-50">Delete</button>
            </div>
          </div>
        </div>
      )}
      {notesFor && (
        <div onClick={() => setNotesFor(null)} className="fixed inset-0 z-[100] bg-black/40 flex items-center justify-center p-4">
          <div onClick={(ev) => ev.stopPropagation()} className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <div className="text-sm font-bold text-navy mb-2">{contactName(notesFor)}</div>
            <p className="whitespace-pre-wrap break-words text-[13px] text-gray-700 max-h-[50vh] overflow-y-auto">{notesFor.notes}</p>
            <button type="button" onClick={() => setNotesFor(null)} className="mt-4 w-full px-3 py-2 rounded-lg bg-navy text-white text-xs font-bold">Close</button>
          </div>
        </div>
      )}
      {note && <div className="mb-3 px-3 py-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">{note}</div>}
      {error && <div className="mb-3 px-3 py-2 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">{error}</div>}

      {showHidden && (
        <div className="mb-4 rounded-xl border border-gray-200 p-3">
          <div className="text-[10px] font-bold uppercase tracking-wide text-gray-400 mb-2">Hidden contacts</div>
          {hidden.length === 0 && <p className="text-xs text-gray-400">None hidden.</p>}
          {hidden.map((l) => (
            <div key={l.id} className="flex items-center justify-between py-1">
              <span className="text-xs font-semibold text-navy">{contactName(l)}</span>
              <span className="flex gap-1.5">
                <button onClick={() => hideContact(l, false)} disabled={busy} className="px-2.5 py-1 rounded-lg bg-navy text-white text-[11px] font-bold disabled:opacity-50">Add back</button>
                {deleteBtn(l)}
              </span>
            </div>
          ))}
        </div>
      )}

      {showDeleted && (
        <div className="mb-4 rounded-xl border border-gray-200 p-3">
          <div className="text-[10px] font-bold uppercase tracking-wide text-gray-400 mb-2">Deleted emails</div>
          {deleted.length === 0 && <p className="text-xs text-gray-400">None deleted.</p>}
          {deleted.map((e) => (
            <div key={e.key} className="flex items-center justify-between py-1">
              <span className="text-xs font-semibold text-navy">{e.label} <span className="text-gray-400 font-normal">· {shown(e.group)}</span></span>
              <button onClick={() => restoreEmail(e)} disabled={busy} className="px-2.5 py-1 rounded-lg bg-navy text-white text-[11px] font-bold disabled:opacity-50">Restore</button>
            </div>
          ))}
        </div>
      )}

      {/* The whole sequence at a glance, in order. Tap one to see just that stage. Red means someone is in it. */}
      <div className="flex flex-wrap gap-1 mb-3">
        {mode === 'leads' && !sendTab && (
        <button
          type="button"
          onClick={() => setStagePop(PEOPLE)}
          className={`px-2 py-0.5 rounded-full text-[10px] leading-4 font-semibold text-navy bg-white border border-gray-300 ${focus === NOT_STARTED || focus === PEOPLE ? 'ring-2 ring-navy ring-offset-1' : ''}`}
        >
          Clients ({visible.length})
        </button>
        )}
      </div>

      {mode === 'sequence' && focus && leadsSection()}
      {mode === 'sequence' && focus && sectionHead('Sequence', 'the emails in this stage', 'sequence')}
      <div className={mode === 'sequence' && focus ? (pageOpen.sequence ? 'border border-t-0 border-gray-200 rounded-b-xl overflow-visible' : 'hidden') : 'border border-gray-200 rounded-xl overflow-visible'}>
        {focus === PEOPLE && (
          <div>
            <div className="flex items-center gap-2 px-4 py-2.5 bg-white border-b border-gray-100">
              <span className="text-[13px] font-bold text-navy">{sendTab ? 'Pick a person' : 'Clients'}</span>
              <input type="search" value={find} onChange={(ev) => setFind(ev.target.value)} placeholder="Search name, club, email" aria-label="Search contacts" className="flex-1 min-w-0 px-2.5 py-1 rounded-lg border border-gray-300 bg-white text-[12px] font-normal text-navy" />
              <select
                value={startedStage}
                onChange={(ev) => setStartedStage(ev.target.value)}
                className="shrink-0 max-w-[45%] px-2 py-1 rounded-lg border border-gray-300 bg-white text-[11px] font-semibold text-navy"
              >
                <option value="">All stages</option>
                {stages.map((st) => {
                  const n = visible.filter((l) => { const g = stageOfPerson(l); return g && topOf(g) === st.name; }).length;
                  return <option key={st.name} value={st.name}>{shown(st.name)} ({n})</option>;
                })}
              </select>
              <span className="shrink-0 flex gap-1">
                {([['stage', 'By stage'], ['flat', 'Flat']] as const).map(([k, label]) => (
                  <button key={k} type="button" onClick={() => setStartedView(k)} className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${startedView === k ? 'bg-navy text-white border-navy' : 'bg-white text-navy border-gray-300'}`}>{label}</button>
                ))}
              </span>
              <span className="text-[11px] font-normal text-gray-400">{visible.filter((l) => !startedStage || topOf(stageOfPerson(l) || '') === startedStage).filter(matchFind).length} contacts</span>
              {!sendTab && <>
                <button type="button" onClick={() => { setStartedView('stage'); setExpandAll(true); }} className="shrink-0 px-2.5 py-1 rounded-lg bg-red text-white text-[11px] font-bold">Expand all</button>
                {/* Collapse all goes back to just the stages, every one shut (Neil, 2026-12-01). */}
                <button type="button" onClick={() => { setExpandAll(false); setOpenTop(null); setClosedSubs([]); }} className="shrink-0 px-2.5 py-1 rounded-lg bg-navy text-white text-[11px] font-bold">Collapse all</button>
                <button type="button" onClick={() => { setAllEmailsQ(''); setAllEmails(true); }} className="shrink-0 px-2.5 py-1 rounded-lg border border-navy bg-white text-navy text-[11px] font-bold">All emails</button>
              </>}
            </div>
            {visible.length === 0 && <p className="px-4 py-3 text-xs text-gray-400">No clients yet.</p>}
            <div className={sendTab ? 'max-h-72 overflow-y-auto' : ''}>
            {(() => {
              const people = visible.filter((l) => !startedStage || topOf(stageOfPerson(l) || '') === startedStage).filter(matchFind);
              const renderPerson = (l: Lead, i: number) => {
                const at = positionOf(l);
                const stage = at >= 0 ? groups.find((g) => g.items.some((e) => e.key === flat[at].key)) : null;
                return (
                  <div key={l.id} className={`flex items-center ${sendTab && sendPerson?.id === l.id ? 'bg-amber-200' : i % 2 ? 'bg-white' : 'bg-blue-100'}`}>
                  <button
                    type="button"
                    onClick={() => { if (sendTab) setSendPerson(l); else setDetailId(l.id); }}
                    className="flex flex-1 min-w-0 items-center gap-3 text-left px-4 py-2.5 text-[13px] font-normal text-navy"
                  >
                    <span className="flex-1 min-w-0">
                      <span className="block truncate">{contactName(l)}{noteIcon(l)}{mailIcon(l)}</span>
                      <span className="block truncate text-[10px] text-gray-500">{l.name}</span>
                    </span>
                    <span
                      role="link"
                      onClick={(ev) => { const target = at >= 0 && stage ? stage.name : waitingOf(l); if (target) { ev.stopPropagation(); jumpTo(target); } }}
                      className={`shrink-0 max-w-[55%] text-right text-[11px] font-semibold underline decoration-dotted underline-offset-2 ${at >= 0 ? 'text-red' : 'text-gray-500'}`}
                    >
                      {at >= 0 && stage ? shown(stage.name) + ' · ' + flat[at].label : (waitingOf(l) ? shown(waitingOf(l) as string) + ' · waiting' : shown(topOf('Getting the demo booked')))}
                    </span>
                  </button>
                  <span className="shrink-0 mr-3 flex gap-1.5">
                    {sendTab ? (
                      <button type="button" onClick={() => setSendPerson(l)} className={`px-2.5 py-1 rounded-lg text-white text-[11px] font-bold ${sendPerson?.id === l.id ? 'bg-navy' : 'bg-blue-600'}`}>{sendPerson?.id === l.id ? 'Selected ✓' : l.email ? 'Select' : 'No email'}</button>
                    ) : (
                      <>
                        <button type="button" onClick={() => setPop({ lead: l, search: '' })} className="px-2.5 py-1 rounded-lg bg-navy text-white text-[11px] font-bold">Move</button>
                        {deleteBtn(l)}
                      </>
                    )}
                  </span>
                  </div>
                );
              };
              if (startedView === 'flat' || startedStage) return people.map(renderPerson);
              // The emails are the next layer under a stage: each one numbered, with the people sitting at it (Neil, 2026-12-01).
              const emailLayer = (gName: string, peopleIn: Lead[], pad: string) => {
                const g = groups.find((x) => x.name === gName);
                if (!g) return peopleIn.map(renderPerson);
                const waiting = peopleIn.filter((l) => positionOf(l) < 0);
                const rows: { key: string; label: string; who: Lead[]; email?: Email }[] = [];
                if (waiting.length) rows.push({ key: 'w:' + gName, label: 'Waiting (not on an email yet)', who: waiting });
                g.items.forEach((e, n) => rows.push({ key: 'e:' + e.key, label: (n + 1) + '. ' + e.label, who: peopleIn.filter((l) => positionOf(l) === flat.indexOf(e)), email: e }));
                if (!rows.length) return <p className={`${pad} pr-4 py-1.5 text-[11px] text-gray-400`}>No emails here yet.</p>;
                return rows.map((r, k) => {
                  const eOpen = expandAll || !closedSubs.includes(r.key) || !!find.trim();
                  return (
                    <div key={r.key}>
                      <button type="button" onClick={() => setClosedSubs(eOpen ? [...closedSubs, r.key] : closedSubs.filter((x) => x !== r.key))} className={`flex w-full items-center gap-2 ${pad} pr-4 py-1.5 text-[11px] font-semibold text-left text-navy ${k % 2 ? 'bg-blue-50' : 'bg-white'}`}>
                        <span className="flex-1 truncate">{r.label}</span>
                        <span className="font-normal opacity-80">{r.who.length}</span>
                        {r.email && <span role="button" onClick={(ev) => { ev.stopPropagation(); const ids = peopleIn.filter((l) => l.email).map((l) => l.id); setBulk({ email: r.email as Email, gName, chosen: ids.slice(0, 0), done: 0, sending: false, all: false, q: '', page: 1 }); }} className="shrink-0 px-2.5 py-0.5 rounded-lg bg-red text-white text-[10px] font-bold">Send</span>}
                        <span className={`shrink-0 px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${eOpen ? 'bg-white text-navy border border-gray-300' : 'bg-navy text-white'}`}>{eOpen ? 'Close' : 'Open'}</span>
                      </button>
                      {eOpen && r.who.map(renderPerson)}
                    </div>
                  );
                });
              };
              const order = [...stages.map((st) => st.name), ''];
              // Collapsed stage headings stripe light blue / white with navy text; an open one is navy.
              return order
                .map((name) => ({ name, here: people.filter((l) => topOf(stageOfPerson(l) || '') === name) }))
                // Stage 3 shows even with nobody in it yet (Neil, 2026-12-01).
                .filter(({ name, here }) => here.length || name === 'Demo conducted - Waiting on Answer' || name === 'Thank You After Demo')
                // With one stage open the others are hidden; Close or Collapse all brings them back (Neil, 2026-12-01).
                .filter(({ name }, _i, all) => expandAll || !!find.trim() || !openTop || !all.some((x) => (x.name || 'none') === openTop) || (name || 'none') === openTop)
                .map(({ name, here }, si) => {
                  const open = expandAll || openTop === (name || 'none') || !!find.trim();
                  // A big stage shown as its heading with its stages numbered under it, each with its own people (Neil, 2026-12-01).
                  // Sent Invoice opens on its steps and their emails too: 1. Invoice sent, with "Thanks for sending your roster" and who is at it (Neil, 2026-12-01).
                  const par = PARENTS.find((p) => p.name === name && (POPUP_PARENTS.includes(p.name) || p.name === 'Sent Invoice'));
                  if (par) {
                    return (
                      <div key={name}>
                        {/* Folded shut until opened, like every other stage heading (Neil, 2026-12-01). */}
                        <button type="button" onClick={() => { setExpandAll(false); setOpenTop(open && !expandAll ? null : name); setClosedSubs([]); }} className={`flex w-full items-center gap-2 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-navy text-left ${si % 2 ? 'bg-white' : 'bg-blue-100'}`}>
                          <span className="flex-1">{shown(name)}</span>
                          <span className="font-normal opacity-80">{here.length}</span>
                          <span className={`shrink-0 px-2.5 py-0.5 rounded-lg text-[10px] font-bold normal-case tracking-normal ${open ? 'bg-white text-navy border border-gray-300' : 'bg-navy text-white'}`}>{open ? 'Close' : 'Open'}</span>
                        </button>
                        {open && par.subs.map((sub, k) => {
                          const subHere = here.filter((l) => stageOfPerson(l) === sub);
                          const subOpen = expandAll || !closedSubs.includes(sub) || !!find.trim();
                          return (
                            <div key={sub}>
                              <button type="button" onClick={() => { if (expandAll) { setExpandAll(false); setOpenTop(name); setClosedSubs(par.subs.filter((x) => x === sub)); } else setClosedSubs(subOpen ? [...closedSubs, sub] : closedSubs.filter((x) => x !== sub)); }} className={`flex w-full items-center gap-2 pl-8 pr-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-left ${k % 2 ? 'bg-blue-100 text-navy' : 'bg-white text-navy'}`}>
                                <span className="flex-1">{k + 1}. {shown(sub)}</span>
                                <span className="font-normal opacity-80">{subHere.length}</span>
                                <span className={`shrink-0 px-2.5 py-0.5 rounded-lg text-[10px] font-bold normal-case tracking-normal ${subOpen ? 'bg-white text-navy border border-gray-300' : 'bg-navy text-white'}`}>{subOpen ? 'Close' : 'Open'}</span>
                              </button>
                              {subOpen && <div className="ml-8 border-l-4 border-blue-300">{emailLayer(sub, subHere, 'pl-4')}</div>}
                            </div>
                          );
                        })}
                      </div>
                    );
                  }
                  return (
                    <div key={name || 'none'}>
                      <button type="button" onClick={() => { setExpandAll(false); setOpenTop(open && !expandAll ? null : (name || 'none')); }} className={`flex w-full items-center gap-2 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-left ${si % 2 ? 'bg-white text-navy' : 'bg-blue-100 text-navy'}`}>
                        <span className="flex-1">{name ? shown(name) : 'Waiting for placement'}</span>
                        <span className="font-normal opacity-80">{here.length}</span>
                        <span className={`shrink-0 px-2.5 py-0.5 rounded-lg text-[10px] font-bold normal-case tracking-normal ${open ? 'bg-white text-navy border border-gray-300' : 'bg-navy text-white'}`}>{open ? 'Close' : 'Open'}</span>
                      </button>
                      {open && (name && groups.some((x) => x.name === name) ? <div className="ml-4 border-l-4 border-blue-300">{emailLayer(name, here, 'pl-4')}</div> : here.map(renderPerson))}
                    </div>
                  );
                });
            })()}
            </div>
            {/* Send an email page: the emails by stage sit under the leads. Pick a lead above, then Send on the email. */}
            {sendTab && (
              <div>
                <div className="flex items-center gap-2 px-4 py-2.5 bg-white border-y border-gray-200">
                  <span className="min-w-0 truncate text-[13px] font-bold text-navy">
                    {sendPerson ? <>To {contactName(sendPerson)} <span className="font-normal text-gray-500">{sendPerson.email || 'no email address'}</span></> : 'Pick a lead above, then click Send on an email'}
                  </span>
                  <input type="search" value={emailFind} onChange={(ev) => setEmailFind(ev.target.value)} placeholder="Search emails" aria-label="Search emails" className="flex-1 min-w-0 px-2.5 py-1 rounded-lg border border-gray-300 bg-white text-[12px] font-normal text-navy" />
                  <select value={emailStage} onChange={(ev) => setEmailStage(ev.target.value)} aria-label="Filter emails by stage" className="shrink-0 max-w-[40%] px-2 py-1 rounded-lg border border-gray-300 bg-white text-[11px] font-semibold text-navy">
                    <option value="">All stages</option>
                    {groups.map((g) => <option key={g.name} value={g.name}>{shown(g.name)} ({g.items.length})</option>)}
                  </select>
                </div>
                {emailTable(sendPerson, () => {}, false)}
              </div>
            )}
          </div>
        )}
        {focus === NOT_STARTED && (
          <div>
            <div className="flex items-center gap-2 px-4 py-2.5 bg-white border-b border-gray-100">
              <span className="text-[13px] font-bold text-red">Not started</span>
              <input type="search" value={find} onChange={(ev) => setFind(ev.target.value)} placeholder="Search name, club, email" aria-label="Search contacts" className="flex-1 min-w-0 px-2.5 py-1 rounded-lg border border-gray-300 bg-white text-[12px] font-normal text-navy" />
              <span className="text-[11px] font-normal text-gray-400">{notStarted.filter(matchFind).length} contacts</span>
              <button type="button" onClick={() => setStagePop(null)} className="shrink-0 px-2.5 py-1 rounded-lg bg-red text-white text-[11px] font-bold">Show all</button>
            </div>
            {notStarted.length === 0 && <p className="px-4 py-3 text-xs text-gray-400">Everyone has been moved into the sequence.</p>}
            {notStarted.filter(matchFind).map((l, i) => (
              <div key={l.id} className={`flex items-center ${i % 2 ? 'bg-white' : 'bg-blue-100'}`}>
                <button
                  type="button"
                  onClick={() => setDetailId(l.id)}
                  className="flex-1 min-w-0 block text-left px-4 py-2.5 text-[13px] font-normal text-navy"
                >
                  {contactName(l)}{noteIcon(l)}{mailIcon(l)}
                  <span className="block truncate text-[10px] text-gray-500">{l.name}</span>
                </button>
                <span className="shrink-0 mr-3 flex gap-1.5">
                  <button type="button" onClick={() => setPop({ lead: l, search: '' })} className="px-2.5 py-1 rounded-lg bg-navy text-white text-[11px] font-bold">Move</button>
                  <button type="button" disabled={busy} onClick={() => hideContact(l, true)} className="px-2.5 py-1 rounded-lg bg-red text-white text-[11px] font-bold disabled:opacity-50">Hide</button>
                  {deleteBtn(l)}
                </span>
              </div>
            ))}
          </div>
        )}
        {focus !== NOT_STARTED && focus !== PEOPLE && stages
          .filter((st) => inSeq(st.name))
          .filter((st) => !focus || st.name === focus || st.subs.some((g) => g.name === focus))
          .map((st, si) => {
            if (!st.big) return groupBlock(st.subs[0], si, false);
            const only = st.name !== focus && st.subs.some((g) => g.name === focus);
            const people = visible.filter((l) => st.subs.some((g) => inStage(l, g))).length;
            const bigShown = focus === st.name || only || bigOpen[st.name] === true;
            return (
              <div key={st.name} className="border-b border-gray-100 last:border-0">
                {!only && (
                  <div className={`flex items-center gap-2 px-4 py-2.5 ${si % 2 ? 'bg-blue-100' : 'bg-white'}`}>
                    <button
                      type="button"
                      onClick={() => toggleBig(st.name, !bigShown)}
                      className="flex-1 min-w-0 flex items-center gap-2 text-left"
                    >
                      <span className="text-[10px] text-gray-400 w-3">{bigShown ? '▾' : '▸'}</span>
                      <span className="flex-1 text-[13px] font-bold text-navy">{shown(st.name)}</span>
                    </button>
                    <span className="text-[11px] font-normal text-gray-400">{st.subs.length} steps</span>
                    <button
                      type="button"
                      onClick={() => setStagePop(focus === st.name ? null : st.name)}
                      className={`shrink-0 px-2.5 py-1 rounded-lg text-white text-[11px] font-bold ${people ? 'bg-red' : 'bg-blue-600'}`}
                    >
                      {focus === st.name ? 'Show all' : 'View'}
                    </button>
                  </div>
                )}
                {bigShown && (
                  <div className={only ? '' : 'ml-4 border-l-2 border-blue-200'}>
                    {st.subs.filter((g) => !only || g.name === focus).map((g, gi) => groupBlock(g, gi, true))}
                  </div>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
}
