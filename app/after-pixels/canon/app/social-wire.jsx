// ============================================================================
// After Pixels — friends, groups and leaderboards: the playground ?pg=friends and everything canon calls for it. Without it, every part here
// renders nothing and no route is added. The data is social-data.jsx (useSoc); each concept is one file, social-1.jsx to social-9.jsx, that exports
//
//   { title, Library, Session, Discover, HomeLibrary, screens: { friends, group, board, join }, nav }
//
// Anything left out renders nothing. The slots, in canon's pages, and what each part is given:
//   Library      { gid, pos }                pos 'after-now' (after the streak card) and 'end' (after the plays card), inside .lb-lay: a grid of two columns from
//                                            900px, one below, so a part takes the whole row with grid-column: 1 / -1. Both positions call it: return null for the one not used.
//   Session      { gid, back, s, sid, pos }  a finished play's page, in .gs-main: 'top' (before the game's own part), 'mid' (after the game's card, before Every move; never on a replay)
//                                            and 'end' (after everything of the game's). back: how many editions ago it was.
//   Discover, HomeLibrary                    under the page's title, signed in only.
//   screens      friends {}, group { id }, board { gid, who, back }, join { kind, id }: whole pages, each its own <main className="gs-wrap gs-main">. Open them with
//                gs.go('friends'), gs.go('group', { id }), gs.go('board', { gid, who, back }) and gs.go('join', { kind, id }). join also opens signed out:
//                gs.go('signup' or 'signin', { next: { name: 'join', kind, id } }) comes back to it with the account.
//                group and board are given only a group the player is in: once it is gone (left, or not among the setting's friends) the friends page takes a group's place, and
//                the friends board its board's. board's back is never past the game's oldest edition. join can be given a link that no longer works: inviteFor is then null.
//   nav(soc, gs) signed in only, no hooks: { links, account, menuCount, accountCount }. links go after History in the top bar and Menu, account items first in the account menu;
//                each is { id, label, go(gs), count?, icon?, routes? }: icon a DS.Icon name (account items), routes the route names the link is marked current on (its id when left out).
//                menuCount and accountCount show on the Menu button and on the account button; 0 or absent shows none.
// ============================================================================
import React from 'react';
// The build takes react-dom/client from the page's one ReactDOM global (vite.config.mjs), which has createPortal.
import { createPortal } from 'react-dom/client';
import { useGs, GS_SESSIONS } from './gs-data.jsx';
import { pgRegister, pgSetting, usePgSetting } from './playground.jsx';
import { useSoc, socStore, SOC_GAMES } from './social-data.jsx';
import { SpCount } from './social-people.jsx';
import { Soc1 } from './social-1.jsx';
import { Soc2 } from './social-2.jsx';
import { Soc3 } from './social-3.jsx';
import { Soc4 } from './social-4.jsx';
import { Soc5 } from './social-5.jsx';
import { Soc6 } from './social-6.jsx';
import { Soc7 } from './social-7.jsx';
import { Soc8 } from './social-8.jsx';
import { Soc9 } from './social-9.jsx';

// Read from the address, not from the playground's registration, because the routes are listed before initSocial runs.
export const socOn = () => new URLSearchParams(window.location.search).get('pg') === 'friends';
// Reads the store as the app will be once socAccount below has staged the setting Plan; gs still holds the account from before it.
const socStaged = (gs) => ({ ...gs, view: pgSetting('plan'), user: { ...gs.user, fresh: false } });
const socConcept = (v) => ({ 1: Soc1, 2: Soc2, 3: Soc3, 4: Soc4, 5: Soc5, 6: Soc6, 7: Soc7, 8: Soc8, 9: Soc9 })[v] || Soc1;

export const SOC_MEMBER_ROUTES = ['friends', 'group', 'board'];
export const SOC_ROUTES = [...SOC_MEMBER_ROUTES, 'join'];

const SocSlotOn = ({ at, id, s, sid, pos }) => {
  const gs = useGs(); const soc = useSoc(); const v = usePgSetting('concept'); const c = socConcept(v);
  if (gs.view === 'out') return null;
  if (at === 'library') return SOC_GAMES.includes(id) && c.Library ? <c.Library key={v} gid={id} pos={pos} /> : null;
  if (at === 'session') { const p = soc.playOf(sid); return p && c.Session ? <c.Session key={v} gid={p.gid} back={p.back} s={s} sid={sid} pos={pos} /> : null; }
  const Part = at === 'discover' ? c.Discover : c.HomeLibrary; return Part ? <Part key={v} /> : null;
};
// 'mid' stands between a game's card and its Every move, which most games draw as one part. The slot has its own element, put before Every move in the page itself, so reading
// and tab order match what is seen; it is checked after every render, since another play brings another Every move.
const SocMid = (p) => {
  const at = React.useRef(null); const [host] = React.useState(() => { const el = document.createElement('div'); el.className = 'soc-mid'; return el; });
  React.useLayoutEffect(() => { const to = at.current.parentElement.querySelector('.gs-moves') || at.current; if (host.nextSibling !== to) to.before(host); });
  React.useLayoutEffect(() => () => host.remove(), []);
  return <><span ref={at} hidden />{createPortal(<SocSlotOn {...p} />, host)}</>;
};
export const SocSlot = (p) => (!socOn() ? null : p.pos !== 'mid' ? <SocSlotOn {...p} /> : p.s.live || p.s.replay ? null : <SocMid {...p} />);

// Each screen's props come from its route; board opens on friends and the current edition unless told otherwise.
export const SocScreen = ({ name }) => {
  const gs = useGs(); const soc = useSoc(); const r = gs.route; const v = usePgSetting('concept'); const Screen = (socConcept(v).screens || {})[name];
  const who = name === 'group' ? r.id : name === 'board' ? r.who || 'friends' : 'friends';
  const gone = gs.view !== 'out' && !['friends', 'all'].includes(who) && !soc.groups.some((g) => g.id === who);
  React.useEffect(() => { if (gone) gs.go(name === 'group' ? 'friends' : 'board', name === 'group' ? { replace: true } : { gid: r.gid, back: r.back, who: 'friends', replace: true }); }, [gone, name]);
  if (gone) return null;
  const props = { friends: {}, group: { id: r.id }, board: name === 'board' ? { gid: r.gid, who, back: Math.min(r.back || 0, soc.editions(r.gid).length - 1) } : null, join: { kind: r.kind, id: r.id } }[name];
  return Screen ? <Screen key={v} {...props} /> : null;
};

const SOC_NO_NAV = { links: [], account: [], menuCount: 0, accountCount: 0 };
const useSocNavOn = () => { const gs = useGs(); const soc = useSoc(); const c = socConcept(usePgSetting('concept')); return gs.view === 'out' || !c.nav ? SOC_NO_NAV : { ...SOC_NO_NAV, ...c.nav(soc, gs) }; };
// The address keeps ?pg= for the page's life, so the same hooks run on every render.
export const useSocNav = () => (socOn() ? useSocNavOn() : SOC_NO_NAV);
export const SocCount = SpCount;

// ---- The settings' situations ------------------------------------------------------
const socPlace = (gs) => {
  switch (pgSetting('at')) {
    case 'guess': return ['word', { page: 'record' }];
    // Not played yet, there is no play to open: the game's Library page takes its place, as canon does.
    case 'finished': return pgSetting('played') === 'no' ? ['word', { page: 'record' }] : ['session', { id: 'word-today' }];
    case 'board': return ['board', { gid: 'word', who: 'friends', back: 0 }];
    case 'salvage': return ['salvage', { page: 'record' }];
    case 'delve': return ['delve', { page: 'record' }];
    case 'friends': return ['friends', {}];
    // With no group to open, the friends page, where one would be made.
    case 'group': { const g = socStore({ ...gs, view: 'pass' }).groups[0]; return g ? ['group', { id: g.id }] : ['friends', {}]; }
    case 'invite': return ['join', { kind: 'group', id: 'quiz-night' }];
    default: return ['games', {}];
  }
};
// The account and today's plays as the settings Plan and Today have them, written onto canon's own state, so canon's pages agree.
const socAccount = (gs) => { const plan = pgSetting('plan'); gs.setView(plan); gs.setConnected(plan !== 'out'); gs.setUser({ fresh: false }); };
const socToday = (gs) => gs.setReview({ today: pgSetting('played') === 'no' ? 'none' : 'played', week: 'done', begun: false });
// The account is the app's own, which signing in or out inside the product changes and the setting Plan does not; socStaged stands in while Plan is being set.
const socGoPlace = (gs, extra) => { const [name, p] = socPlace(gs); gs.go(name, { ...p, ...extra }, gs.view); };
let socArrived = false;
// On arrival one call stages everything the URL names; after that each setting changes only what is its own and leaves the player on the page they are on.
const socStage = (key) => (gs) => {
  if (!socArrived) { socArrived = true; socAccount(gs); socToday(gs); socGoPlace(socStaged(gs), { replace: true }); return; }
  const r = gs.route;
  if (key === 'at') socGoPlace(gs);
  if (key === 'plan') {
    const plan = pgSetting('plan'); socAccount(gs);
    // Signed out, a page of the player's own asks for sign-in; signed in again, an auth page has nothing to show.
    if (plan === 'out') gs.go(r.name, { ...r, replace: true }, 'out'); else if (['home', 'signin', 'signup', 'verify', 'username', 'recover', 'returning'].includes(r.name)) socGoPlace(socStaged(gs));
  }
  if (key === 'played') { socToday(gs); if (pgSetting('at') === 'finished' && ['session', 'word'].includes(r.name)) socGoPlace(gs); }
};
const socOpts = (key, list) => list.map(([value, label]) => ({ value, label, ...(key ? { go: socStage(key) } : {}) }));

export function initSocial() {
  pgRegister('friends', { title: 'Friends and leaderboards', layout: 'foot', settings: [
    { key: 'concept', kind: 'concept', label: 'Concept', options: [['1', Soc1], ['2', Soc2], ['3', Soc3], ['4', Soc4], ['5', Soc5], ['6', Soc6], ['7', Soc7], ['8', Soc8], ['9', Soc9]].map(([value, c]) => ({ value, label: c.title })) },
    { key: 'at', label: 'Where to look', options: socOpts('at', [['discover', 'Discover'], ['guess', 'Guess in your Library'], ['finished', 'Finished Guess'], ['board', 'Guess leaderboard'], ['salvage', 'Salvage in your Library'], ['delve', 'Delve in your Library'], ['friends', 'Friends'], ['group', 'A group'], ['invite', 'Invite link']]) },
    { key: 'who', label: 'Friends', options: socOpts('who', [['settled', '9 friends, 2 groups'], ['many', '30 friends, 8 groups'], ['none', 'None yet']]) },
    { key: 'played', label: 'Today', options: socOpts('played', [['yes', 'You have finished'], ['no', 'You have not played'], ['first', 'You are the first of your friends']]) },
    // Whether there is a leaderboard of everybody at all. Read as soc.everyone; concepts 1 to 6 always have one.
    { key: 'everyone', label: 'Leaderboard for everyone (7 to 9)', options: socOpts(null, [['later', 'Not at launch'], ['now', 'Included']]) },
    { key: 'all', label: 'Everyone', options: socOpts(null, [['many', '1,284 finished Guess'], ['few', '14 finished Guess'], ['one', 'Only you']]) },
    { key: 'plan', label: 'Plan', options: socOpts('plan', [['pass', 'Pass'], ['free', 'Free'], ['out', 'Signed out']]) },
  ] });
  // For checking the store from a script, as window.gsApi is for the app.
  if (socOn()) window.socPeek = () => socStore(window.gsApi);
}
