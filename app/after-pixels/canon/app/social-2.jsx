// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 2 (?pg=friends&concept=2): everyone in one picture. An edition is a shape, drawn from everyone's results, and the people
// you know stand in it where they finished. Friends, a group and everyone are the same picture: choosing one only changes who is named, never the shape.
//   Soc2Pic      the picture with names: rows on a phone, a skyline from 900px. One markup, turned by social-2.css. A picture and not a control: the leaderboard's rows open people. Delve's has no rows, so there its names do.
//   Soc2Skyline  the same shape without names. Library page, leaderboard page, group page.
//   Soc2Tabs     whose results: Everyone, Friends and your group, over the picture, each with your standing.
// What a concept may export, and the props each part is given: social-wire.jsx. The store: useSoc, social-data.jsx. Shared parts: social-people.jsx. Styles: social-2.css.
// ============================================================================
import React from 'react';
import { useGs, DS, GS_GAMES } from './gs-data.jsx';
import { LbBack } from './gs-library.jsx';
import { PhLead, edList, edNeedsPass } from './gs-history.jsx';
import { useSoc, SOC_GAMES } from './social-data.jsx';
import { SpCard, SpPlaces, SpWeek, SpStepper, SpSeen, SpFriends, SpGroup, SpJoin, SpYou, SpName, SpPassLine, spNav, spOpen, spSetName, spStanding, spN, spPeople } from './social-people.jsx';

// ---- Words ---------------------------------------------------------------------------
// Under a column stands the least that says which result it is: the first names the unit, and the others follow from it. On a phone the shape alone has no room for the unit, but for Common's bare ranges, whose last has. full is what a screen reader hears.
const SOC2_HEAD = { h0: 'No hints', h1: '1 hint', h2: '2 hints', w5: '5+', won: 'Rescued', ritual: 'Too late', fell: 'Fell' };
const SOC2_UNIT = { g1: ' guess', w0: ' wrong', d14: ' dives', s13: ' points' };
const soc2Head = (x) => SOC2_HEAD[x.bin] || (x.bin === 'x' ? x.label : x.bin === 'w0' ? '0' : x.label.replace(/ (dives|wrong)$/, '').replace(/(\d) (or|to) (\d)/, '$1–$3'));
const soc2Full = (x) => (/^g/.test(x.bin) ? x.label + (x.label === '1' ? ' guess' : ' guesses') : /^s/.test(x.bin) ? x.label + ' points' : /^(won|ritual|fell)$/.test(x.bin) ? SOC2_HEAD[x.bin] : x.label);
const soc2IsGroup = (who) => who !== 'friends' && who !== 'all';
// The link to everybody's results. Delve has no leaderboard to name.
const soc2Link = (gid) => (gid === 'delve' ? 'Full results' : 'Leaderboard');
const soc2Title = (gid) => (gid === 'delve' ? 'How everyone fared' : 'How everyone did');

// What a column does not already say of a person's result: that it came after its day, dives, a score, how much of a miss was found, or the hint that breaks a tie.
const soc2Exact = (gid, r) => {
  if (r.late) return 'late';
  if (gid === 'salvage') return r.result.ok ? (r.bin === 'd20' ? '' : r.result.mark) : r.result.short;
  if (gid === 'common') return r.result.mark;
  if (gid === 'chain') return r.result.ok ? (r.bin === 'w5' ? r.result.mark : '') : r.result.short;
  if (gid === 'word' || gid === 'where') return r.result.ok && r.result.detail === '1 hint' ? 'hint' : '';
  return gid === 'delve' ? r.hero : '';
};
// The shape: everyone's results in the game's own order. w is a bar's length, 0 to 1. A handful are counted, and drawn against eight, so they never look like a crowd.
// A play finished after its day is in no count, but the result it would have been is still yours to see: late.
const soc2Shape = (soc, gid, back) => {
  const l = soc.spread(gid, back); const { late } = soc.board(gid, 'all', back); const total = l.reduce((n, x) => n + x.count, 0); const few = total < 20; const most = Math.max(few ? 8 : 1, ...l.map((x) => x.count));
  return l.map((x) => { const pc = Math.round(x.share * 100); const say = !x.count ? '' : few ? spN(x.count) : pc ? pc + '%' : '<1%';
    const own = !!late && late.bin === x.bin; return { ...x, me: x.me || own, drawn: x.count > 0 || own, head: soc2Head(x), unit: SOC2_UNIT[x.bin], full: soc2Full(x), w: x.count / most, say, said: !x.count ? 'nobody' : few ? spPeople(x.count) : pc ? say : 'under 1%' }; });
};
const soc2Vars = (l) => ({ '--n': l.length, '--top': Math.max(0, ...l.map((x) => x.w)) });

// ---- Motion ---------------------------------------------------------------------------
// The bars grow once: the first time a finished edition is seen. Marked before the first paint, or as the picture comes into the window, so a full bar never shrinks to grow again.
const SOC2_SEEN = new Set();
const useSoc2Grow = (key, on) => {
  const el = React.useRef(null);
  React.useLayoutEffect(() => {
    const box = el.current; if (!box || !on || SOC2_SEEN.has(key)) return undefined;
    const grow = () => { SOC2_SEEN.add(key); box.classList.add('is-first'); setTimeout(() => box.classList.remove('is-first'), 800); };
    if (box.getBoundingClientRect().top < window.innerHeight - 80) { grow(); return undefined; }
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { grow(); io.disconnect(); } }); io.observe(box); return () => io.disconnect();
  }, [key, on]);
  return el;
};

// ---- The picture ------------------------------------------------------------------------
// A result names nine people at most. On a phone (under 600px), once more than ten are named in all, each result keeps to one line: you, whoever else fits, and how many more.
const SOC2_NAMES = 8; const SOC2_CROWD = 10; const SOC2_LINE = 132;
const soc2Line = (people, gid) => {
  let left = SOC2_LINE; const wide = (r) => { const x = soc2Exact(gid, r); return (r.me ? 38 : r.name.length * 7) + (x ? 6 + x.length * 7 : 0) + 12; }; const on = new Set();
  [...people].sort((a, b) => b.me - a.me).forEach((r, i) => { if (on.size === i && (!i || wide(r) <= left)) { on.add(r.name); left -= wide(r); } }); return on;
};
// open: pressed, a name opens its person. rest: how many more a phone leaves out after this one, on the name's own last line.
const Soc2Person = ({ gid, r, past, last, bare, open, rest = 0 }) => { const x = bare && !r.late ? '' : soc2Exact(gid, r); const hero = gid === 'delve' && / the /.test(x);
  const says = <>{r.me ? <SpYou /> : <span className="soc2-nm"><SpName name={r.name} /></span>}
    {x && <span className="soc2-ex"><span className="gs-vh">, </span>{hero ? <><span className="soc2-first">{x.split(' the ')[0] + ' the '}</span>{x.split(' the ')[1]}</> : x}</span>}
    {rest > 0 && <span className="soc2-ex is-slim"><span aria-hidden="true">{'+' + spN(rest)}</span><span className="gs-vh">{' and ' + spN(rest) + ' more'}</span></span>}</>; const end = !last && <span className="gs-vh">; </span>;
  if (open && !r.me) return <><button type="button" className="soc2-p soc2-open" onClick={() => open(r.name)}><span>{says}</span><DS.Icon name="next" size={20} className="soc2-go" /></button>{end}</>;
  return <span className={'soc2-p' + (past ? ' is-past' : '')}>{says}{end}</span>; };
const Soc2Names = ({ gid, people, whole, crowd, bare, open }) => {
  const shown = !whole && people.length > SOC2_NAMES + 1 ? people.slice(0, SOC2_NAMES) : people; const more = people.length - shown.length;
  const line = !whole && crowd ? soc2Line(shown, gid) : null; const rest = line ? people.length - line.size : more; const end = shown.filter((r) => !line || line.has(r.name)).pop();
  return <span className="soc2-n">{shown.map((r, i) => <Soc2Person key={r.name} gid={gid} r={r} past={!!line && !line.has(r.name)} last={i === shown.length - 1} bare={bare} open={open} rest={r === end ? rest : 0} />)}
    {more > 0 && <span className="soc2-more">{'and ' + spN(more) + ' more'}</span>}</span>;
};
// Everyone names only you: strangers stand in the shape and not beside it. whole: nobody is left out. open: see Soc2Person.
const Soc2Pic = ({ gid, who, back = 0, whole, open }) => {
  const soc = useSoc(); const l = soc2Shape(soc, gid, back); const b = soc.board(gid, who, back);
  const named = [...(b.late ? [{ name: soc.me.name, me: true, late: true, ...b.late }] : []), ...b.rows.filter((r) => who !== 'all' || r.me)];
  const el = useSoc2Grow(gid + back, l.some((x) => x.me)); const known = named.some((r) => !r.me);
  // A miss with nothing said beside it has no order to keep: you, then A to Z.
  const inBin = (bin) => { const r = named.filter((x) => x.bin === bin); return bin === 'x' && r.length && !r.some((x) => !x.late && soc2Exact(gid, x)) ? r.sort((a, c) => c.me - a.me || a.name.localeCompare(c.name, undefined, { sensitivity: 'base' })) : r; };
  return (
    <ul ref={el} className={'soc2-pic' + (who === 'all' ? '' : ' is-named') + (gid === 'delve' ? ' is-fates' : '') + (l.length < 6 ? ' is-low' : '') + (l.length < 5 ? ' is-few' : '') + (open ? ' is-open' : '')} style={soc2Vars(l)}>{l.map((x, i) => { const people = inBin(x.bin);
      return (
        <li key={x.bin} className={'soc2-c' + (x.me ? ' is-me' : '')} style={{ '--w': x.w, '--i': i }}>
          <span className="gs-vh">{x.full + (who === 'all' ? ', ' + x.said : people.length ? '' : ', nobody') + (people.length ? ': ' : '')}</span>
          <span className="soc2-l" aria-hidden="true">{x.head}{x.unit}</span><span className="soc2-b" aria-hidden="true">{x.drawn && <i />}</span><span className="soc2-s" aria-hidden="true">{x.say}</span>
          {people.length > 0 && <Soc2Names gid={gid} people={people} whole={whole} crowd={named.length > SOC2_CROWD} bare={!known && !open} open={open} />}
        </li>); })}</ul>
  );
};

// The shape alone. labels: the results' names, and the shape is then read out; without them it is only drawn, inside a control that has its own words.
// marks: a group, whose results stand lighter than the rest. Where only you have finished, every result is a place still to be taken.
const Soc2Skyline = ({ gid, back = 0, labels, marks, className = '' }) => {
  const soc = useSoc(); const l = soc2Shape(soc, gid, back); const here = new Set(marks ? soc.board(gid, marks, back).rows.map((r) => r.bin) : []); const lone = soc.board(gid, 'all', back).total === 1;
  const said = labels && { role: 'img', 'aria-label': l.map((x) => x.full + ', ' + x.said + (x.me ? ', yours' : '')).join('. ') };
  return (
    <span className={('soc2-sky ' + (lone ? 'is-lone ' : '') + (l.length > 4 ? 'is-many ' : '') + (labels && gid === 'chain' ? 'is-units ' : '') + className).trim()} style={soc2Vars(l)} {...(said || { 'aria-hidden': true })}>{l.map((x) => (
      <span key={x.bin} className={'soc2-t' + (x.me ? ' is-me' : here.has(x.bin) ? ' is-here' : '')} style={{ '--w': x.w }}><span className="soc2-tb">{(x.drawn || lone) && <i />}</span>{labels && <span className="soc2-tl">{x.head}<span className="soc2-u">{x.unit}</span>{x.bin === 's0' && <span className="soc2-u is-slim"> points</span>}</span>}</span>))}</span>
  );
};

// ---- Whose results -------------------------------------------------------------------------
// The group shown is the one last chosen, on any page, until another is.
let SOC2_GROUP = null;
const soc2Group = (soc) => soc.groups.find((g) => g.id === SOC2_GROUP) || soc.groups[0] || null;
const soc2First = (soc) => (soc.friends.length ? 'friends' : 'all');
const soc2Sets = (soc) => { const g = soc2Group(soc); return ['all', ...(soc.friends.length ? ['friends'] : []), ...(g ? [g.id] : [])]; };
// Where nobody else at all has finished, every set would say the same, so it is said once, under the shape.
const soc2Lone = (soc, gid, back) => { const b = soc.board(gid, 'all', back); return b.total === 1 && !!b.mine; };

// The set a page is on. The page's own history entry remembers it for when the player comes back.
const useSoc2Who = (start) => {
  const gs = useGs(); const soc = useSoc(); const [who, set] = React.useState(start || soc2First(soc)); const ids = soc.groups.map((g) => g.id); const had = React.useRef(ids);
  const pick = (w) => { if (soc2IsGroup(w)) SOC2_GROUP = w; gs.keep({ who: w }); set(w); };
  // A group just made is the one to look at.
  React.useEffect(() => { const made = ids.find((id) => !had.current.includes(id)); had.current = ids; if (made) pick(made); }, [ids.join()]);
  // A set that is gone puts the picture on one that is there.
  const ok = who === 'all' || (who === 'friends' ? soc.friends.length : ids.includes(who)); const now = ok ? who : soc2First(soc); if (soc2IsGroup(now)) SOC2_GROUP = now; return [now, pick];
};
// One press chooses. The group already chosen, where there are several, opens the list to change it. With only everyone to look at there is nothing to choose.
const Soc2Tabs = ({ gid, back = 0, who, onWho }) => {
  const soc = useSoc(); const sets = soc2Sets(soc); const lone = soc2Lone(soc, gid, back); if (sets.length < 2) return null;
  return (
    <div className={'soc2-tabs' + (lone ? ' is-lone' : '')} role="group" aria-label="Whose results">{sets.map((w) => { const on = w === who; const change = on && soc2IsGroup(w) && soc.groups.length > 1;
      return (
        <button key={soc2IsGroup(w) ? 'group' : w} type="button" className={'soc2-w' + (on ? ' is-on' : '')} aria-pressed={on} aria-haspopup={change ? 'dialog' : undefined} onClick={() => (change ? spOpen.who({ gid, back, who, onPick: onWho }) : onWho(w))}>
          <span className="soc2-wn"><span>{spSetName(soc, w)}</span>{change && <DS.Icon name="down" size={16} />}</span>{!lone && <span className="soc2-ws">{spStanding(soc, gid, w, back)}</span>}</button>); })}</div>
  );
};
const Soc2Late = () => <p className="sp-line gs-muted">Played late, so it isn’t ranked.</p>;

// ---- A finished play ------------------------------------------------------------------------
// Under the picture, the way to bring somebody into it; where the sets do not say how you stand, beside that.
const Soc2Invite = ({ gid, back, who, sid }) => {
  const soc = useSoc(); const alone = soc2Sets(soc).length < 2; const lone = soc2Lone(soc, gid, back); const group = soc2IsGroup(who);
  return (
    <div className="soc2-foot">
      {(alone || lone) && <span>{spStanding(soc, gid, 'all', back)}</span>}
      <DS.TextLink onClick={() => spOpen.invite(group ? { kind: 'group', id: who, sid } : { sid })}>{group ? 'Invite' : sid ? 'Invite a friend' : 'Add a friend'}</DS.TextLink>
      {!alone && !soc.groups.length && <DS.TextLink onClick={() => spOpen.newGroup()}>New group</DS.TextLink>}
    </div>
  );
};
const Soc2Finished = ({ gid, back, sid }) => {
  const gs = useGs(); const soc = useSoc(); const [who, setWho] = useSoc2Who(gs.route.who); const b = soc.board(gid, 'all', back); if (b.hidden) return null;
  return (
    <SpCard className="soc2-card" title={soc2Title(gid)} action={<DS.TextLink onClick={() => gs.go('board', { gid, who, back })}>{soc2Link(gid)}</DS.TextLink>}>
      <Soc2Tabs gid={gid} back={back} who={who} onWho={setWho} />
      {soc2Lone(soc, gid, back) ? <Soc2Skyline gid={gid} back={back} labels className="is-wide" /> : <Soc2Pic gid={gid} who={who} back={back} />}
      {!b.mine && <Soc2Late />}
      <Soc2Invite gid={gid} back={back} who={who} sid={sid} />
    </SpCard>
  );
};

// ---- The Library page -------------------------------------------------------------------------
const Soc2Yesterday = ({ gid }) => {
  const gs = useGs(); const soc = useSoc(); const who = soc2First(soc); const e = soc.editions(gid)[1];
  return (
    <button type="button" className="soc2-yest" onClick={() => gs.go('board', { gid, who, back: 1 })}>
      <span className="soc2-yt"><span className="soc2-yn">{'Yesterday, No. ' + e.no}</span><span className="soc2-ys">{spStanding(soc, gid, who, 1)}</span></span>
      <Soc2Skyline gid={gid} back={1} className="is-small" /><DS.Icon name="next" size={20} className="soc2-go" />
    </button>
  );
};
// Before you have finished: who has, never how it went. Yesterday's shape stands in for today's. With nobody yet there is no leaderboard to look at.
const Soc2Waiting = ({ gid }) => {
  const gs = useGs(); const soc = useSoc(); const f = soc.board(gid, 'friends'); const all = soc.board(gid, 'all'); const n = f.total; const past = !f.locked && soc.editions(gid).length > 1 && !soc.board(gid, 'all', 1).hidden;
  const did = gid === 'delve' ? 'finished' : 'played';
  const title = !all.total ? 'Nobody has ' + did + ' yet' : (n ? spN(n) + (n === 1 ? ' friend' : ' friends') : spN(all.total)) + (gid === 'delve' ? ' finished' : ' played today');
  const names = f.rows.map((r) => r.name); const shown = names.length > SOC2_NAMES + 1 ? names.slice(0, SOC2_NAMES) : names; const alone = !soc.friends.length;
  return (
    <SpCard className={'soc2-card soc2-wait' + (past ? ' is-split' : f.locked ? ' soc2-locked' : '')} title={title} action={!f.locked && all.total > 0 && <DS.TextLink onClick={() => gs.go('board', { gid, who: soc2First(soc), back: 0 })}>{soc2Link(gid)}</DS.TextLink>}>
      {f.locked ? <SpPassLine gid={gid} /> : names.length > 0 && <p className="soc2-names">{shown.map((x, i) => <span key={x} className="soc2-nm"><SpName name={x} />{i < shown.length - 1 && <span className="gs-vh">, </span>}</span>)}{names.length > shown.length && <span className="soc2-more">{'and ' + (names.length - shown.length) + ' more'}</span>}</p>}
      {!f.locked && alone && <div className="soc2-foot"><DS.TextLink onClick={() => spOpen.invite()}>Add a friend</DS.TextLink></div>}
      {past && <Soc2Yesterday gid={gid} />}
    </SpCard>
  );
};
// The shape, and the sets of people as ways into the leaderboard.
const Soc2Library = ({ gid }) => {
  const gs = useGs(); const soc = useSoc(); if (soc.board(gid, 'all').hidden) return <Soc2Waiting gid={gid} />;
  const sets = soc2Sets(soc); const lone = soc2Lone(soc, gid, 0); const open = (who) => gs.go('board', { gid, who, back: 0 });
  return (
    <SpCard className={'soc2-card' + (sets.length > 1 ? ' soc2-lib' : '')} title={soc2Title(gid)} action={<DS.TextLink onClick={() => open(soc2First(soc))}>{soc2Link(gid)}</DS.TextLink>}>
      <Soc2Skyline gid={gid} labels className="is-wide" />
      {lone && sets.length > 1 && <p className="sp-line soc2-stands">{spStanding(soc, gid, 'all')}</p>}
      {sets.length < 2 ? <Soc2Invite gid={gid} back={0} who="all" /> : <div className="soc2-sets" style={{ '--n': sets.length }}>{sets.map((w) => (
        <button key={w} type="button" className="soc2-w" onClick={() => open(w)}><span className="soc2-wn"><span>{spSetName(soc, w)}</span></span>{!lone && <span className="soc2-ws">{spStanding(soc, gid, w)}</span>}</button>))}</div>}
    </SpCard>
  );
};

// ---- The leaderboard page ------------------------------------------------------------------------
// The shape, then the chosen people in order. Delve has no order, so for people you know its picture names them all instead.
const Soc2Board = ({ gid, who: asked, back }) => {
  const gs = useGs(); const soc = useSoc(); const [who, pick] = useSoc2Who(asked); const g = GS_GAMES[gid]; const e = soc.editions(gid)[back]; const b = soc.board(gid, who, back); const group = soc2IsGroup(who); const lone = soc2Lone(soc, gid, back);
  const ed = b.hidden && !b.locked && (gid === 'delve' ? edList(gs, gid)[0] : edList(gs, gid).find((x) => x.n === e.no)); const play = ed && !edNeedsPass(gs, ed);
  const tabs = <Soc2Tabs gid={gid} back={back} who={who} onWho={pick} />; const places = <SpPlaces key={who} gid={gid} who={who} back={back} />;
  const link = group && <DS.TextLink onClick={() => gs.go('group', { id: who })}>See the group</DS.TextLink>;
  return (<>
    <div className="gs-wrap gs-backbar" style={{ paddingTop: 24 }}><LbBack label={g.name} onClick={() => gs.go(g.route, { page: 'record' })} /></div>
    <main className="gs-wrap gs-main soc2-board">
      <div className="sp-head"><span className="gs-sess-label">{g.name}</span><div className="sp-dayline"><h1 className="gs-h1">{gid === 'delve' ? e.label : 'No. ' + e.no}</h1><SpStepper gid={gid} back={back} onChange={(x) => gs.go('board', { gid, who, back: x, replace: true })} /></div>
        {play && <DS.Button onClick={() => gs.playReq({ kind: 'edition', e: ed })}>Play</DS.Button>}</div>
      <div className="soc2-stack">
        {b.hidden ? <SpCard className="soc2-card" title={gid === 'delve' ? soc2Title(gid) : 'Leaderboard'}>{tabs}{places}{link}</SpCard>
          : <SpCard className="soc2-card" title={soc2Title(gid)}>{tabs}
            {!b.ranked && who !== 'all' && !lone ? <Soc2Pic gid={gid} who={who} back={back} whole open={(name) => spOpen.person(name, group ? { group: who } : {})} /> : <><Soc2Skyline gid={gid} back={back} labels className="is-wide" />{!soc.board(gid, 'all', back).mine && <Soc2Late />}{lone && <p className="sp-line soc2-stands">{spStanding(soc, gid, 'all', back)}</p>}{places}{who === 'all' && <SpSeen gid={gid} back={back} />}</>}
            {link}</SpCard>}
        {group && <SpWeek gid={gid} who={who} back={back} days="last" title="Last seven days" />}
      </div>
    </main>
  </>);
};

// ---- A group's page: today, a game to a row, with where the group's own people stand in each day's shape ----
const Soc2Today = ({ who }) => {
  const gs = useGs(); const soc = useSoc(); const list = SOC_GAMES.filter((g) => g === 'word' || g === 'mystery' || soc.board(g, who).total);
  return (
    <SpCard className="soc2-card" title="Today">
      <ul className="soc2-days">{list.map((g) => <li key={g}><button type="button" className="soc2-day" onClick={() => gs.go('board', { gid: g, who, back: 0 })}>
        <span className="soc2-cov" aria-hidden="true"><PhLead gid={g} /></span><span className="soc2-dt"><span className="soc2-dn">{GS_GAMES[g].name}</span><span className="soc2-ds">{spStanding(soc, g, who)}</span></span>
        {!soc.board(g, who).hidden && <Soc2Skyline gid={g} marks={who} className="is-tiny" />}<DS.Icon name="next" size={20} className="soc2-go" /></button></li>)}</ul>
    </SpCard>
  );
};

export const Soc2 = {
  title: '2. Everyone in one picture',
  Library: ({ gid, pos }) => (pos === 'after-now' ? <Soc2Library gid={gid} /> : null),
  Session: ({ gid, back, sid, pos }) => (pos === 'mid' ? <Soc2Finished key={sid} gid={gid} back={back} sid={sid} /> : null),
  screens: { friends: () => <SpFriends />, group: ({ id }) => <SpGroup id={id} today={<Soc2Today who={id} />} />, board: (p) => <Soc2Board key={[p.gid, p.back, p.who].join()} {...p} />, join: SpJoin },
  nav: spNav,
};
