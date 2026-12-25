// ============================================================================
// After Pixels — friends, groups and leaderboards: the parts all three concepts share (?pg=friends only). The store is social-data.jsx, the wiring
// social-wire.jsx, the styles social-people.css. Prefix: Sp for a part, sp for a function.
//
// Every panel and dialog (one person, inviting, choosing whose board, reporting, renaming, leaving) opens through spOpen and is drawn once, by SpPanels, which
// main.jsx mounts beside the app's own pop-ups. A panel can lead to another (a tie's people, then one of them): the first waits behind a Back control.
//
// Focus: an action often takes its own control away. useSpFocus then moves focus to what replaced it. A part says where with data-sp-keep on what stays ("any": its first
// control, or itself) and data-sp-land on what to go to inside it; without either it is the panel's, the card's or the page's own heading.
// ============================================================================
import React from 'react';
import { useGs, DS, GS_GAMES, GS_SESSIONS } from './gs-data.jsx';
import { LbBack, lbCopy } from './gs-library.jsx';
import { PhLead } from './gs-history.jsx';
import { gsShareText, GsShareText } from './gs-session.jsx';
import { useSoc, SOC_GAMES } from './social-data.jsx';

// ---- Words --------------------------------------------------------------------------
export const spN = (n) => n.toLocaleString('en-GB');
export const spPeople = (n) => spN(n) + (n === 1 ? ' person' : ' people');
const spOrd = (n) => { const t = n % 100; return spN(n) + (t > 10 && t < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); };
const spAnd = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);
const spWhen = (d) => (/^(Today|Yesterday)$/.test(d) ? d.toLowerCase() : 'on ' + d);
const spSince = (d) => (/^(Today|Yesterday)$/.test(d) ? d.toLowerCase() : d);
// What a game calls a play that did not make it, as its own pages do.
const SP_MISSED = { where: 'Not found', salvage: 'Not all found' };
const spMissed = (gid) => SP_MISSED[gid] || 'Not solved';
// A set of people by its name: 'friends', 'all' or a group's id.
export const spSetName = (soc, who) => (who === 'friends' ? 'Friends' : who === 'all' ? 'Everyone' : (soc.groups.find((g) => g.id === who) || { name: '' }).name);

// A game is played and a delve is finished, wherever people are counted.
const spDid = (b) => (b.ranked ? 'played' : 'finished');
// Where you stand, in a few words; the first that holds. Among strangers nobody is told a low share or a place near the foot.
export const spStanding = (soc, gid, who, back = 0) => {
  const b = soc.board(gid, who, back); const played = b.total ? spN(b.total) + ' ' + spDid(b) : 'None yet'; const alone = back ? 'Only you' : 'First to finish';
  if (b.hidden || !b.total) return played;
  // Nobody else could have finished, so there is no first to boast of; nor is there on an earlier edition, which nobody can join you on.
  if (who === 'friends' ? !soc.friends.length : who !== 'all' && soc.groups.some((g) => g.id === who && g.members.length === 1)) return 'Only you';
  if (!b.ranked) {
    if (who === 'all' && b.total >= 20) { const won = soc.spread(gid, back).find((x) => x.bin === 'won'); return Math.round(won.share * 100) + '% rescued'; }
    return b.total === 1 && b.mine ? alone : played;
  }
  if (!b.mine) return played;
  if (b.total === 1) return alone;
  if (!b.mine.result.ok) return spMissed(gid);
  const st = soc.standing(gid, who, back);
  if (b.total < 100 || st.place <= 10) return (st.tied ? 'Joint ' : '') + spOrd(st.place) + ' of ' + spN(b.total);
  return st.aheadShare >= .5 ? 'Ahead of ' + Math.floor(st.aheadShare * 100) + '%' : played;
};

// ---- Small parts ----------------------------------------------------------------------
// A count of requests waiting, beside the word it belongs to; on the corner of the Menu and account buttons (social.css).
export const SpCount = ({ n }) => (n ? <span className="soc-count"><span aria-hidden="true">{n}</span><span className="gs-vh">{' ' + n + ' waiting'}</span></span> : null);
export const SpYou = () => <span className="sp-you">You</span>;
// A username never gets cut. Where it must wrap it breaks after an underscore (unless only a letter or two would follow) or before a capital or a run of digits, and only then anywhere.
export const SpName = ({ name }) => <>{name.split(/(?<=_)(?=\w{3})|(?<=[a-z])(?=[A-Z])|(?<=[a-z])(?=\d)/).map((x, i) => <React.Fragment key={i}>{i > 0 && <wbr />}{x}</React.Fragment>)}</>;
// The Library pages' own card. title is its h2; action sits on the title's row.
export const SpCard = ({ title, action, className = '', children, ...rest }) => (
  <section className={('lb-card sp-card ' + className).trim()} {...rest}>
    {(title || action) && <div className="lb-sechead">{title ? <h2 className="mcp-t-card">{title}</h2> : <span />}{action}</div>}
    {children}
  </section>
);
// A Pass game seen without the Pass. One line, no button and no lock.
export const SpPassLine = ({ gid }) => { const gs = useGs(); return <p className="sp-line gs-muted">{GS_GAMES[gid].name} comes with <button type="button" className="gs-inlink" onClick={() => gs.go('pass')}>the Pass</button>.</p>; };
// Under a list of names on an everyone leaderboard: whether yours is one of them. Nothing while that leaderboard is still face down, since it names no strangers then.
export const SpSeen = ({ gid, back = 0 }) => { const soc = useSoc(); if (!soc.me || soc.board(gid, 'all', back).hidden) return null; const on = soc.me.visible;
  return <p className="sp-line gs-muted" role="status">{on ? 'You’re shown here.' : 'You’re hidden here.'} <button type="button" className="gs-inlink" onClick={() => soc.setVisible(!on)}>{on ? 'Hide my username' : 'Show my username'}</button></p>; };

// ---- Panels: one at a time, opened from anywhere ------------------------------------------
let SP_OPEN = { stack: [], dialog: null, n: 0 }; const spSubs = new Set();
const spSet = (patch) => { SP_OPEN = { ...SP_OPEN, ...patch, n: SP_OPEN.n + 1 }; spSubs.forEach((f) => f()); };
// Opened from the page it starts a new panel; opened from inside one it goes on top, with Back to the one before.
const spPush = (kind, props) => spSet({ stack: [...SP_OPEN.stack, { kind, props, key: SP_OPEN.n + 1 }] });
// What the open panel, or the open dialog, now shows: its name for a screen reader follows.
const spPatch = (props) => { const l = SP_OPEN.stack; const top = l[l.length - 1]; spSet({ stack: [...l.slice(0, -1), { ...top, props: { ...top.props, ...props } }] }); };
const spBack = () => spSet({ stack: SP_OPEN.stack.slice(0, -1) });
const spClose = () => spSet({ stack: [], dialog: null });
const spAsk = (kind, props) => spSet({ dialog: { kind, props, key: SP_OPEN.n + 1 } });
export const spOpen = {
  person: (name, { group } = {}) => spPush('person', { name, group }),
  people: ({ title, names, more = 0, group }) => (names.length === 1 && !more ? spPush('person', { name: names[0], group }) : spPush('people', { title, names, more, group })),
  who: ({ gid, back = 0, who, onPick }) => spPush('who', { gid, back, who, onPick }),
  invite: ({ kind = 'friend', id, sid } = {}) => spPush('invite', { kind, id, sid }),
  newGroup: () => spPush('newGroup', {}),
  rename: (id) => spAsk('rename', { id }),
  leave: (id) => spAsk('leave', { id }),
  handOver: (id) => spPush('handOver', { id }),
  resetLink: (id) => spAsk('resetLink', { id }),
  block: (name) => spAsk('block', { name }),
  reportGroup: (id) => spAsk('reportGroup', { id }),
  close: spClose,
};

// Focus on something that is not a control: it takes it without joining the tab order, and draws no ring (social-people.css).
const spGoTo = (el) => { if (!el) return; if (!el.matches('button, a[href], input')) { el.setAttribute('tabindex', '-1'); el.setAttribute('data-sp-at', ''); } el.focus({ preventScroll: true }); };
const spLost = (el) => !el.isConnected || !!el.closest('.mcp-layer:not(.is-open)');
const spLand = (chain) => {
  for (const el of chain) {
    if (spLost(el)) continue;
    const keep = el.dataset.spKeep; const to = (keep !== undefined && el.querySelector('[data-sp-land]')) || (keep === 'any' && (el.querySelector('button, a[href], input') || el));
    const head = to || (el.matches('.mcp-pop') ? el.querySelector('h3') : el.matches('.sp-card') ? el.querySelector('h2') : el.matches('main') ? el.querySelector('h1') : null);
    if (head) return head;
  }
  return document.querySelector('main h1');
};
// closed: changes whenever a pop-up opens or closes, since closing one removes nothing from the page.
const useSpFocus = (closed) => {
  const at = React.useRef({ last: null, page: null }).current;
  const check = React.useRef(() => {
    const a = document.activeElement; if (!at.last || (a && a !== document.body && !spLost(a)) || !spLost(at.last[0])) return;
    const inPop = at.last.some((el) => el.matches('.mcp-pop') && !spLost(el)); const from = inPop ? at.last : at.page || [];
    spGoTo(!inPop && from.length && !spLost(from[0]) ? from[0] : spLand(from));
  }).current;
  React.useEffect(() => {
    let t = 0; const soon = () => { clearTimeout(t); t = setTimeout(check, 0); };
    const on = (e) => { const l = []; for (let x = e.target; x; x = x.parentElement) l.push(x); at.last = l; if (!e.target.closest('.mcp-layer')) at.page = l; };
    const seen = new MutationObserver(soon); seen.observe(document.body, { childList: true, subtree: true }); document.addEventListener('focusin', on, true);
    return () => { clearTimeout(t); seen.disconnect(); document.removeEventListener('focusin', on, true); };
  }, []);
  React.useEffect(() => { const t = setTimeout(check, 40); return () => clearTimeout(t); }, [closed]);
};

// back: false where what is behind no longer stands. land: the heading takes the focus as the panel opens, where the first control would be one that removes something.
const SpHead = ({ title, sub, back = true, land }) => {
  const el = React.useRef(null); const deep = back && SP_OPEN.stack.length > 1;
  // A panel that takes another's place takes the focus with it. The first one's goes to its first control 30ms after it opens (DS.Popup), so land comes after that.
  React.useEffect(() => {
    const go = () => el.current && el.current.focus({ preventScroll: true }); const first = !SP_OPEN.swapped; SP_OPEN.swapped = true;
    if (!first) { go(); return undefined; } if (!land) return undefined; const t = setTimeout(go, 45); return () => clearTimeout(t);
  }, []);
  return (
    <div className="sp-phead">
      {deep && <button type="button" className="gs-iconbtn" aria-label="Back" onClick={spBack}><DS.Icon name="back" /></button>}
      <div className="sp-pheadtx"><h3 ref={el} tabIndex={-1} className="mcp-t-card">{title}</h3>{sub && <p className="sp-sub">{sub}</p>}</div>
    </div>
  );
};
// A row of a panel that acts, as a menu's item does. done takes its place once pressed: what happened, and Undo.
const SpDo = ({ label, danger, onClick, done, onUndo }) => (
  <div data-sp-keep="any">{done
    ? <div className="sp-do is-done" role="status"><span>{done}</span>{onUndo && <DS.TextLink data-sp-land="" onClick={onUndo}>Undo</DS.TextLink>}</div>
    : <button type="button" className={'sp-do' + (danger ? ' is-danger' : '')} onClick={onClick}>{label}</button>}</div>);

// ---- One person --------------------------------------------------------------------------
const SpPerson = ({ name, group }) => {
  const soc = useSoc(); const [did, setDid] = React.useState({}); const p = soc.person(name); const g = soc.groups.find((x) => x.id === group);
  const was = React.useRef(p).current; const note = (k, v) => setDid((d) => ({ ...d, [k]: v }));
  const act = (k, done, run) => () => { const undo = run(); note(k, { done, onUndo: undo ? () => { undo(); note(k, null); } : null }); };
  const shared = p.groups.map((id) => soc.groups.find((x) => x.id === id).name);
  const how = [p.blocked ? 'Blocked' : p.friend && p.since ? 'Friends since ' + spSince(p.since) : p.requestIn ? 'Wants to be friends' : p.requestOut && !did.add ? 'You have asked to be friends' : null,
    shared.length ? 'With you in ' + spAnd(shared) : null].filter(Boolean);
  const mineToRun = g && (g.mine || did.owner);
  // What only looks or gives comes first; what takes somebody away stands apart, last.
  return (<>
    <SpHead land title={<SpName name={p.name} />} sub={how.map((x) => <span key={x}>{x}</span>)} />
    <div className="sp-pbody" data-sp-keep="">
      {p.requestIn && !did.decline && <div className="mcp-btn-pair"><DS.Button variant="secondary" onClick={act('decline', 'Declined', () => soc.decline(p.name))}>Decline</DS.Button><DS.Button onClick={() => soc.accept(p.name)}>Accept</DS.Button></div>}
      {!p.friend && !p.requestIn && !p.requestOut && !p.blocked && !did.remove && !did.decline && <DS.Button onClick={() => { soc.add(p.name); note('add', true); }}>Add a friend</DS.Button>}
      {did.add && p.requestOut && <p className="sp-line" role="status" data-sp-land="">Request sent.</p>}
      <div><div className="sp-dos">
        {did.decline && <SpDo {...did.decline} />}
        {p.requestOut && !did.add && <SpDo label="Cancel request" onClick={() => soc.cancel(p.name)} />}
        {mineToRun && (was.groups.includes(group) && !did.out) && <SpDo label="Make owner" onClick={act('owner', 'Owns ' + g.name + ' now', () => soc.handOver(group, p.name))} {...did.owner} />}
        {p.reported ? <SpDo done="Reported" /> : <SpDo label="Report" onClick={() => spPush('report', { name: p.name })} />}
      </div>
      <div className="sp-dos">
        {(p.friend || did.remove) && <SpDo label="Remove friend" onClick={act('remove', 'No longer friends', () => soc.remove(p.name))} {...did.remove} />}
        {mineToRun && !did.owner && <SpDo label={'Remove from ' + g.name} onClick={act('out', 'Removed from ' + g.name, () => soc.removeFromGroup(group, p.name))} {...did.out} />}
        {p.blocked ? <SpDo label="Unblock" onClick={() => soc.unblock(p.name)} /> : <SpDo label="Block" danger onClick={() => spOpen.block(p.name)} />}
      </div></div>
    </div>
  </>);
};
// The people of one place, or any list of them, each opening their own panel.
const SpPeopleList = ({ title, names, more, group }) => (<>
  <SpHead title={title} />
  <div className="sp-dos">{names.map((n) => <button key={n} type="button" className="sp-do is-name" onClick={() => spOpen.person(n, { group })}><span><SpName name={n} /></span><DS.Icon name="next" size={20} /></button>)}</div>
  {more > 0 && <p className="sp-line gs-muted">{'And ' + spN(more) + ' more.'}</p>}
</>);

const SP_REASONS = ['An offensive username', 'Harassment', 'Cheating', 'Something else'];
const SpReport = ({ name, sent }) => {
  const soc = useSoc(); const [why, setWhy] = React.useState(null); const [also, setAlso] = React.useState(false); const [bad, setBad] = React.useState(0); const first = React.useRef(null);
  React.useEffect(() => { if (bad) first.current.focus({ preventScroll: true }); }, [bad]);
  if (sent) return <><SpHead title="Report sent" back={!also} /><p className="sp-line" role="status">{'We’ll look into it.' + (also ? ' ' + name + ' is blocked.' : '')}</p><DS.Button key="close" variant="secondary" autoFocus onClick={spClose}>Close</DS.Button></>;
  const send = () => { if (!why) { setBad(bad + 1); return; } soc.report(name, why); if (also) soc.block(name); spPatch({ sent: true }); };
  const miss = bad > 0 && !why;
  // One of four is a row with a mark at its side, as in Leaderboards; the square box is kept for what can be ticked beside it.
  return (<>
    <SpHead title={<>Report <SpName name={name} /></>} />
    <div className="sp-dos" role="radiogroup" aria-label="Reason" aria-invalid={miss || undefined} aria-describedby={miss ? 'sp-why' : undefined}>{SP_REASONS.map((r, i) => (
      <label key={r} className={'sp-do sp-pick' + (why === r ? ' is-on' : '')}><input ref={i ? undefined : first} type="radio" name="sp-reason" checked={why === r} aria-describedby={miss && !i ? 'sp-why' : undefined} onChange={() => setWhy(r)} /><span>{r}</span></label>))}</div>
    {miss && <span className="mcp-fmsg" id="sp-why"><DS.Icon name="error" />Choose a reason.</span>}
    <div className="sp-ruled"><DS.Checkbox label="Block them too" checked={also} onChange={(e) => setAlso(e.target.checked)} /></div>
    <DS.Button key="send" onClick={send}>Send report</DS.Button>
  </>);
};

// ---- Inviting ------------------------------------------------------------------------------
// A link and its Copy. lines: a whole message to copy in place of the bare link, shown as it will be pasted, as the Share pop-up shows it.
export const SpLink = ({ label, link, lines }) => {
  const [copied, setCopied] = React.useState(null); const text = lines ? lines.join('\n') : link;
  const copy = () => Promise.resolve(lbCopy([text])).then((ok) => ok && setCopied(text)); const button = { done: copied === text, doneLabel: 'Copied', onClick: copy };
  if (lines) return <div className="sp-link is-lines"><GsShareText lines={lines} /><DS.Button {...button}>Copy</DS.Button></div>;
  return (
    <div className="sp-link">
      {label && <span className="gs-field-label">{label}</span>}
      <div className="sp-linkrow"><span className="sp-linktext">{link.replace('https://', '')}</span><DS.Button {...button}>Copy link</DS.Button></div>
    </div>
  );
};
const SP_ADD_ERROR = {
  format: 'A username is 3 to 16 letters, numbers or underscores, and starts with a letter.', self: 'That’s your own username.', friend: 'You’re already friends.', sent: 'You’ve already asked them.',
  blocked: 'You’ve blocked them. Unblock them on the Friends page first.',
};
// By username. The answer is the same whether or not anyone has that name.
const SpAddName = ({ label = 'Or add by username' }) => {
  const soc = useSoc(); const [v, setV] = React.useState(''); const [err, setErr] = React.useState(null); const [ok, setOk] = React.useState(null); const el = React.useRef(null);
  const send = (e) => { e.preventDefault(); const r = soc.add(v); if (r.error) { setOk(null); setErr(SP_ADD_ERROR[r.error]); el.current.focus({ preventScroll: true }); return; } setErr(null); setOk(r.accepted ? 'You’re friends now.' : 'Request sent.'); setV(''); };
  return (
    <form className="sp-addname" onSubmit={send} noValidate>
      <DS.TextField label={label} value={v} inputRef={el} error={err || undefined} autoComplete="off" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={32} onChange={(e) => { setV(e.target.value); setErr(null); setOk(null); }} />
      <DS.Button type="submit" variant="secondary">Send request</DS.Button>
      {ok && <p className="sp-line sp-addok" role="status"><DS.Icon name="check" size={20} />{ok}</p>}
    </form>
  );
};
// A list longer than its panel is cut through the middle of a row, never between two, so it is seen to go on.
const useSpCut = () => {
  const el = React.useRef(null);
  React.useLayoutEffect(() => {
    const list = el.current; const body = list && list.closest('.mcp-pop-body'); if (!body) return undefined;
    const cut = () => {
      body.style.maxHeight = ''; if (body.scrollHeight <= body.clientHeight + 1) return;
      const foot = body.querySelector('.sp-pfoot'); const fold = body.getBoundingClientRect().bottom - (foot ? foot.offsetHeight - 4 : 0);
      const at = [...list.children].map((x) => x.getBoundingClientRect()).map((b) => ({ top: b.top + body.scrollTop, h: b.height })).filter((b) => b.top < fold).pop(); if (!at) return;
      const over = fold - at.top - at.h / 2; const style = getComputedStyle(body); const pad = style.boxSizing === 'border-box' ? 0 : parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      body.style.maxHeight = body.clientHeight - pad - (over < 0 ? over + at.h : over) + 'px';
    };
    cut(); const ro = new ResizeObserver(cut); ro.observe(body.closest('.mcp-layer')); return () => { ro.disconnect(); body.style.maxHeight = ''; };
  }, []);
  return el;
};
const SpTicks = ({ label, names, on, set }) => { const el = useSpCut(); return (
  <fieldset className="sp-ticks"><legend className="gs-field-label">{label}</legend>
    <div ref={el}>{names.map((n) => <DS.Checkbox key={n} label={<SpName name={n} />} checked={on.includes(n)} onChange={() => set(on.includes(n) ? on.filter((x) => x !== n) : [...on, n])} />)}</div></fieldset>
); };
// Opened from a finished play (sid), what is copied is that play's own spoiler-free result with your link for its last line, so the invitation is a challenge.
const spChallenge = (sid, link) => { const s = sid && GS_SESSIONS[sid]; const l = s && gsShareText(s); return l ? [...l.slice(0, -1), link] : null; };
const spInviteTitle = (soc, { kind, id, sid, fresh }) => (kind === 'friend' ? (sid ? 'Invite a friend' : 'Add a friend') : (fresh === 'made' ? '' : 'Invite to ') + spSetName(soc, id));
const SpInvite = ({ kind, id, sid, fresh }) => {
  const soc = useSoc(); const [on, setOn] = React.useState([]); const [added, setAdded] = React.useState(0); const gs = useGs();
  if (kind === 'friend') return (<>
    <SpHead title={spInviteTitle(soc, { kind, id, sid, fresh })} />
    <SpLink label={sid ? null : 'Your link'} link={soc.link} lines={spChallenge(sid, soc.link)} />
    <SpAddName />
  </>);
  const g = soc.groups.find((x) => x.id === id); if (!g) return null;
  const rest = g.mine ? soc.friends.map((f) => f.name).filter((n) => !g.members.includes(n)) : [];
  const add = () => { on.forEach((n) => soc.addToGroup(id, n)); setAdded(on.length); setOn([]); };
  return (<>
    <SpHead title={spInviteTitle(soc, { kind, id, sid, fresh })} />
    <SpLink label={fresh === 'link' ? 'New link. The old one has stopped working.' : sid ? null : 'Group link'} link={g.link} lines={spChallenge(sid, g.link)} />
    {fresh === 'made' ? <DS.Button variant="secondary" onClick={() => { spClose(); gs.go('group', { id }); }}>Go to group</DS.Button> : <>
      {rest.length > 0 && <SpTicks label="Or add friends" names={rest} on={on} set={(v) => { setOn(v); setAdded(0); }} />}
      {(on.length > 0 || added > 0) && <div className="sp-pfoot" data-sp-keep="">{on.length ? <DS.Button onClick={add}>{'Add ' + on.length + (on.length === 1 ? ' friend' : ' friends')}</DS.Button> : <p className="sp-line sp-addok" role="status" data-sp-land=""><DS.Icon name="check" size={20} />{added + (added === 1 ? ' friend' : ' friends') + ' added.'}</p>}</div>}
    </>}
  </>);
};
// A name and ticks outlive the panel, so a stray tap on the dim loses nothing: kept until the group is made or the page is left.
let SP_DRAFT = { name: '', on: [] };
const SpNewGroup = () => {
  const soc = useSoc(); const [name, setName] = React.useState(SP_DRAFT.name); const [bad, setBad] = React.useState(false); const el = React.useRef(null);
  const [on, setOn] = React.useState(() => SP_DRAFT.on.filter((n) => soc.friends.some((f) => f.name === n))); React.useEffect(() => { SP_DRAFT = { name, on }; }, [name, on]);
  const make = (e) => { e.preventDefault(); const id = soc.newGroup(name, on); if (!id) { setBad(true); el.current.focus({ preventScroll: true }); return; } SP_DRAFT = { name: '', on: [] }; spSet({ stack: [{ kind: 'invite', props: { kind: 'group', id, fresh: 'made' }, key: SP_OPEN.n + 1 }] }); };
  return (
    <form className="sp-pform" onSubmit={make} noValidate>
      <SpHead title="New group" />
      <DS.TextField label="Name" value={name} inputRef={el} maxLength={40} autoComplete="off" error={bad && !name.trim() ? 'Give the group a name.' : undefined} onChange={(e) => setName(e.target.value)} />
      {soc.friends.length > 0 && <SpTicks label="Friends" names={soc.friends.map((f) => f.name)} on={on} set={setOn} />}
      <div className="sp-pfoot"><DS.Button type="submit">Make group</DS.Button></div>
    </form>
  );
};

// ---- Whose board: Friends, each group, Everyone ----------------------------------------------
// Delve has no leaderboard, only what became of everyone.
const spWhoTitle = (gid) => (!gid ? 'Your people' : gid === 'delve' ? 'How others fared' : 'Leaderboards');
const SpWho = ({ gid, back, who, onPick }) => {
  const soc = useSoc(); const sets = ['friends', ...soc.groups.map((g) => g.id), 'all'];
  return (<>
    <SpHead title={spWhoTitle(gid)} />
    <div className="sp-dos sp-who">{sets.map((w) => (
      <button key={w} type="button" className={'sp-do' + (w === who ? ' is-on' : '')} aria-current={w === who || undefined} onClick={() => { spClose(); if (onPick) onPick(w); }}><span>{spSetName(soc, w)}</span>{gid && <span className="sp-stand">{spStanding(soc, gid, w, back)}</span>}</button>))}</div>
    <DS.TextLink onClick={() => spOpen.newGroup()}>New group</DS.TextLink>
  </>);
};

// Handing a group over, from its own Options.
const SpHandOver = ({ id }) => {
  const soc = useSoc(); const g = soc.groups.find((x) => x.id === id); const [did, setDid] = React.useState(null); if (!g) return null;
  const give = (n) => { const undo = soc.handOver(id, n); setDid({ done: n + ' owns it now', onUndo: undo && (() => { undo(); setDid(null); }) }); };
  return (<>
    <SpHead land title={'Hand over ' + g.name} />
    <div className="sp-dos" data-sp-keep="">{did ? <SpDo {...did} /> : g.members.filter((n) => n !== soc.me.name).sort((x, y) => x.localeCompare(y, undefined, { sensitivity: 'base' })).map((n) => <button key={n} type="button" className="sp-do is-name" aria-label={'Make ' + n + ' the owner'} onClick={() => give(n)}><span><SpName name={n} /></span></button>)}</div>
  </>);
};

const SP_PANELS = { person: SpPerson, people: SpPeopleList, report: SpReport, invite: SpInvite, newGroup: SpNewGroup, who: SpWho, handOver: SpHandOver };
// The same words as each panel's heading.
const SP_LABEL = { person: (soc, p) => p.name, people: (soc, p) => p.title, report: (soc, p) => (p.sent ? 'Report sent' : 'Report ' + p.name), invite: spInviteTitle, newGroup: () => 'New group', who: (soc, p) => spWhoTitle(p.gid),
  handOver: (soc, p) => 'Hand over ' + spSetName(soc, p.id) };

// ---- Dialogs: one question, or one short edit ----
const SpRename = ({ id }) => {
  const soc = useSoc(); const g = soc.groups.find((x) => x.id === id); const [v, setV] = React.useState(g ? g.name : ''); const [bad, setBad] = React.useState(0); const el = React.useRef(null);
  React.useEffect(() => { if (bad) el.current.focus({ preventScroll: true }); }, [bad]); if (!g) return null;
  const save = (e) => { e.preventDefault(); if (!v.trim()) { setBad(bad + 1); return; } soc.rename(id, v); spClose(); };
  return <form className="sp-pform" onSubmit={save} noValidate><DS.TextField label="Group name" value={v} inputRef={el} maxLength={40} autoComplete="off" error={bad > 0 && !v.trim() ? 'Give the group a name.' : undefined} onChange={(e) => setV(e.target.value)} />
    <div className="mcp-btn-pair"><DS.Button variant="secondary" onClick={spClose}>Cancel</DS.Button><DS.Button type="submit">Save name</DS.Button></div></form>;
};
const SpAsk = ({ text, no, yes, onYes, danger = true }) => <><p>{text}</p><div className="mcp-btn-pair"><DS.Button variant="secondary" onClick={() => spSet({ dialog: null })}>{no}</DS.Button><DS.Button variant={danger ? 'danger' : 'main'} onClick={onYes}>{yes}</DS.Button></div></>;
const SP_DIALOGS = {
  rename: { title: () => 'Rename group', Body: SpRename },
  block: { title: (soc, p) => 'Block ' + p.name + '?', Body: ({ name }) => { const soc = useSoc(); return <SpAsk text={(soc.person(name).friend ? 'You’ll stop being friends and won’t' : 'You won’t') + ' see each other anywhere. They aren’t told.'} no="Cancel" yes="Block" onYes={() => { soc.block(name); spClose(); }} />; } },
  leave: { title: (soc, p) => 'Leave ' + spSetName(soc, p.id) + '?', Body: ({ id }) => {
    const soc = useSoc(); const g = soc.groups.find((x) => x.id === id); if (!g) return null; const next = g.members.find((n) => n !== soc.me.name);
    return <SpAsk text={!next ? 'You’re the only one in it, so the group ends.' : g.mine ? next + ' becomes its owner. The group’s link lets you back in.' : 'The group’s link lets you back in.'} no="Stay" yes="Leave group" onYes={() => { spClose(); soc.leave(id); }} />; } },
  resetLink: { title: () => 'Reset the link?', Body: ({ id }) => { const soc = useSoc();
    return <SpAsk text="The old link stops working. Anyone you’ve sent it to will need the new one." no="Keep it" yes="Reset link" onYes={() => { soc.resetLink(id); spSet({ dialog: null }); spPush('invite', { kind: 'group', id, fresh: 'link' }); }} />; } },
  reportGroup: { title: (soc, p) => (p.sent ? 'Report sent' : 'Report this name?'), Body: ({ id, sent }) => {
    const soc = useSoc(); const look = 'We’ll look at “' + spSetName(soc, id) + '”.';
    return sent ? <><p role="status">{look}</p><DS.Button variant="secondary" autoFocus onClick={spClose}>Close</DS.Button></>
      : <SpAsk text={look + ' The group isn’t told.'} no="Cancel" yes="Report name" danger={false} onYes={() => { soc.report('group ' + id, 'Group name'); spAsk('reportGroup', { id, sent: true }); }} />; } },
};

// Mounted once, by main.jsx. Both pop-ups keep their last content while they close.
export const SpPanels = () => {
  const gs = useGs(); const soc = useSoc(); const [, bump] = React.useState(0); const last = React.useRef({});
  React.useEffect(() => { const f = () => bump((n) => n + 1); spSubs.add(f); return () => spSubs.delete(f); }, []);
  // A panel never outlives the page it was opened on, or the account.
  React.useEffect(() => { SP_DRAFT = { name: '', on: [] }; if (SP_OPEN.stack.length || SP_OPEN.dialog) spClose(); }, [gs.route, gs.view === 'out']);
  const top = SP_OPEN.stack[SP_OPEN.stack.length - 1]; const dlg = SP_OPEN.dialog;
  if (!top) SP_OPEN.swapped = false;
  useSpFocus([!!top, !!dlg].join());
  if (top) last.current.panel = top; if (dlg) last.current.dialog = dlg;
  const p = last.current.panel; const d = last.current.dialog; const Body = p && SP_PANELS[p.kind]; const D = d && SP_DIALOGS[d.kind];
  return (<>
    <DS.Popup kind="panel" open={!!top} busy={!!dlg} onClose={spClose} label={p ? SP_LABEL[p.kind](soc, p.props) : 'People'}>{Body && <Body key={p.key} {...p.props} />}</DS.Popup>
    <DS.Popup open={!!dlg} onClose={() => spSet({ dialog: null })} title={D ? D.title(soc, d.props) : ''}>{D && <D.Body key={d.key} {...d.props} />}</DS.Popup>
  </>);
};

// ---- Boards ---------------------------------------------------------------------------------
// Several people are a panel listing them; one is theirs. A row with nobody else in it is not a control.
const SpRow = ({ others, more, title, group, className, label, children }) => (others.length
  ? <button type="button" className={'sp-row is-link ' + className} aria-label={label} onClick={() => spOpen.people({ title, names: others, more, group })}>{children}<DS.Icon name="next" size={20} className="sp-go" /></button>
  : <div className={'sp-row ' + className}>{children}<span className="sp-go" /></div>);
// Names as a ruled grid, each cell a control that opens its person. You are not one.
export const SpPeopleGrid = ({ people, group, owner }) => { const soc = useSoc(); return (
  <ul className="sp-people">{people.map((n) => { const body = <span className="sp-cellnm">{n === soc.me.name ? <SpYou /> : <span className="sp-who1"><SpName name={n} /></span>}{n === owner && <span className="sp-owner">Owner</span>}</span>;
    return <li key={n}>{n === soc.me.name ? <div className="sp-cell">{body}</div> : <button type="button" className="sp-cell" onClick={() => spOpen.person(n, { group })}>{body}<DS.Icon name="next" size={20} className="sp-go" /></button>}</li>; })}</ul>); };
// A list that opens in place. from: the first row left out, which takes the focus from the link that showed it.
const useSpAll = (key) => {
  const [all, setAll] = React.useState(false); const box = React.useRef(null); const from = React.useRef(null); React.useEffect(() => setAll(false), [key]);
  React.useEffect(() => { if (!all || from.current === null || !box.current) return; const row = box.current.children[from.current]; from.current = null; if (row) spGoTo(row.querySelector('button') || row.firstElementChild); }, [all]);
  return { all, box, link: (label, first) => <DS.TextLink onClick={() => { from.current = first; setAll(true); }}>{label}</DS.TextLink> };
};
// Where a board leaves rows out: its own link opens them in place, onAll does something else, and null draws none.
const spMore = (onAll, link, first) => (onAll === null ? null : onAll ? <DS.TextLink onClick={onAll}>All results</DS.TextLink> : link('All results', first));
// More people than this and a list of them shows its first eight.
const SP_LONG = 10; const SP_TOP = 8;
const spGroupOf = (who) => (who === 'friends' || who === 'all' ? undefined : who);

const SpNobody = ({ b }) => <p className="sp-line gs-muted">{'Nobody has ' + spDid(b) + ' this one yet.'}</p>;
// Before you have finished: who has, and nothing about how it went. A locked game gives the count alone.
const SpPlayed = ({ b, who }) => {
  const soc = useSoc(); const n = b.total; const today = b.edition.back === 0 ? (b.gid === 'delve' ? ' this week' : ' today') : '';
  if (!n) return b.locked ? <SpPassLine gid={b.gid} /> : <SpNobody b={b} />;
  const known = who === 'all' ? b.rows.filter((r) => r.friend).length : 0;
  const line = <p className="sp-line">{(who === 'friends' ? spN(n) + (n === 1 ? ' friend has' : ' friends have') : spPeople(n) + (n === 1 ? ' has' : ' have')) + ' ' + spDid(b) + today + (known && !b.locked ? ', ' + (n === 1 ? 'a friend' : known + ' of them ' + (known === 1 ? 'a friend' : 'friends')) : '') + '.'}</p>;
  if (b.locked || !soc.me) return <>{line}{b.locked && <SpPassLine gid={b.gid} />}</>;
  const names = b.rows.filter((r) => who !== 'all' || r.friend);
  return <>{line}{names.length > 0 && <SpPeopleGrid people={names.map((r) => r.name)} group={spGroupOf(who)} />}</>;
};
// Delve has no order: a line a person, you first, then friends, then others.
const SpFates = ({ b, who, limit, onAll }) => {
  const { all, box, link } = useSpAll(who); const top = limit || (b.rows.length > SP_LONG ? SP_TOP : Infinity); const cut = !all && b.rows.length > top;
  const rows = cut ? b.rows.slice(0, top) : b.rows; const rest = b.total - rows.length;
  return (<>
    <ul ref={box} className={'sp-rows' + (rows.some((r) => !r.me) ? '' : ' is-flat')}>{rows.map((r) => (
      <li key={r.name}><SpRow others={r.me ? [] : [r.name]} group={spGroupOf(who)} className="sp-fate">
        <span className="sp-who1">{r.me ? <SpYou /> : <SpName name={r.name} />}</span><span className="sp-hero">{r.hero}</span><span className="sp-res">{r.result.short}</span>
      </SpRow></li>))}</ul>
    {cut ? spMore(onAll, link, top) : rest > 0 && <p className="sp-line gs-muted">{'And ' + spN(rest) + ' more.'}</p>}
  </>);
};
// The leaderboard: a row for each place, so a tie is one line. Not solved comes last, without a place. A long board shows its top, then you.
// names: how many people a row names, you among them, before it counts the rest.
// From a hundred people a place is a crowd's, not a rank, so the row leads with its result and no place is drawn; nor is one where only you have finished.
export const SpPlaces = ({ gid, who = 'friends', back = 0, limit, names: most, onAll }) => {
  const soc = useSoc(); const b = soc.board(gid, who, back); const { all, box, link } = useSpAll([gid, who, back].join());
  if (b.hidden) return <SpPlayed b={b} who={who} />;
  if (!b.total) return <SpNobody b={b} />;
  if (!b.ranked) return <SpFates b={b} who={who} limit={limit} onAll={onAll} />;
  const me = soc.me.name; const rows = [];
  // Salvage alone says how near a miss came, among results counted in dives.
  const said = (r) => (gid === 'salvage' && !r.ok ? r.short + ' found' : r.short);
  b.places.forEach((p) => { const prev = rows[rows.length - 1]; const miss = !p.result.ok; const names = p.names.filter((n) => n !== me); const mine = names.length < p.names.length;
    if (miss && prev && prev.miss && prev.short === said(p.result)) { prev.names.push(...names); prev.count += p.count; prev.mine = prev.mine || mine; } else rows.push({ key: p.place, place: p.place, miss, short: said(p.result), detail: miss || /^No /.test(p.result.detail) ? '' : p.result.detail.replace(/ wrong guess(es)?$/, ' wrong'), names, count: p.count, mine }); });
  // A row of several places' misses is in the same order as any other: friends, then others, A to Z (you are drawn first).
  const isFriend = (n) => soc.friends.some((f) => f.name === n);
  rows.filter((r) => r.miss).forEach((r) => r.names.sort((x, y) => isFriend(y) - isFriend(x) || x.localeCompare(y, undefined, { sensitivity: 'base' })));
  const at = rows.findIndex((r) => r.mine); const long = b.total > 60; const top = limit || (long ? 3 : Infinity); const show = new Set(rows.keys());
  if (!all && rows.length > top) { const near = long ? 1 : 0; rows.forEach((_, i) => { if (i >= top && !(at >= 0 && Math.abs(i - at) <= near)) show.delete(i); }); rows.forEach((_, i) => { if (!show.has(i) && show.has(i - 1) && show.has(i + 1)) show.add(i); }); }
  const some = show.size < rows.length; let last = -1;
  const crowd = who === 'all' && b.total >= 100; const lone = b.total === 1; const first = [...rows.keys()].find((i) => !show.has(i));
  const numbered = (r) => !r.miss && !crowd && !lone; const digits = Math.max(...rows.filter(numbered).map((r) => String(r.place).length), 1);
  return (<>
    <ol ref={box} className={'sp-rows sp-places' + (crowd ? ' is-crowd' : lone ? ' is-lone' : '') + (rows.some((r, i) => show.has(i) && r.names.length) ? '' : ' is-flat')} style={{ '--sp-n': digits > 2 ? '40px' : '28px' }}>{rows.map((r, i) => { if (!show.has(i)) return null; const gap = i - last > 1; last = i;
      const known = r.names.filter(isFriend).length; const own = r.mine ? 1 : 0; const names = r.names.slice(0, most ? Math.max(1, most - own) : who === 'all' ? Math.max(3 - own, known) : undefined);
      const more = r.count - names.length - own; const place = (r.count > 1 ? 'Joint ' : '') + spOrd(r.place); const title = numbered(r) ? place : r.short;
      return (
        <li key={r.key} className={gap ? 'is-gap' : undefined}>
          <SpRow others={r.names} more={r.count - r.names.length - own} title={title} group={spGroupOf(who)} className="sp-place" label={[title, r.short, r.detail, [...(r.mine ? ['you'] : []), ...names].join(', ') + (more > 0 ? ' and ' + spN(more) + ' more' : '')].filter((x, k, l) => x && l.indexOf(x) === k).join(', ')}>
            {!crowd && !lone && <span className="sp-n">{numbered(r) ? spN(r.place) : ''}</span>}
            <span className="sp-nms">{r.mine && <SpYou />}{names.map((n) => <span key={n} className="sp-who1"><SpName name={n} /></span>)}{more > 0 && <span className="sp-more">{names.length || r.mine ? 'and ' + spN(more) + ' more' : spPeople(more)}</span>}</span>
            <span className={'sp-res' + (r.miss ? ' is-miss' : '')}><span>{r.short}</span>{r.detail && <small>{r.detail}</small>}</span>
          </SpRow>
        </li>); })}</ol>
    {some && spMore(onAll, link, first)}
  </>);
};

// Everyone's results as flat bars, one row a result, in the game's own order. A handful of people are counted, and drawn against eight, so they never look like a crowd.
// Each label says what it counts, so a row of bars is never read as a list of places.
const SP_BAR = { won: 'Rescued', ritual: 'Too late', fell: 'Fell', 'No wrong guesses': '0 wrong', '5 or more wrong': '5+ wrong' };
export const spBarLabel = (x) => SP_BAR[x.bin] || SP_BAR[x.label] || (/^\d+$/.test(x.label) ? x.label + (x.label === '1' ? ' guess' : ' guesses') : x.label);
export const SpBars = ({ gid, back = 0 }) => {
  const soc = useSoc(); const l = soc.spread(gid, back); const b = soc.board(gid, 'all', back); if (!l.length || b.total < 2) return null;
  const few = b.total < 20; const most = Math.max(few ? 8 : 1, ...l.map((x) => x.count));
  return (
    <ul className="sp-bars" style={{ '--sp-me': (l.find((x) => x.me) || { count: 0 }).count / most || 0.001 }}>{l.map((x) => { const pc = Math.round(x.share * 100); const say = few ? spN(x.count) : x.count && !pc ? '<1%' : pc + '%';
      return <li key={x.bin} className={x.me ? 'is-me' : undefined}><span className="sp-barlabel">{spBarLabel(x)}</span><span className="sp-bar">{x.count > 0 && <i style={{ '--w': x.count / most }} />}{x.me && <SpYou />}</span><span className="sp-barsay">{say}</span></li>; })}</ul>
  );
};

// One game's days, in order: Monday to Sunday, or with last the seven that end today: [{ back, name, future, cells: { [person]: cell } }]. The store keeps weeks from Monday, so those are read from two.
export const spDays = (soc, gid, who, last = true) => {
  const of = (n) => { const w = soc.week(gid, who, n); return w.days.map((d, i) => ({ back: d.back, name: d.label, future: d.future, cells: Object.fromEntries(w.rows.map((r) => [r.name, r.cells[i]])) })); };
  return last ? [...of(1), ...of(0)].filter((d) => d.back >= 0 && d.back < 7) : of(0);
};
// Whether a cell is ruled as its column's best: first place on that leaderboard, the hint that parts a tie counted, so the two never disagree. A tick is all Accuse shows, so it rules none.
export const spRuled = (gid, c) => gid !== 'mystery' && c.state === 'done' && c.best;
const spOn = (c) => c.state === 'done' || c.state === 'hidden';
// One game across a week: people down, days across. The day's best is underlined; a day still face down to you shows only that they played.
const SpMark = ({ gid, c, ruled }) => { const say = (t) => t + (ruled ? ', the day’s best' : '');
  return c.mark === 'X' ? <DS.Icon name="close" size={16} label={spMissed(gid)} className="is-miss" /> : gid === 'mystery' ? <DS.Icon name="check" size={20} label={c.long} /> : <span aria-label={say(c.long)} role="img">{c.mark}</span>; };
// title: draws it in a card of its own under that title, so where there is no week to show there is no empty card either. days: 'week', Monday to Sunday, or 'last', the seven that end today.
// back: the day in view, in bold.
export const SpWeek = ({ gid, who, title, back = 0, days = 'week' }) => {
  const soc = useSoc(); const { all, box, link } = useSpAll([gid, who].join()); if (gid === 'delve' || !soc.me) return null; const cols = spDays(soc, gid, who, days === 'last'); const b = soc.board(gid, who);
  // You first, then A to Z; a list too long to show whole puts who has played most first, so those eight are the week's.
  const list = soc.week(gid, who).rows.map((r) => ({ name: r.name, me: r.me, played: cols.filter((d) => spOn(d.cells[r.name])).length }));
  const on = list.filter((r) => r.me || r.played); const long = on.length > SP_LONG; if (b.locked || on.length < 2) return null;
  const rows = on.sort((a, c) => c.me - a.me || (long ? c.played - a.played : 0) || a.name.localeCompare(c.name, undefined, { sensitivity: 'base' })).slice(0, long && !all ? SP_TOP : undefined);
  const at = (d) => d.back === back && !d.future;
  const table = (<>
    <div className="sp-weekbox"><table className="sp-week"><thead><tr><td />{cols.map((d) => <th key={d.back} scope="col" className={at(d) ? 'is-today' : undefined} aria-current={at(d) ? 'date' : undefined}><span aria-hidden="true">{d.name[0]}<span>{d.name.slice(1)}</span></span><span className="gs-vh">{d.name}</span></th>)}</tr></thead>
      <tbody ref={box}>{rows.map((r) => <tr key={r.name}><th scope="row">{r.me ? <SpYou /> : <SpName name={r.name} />}</th>
        {cols.map((d) => { const c = d.cells[r.name]; const ruled = spRuled(gid, c);
          return <td key={d.back} className={ruled ? 'is-best' : undefined}>{c.state === 'done' ? <span className="sp-mark"><SpMark gid={gid} c={c} ruled={ruled} /></span> : c.state === 'hidden' ? <i className="sp-face" role="img" aria-label="Played" /> : null}</td>; })}</tr>)}</tbody></table></div>
    {long && !all && link('Show all', SP_TOP)}
  </>);
  return title ? <SpCard title={title}>{table}</SpCard> : table;
};

// Earlier, the day, later. An arrow with nowhere to go is not drawn, and its space stays, so the other never moves.
export const SpStepper = ({ gid, back = 0, onChange }) => {
  const soc = useSoc(); const l = soc.editions(gid); const e = l[Math.min(back, l.length - 1)];
  const arrow = (to, label) => (l[to] ? <button type="button" className={'gs-iconbtn' + (label === 'Earlier' ? ' is-back' : '')} aria-label={label + ', ' + l[to].day} onClick={() => onChange(to)}><DS.Icon name="next" /></button> : <span className="gs-iconbtn-space" />);
  if (l.length < 2) return <span className="sp-step is-one">{e.day}</span>;
  return <div className="sp-step" role="group" aria-label="Edition" data-sp-keep="any">{arrow(e.back + 1, 'Earlier')}<span aria-live="polite">{e.back < 2 ? e.day : e.short}</span>{arrow(e.back - 1, 'Later')}</div>;
};

// ---- Pages -----------------------------------------------------------------------------------
// The two columns follow the page's width (900px, as .lb-lay), and the parts' order follows the columns, so reading and tab order match what is seen.
const useSpWide = () => { const [w, set] = React.useState(null); const el = React.useRef(null);
  React.useLayoutEffect(() => { const root = el.current && el.current.closest('.gs-root'); if (!root) return undefined; const f = () => set(root.offsetWidth >= 900); f(); const ro = new ResizeObserver(f); ro.observe(root); return () => ro.disconnect(); }, []);
  return [el, !!w]; };
// Requests waiting, and what was answered here: an answered one stays in its place, saying what became of it, until you leave the page.
export const useSpRequests = () => { const soc = useSoc(); const [did, setDid] = React.useState({}); const seen = React.useRef([]); soc.requestsIn.forEach((r) => { if (!seen.current.includes(r.name)) seen.current.push(r.name); });
  return { list: seen.current.filter((n) => did[n] || soc.requestsIn.some((r) => r.name === n)), did, set: (n, v) => setDid((d) => ({ ...d, [n]: v })) }; };
// quiet: the page has something else to press first.
export const SpRequests = ({ list, did, set, quiet }) => { const soc = useSoc(); return (
  <SpCard className="sp-reqs" aria-label="Friend requests"><ul className="sp-rows">{list.map((n) => { const d = did[n]; return (
    <li key={n} className="sp-req" data-sp-keep="">
      <span className="sp-reqname"><button type="button" className="sp-nm" onClick={() => spOpen.person(n)}><span><SpName name={n} /></span></button><span className="sp-sub" role="status" data-sp-land={d && !d.undo ? '' : undefined}>{d ? d.done : 'Wants to be friends'}</span></span>
      {d ? d.undo && <DS.TextLink data-sp-land="" aria-label={'Undo declining ' + n} onClick={() => { d.undo(); set(n, null); }}>Undo</DS.TextLink>
        : <span className="sp-reqacts mcp-menu-wrap"><DS.TextLink data-sp-land="" aria-label={'Decline ' + n} onClick={() => set(n, { done: 'Declined', undo: soc.decline(n) })}>Decline</DS.TextLink>
          {/* One request is the page's main thing to do; several are a list. */}
          <DS.Button variant={quiet || list.length > 1 ? 'secondary' : 'main'} aria-label={'Accept ' + n} onClick={() => { soc.accept(n); set(n, { done: 'You’re friends now' }); }}>Accept</DS.Button></span>}
    </li>); })}</ul></SpCard>); };
const SP_SEEN = 'Nobody sees your guesses, name or email.';

// The Friends page. today: a concept's own part, first in the wide column.
export const SpFriends = ({ today }) => {
  const soc = useSoc(); const gs = useGs(); const [el, wide] = useSpWide(); const req = useSpRequests(); const alone = !soc.friends.length && !soc.groups.length;
  const greet = spTakeGreeting('friend');
  const asked = soc.requestsOut.length > 0 && <ul className="sp-asked">{soc.requestsOut.map((r) => <li key={r.name}><span className="gs-muted"><SpName name={r.name} />{', asked ' + spWhen(r.when)}</span><DS.TextLink aria-label={'Cancel request to ' + r.name} onClick={() => soc.cancel(r.name)}>Cancel</DS.TextLink></li>)}</ul>;
  const parts = {
    greet: greet && <SpGreet key="greet" text={'You and ' + greet + ' are friends.'} who="friends" />,
    today,
    req: req.list.length > 0 && <SpRequests key="req" {...req} />,
    start: alone && <SpCard key="start" title="Compare with people you know"><p className="sp-line">Everyone plays the same puzzle. Add someone, and you’ll see how you both did.</p><div className="sp-pair"><SpLink label="Your link" link={soc.link} /><SpAddName /></div>{asked}</SpCard>,
    groups: soc.groups.length > 0 && <SpCard key="groups" title={soc.groups.length + (soc.groups.length === 1 ? ' group' : ' groups')}><DS.RowList label="Groups">{soc.groups.map((g) => <DS.ListRow key={g.id} title={g.name} meta={spPeople(g.members.length)} onClick={() => gs.go('group', { id: g.id })} />)}</DS.RowList></SpCard>,
    friends: !alone && (soc.friends.length > 0 || asked) && <SpCard key="friends" title={soc.friends.length ? soc.friends.length + (soc.friends.length === 1 ? ' friend' : ' friends') : 'Friends'}>{soc.friends.length > 0 && <SpPeopleGrid people={soc.friends.map((f) => f.name)} />}{asked}</SpCard>,
    seen: <SpCard key="seen" className="sp-seen" title="Who sees you"><DS.Checkbox label="Show my username to everyone" checked={soc.me.visible} onChange={(e) => soc.setVisible(e.target.checked)} /><p className="sp-sub">{'Friends and people in your groups see your username and results. ' + SP_SEEN}</p></SpCard>,
    blocked: soc.blocked.length > 0 && <SpCard key="blocked" title="Blocked"><ul className="sp-asked">{soc.blocked.map((n) => <li key={n}><span className="gs-muted"><SpName name={n} /></span><DS.TextLink aria-label={'Unblock ' + n} onClick={() => soc.unblock(n)}>Unblock</DS.TextLink></li>)}</ul></SpCard>,
  };
  const of = (l) => l.map((k) => parts[k]).filter(Boolean);
  return (
    <main ref={el} className="gs-wrap gs-main">
      <div className="sp-head"><h1 className="gs-h1">Friends</h1><div className="sp-headlinks">{!alone && <DS.TextLink onClick={() => spOpen.invite()}>Add a friend</DS.TextLink>}<DS.TextLink onClick={() => spOpen.newGroup()}>New group</DS.TextLink></div></div>
      {wide ? <div className="sp-cols"><div>{of(['greet', 'today', 'req', 'start', 'friends'])}</div><div>{of(['groups', 'seen', 'blocked'])}</div></div>
        : <div className="sp-cols">{of(['greet', 'today', 'req', 'start', 'groups', 'friends', 'seen', 'blocked'])}</div>}
    </main>
  );
};

// The group page. today: the concept's own part, once there is somebody to compare with.
export const SpGroup = ({ id, today }) => {
  const soc = useSoc(); const gs = useGs(); const g = soc.groups.find((x) => x.id === id); const greet = spTakeGreeting('group', id); if (!g) return null; const alone = g.members.length === 1;
  const items = [...(g.mine ? [{ label: 'Rename', onSelect: () => spOpen.rename(id) }, ...(alone ? [] : [{ label: 'Hand over', onSelect: () => spOpen.handOver(id) }]), { label: 'Reset link', onSelect: () => spOpen.resetLink(id) }] : []),
    ...(g.mine ? [] : [soc.person('group ' + id).reported ? { label: 'Name reported', onSelect: () => spAsk('reportGroup', { id, sent: true }) } : { label: 'Report the name', onSelect: () => spOpen.reportGroup(id) }]),
    { label: 'Leave group', danger: true, onSelect: () => spOpen.leave(id) }];
  const starter = g.starter && (g.starter === soc.me.name ? 'you' : g.starter);
  return (<>
    <div className="gs-wrap gs-backbar" style={{ paddingTop: 24 }}><LbBack label="Friends" onClick={() => gs.go('friends')} /></div>
    <main className="gs-wrap gs-main">
      <div className="sp-head"><h1 className="gs-h1">{g.name}</h1><p className="gs-muted sp-headsub">{spPeople(g.members.length)}{starter && <>, started by <SpName name={starter} /></>}</p>
        {/* mcp-menu-wrap: the system's own exception to full-width phone buttons, so the two sit side by side. */}
        <div className="gs-sess-acts"><span className="mcp-menu-wrap"><DS.Button onClick={() => spOpen.invite({ kind: 'group', id })}>Invite</DS.Button></span><DS.Menu label="Group options" trigger={<DS.Button variant="secondary">Options</DS.Button>} items={items} /></div></div>
      <div className="sp-cols">
        <div>{greet && <SpGreet who={id} text="You’re in." />}{alone ? <SpCard title="Only you so far"><p className="sp-line">Send the link to anyone you’d like in the group.</p><div className="sp-pair"><SpLink label="Group link" link={g.link} /></div></SpCard> : today}</div>
        <div><SpCard title="People"><SpPeopleGrid people={[...g.members].sort((a, b) => (b === soc.me.name) - (a === soc.me.name) || a.localeCompare(b, undefined, { sensitivity: 'base' }))} group={id} owner={g.owner} /></SpCard></div>
      </div>
    </main>
  </>);
};

// ---- Being invited ------------------------------------------------------------------------------
// What the page an invitation leads to says once: set by the Join button, taken by the first page that shows it and kept while that page is open.
let SP_GREET = null;
const spTakeGreeting = (kind, id) => { const [g] = React.useState(() => { const x = SP_GREET; if (!x || x.kind !== kind || (kind === 'group' && x.id !== id)) return null; return x; }); React.useEffect(() => { if (g) SP_GREET = null; }, []); return g && g.id; };
const SpGreet = ({ text, who }) => {
  const soc = useSoc(); const gs = useGs(); const b = soc.board('word', who); const st = b.mine && b.total > 1 && b.mine.result.ok;
  return <SpCard className="sp-greet"><p role="status">{text + (b.hidden ? ' Play today’s Guess and your result shows here.' : st ? ' ' + spStanding(soc, 'word', who) + ' on today’s Guess.' : ' Your result on today’s Guess shows here.')}</p>
    {b.hidden && <DS.Button onClick={() => gs.go('word', { page: 'record' })}>Go to Guess</DS.Button>}</SpCard>;
};
export const SpJoin = ({ kind, id }) => {
  const soc = useSoc(); const gs = useGs(); const v = soc.inviteFor(kind, id); const out = gs.view === 'out'; const group = kind === 'group';
  // Signed out, Join goes by way of a new account: pressed says it was pressed, so whoever comes back signed in is let in without pressing it again.
  const join = () => { if (out) { gs.go('signup', { next: { name: 'join', kind, id, pressed: true } }); return; } soc.join(kind, id); SP_GREET = { kind, id: group ? id : v.from }; if (group) gs.go('group', { id, replace: true }); else gs.go('friends', { replace: true }); };
  React.useLayoutEffect(() => { if (gs.route.pressed && !out && v && !v.joined) join(); }, [out]);
  const page = (body) => <main className="gs-wrap gs-main sp-join"><DS.FormCard>{body}</DS.FormCard></main>;
  if (!v) return page(<><div className="sp-joinhead"><h1 className="gs-h1">This link no longer works</h1><p>Ask whoever sent it for a new one.</p></div><DS.Button block onClick={() => gs.go('games')}>See the games</DS.Button></>);
  const name = group ? v.group.name : null; const n = group ? v.group.members.length : 0;
  if (v.joined) return page(<><div className="sp-joinhead"><h1 className="gs-h1">{group ? name : <SpName name={v.from} />}</h1><p>{group ? 'You’re already in this group.' : 'You’re already friends.'}</p></div><DS.Button block onClick={() => (group ? gs.go('group', { id }) : gs.go('friends'))}>{group ? 'Go to group' : 'Go to Friends'}</DS.Button></>);
  return page(<>
    <div className="sp-joinhead">
      {group ? <><p className="sp-joinfrom">{v.from ? <><b><SpName name={v.from} /></b> <span>invited you to</span></> : 'You’re invited to'}</p><h1 className="gs-h1">{name}</h1><p>{spPeople(n) + ' comparing how they did on the same puzzles.'}</p></>
        : <><p className="sp-joinfrom">You’re invited by</p><h1 className="gs-h1"><SpName name={v.from} /></h1><p>See how you both did each day.</p></>}
      {out && <p className="gs-muted">After Pixels is free to play in your AI chat. You’ll make an account first.</p>}
    </div>
    <DS.Button block onClick={join}>{group ? 'Join group' : 'Be friends'}</DS.Button>
    {out && <p className="sp-joinin">Already have an account? <button type="button" className="gs-inlink" onClick={() => gs.go('signin', { next: { name: 'join', kind, id } })}>Sign in</button></p>}
    <p className="sp-joinseen">{(group ? 'People in the group see' : 'Friends see') + ' your username and results. ' + SP_SEEN}</p>
  </>);
};

// A group's day, plainly: a row a game somebody in it has finished (Guess and Accuse always), and where you stand. Opens that game's board.
export const SpToday = ({ who, title = 'Today' }) => {
  const soc = useSoc(); const gs = useGs(); const list = SOC_GAMES.filter((g) => g === 'word' || g === 'mystery' || soc.board(g, who).total);
  return <SpCard title={title}><DS.RowList label={title}>{list.map((g) => <DS.ListRow key={g} lead={<PhLead gid={g} />} title={GS_GAMES[g].name} result={spStanding(soc, g, who)} onClick={() => gs.go('board', { gid: g, who, back: 0 })} />)}</DS.RowList></SpCard>;
};

// The way in: a fourth main link, with the requests waiting beside it and on the phone's Menu button. Pressed from one of its own pages it asks for your friends (set), so it always leads
// somewhere where one page shows friends and groups alike.
export const spNav = (soc) => { const n = soc.requestsIn.length; return { links: [{ id: 'friends', label: 'Friends', routes: ['friends', 'group'], go: (gs) => gs.go('friends', ['friends', 'group'].includes(gs.route.name) ? { set: 'friends' } : {}), count: n }], menuCount: n }; };
