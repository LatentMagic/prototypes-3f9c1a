// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 1 (?pg=friends&concept=1): "Part of your result". Every play has a page and every game has one, so the leaderboard is one
// card on both: a row for each set of people, already saying where you stand, and the rows are the switch. On a phone they open in place; from 900px the open board is on the left and
// the sets on the right. Beside it, a page for one edition's whole leaderboard, and a group's day. Friends, groups, inviting and the rows of a board are the shared parts
// (social-people.jsx). The store: social-data.jsx. What each part is given: social-wire.jsx. Styles: social-1.css.
// ============================================================================
import React from 'react';
import { useGs, DS, GS_GAMES } from './gs-data.jsx';
import { LbBack } from './gs-library.jsx';
import { PhLead, edList } from './gs-history.jsx';
import { useSoc, SOC_GAMES } from './social-data.jsx';
import { SpCard, SpPlaces, SpBars, SpWeek, SpStepper, SpSeen, SpYou, SpName, SpPassLine, SpFriends, SpGroup, SpJoin, spNav, spOpen, spSetName, spStanding, spN, spBarLabel } from './social-people.jsx';

// ---- What it says -------------------------------------------------------------------
// A place is the figure of its row; a count, or a play that has none, stays quiet.
const Soc1Stand = ({ text }) => {
  const place = text.match(/^(Joint )?(\d\S*)( of .+)$/) || text.match(/^(Ahead of )(\d+%)()$/);
  return <span className="soc1-stand">{place ? <>{place[1]}<b>{place[2]}</b>{place[3]}</> : text}</span>;
};
// What to finish, and that it opens the results. Common's word for an edition, "day", and Salvage's, "sea", read badly here, so those two go by their names.
export const soc1Finish = (gid, e) => { const g = GS_GAMES[gid]; const ed = ['day', 'sea'].includes(g.ed[0]) ? g.name : g.ed[0]; return gid === 'delve' ? 'this week’s ' + ed : e.back ? 'No. ' + e.no : 'today’s ' + ed; };
// go: opens where it is played, on a page that has no Play of its own.
export const Soc1Finish = ({ gid, e, go }) => <span>Finish {go ? <button type="button" className="gs-inlink" onClick={go}>{soc1Finish(gid, e)}</button> : soc1Finish(gid, e)} to see results.</span>;
// How many of them are still to finish: today only, since an earlier day is over, and never on a game some of them may not be able to play.
export const soc1Left = (b) => { const g = GS_GAMES[b.gid]; return b.edition.back === 0 && (g.free || g.first) && b.unplayed.length ? spN(b.unplayed.length) + ' still to play' : null; };
// Nobody has finished, and the board says so in a sentence: its heading does not say it as well.
export const soc1Bare = (b) => b.hidden && !b.total;
// Every set of people worth a row: Friends once you have one, groups with somebody else in them, everyone.
export const soc1Sets = (soc) => [...(soc.friends.length ? ['friends'] : []), ...soc.groups.filter((g) => g.members.length > 1).map((g) => g.id), 'all'];

// The two columns follow the page's width, as .lb-lay does. The page is found from the document: a finished play's slot is not in it yet when this first runs.
export const useSoc1Wide = (from = 900) => {
  const [wide, set] = React.useState(false);
  React.useLayoutEffect(() => { const root = document.querySelector('.gs-root'); if (!root) return undefined; const f = () => set(root.offsetWidth >= from); f(); const ro = new ResizeObserver(f); ro.observe(root); return () => ro.disconnect(); }, []);
  return wide;
};

// ---- Everyone ------------------------------------------------------------------------------------------
// The shared bars; from 1000px, where their labels have room side by side, a spread of more than five results stands up as columns. Fewer would stand apart in an empty space.
const Soc1Spread = ({ gid, back }) => {
  const soc = useSoc(); const wide = useSoc1Wide(1000); const l = soc.spread(gid, back); if (!wide || l.length <= 5) return <SpBars gid={gid} back={back} />;
  const total = soc.board(gid, 'all', back).total; const few = total < 20; const most = Math.max(few ? 8 : 1, ...l.map((x) => x.count));
  return <ul className="soc1-cols">{l.map((x) => { const pc = Math.round(x.share * 100);
    return <li key={x.bin} className={x.me ? 'is-me' : undefined}><span className="soc1-col">{x.me && <SpYou />}<span className="soc1-colsay">{few ? spN(x.count) : x.count && !pc ? '<1%' : pc + '%'}</span>{x.count > 0 && <i style={{ '--h': x.count / most }} />}</span><span className="soc1-collabel">{spBarLabel(x)}</span></li>; })}</ul>;
};
// How many finished, once: not where your standing has already said it.
const soc1Total = (soc, b) => { const t = spN(b.total) + (b.ranked ? ' played' : ' finished'); return spStanding(soc, b.gid, 'all', b.edition.back) === t ? null : t; };
// First place among everyone, on one line, in the bars' own words. Only where it is a few people, one of them can be named, and you are not among them: your place says that.
const soc1Best = (gid, r) => (gid === 'mystery' ? 'solved with ' + (r.mark === '0' ? 'no hint' : r.detail) : gid === 'common' ? r.mark + ' out of 15' : gid === 'word' || gid === 'where' ? r.mark + (r.mark === '1' ? ' guess' : ' guesses') : r.short);
const soc1Named = (b) => { const p = b.places[0]; return b.ranked && p && p.result.ok && p.count <= 20 && !(b.mine && b.mine.place === 1) && p.names[0]; };
const Soc1First = ({ b }) => {
  const n = soc1Named(b); if (!n) return null; const p = b.places[0]; const more = p.count - 1;
  return <span className="soc1-best">{'Best, ' + soc1Best(b.gid, p.result) + ': '}<button type="button" className="gs-inlink" onClick={() => spOpen.person(n)}><SpName name={n} /></button>{more > 0 && ' and ' + spN(more) + ' more'}</span>;
};

// ---- One set's board, as the card holds it -------------------------------------------------------
// room: how many rows it has before it is cut to its first places and yours. from: the page it is on, for the leaderboard page's way back.
const Soc1Open = ({ gid, who, back, wide, room = 7, from }) => {
  const gs = useGs(); const soc = useSoc(); const b = soc.board(gid, who, back); const all = who === 'all';
  const rows = b.places.filter((p) => p.result.ok).length + (b.places.some((p) => !p.result.ok) ? 1 : 0);
  const spread = all && !b.hidden && b.total > 1; const left = b.hidden ? null : soc1Left(b); const total = spread && soc1Total(soc, b); const best = spread && soc1Named(b);
  // A board of one, with nobody still to play, has no more to it than the row above.
  const link = !b.hidden && (b.total > 1 || left);
  return (<>
    {(!b.hidden || !all || !b.total) && <div className="soc1-body">{spread ? <>
      {gid === 'common' && !wide && <p className="soc1-first">Score out of 15</p>}
      <Soc1Spread gid={gid} back={back} />{best && !wide && <p className="soc1-first"><Soc1First b={b} /></p>}
    </> : <SpPlaces gid={gid} who={who} back={back} limit={!b.ranked || rows > room ? room - 2 : undefined} names={3} onAll={null} />}</div>}
    {(b.hidden || link) && <div className="soc1-foot">
      {b.hidden ? <Soc1Finish gid={gid} e={b.edition} /> : <>{total && <span>{total}</span>}{best && wide && <Soc1First b={b} />}{left && <span>{left}</span>}
        <DS.TextLink onClick={() => gs.go('board', { gid, who, back, from })}>{b.ranked ? 'Full leaderboard' : 'Full results'}</DS.TextLink></>}
    </div>}
  </>);
};

export const Soc1Invite = ({ sid }) => <div className="soc1-invite"><p>Play with people you know</p><DS.Button variant="secondary" onClick={() => spOpen.invite(sid ? { sid } : {})}>Invite a friend</DS.Button></div>;

// ---- Opening a row in place ------------------------------------------------------------------------
// The row pressed stays where it is on screen while the board under it opens and the one above it closes: the page scrolls by what that takes away, frame by frame.
const soc1Scroller = (el) => { for (let x = el.parentElement; x && x !== document.body; x = x.parentElement) if (/auto|scroll/.test(getComputedStyle(x).overflowY)) return x; return document.scrollingElement; };
const SOC1_MS = 240;
const useSoc1Fold = (open) => {
  const [going, setGoing] = React.useState(null); const held = React.useRef(null); const box = React.useRef(null); const stop = React.useRef(null);
  const hold = (el, was) => { if (stop.current) stop.current(); held.current = { el, top: el.getBoundingClientRect().top }; setGoing(was); };
  React.useLayoutEffect(() => {
    const h = held.current; held.current = null; if (!h || !box.current) return undefined;
    const pane = soc1Scroller(h.el); const still = () => { const d = h.el.getBoundingClientRect().top - h.top; if (Math.abs(d) >= .5) pane.scrollTop += d; };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setGoing(null); requestAnimationFrame(still); return undefined; }
    const timing = { duration: SOC1_MS, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' };
    const moves = [...box.current.querySelectorAll('.soc1-fold')].map((el) => { const full = el.offsetHeight + 'px'; const goes = el.hasAttribute('inert');
      return el.animate(goes ? [{ height: full, opacity: 1 }, { height: '0px', opacity: 0 }] : [{ height: '0px', opacity: 0 }, { height: full, opacity: 1 }], timing); });
    pane.style.overflowAnchor = 'none'; let frame = 0;
    const end = () => { cancelAnimationFrame(frame); stop.current = null; setGoing(null); moves.forEach((m, i) => { if (i >= 0 && !m.effect.target.hasAttribute('inert')) m.cancel(); }); requestAnimationFrame(() => { still(); pane.style.overflowAnchor = ''; }); };
    const tick = () => { still(); if (moves.every((m) => m.playState === 'finished')) end(); else frame = requestAnimationFrame(tick); };
    stop.current = () => { cancelAnimationFrame(frame); stop.current = null; moves.forEach((m) => m.cancel()); pane.style.overflowAnchor = ''; };
    still(); frame = requestAnimationFrame(tick); return undefined;
  }, [open]);
  React.useEffect(() => () => stop.current && stop.current(), []);
  return { going, hold, box };
};

// ---- The card ---------------------------------------------------------------------------------------
// The set you last opened, on whichever game: undefined until you open one, null once you have closed it.
let SOC1_PICK;
const Soc1Card = ({ gid, back = 0, sid }) => {
  const soc = useSoc(); const wide = useSoc1Wide(); const [pick, setPick] = React.useState(SOC1_PICK); const [more, setMore] = React.useState(false); const [kept, setKept] = React.useState(pick);
  const b = soc.board(gid, 'all', back); const sets = soc1Sets(soc); const total = (w) => soc.board(gid, w, back).total;
  // Many groups: the three where most have finished, and the one you left open, in the order they have everywhere; the rest behind one row, never one alone.
  const groups = sets.filter((w) => w !== 'friends' && w !== 'all'); const top = [...groups].sort((x, y) => total(y) - total(x)).slice(0, 3);
  const lead = groups.filter((w) => top.includes(w) || w === kept); const long = groups.length - lead.length > 1; const shown = long && !more ? lead : groups;
  // Before today's is finished, the day before's result is the one you have.
  const first = sets[0]; const before = b.hidden && !b.locked && back === 0 && soc.editions(gid)[1] && !soc.board(gid, first, 1).hidden ? 'before' : null;
  const rows = [...(first === 'friends' ? ['friends'] : []), ...shown, 'all', ...(before ? [before] : [])]; const at = (w) => (w === 'before' ? { who: first, back: back + 1 } : { who: w, back });
  // Face down, a set opens only for the names it can give; its count is on its row already. Everyone's would be your friends' again.
  const opens = (w) => !b.locked && (w === 'before' || !b.hidden || (w !== 'all' && total(w) > 0));
  // It opens on your friends, or on the first set where somebody else has finished too: a board of one says nothing yet.
  const start = (b.hidden ? rows.find(opens) : sets.find((w) => total(w) > 1)) || first;
  const open = b.locked ? null : rows.includes(pick) && opens(pick) ? pick : wide || (sid && pick !== null) ? start : null;
  const fold = useSoc1Fold(open); const less = React.useRef(null);
  const press = (w, el) => { const to = !wide && w === open ? null : w; if (!wide) fold.hold(el, open); if (w !== 'before') SOC1_PICK = to; setPick(to); };
  // Fewer groups takes rows away above itself, so the page follows it.
  const toggle = (el) => { if (more) { less.current = { el, top: el.getBoundingClientRect().top }; setKept(open); } setMore(!more); };
  React.useLayoutEffect(() => { const h = less.current; less.current = null; if (h) soc1Scroller(h.el).scrollTop += h.el.getBoundingClientRect().top - h.top; }, [more]);
  const name = (w) => spSetName(soc, at(w).who) + (w === 'before' ? ' yesterday' : '');
  const bare = (w) => { const x = at(w); return soc1Bare(soc.board(gid, x.who, x.back)); }; const stand = (w) => <Soc1Stand text={spStanding(soc, gid, at(w).who, at(w).back)} />;
  const solo = sets.length === 1 && !before; const title = b.ranked ? 'Leaderboard' : 'How others fared'; const e = soc.editions(gid)[back]; const from = sid ? (gid === 'delve' ? e.label : 'No. ' + e.no) : undefined;
  const invite = <Soc1Invite sid={sid} />;
  // On desktop Common's unit joins the label: a line of its own would push the bars off the rows' grid.
  const unit = gid === 'common' && open === 'all' && !b.hidden && b.total > 1;
  // From a finished play it carries that play's result. On a phone's Library page there is room for the places only.
  const ask = <DS.TextLink onClick={() => spOpen.invite(sid ? { sid } : {})}>Invite a friend</DS.TextLink>;
  // On desktop the open set's standing is the heading of its board, so its row keeps the name alone.
  const row = (w, on) => { const body = <><span className="soc1-name">{name(w)}</span>{(!wide || !on || bare(w)) && stand(w)}</>;
    if (wide && !b.locked) return opens(w) ? <button type="button" className={'soc1-set' + (on ? ' is-on' : '')} aria-current={on || undefined} onClick={(x) => press(w, x.currentTarget)}>{body}</button> : <div className={'soc1-set' + (on ? ' is-on' : '')}>{body}</div>;
    return opens(w) ? <button type="button" className="soc1-set" aria-expanded={on} onClick={(x) => press(w, x.currentTarget)}>{body}<DS.Icon name="down" size={20} /></button> : <div className="soc1-set">{body}{rows.some(opens) && <span className="soc1-noicon" />}</div>; };
  const list = (each) => rows.flatMap((w) => [<li key={w} className={(w === open ? 'is-on' : '') + (w === 'before' ? ' is-before' : '') || undefined}>{each(w)}</li>,
    ...(long && w === shown[shown.length - 1] ? [<li key="more"><button type="button" className="soc1-set is-more" aria-expanded={more} onClick={(x) => toggle(x.currentTarget)}><span>{more ? 'Fewer groups' : groups.length - lead.length + ' more groups'}</span><DS.Icon name="down" size={20} /></button></li>] : [])]);

  if (wide && !b.locked) return <SpCard className="soc1-card is-wide" aria-label={title}>
    <div className="soc1-left"><div className="soc1-title"><span className="gs-sess-label">{title + (unit ? ', score out of 15' : '')}</span><h2 className="mcp-t-card" aria-live="polite">{name(open)}</h2>{!bare(open) && stand(open)}</div>
      {/* The boards are laid in the one place, so the card is as tall as the tallest and choosing another moves nothing. Yesterday's joins them only when chosen: a card still face down
          would stand empty at its height. */}
      <div className="soc1-stack">{rows.filter((w) => w === open || (opens(w) && w !== 'before')).map((w) => <div key={w} className={'soc1-board' + (w === open ? ' is-on' : '')} inert={w === open ? undefined : ''}><Soc1Open gid={gid} {...at(w)} wide room={more ? rows.length + 1 : 7} from={from} /></div>)}</div></div>
    <div className="soc1-right">{solo ? invite : <ul className="soc1-sets">{list((w) => row(w, w === open))}</ul>}
      {!solo && (soc.friends.length ? <div className="soc1-foot">{ask}</div> : invite)}</div>
  </SpCard>;
  return <SpCard title={solo && !b.locked && b.ranked ? 'Everyone' : title} action={solo && !b.locked && !bare('all') ? stand('all') : null} className={'soc1-card' + (b.locked ? ' is-locked' : '')}>
    {solo && !b.locked ? <div className="soc1-solo"><Soc1Open gid={gid} who="all" back={back} from={from} /></div>
      : <ul ref={fold.box} className="soc1-sets">{list((w) => { const on = w === open; return <>{row(w, on)}
        {(on || w === fold.going) && <div className="soc1-fold" inert={on ? undefined : ''}><div className="soc1-board"><Soc1Open gid={gid} {...at(w)} from={from} /></div></div>}</>; })}</ul>}
    {b.locked ? sid && <SpPassLine gid={gid} /> : !soc.friends.length ? invite : sid && <div className="soc1-foot is-ask">{ask}</div>}
  </SpCard>;
};

// ---- One edition's whole leaderboard -------------------------------------------------------------------
const Soc1BoardPage = ({ gid, who, back }) => {
  const gs = useGs(); const soc = useSoc(); const wide = useSoc1Wide(); const g = GS_GAMES[gid]; const e = soc.editions(gid)[back]; const b = soc.board(gid, who, back); const sets = soc1Sets(soc); const all = who === 'all';
  const { prev, from } = gs.route; const library = () => gs.go(g.route, { page: 'record' });
  // Back to where you came from: the play or the group that sent you here (from), else the game's Library page.
  const came = prev && from && (prev.name === 'session' ? from : prev.name === 'group' && spSetName(soc, from)); const fromLib = prev && prev.name === g.route && prev.page === 'record';
  const to = (x) => gs.go('board', { gid, who, back, from, ...x, replace: true }); const name = spSetName(soc, who); const left = b.hidden ? null : soc1Left(b);
  // Where this edition is played: today's from the Library page, an earlier one from its own panel in the game's list.
  const play = () => { const x = back && edList(gs, gid).find((y) => y.n === e.no); if (x) gs.go(g.route, { page: 'record', list: true, pgeOpen: x.key }); else library(); };
  const heading = wide || sets.length === 1 ? <h2 className="mcp-t-card">{name}</h2>
    : <h2 className="mcp-t-card"><button type="button" className="soc1-pick" onClick={() => spOpen.who({ gid, back, who, onPick: (w) => to({ who: w }) })}><span>{name}</span><DS.Icon name="down" size={20} /></button></h2>;
  // Face down, Everyone's count is in the sentence that says which of them are your friends.
  const said = !b.locked && !soc1Bare(b) && !(b.hidden && all);
  const rule = !b.hidden && b.total > 1 && [b.ranked && soc.rule(gid), all && soc1Total(soc, b)].filter(Boolean);
  return (<>
    <div className="gs-wrap gs-backbar" style={{ paddingTop: 24 }}><LbBack label={came || g.name} onClick={came || fromLib ? gs.back : library} /></div>
    <main className="gs-wrap gs-main">
      <div className="sp-head"><span className="gs-sess-label">{g.name + (b.ranked ? ' leaderboard' : ' results')}</span><div className="sp-dayline"><h1 className="gs-h1">{gid === 'delve' ? e.label : 'No. ' + e.no}</h1><SpStepper gid={gid} back={back} onChange={(n) => to({ back: n })} /></div></div>
      <div className="sp-cols">
        <div>
          <SpCard className={'soc1-page' + (all ? '' : ' is-known')}>
            <div className="soc1-pagehead">{heading}{said && <Soc1Stand text={spStanding(soc, gid, who, back)} />}{rule && rule.length > 0 && <p className="soc1-rule">{rule.map((x, i) => <React.Fragment key={x}>{i > 0 && '. '}<span>{x}</span></React.Fragment>)}</p>}</div>
            {all && !b.hidden && b.total > 1 && <Soc1Spread gid={gid} back={back} />}
            <SpPlaces gid={gid} who={who} back={back} />
            {left && <p className="soc1-note">{left}</p>}
            {b.hidden && !b.locked && <p className="soc1-note"><Soc1Finish gid={gid} e={e} go={play} /></p>}
            {all && <SpSeen gid={gid} back={back} />}
          </SpCard>
          {!all && <SpWeek gid={gid} who={who} back={back} days="last" title="Last seven days" />}
        </div>
        {sets.length === 1 && <div><SpCard aria-label="Invite a friend"><Soc1Invite /></SpCard></div>}
        {wide && sets.length > 1 && <div><SpCard className="soc1-list" aria-label="Leaderboards"><ul className="soc1-sets">{sets.map((w) => <li key={w}><button type="button" className={'soc1-set' + (w === who ? ' is-on' : '')} aria-current={w === who || undefined} onClick={() => to({ who: w })}><span className="soc1-name">{spSetName(soc, w)}</span>{(w !== who || !said) && <Soc1Stand text={spStanding(soc, gid, w, back)} />}</button></li>)}</ul></SpCard></div>}
      </div>
    </main>
  </>);
};

// ---- A group's day: the Library's own rows, each with your place among these people ----------------------------
export const Soc1Today = ({ id }) => {
  const soc = useSoc(); const gs = useGs(); const list = SOC_GAMES.filter((g) => g === 'word' || g === 'mystery' || soc.board(g, id).total);
  return <SpCard title="Today" className="soc1-today"><DS.RowList label="Today">{list.map((g) => { const text = spStanding(soc, g, id) + (soc.ranked(g) ? '' : ' this week');
    return <DS.ListRow key={g} lead={<PhLead gid={g} />} title={GS_GAMES[g].name} when={<Soc1Stand text={text} />} label={GS_GAMES[g].name + ', ' + text} onClick={() => gs.go('board', { gid: g, who: id, back: 0, from: id })} />; })}</DS.RowList></SpCard>;
};

export const Soc1 = {
  title: '1. Part of your result',
  Library: ({ gid, pos }) => (pos === 'after-now' ? <Soc1Card key={gid} gid={gid} /> : null),
  Session: ({ gid, back, sid, pos }) => (pos === 'mid' ? <Soc1Card key={sid} gid={gid} back={back} sid={sid} /> : null),
  screens: { friends: () => <SpFriends />, group: ({ id }) => <SpGroup id={id} today={<Soc1Today id={id} />} />, board: Soc1BoardPage, join: SpJoin },
  nav: spNav,
};
