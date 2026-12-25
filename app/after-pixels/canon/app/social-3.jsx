// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 3 (?pg=friends&concept=3): your people's day. A set of people (Friends, a group, Everyone) has one card for the day:
// people down the side, today's games across, one result in each cell and no total. A column stays face down until you finish that game, then turns over.
//
// Friends and a group are one page, Soc3Page: route 'friends' { set?: 'friends' | 'all' } and 'group' { id }. people: true on either is who is in that set.
// From 900px a game chosen on the card shows its leaderboard beside it; narrower, it opens the board page. A board is opened with from, which its Back link reads:
// a set of people, 'library' or a play's sid. What an export may hold, and the props each part is given: social-wire.jsx. The store: useSoc, social-data.jsx.
// Shared parts: social-people.jsx. Styles: social-3.css.
// ============================================================================
import React from 'react';
import { useGs, DS, GS_GAMES, GS_SESSIONS } from './gs-data.jsx';
import { LbBack } from './gs-library.jsx';
import { PhLead } from './gs-history.jsx';
import { useSoc } from './social-data.jsx';
import { SpCard, SpPlaces, SpBars, SpStepper, SpSeen, SpJoin, SpYou, SpName, SpLink, SpPeopleGrid, SpRequests, useSpRequests, spDays, spRuled, spStanding, spNav, spOpen, spSetName, spPeople, spN } from './social-people.jsx';

const SOC3_ORDER = ['word', 'mystery', 'where', 'salvage', 'chain', 'common'];
// More people than this and a table shows eight of them until asked for the rest.
const SOC3_LONG = 10; const SOC3_TOP = 8;
// Kept while the site is open: the set last looked at, the group last opened, the game whose leaderboard was last picked, the invitation being answered,
// and which games' cards have been seen face down or face up.
const SOC3_KEPT = { set: null, group: null, pick: null, asked: null, seen: {} };
const soc3Az = (a, b) => b.me - a.me || a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
const soc3Is = (soc, w) => w === 'friends' || w === 'all' || soc.groups.some((g) => g.id === w);
const soc3Group = (soc) => soc.groups.find((g) => g.id === SOC3_KEPT.group) || soc.groups[0];
const soc3Start = (soc) => (SOC3_KEPT.set && soc3Is(soc, SOC3_KEPT.set) ? SOC3_KEPT.set : soc.friends.length || !soc.groups.length ? 'friends' : soc.groups[0].id);
const soc3Open = (gs, gid, who, back, from) => gs.go('board', { gid, who, back, from });

const soc3On = (c) => c.state === 'done' || c.state === 'hidden';

// ---- The day ------------------------------------------------------------------------------
// A table: cols [{ key, gid, back }], rows [{ name, me, cells: { [col.key]: cell } }], you first, then A to Z.
// One set's day, a column a game: those somebody in it has finished and your plan can play. locked: finished by others, and needing the Pass.
const soc3Day = (soc, who, back = 0) => {
  const card = soc.card(who); let rows = card.rows.map((r) => ({ name: r.name, me: r.me, cells: Object.fromEntries(r.cells.map((c) => [c.gid, c])) }));
  if (back) SOC3_ORDER.forEach((g) => { const d = spDays(soc, g, who).find((x) => x.back === back); rows.forEach((r) => { r.cells[g] = d.cells[r.name]; }); });
  const locked = card.locked.filter((g) => g !== 'delve' && rows.some((r) => !r.me && soc3On(r.cells[g])));
  const games = SOC3_ORDER.filter((g) => !card.locked.includes(g) && rows.some((r) => soc3On(r.cells[g])));
  rows = rows.filter((r) => r.me || games.some((g) => soc3On(r.cells[g]))).sort(soc3Az);
  return { games, locked, rows, cols: games.map((g) => ({ key: g, gid: g, back })), others: rows.length - 1 };
};
// One game's last seven days, a column a day. names: list these people even where they finished none of it.
const soc3Week = (soc, gid, who, names = []) => {
  const days = spDays(soc, gid, who); const cols = days.map((d) => ({ key: 'd' + d.back, gid, back: d.back, name: d.name }));
  const rows = soc.week(gid, who).rows.map((r) => ({ name: r.name, me: r.me, cells: Object.fromEntries(days.map((d) => ['d' + d.back, d.cells[r.name]])) })).sort(soc3Az);
  const played = rows.filter((r) => cols.some((c) => soc3On(r.cells[c.key]))).map((r) => r.name);
  return { cols, played, rows: rows.filter((r) => r.me || played.includes(r.name) || names.includes(r.name)) };
};
const soc3Weekly = (soc, gid, who) => soc3Week(soc, gid, who).played.length > 1;

// Eight of a long list: you, somebody ruled in every column, then whoever finished most.
const soc3Short = (rows, cols) => {
  const much = (r) => cols.filter((c) => soc3On(r.cells[c.key])).length; const most = [...rows].sort((a, b) => b.me - a.me || much(b) - much(a) || soc3Az(a, b)); const keep = new Set(most.slice(0, 1));
  cols.forEach((c) => { const is = (r) => spRuled(c.gid, r.cells[c.key]); const one = most.find(is); if (one && ![...keep].some(is)) keep.add(one); });
  most.forEach((r) => { if (keep.size < SOC3_TOP) keep.add(r); }); return rows.filter((r) => keep.has(r));
};

const Soc3Mark = ({ gid, c, ruled }) => { const say = c.long + (ruled ? ', the day’s best' : ''); return c.mark === 'X' ? <DS.Icon name="close" size={16} label={say} className="is-miss" /> : gid === 'mystery' ? <DS.Icon name="check" size={20} label={say} className="is-hit" /> : <span role="img" aria-label={say}>{c.mark}</span>; };
// turn: when this cell turns over, in milliseconds after the card is seen; undefined, it is already as it should be.
const Soc3Cell = ({ gid, c, turn, ruled }) => {
  if (c.state === 'hidden') return <span className="soc3-mark"><i className="soc3-face" role="img" aria-label="Played" /></span>;
  if (c.state !== 'done') return null;
  return <span className={'soc3-mark' + (ruled ? ' is-best' : '') + (turn === undefined ? '' : ' is-turning')} style={turn === undefined ? undefined : { '--at': turn + 'ms' }}>{turn !== undefined && <i className="soc3-face" aria-hidden="true" />}<Soc3Mark gid={gid} c={c} ruled={ruled} /></span>;
};
// Which columns turn over as they are seen: each one the first time it is seen since you finished it. &fast, which skips waits, shows them as they end up,
// unless the card was already on the page face down.
const useSoc3Turn = (soc, cols, me) => {
  const at = React.useRef({}).current; const id = (c) => c.gid + soc.editions(c.gid)[c.back].no; const down = (c) => !me || me.cells[c.key].state !== 'done';
  cols.forEach((c) => { const k = id(c); if (down(c)) at[k] = undefined; else if (at[k] === undefined) { const s = SOC3_KEPT.seen[k]; at[k] = s === 'down' || (!s && !new URLSearchParams(window.location.search).has('fast')); } });
  React.useEffect(() => { cols.forEach((c) => { SOC3_KEPT.seen[id(c)] = down(c) ? 'down' : 'up'; }); });
  const turning = cols.filter((c) => at[id(c)]); return (c, row) => (turning.includes(c) ? 120 + turning.indexOf(c) * 70 + row * 25 : undefined);
};
// The people of a table. A game of today's you have still to finish is an empty square in your row, and leads to it. onOpen: a column answers a pointer anywhere down it.
// turns: which columns may turn over. Returns [body, the link that shows the rest], which stands under the table.
const useSoc3Body = ({ cols, rows, turns, onOpen, land }) => {
  const soc = useSoc(); const gs = useGs(); const turn = useSoc3Turn(soc, turns, rows[0]); const [all, setAll] = React.useState(false);
  React.useEffect(() => { if (all && land.current) land.current.focus({ preventScroll: true }); }, [all]);
  const long = rows.length > SOC3_LONG && !all;
  const go = (e, g) => { e.stopPropagation(); gs.go(GS_GAMES[g].route, { page: 'record' }); };
  return [<tbody key="body" role="rowgroup">{(long ? soc3Short(rows, cols) : rows).map((r, i) => <tr key={r.name} role="row" className={r.me ? 'is-me' : undefined}><th role="rowheader" scope="row">{r.me ? <SpYou /> : <span className="soc3-nm"><SpName name={r.name} /></span>}</th>
    {cols.map((c) => { const x = r.cells[c.key]; return <td key={c.key} role="cell" onClick={onOpen && (() => onOpen(c.gid, c.back))}>{r.me && !c.back && !soc3On(x) ? <button type="button" className="soc3-play" aria-label={'Go to ' + GS_GAMES[c.gid].name} onClick={(e) => go(e, c.gid)}><i /></button>
      : <Soc3Cell gid={c.gid} c={x} turn={turn(c, i)} ruled={spRuled(c.gid, x)} />}</td>; })}</tr>)}</tbody>,
  long && <div key="more" className="soc3-foot is-link"><DS.TextLink onClick={() => setAll(true)}>{'Show all ' + rows.length}</DS.TextLink></div>];
};
// open: the game whose leaderboard is beside the card, marked over its head. The head is a game's one control.
const Soc3Day = ({ day, title, open, onOpen, foot }) => {
  const land = React.useRef(null); const { cols, rows } = day; const [body, more] = useSoc3Body({ cols, rows, turns: cols, onOpen, land });
  return (
    <SpCard className="soc3-day" aria-label={title}>
      <table role="table" className={'soc3-table' + (cols.length > 4 ? ' is-full' : '')} style={{ '--n': cols.length }}>
        <thead role="rowgroup"><tr role="row"><td role="cell"><h2 className="mcp-t-card" ref={land} tabIndex={-1}>{title}</h2></td>{cols.map(({ gid: g, back }) => (
          <th key={g} role="columnheader" scope="col"><button type="button" className={'soc3-col mcp-art-host' + (g === open ? ' is-open' : '')} aria-label={GS_GAMES[g].name + ' leaderboard'} aria-current={g === open || undefined} onClick={() => onOpen(g, back)}>
            <span className="soc3-art"><PhLead gid={g} /></span><span className="soc3-game">{GS_GAMES[g].name}</span></button></th>))}</tr></thead>
        {body}
      </table>
      {more}{foot && <div className="soc3-foot">{foot}</div>}
    </SpCard>
  );
};
// One game's last seven days, in the shared week's own table. at: the day in view, in bold.
const Soc3Week = ({ gid, who, names, at = 0 }) => {
  const soc = useSoc(); const land = React.useRef(null); const { cols, rows } = soc3Week(soc, gid, who, names); const [body, more] = useSoc3Body({ cols, rows, turns: cols.filter((c) => !c.back), land });
  return <div className="sp-weekbox"><table role="table" className="sp-week soc3-week"><thead role="rowgroup"><tr role="row"><td role="cell" ref={land} tabIndex={-1} />{cols.map((c) => <th key={c.key} role="columnheader" scope="col" className={c.back === at ? 'is-today' : undefined} aria-current={c.back === at ? 'date' : undefined}><span aria-hidden="true">{c.name[0]}<span>{c.name.slice(1)}</span></span><span className="gs-vh">{c.name}</span></th>)}</tr></thead>
    {body}</table>{more}</div>;
};
// Delve is a week's, not a day's, and is not ranked, so it stands under the card.
const Soc3Delve = ({ who, open, onOpen }) => {
  const soc = useSoc(); const b = soc.board('delve', who); const n = b.total - (b.mine ? 1 : 0); if (!b.total) return null; const s = n === 1 ? '' : 's';
  const say = !n ? 'Only you so far this week' : (b.mine ? 'You and ' : '') + spN(n) + (who === 'friends' ? ' friend' + s : b.mine ? ' other' + s : n === 1 ? ' person' : ' people') + ' finished this week';
  return <SpCard className="soc3-delve" aria-label="Delve"><button type="button" className={'soc3-row mcp-art-host' + (open ? ' is-on' : '')} aria-current={open || undefined} onClick={() => onOpen('delve', 0)}>
    <span className="soc3-art"><PhLead gid="delve" /></span><span className="soc3-rowname">{b.edition.label}</span><span className="soc3-stand">{say}</span><DS.Icon name="next" size={20} className="sp-go" /></button></SpCard>;
};
// One or two games would make a thin table, so each shows its last seven days instead, side by side where there is room for two and listing the same people, so their rows match.
const Soc3Weeks = ({ games, who, onOpen }) => { const soc = useSoc(); const gs = useGs(); const names = [...new Set(games.flatMap((g) => soc3Week(soc, g, who).played))]; return games.map((g) => { const down = soc.board(g, who).hidden; return (
  <SpCard key={g} title={<span className="soc3-named"><span className="soc3-art"><PhLead gid={g} /></span>{GS_GAMES[g].name}</span>}
    action={down ? <DS.TextLink onClick={() => gs.go(GS_GAMES[g].route, { page: 'record' })}>{'Go to ' + GS_GAMES[g].name}</DS.TextLink> : <DS.TextLink aria-label={GS_GAMES[g].name + ' leaderboard'} onClick={() => onOpen(g, 0)}>Leaderboard</DS.TextLink>}><Soc3Week gid={g} who={who} names={names} /></SpCard>); }); };

// Everyone is a crowd, so a row a game: where you stand, and the day's results as a crowd of bars, best at the left, yours lit.
const Soc3Crowd = ({ gid }) => { const l = useSoc().spread(gid); const most = Math.max(1, ...l.map((x) => x.count)); return l.some((x) => x.count) ? <span className="soc3-crowd" aria-hidden="true">{l.map((x) => <i key={x.bin} className={x.me ? 'is-me' : undefined} style={{ '--h': x.count / most }} />)}</span> : null; };
const Soc3Everyone = ({ title, open, onOpen }) => { const soc = useSoc(); return (
  <SpCard title={title} className="soc3-every" aria-label="Everyone"><ul className="soc3-games">{[...SOC3_ORDER, 'delve'].map((g) => <li key={g}>
    <button type="button" className={'soc3-row mcp-art-host' + (g === open ? ' is-on' : '')} aria-current={g === open || undefined} onClick={() => onOpen(g, 0)}>
      <span className="soc3-art"><PhLead gid={g} /></span><span className="soc3-rowname">{GS_GAMES[g].name}</span><span className="soc3-stand">{spStanding(soc, g, 'all')}</span><Soc3Crowd gid={g} /><DS.Icon name="next" size={20} className="sp-go" /></button></li>)}</ul></SpCard>); };

// ---- One game's leaderboard ------------------------------------------------------------------
// asks: the page already asks for today's Guess, so Guess has no button here and another game's is the quieter one.
const Soc3Board = ({ gid, who, back = 0, onAll, asks }) => {
  const soc = useSoc(); const gs = useGs(); const b = soc.board(gid, who, back); const g = GS_GAMES[gid];
  return (<>
    {who === 'all' && <SpBars gid={gid} back={back} />}
    <SpPlaces gid={gid} who={who} back={back} onAll={onAll} limit={onAll ? 3 : undefined} />
    {who === 'all' && <SpSeen gid={gid} back={back} />}
    {b.hidden && !b.locked && !back && !(asks && gid === 'word') && <DS.Button variant={asks ? 'secondary' : 'main'} onClick={() => gs.go(g.route, { page: 'record' })}>{'Go to ' + g.name}</DS.Button>}
  </>);
};
// The leaderboard beside the card. Its link leads to the same one as a page, where the earlier days are.
const Soc3Pane = ({ gid, who, back, asks }) => {
  const gs = useGs(); const soc = useSoc(); const go = () => soc3Open(gs, gid, who, back, who); const more = gid !== 'delve' && !soc.board(gid, who, back).locked;
  return <SpCard title={gid === 'delve' ? soc.editions(gid)[0].label : GS_GAMES[gid].name + (back ? ' yesterday' : '')} action={more && <DS.TextLink onClick={go}>Earlier days</DS.TextLink>}><Soc3Board gid={gid} who={who} back={back} asks={asks} onAll={who === 'all' && gid !== 'delve' ? go : undefined} /></SpCard>;
};
const Soc3BoardPage = ({ gid, who, back }) => {
  const gs = useGs(); const soc = useSoc(); const g = GS_GAMES[gid]; const { from } = gs.route; const [el, wide] = useSoc3Wide(); const b = soc.board(gid, who, back); const play = from && GS_SESSIONS[from];
  const to = (x) => gs.go('board', { gid, who, back, from, ...x, replace: true });
  React.useEffect(() => { if (who !== 'friends' && who !== 'all') SOC3_KEPT.group = who; }, [who]);
  const label = play ? 'No. ' + play.number : from && from !== 'library' && soc3Is(soc, from) ? spSetName(soc, from) : g.name;
  const week = who !== 'all' && gid !== 'delve' && !b.locked && soc3Weekly(soc, gid, who); const split = wide && who === 'all' && !b.hidden && b.total > 1; const title = b.ranked ? 'Leaderboard' : 'How others fared';
  return (<>
    <div className="gs-wrap gs-backbar" style={{ paddingTop: 24 }}><LbBack label={gid === 'delve' && play ? 'Delve' : label} onClick={() => (from ? gs.back() : gs.go(g.route, { page: 'record' }))} /></div>
    <main ref={el} className="gs-wrap gs-main soc3-board">
      <div className="soc3-boardhead"><span className="soc3-art"><PhLead gid={gid} /></span><h1 className="gs-h1">{gid === 'delve' ? b.edition.label : g.name}</h1></div>
      <div className="sp-dayline soc3-bar"><div><button type="button" className="soc3-set" aria-haspopup="dialog" onClick={() => spOpen.who({ gid, back, who, onPick: (w) => to({ who: w }) })}><span>{spSetName(soc, who)}<DS.Icon name="down" size={20} /></span></button></div><SpStepper gid={gid} back={back} onChange={(n) => to({ back: n })} /></div>
      <div className="sp-cols">
        {split ? <><div><SpCard className="soc3-bare" aria-label={title}><SpPlaces gid={gid} who="all" back={back} /><SpSeen gid={gid} back={back} /></SpCard></div><div><SpCard aria-label="Everyone’s results"><SpBars gid={gid} back={back} /></SpCard></div></>
          : <><div><SpCard className="soc3-bare" aria-label={title}><Soc3Board gid={gid} who={who} back={back} /></SpCard></div>{week && <div><SpCard title="Last seven days"><Soc3Week gid={gid} who={who} at={back} /></SpCard></div>}</>}
      </div>
    </main>
  </>);
};

// ---- People: requests, a set's people, and who sees you ---------------------------------------
// Over a set's day one request is answered in place; more are a line that leads to them. quiet: the page has something else to press first.
const Soc3Waiting = ({ quiet }) => { const gs = useGs(); const soc = useSoc(); const req = useSpRequests(); const n = soc.requestsIn.length; const l = req.list.length;
  return l < 2 ? l > 0 && <SpRequests {...req} quiet={quiet} /> : n > 0 && <SpCard className="soc3-waiting" aria-label="Friend requests"><button type="button" className="soc3-row" onClick={() => gs.go('friends', { set: 'friends', people: true })}><span className="soc3-rowname">{n + (n === 1 ? ' friend request' : ' friend requests')}</span><DS.Icon name="next" size={20} className="sp-go" /></button></SpCard>; };
const Soc3Friends = () => {
  const soc = useSoc(); const gs = useGs(); const [el, wide] = useSoc3Wide(); const req = useSpRequests(); const n = soc.friends.length;
  const parts = {
    req: req.list.length > 0 && <SpRequests key="req" {...req} />,
    names: (n > 0 || soc.requestsOut.length > 0) && <SpCard key="names" className="soc3-bare" aria-label="Friends">{n > 0 && <SpPeopleGrid people={soc.friends.map((f) => f.name)} />}
      {soc.requestsOut.length > 0 && <ul className="sp-asked">{soc.requestsOut.map((r) => <li key={r.name}><span className="gs-muted"><SpName name={r.name} />{', asked ' + (/^(Today|Yesterday)$/.test(r.when) ? r.when.toLowerCase() : 'on ' + r.when)}</span><DS.TextLink aria-label={'Cancel request to ' + r.name} onClick={() => soc.cancel(r.name)}>Cancel</DS.TextLink></li>)}</ul>}</SpCard>,
    groups: soc.groups.length > 0 && <SpCard key="groups" title={soc.groups.length + (soc.groups.length === 1 ? ' group' : ' groups')}><DS.RowList label="Groups">{soc.groups.map((g) => <DS.ListRow key={g.id} title={g.name} meta={spPeople(g.members.length)} onClick={() => gs.go('group', { id: g.id })} />)}</DS.RowList></SpCard>,
    seen: <SpCard key="seen" className="sp-seen" title="Who sees you"><DS.Checkbox label="Show my username to everyone" checked={soc.me.visible} onChange={(e) => soc.setVisible(e.target.checked)} /><p className="sp-sub">Friends and people in your groups see your username and results. Nobody sees your guesses, name or email.</p></SpCard>,
    blocked: soc.blocked.length > 0 && <SpCard key="blocked" title="Blocked"><ul className="sp-asked">{soc.blocked.map((x) => <li key={x}><span className="gs-muted"><SpName name={x} /></span><DS.TextLink aria-label={'Unblock ' + x} onClick={() => soc.unblock(x)}>Unblock</DS.TextLink></li>)}</ul></SpCard>,
  };
  const of = (l) => l.map((k) => parts[k]).filter(Boolean);
  return (
    <main ref={el} className="gs-wrap gs-main">
      <div className="sp-head"><h1 className="gs-h1">{n ? spN(n) + (n === 1 ? ' friend' : ' friends') : 'Friends and groups'}</h1><div className="sp-headlinks"><DS.TextLink onClick={() => spOpen.invite()}>Add a friend</DS.TextLink><DS.TextLink onClick={() => spOpen.newGroup()}>New group</DS.TextLink></div></div>
      {wide ? <div className="sp-cols"><div>{of(['req', 'names'])}</div><div>{of(['groups', 'seen', 'blocked'])}</div></div> : <div className="sp-cols">{of(['req', 'names', 'groups', 'seen', 'blocked'])}</div>}
    </main>
  );
};
const Soc3Members = ({ id }) => {
  const soc = useSoc(); const g = soc.groups.find((x) => x.id === id); const alone = g.members.length === 1; const me = soc.me.name;
  const items = [...(g.mine ? [{ label: 'Rename', onSelect: () => spOpen.rename(id) }, ...(alone ? [] : [{ label: 'Hand over', onSelect: () => spOpen.handOver(id) }]), { label: 'Reset link', onSelect: () => spOpen.resetLink(id) }]
    : soc.person('group ' + id).reported ? [] : [{ label: 'Report the name', onSelect: () => spOpen.reportGroup(id) }]), { label: 'Leave group', danger: true, onSelect: () => spOpen.leave(id) }];
  const more = g.mine && soc.friends.some((f) => !g.members.includes(f.name));
  return (
    <main className="gs-wrap gs-main">
      <div className="sp-head"><h1 className="gs-h1">{spPeople(g.members.length)}</h1>{g.starter && <p className="gs-muted sp-headsub">Started by {g.starter === me ? 'you' : <SpName name={g.starter} />}</p>}
        <div className="gs-sess-acts"><DS.Menu label="Group options" trigger={<DS.Button variant="secondary">Options</DS.Button>} items={items} /></div></div>
      <div className="sp-cols"><div><SpCard className="soc3-bare" aria-label="People"><SpPeopleGrid people={[...g.members].map((name) => ({ name, me: name === me })).sort(soc3Az).map((x) => x.name)} group={id} owner={g.owner} /></SpCard></div>
        <div><SpCard title="Invite" action={more && <DS.TextLink onClick={() => spOpen.invite({ kind: 'group', id })}>Add friends</DS.TextLink>}><SpLink link={g.link} /></SpCard></div></div>
    </main>
  );
};

// ---- The page of a set of people ----------------------------------------------------------------
// The width of the page, not of the window: 900px is where two columns start (.sp-cols).
const useSoc3Wide = () => { const [w, set] = React.useState(false); const el = React.useRef(null);
  React.useLayoutEffect(() => { const root = el.current && el.current.closest('.gs-root'); if (!root) return undefined; const f = () => set(root.offsetWidth >= 900); f(); const ro = new ResizeObserver(f); ro.observe(root); return () => ro.disconnect(); }, []);
  return [el, w]; };
// Whose day: each set with how many of it have finished something today. You are counted in each, as the day's own table shows you. No one game is in hand, so it gives no standing.
const Soc3Who = ({ open, who, onPick, onClose }) => {
  const soc = useSoc(); const today = (w) => { const n = w === 'all' ? Math.max(...SOC3_ORDER.map((g) => soc.board(g, 'all').total)) : soc.card(w).rows.filter((r) => !(r.me && w === 'friends' && !soc.friends.length) && r.cells.some((c) => c.gid !== 'delve' && soc3On(c))).length; return n ? spN(n) + ' played today' : 'None yet today'; };
  return <DS.Popup kind="panel" open={open} onClose={onClose} label="Your people">{open && <>
    <div className="sp-phead"><div className="sp-pheadtx"><h3 className="mcp-t-card">Your people</h3></div></div>
    <div className="sp-dos sp-who">{['friends', ...soc.groups.map((g) => g.id), 'all'].map((w) => <button key={w} type="button" className={'sp-do' + (w === who ? ' is-on' : '')} aria-current={w === who || undefined} onClick={() => onPick(w)}><span>{spSetName(soc, w)}</span><span className="sp-stand">{today(w)}</span></button>)}</div>
    <DS.TextLink onClick={() => { onClose(); spOpen.newGroup(); }}>New group</DS.TextLink></>}</DS.Popup>;
};
const Soc3Start = () => { const soc = useSoc(); return (
  <SpCard className="soc3-start" title="Compare with people you know"><p className="sp-line">Everyone plays the same puzzle. Add someone, and you’ll see how you both did.</p>
    <SpLink label="Your link" link={soc.link} />
    <DS.TextLink onClick={() => spOpen.invite()}>Add by username</DS.TextLink></SpCard>); };
const Soc3Set = ({ who }) => {
  const gs = useGs(); const soc = useSoc(); const [el, wide] = useSoc3Wide(); const [pick, setPick] = React.useState(null); const [asking, setAsking] = React.useState(false);
  const group = soc.groups.find((g) => g.id === who); const all = who === 'all'; const bare = who === 'friends' && !soc.friends.length; const alone = !!group && group.members.length === 1;
  const [greet] = React.useState(() => { const a = SOC3_KEPT.asked; return a && (a.kind === 'group' ? a.id === who : soc.friends.some((f) => f.name === a.from)) ? a : null; });
  React.useEffect(() => { SOC3_KEPT.asked = null; }, []); React.useEffect(() => { SOC3_KEPT.set = who; if (group) SOC3_KEPT.group = who; setPick(null); }, [who]);
  const to = (w) => { setAsking(false); if (w !== who) gs.go(w === 'friends' || w === 'all' ? 'friends' : 'group', { ...(w === 'friends' || w === 'all' ? { set: w } : { id: w }), replace: true }); };

  const day = soc3Day(soc, who); const crowd = all || bare;
  const weeks = !crowd && day.games.length < 3 ? day.games.filter((g) => soc3Weekly(soc, g, who)) : [];
  // Before anyone else has played, yesterday's card keeps the page worth opening.
  const before = !crowd && !alone && !weeks.length && !day.others ? soc3Day(soc, who, 1) : null; const past = before && before.others > 0 ? before : null; const today = !crowd && !alone && !weeks.length;
  const pair = weeks.length > 1; const ok = (p) => p && (p.gid === 'delve' || crowd || (p.back ? past && past.games.includes(p.gid) : (weeks.length ? weeks : day.games).includes(p.gid)));
  const cols = crowd ? SOC3_ORDER : weeks.length ? weeks : day.games; const first = cols.find((g) => !soc.board(g, crowd ? 'all' : who).hidden) || cols[0];
  const whose = crowd ? 'all' : who; const split = wide && !pair && !alone;
  // The game last picked stays picked through Back and a change of set, wherever this set has it.
  const kept = (g) => (!g || (g === 'delve' && !soc.board(g, whose).total) ? null : past && past.games.includes(g) ? { gid: g, back: 1 } : !past && (g === 'delve' || cols.includes(g)) ? { gid: g, back: 0 } : null);
  const at = !split ? null : ok(pick) ? pick : kept(SOC3_KEPT.pick) || (past ? { gid: past.games.find((g) => !soc.board(g, who, 1).hidden) || past.games[0], back: 1 } : first ? { gid: first, back: 0 } : null);
  const open = (gid, back) => { SOC3_KEPT.pick = gid; if (split) setPick({ gid, back }); else soc3Open(gs, gid, whose, back, who); };
  const mark = (back) => (at && at.back === back ? at.gid : undefined); const n = soc.friends.length;
  const here = who === 'friends' ? 'You’re the first of your friends to play today.' : 'You’re the first here to play today.';
  const st = greet && soc.board('word', who); const asks = !!greet && st.hidden; const extra = !crowd && day.locked.length;

  // On a phone nothing stands beside the card, so until you have finished one of its games its foot leads to the first.
  const next = today && !asks && !split && day.others > 0 && day.games.every((g) => soc.board(g, who).hidden) ? GS_GAMES[day.games[0]] : null;
  const play = (g) => <DS.Button onClick={() => gs.go(g.route, { page: 'record' })}>{'Go to ' + g.name}</DS.Button>;
  const quiet = !!next || (today && !day.games.length) || (!!at && !crowd && soc.board(at.gid, who, at.back).hidden && !at.back) || asks;

  const top = [
    greet && <SpCard key="greet" className="sp-greet"><p role="status">{(greet.kind === 'group' ? 'You’re in.' : 'You and ' + greet.from + ' are friends.') + (asks ? ' Play today’s Guess and your result shows here.' : st.mine && st.total > 1 && st.mine.result.ok ? ' ' + spStanding(soc, 'word', who) + ' on today’s Guess.' : '')}</p>
      {asks && play(GS_GAMES.word)}</SpCard>,
    <Soc3Waiting key="req" quiet={quiet} />,
  ];
  const now = today && (day.games.length ? <Soc3Day key={'today' + who} day={day} title="Today" open={mark(0)} onOpen={open} foot={!day.others ? <p className="gs-muted">{here}</p> : next && play(next)} />
    : <SpCard key="none" title="Today"><p className="sp-line">Nobody has played yet.</p>{!asks && play(GS_GAMES.word)}</SpCard>);
  // With two days on the page, a leaderboard stands beside the day it belongs to.
  const two = split && !!past;
  const main = [
    bare && <Soc3Start key="start" />,
    alone && <SpCard key="alone" title="Only you so far"><p className="sp-line">Send the link to anyone you’d like in the group.</p><DS.Button onClick={() => spOpen.invite({ kind: 'group', id: who })}>Invite</DS.Button></SpCard>,
    crowd && <Soc3Everyone key="all" title={bare ? 'Everyone' : undefined} open={mark(0)} onOpen={open} />,
    !two && now,
    past && <Soc3Day key={'past' + who} day={past} title="Yesterday" open={mark(1)} onOpen={open} />,
    weeks.length > 0 && <div key="weeks" className={'soc3-weeks' + (pair ? ' is-pair' : '')}><Soc3Weeks games={weeks} who={who} onOpen={open} /></div>,
    !crowd && !alone && <Soc3Delve key="delve" who={who} open={mark(0) === 'delve'} onOpen={open} />,
    extra > 0 && <p key="pass" className="sp-line gs-muted">{(who === 'friends' ? 'Your friends' : 'People here') + ' also played ' + (extra === 1 ? '1 game that comes' : extra + ' games that come') + ' with '}<button type="button" className="gs-inlink" onClick={() => gs.go('pass')}>the Pass</button>.</p>,
  ];
  return (
    <main ref={el} className="gs-wrap gs-main soc3-page">
      <div className="sp-head"><h1 className="gs-h1"><button type="button" className="soc3-h1" aria-haspopup="dialog" onClick={() => setAsking(true)}><span>{spSetName(soc, who)}<DS.Icon name="down" size={24} /></span></button></h1>
        <div className="sp-headlinks">{group ? <><DS.TextLink onClick={() => gs.go('group', { id: who, people: true })}>{spPeople(group.members.length)}</DS.TextLink><DS.TextLink onClick={() => spOpen.invite({ kind: 'group', id: who })}>Invite</DS.TextLink></>
          : <><DS.TextLink onClick={() => gs.go('friends', { set: who, people: true })}>{n ? spN(n) + (n === 1 ? ' friend' : ' friends') : 'Friends and groups'}</DS.TextLink><DS.TextLink onClick={() => (bare ? spOpen.newGroup() : spOpen.invite())}>{bare ? 'New group' : 'Add a friend'}</DS.TextLink></>}</div></div>
      <div className="soc3-stack">{top}
        {pair ? main : <div className={'sp-cols' + (two ? ' is-two' : '')}>{two && <div>{now}</div>}<div>{main}</div>{at && <div className={'soc3-side' + (at.back ? ' is-past' : '')}><Soc3Pane key={at.gid + at.back + whose} gid={at.gid} who={whose} back={at.back} asks={asks} /></div>}</div>}</div>
      <Soc3Who open={asking} who={who} onPick={to} onClose={() => setAsking(false)} />
    </main>
  );
};
const Soc3Page = () => {
  const gs = useGs(); const soc = useSoc(); const r = gs.route; const who = r.name === 'group' ? r.id : r.set && soc3Is(soc, r.set) ? r.set : soc3Start(soc);
  // Opened without a set, the page's entry in history takes the one it opened on, so Back always returns to that.
  React.useEffect(() => { if (r.name === 'friends' && !r.set) gs.keep(who === 'friends' || who === 'all' ? { set: who } : { name: 'group', id: who }); }, [r]);
  if (!r.people) return <Soc3Set who={who} />;
  const back = () => (r.prev && ['friends', 'group'].includes(r.prev.name) ? gs.back() : gs.go(r.name, r.name === 'group' ? { id: r.id } : { set: who }));
  return <><div className="gs-wrap gs-backbar" style={{ paddingTop: 24 }}><LbBack label={spSetName(soc, who)} onClick={back} /></div>{r.name === 'group' ? <Soc3Members id={r.id} /> : <Soc3Friends />}</>;
};
// The invitation is the shared one; the page it leads to greets whoever has just accepted it.
const Soc3Join = ({ kind, id }) => { const v = useSoc().inviteFor(kind, id); SOC3_KEPT.asked = v && !v.joined ? { kind, id, from: v.from } : null; return <SpJoin kind={kind} id={id} />; };

// ---- On a game's own pages: one slim card, where you stand on this game among the same people ----------
const Soc3Band = ({ gid, back = 0, sid }) => {
  const gs = useGs(); const soc = useSoc(); const g = soc3Group(soc); const lonely = !soc.friends.length;
  const { ranked, locked } = soc.board(gid, 'all', back); const sets = ['friends', ...(g ? [g.id] : []), 'all']; const to = (w) => soc3Open(gs, gid, w, back, sid || 'library');
  const links = [soc.groups.length > 1 && ['All groups', () => spOpen.who({ gid, back, who: null, onPick: to })], sid && !lonely && ['Invite a friend', () => spOpen.invite({ sid })]].filter(Boolean);
  return (
    <SpCard className={'soc3-band' + (links.length > 1 ? ' is-two' : '') + (locked && !sid ? ' is-locked' : '') + (ranked ? '' : ' is-fates')} style={{ '--n': sets.length }} title={ranked ? 'Leaderboards' : 'How others fared'} action={links.length > 0 && <span className="soc3-bandlinks">{links.map(([label, on]) => <DS.TextLink key={label} onClick={on}>{label}</DS.TextLink>)}</span>}>
      <ul className="soc3-cells">{sets.map((w) => { const add = w === 'friends' && lonely; return <li key={w}><button type="button" className="soc3-cell" onClick={() => (add ? spOpen.invite({ sid }) : to(w))}><span className="soc3-cellname">{spSetName(soc, w)}</span><span className="soc3-cellsay">{add ? (sid ? 'Invite a friend' : 'Add a friend') : spStanding(soc, gid, w, back)}</span><DS.Icon name="next" size={20} className="sp-go" /></button></li>; })}</ul>
    </SpCard>
  );
};

export const Soc3 = {
  title: '3. Your people’s day',
  Library: ({ gid, pos }) => (pos === 'after-now' ? <Soc3Band gid={gid} /> : null),
  Session: ({ gid, back, sid, pos }) => (pos === 'mid' ? <Soc3Band gid={gid} back={back} sid={sid} /> : null),
  screens: { friends: Soc3Page, group: Soc3Page, board: Soc3BoardPage, join: Soc3Join },
  nav: spNav,
};
