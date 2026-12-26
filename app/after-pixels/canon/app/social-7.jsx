// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 7 (?pg=friends&concept=7): "The round one". The After Pixels mark is a set of squares in which one has turned orange and become a
// circle; the leaderboard is that mark with people in it. Its rules, which every board keeps:
//   - A column of cream squares holds the places. Each runs out to the right into a solid row: name, then score. The row is the ground of the game's own cover, so the board is drawn like one.
//   - You are the round one: your square turned orange and became a circle. Orange is only ever you. The circle holds what a square would: your place, or in Delve your door. With neither it is plain, and "You" is written beside it.
//   - First place is cream the whole way across. No other tone says anything: order, place and score do.
//   - People who share a place have no gap between them and one square, with the place written once.
//   - In the top half your circle is at its largest. Below that it is smaller and still lifts out of the column.
//   - A hint is written under everybody who took one, and "No hint" where it parts two people on the same score. On a long board that is written once for each place, in its square.
// Delve is the same board with a door where a place would be: how each person's run ended is their score, and nobody is ranked. Everyone's leaderboard is a row for each score.
// The store: social-data.jsx. What each part is given: social-wire.jsx. Friends, groups, inviting and the panels are the shared parts (social-people.jsx). Styles: social-7.css.
// ============================================================================
import React from 'react';
import { useGs, DS, GS_GAMES } from './gs-data.jsx';
import { LbBack } from './gs-library.jsx';
import { PhLead, edList } from './gs-history.jsx';
import { useSoc, SOC_GAMES } from './social-data.jsx';
import { SpSeen, SpPassLine, SpFriends, SpGroup, SpJoin, SpName, spNav, spOpen, spSetName, spStanding, spN, spPeople } from './social-people.jsx';
import { soc1Finish, soc1Sets } from './social-1.jsx';

// ---- What it says -------------------------------------------------------------------
const soc7Ord = (n) => { const t = n % 100; return spN(n) + (t > 10 && t < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); };
// The word over the scores says which way is better, so nobody has to know the game.
const SOC7_UNIT = { word: 'Fewest guesses', mystery: 'Fewest hints', where: 'Fewest guesses', chain: 'Fewest wrong guesses', salvage: 'Fewest dives', common: 'Highest score out of 15' };
const SOC7_ONE = { word: ['guess', 'guesses'], where: ['guess', 'guesses'], mystery: ['hint', 'hints'], chain: ['wrong guess', 'wrong guesses'], salvage: ['dive', 'dives'] };
const soc7Score = (gid, r) => (gid === 'common' ? r.mark + ' out of 15' : (r.mark === '0' ? 'No' : r.mark) + ' ' + SOC7_ONE[gid][r.mark === '1' ? 0 : 1]);
const soc7Miss = (gid, r) => (gid === 'salvage' ? r.short + ' found' : gid === 'where' ? 'Not found' : 'Not solved');
// What parts two people with the same score. Accuse's score is its hints already.
const soc7Detail = (gid, r) => (['word', 'where', 'common'].includes(gid) && r.detail ? (r.detail === 'No hints' ? 'No hint' : r.detail) : '');
const soc7Said = (gid, r) => { const t = soc7Detail(gid, r); return soc7Score(gid, r) + (t && !/^No /.test(t) ? ', ' + t : ''); };
const soc7Sets = (soc) => { const l = soc1Sets(soc).filter((w) => w !== 'all' || soc.everyone); return l.length ? l : ['friends']; };
const soc7Group = (who) => (who === 'friends' || who === 'all' ? undefined : who);
const soc7People = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);
const soc7Ground = (gid) => 'soc7-is-' + ({ word: 'forest', where: 'forest', salvage: 'indigo', common: 'indigo' }[gid] || 'wine');
// Where you stand, as the shared parts say it, but never that you came low among strangers.
const soc7Stand = (soc, gid, who, back = 0) => { const s = spStanding(soc, gid, who, back); if (who !== 'all') return s; const st = soc.standing(gid, 'all', back); const b = soc.board(gid, 'all', back); return st && b.total > 1 && b.mine.result.ok && st.place > Math.ceil(b.total / 2) ? spN(b.total) + ' played' : s; };

// The page's width in JavaScript, right from the first render: the arrival must not start twice.
const useSoc7Wide = (from) => {
  const at = () => { const r = document.querySelector('.gs-root'); return !!r && r.offsetWidth >= from; }; const [wide, set] = React.useState(at);
  React.useLayoutEffect(() => { const r = document.querySelector('.gs-root'); if (!r) return undefined; const f = () => set(r.offsetWidth >= from); f(); const ro = new ResizeObserver(f); ro.observe(r); return () => ro.disconnect(); }, []);
  return wide;
};

// ---- The blocks ------------------------------------------------------------------------
// Best first, each the people who share a place. more: how many of them are not named, so that everybody counted has a line. note: what parts them from the next place on the same score.
// hush: you, in the lower half among strangers, who are never told how low. cut: a card's few: the first places, yours and its neighbours, with how many are left out where they are left out.
const soc7Blocks = (soc, b, cut) => {
  const ok = b.places.filter((p) => p.result.ok); const marks = {}; ok.forEach((p) => { marks[p.result.mark] = (marks[p.result.mark] || 0) + 1; }); let was = null;
  const l = ok.map((q) => { const m = q.result.mark; const d = soc7Detail(b.gid, q.result); const people = b.rows.filter((r) => r.place === q.place); const me = people.some((r) => r.me); const high = q.place <= Math.ceil(b.total / 2); const step = was !== null && was !== m && ok.length > Object.keys(marks).length; was = m;
    return { key: 'p' + q.place, place: q.place, tied: q.count > 1, note: marks[m] > 1 || !/^No /.test(d) ? d : '', score: m, say: soc7Score(b.gid, q.result), people, more: q.count - people.length, me, big: me && high, hush: me && !high && b.who === 'all', step }; });
  const size = (x) => x.people.length + x.more; const n = l.reduce((k, x) => k + size(x), 0); if (!cut || n <= cut) return l;
  const at = l.findIndex((x) => x.me); const near = at < 0 ? [0, 1, 2] : [0, 1, at - 1, at, at + 1]; const out = []; let seen = 0;
  l.forEach((x, i) => { if (!near.includes(i)) { seen += size(x); return; } if (seen) out.push({ fold: seen, key: 'f' + i }); if (!x.people.length) { out.push(x); seen = 0; return; } const k = x.people.length > 3 ? 2 : 3; const people = x.people.slice(0, k); out.push({ ...x, people, more: 0 }); seen = size(x) - people.length; });
  // Whoever did not solve it is among those a card leaves out, so that what it shows and what it counts come to how many played.
  seen += b.total - n - (b.mine && !b.mine.result.ok ? 1 : 0); if (seen) out.push({ fold: seen, last: true, key: 'f' }); return out;
};
const SOC7_FATES = [['won', 'Rescued'], ['ritual', 'Too late'], ['fell', 'Fell']];
const soc7Fates = (soc, b) => SOC7_FATES.map(([bin, word]) => { const rows = b.rows.filter((r) => r.bin === bin); const x = b.who === 'all' ? soc.spread('delve', b.edition.back).find((s) => s.bin === bin) : null; const count = x ? x.count : rows.length;
  const people = b.who === 'all' && b.total > 24 ? rows.filter((r) => r.me || r.friend) : rows; return { bin, word, count, people, more: count - people.length, me: rows.some((r) => r.me) }; }).filter((x) => x.count);

// ---- Movement --------------------------------------------------------------------------
// Arriving: the squares land, best first, and each runs out into its row. Yours is orange. When the rest are down it rounds, grows and lifts out, and what is under it is pushed down to make
// room: the mark's own gesture. Another day or another set of people: everybody who is on both boards travels, with their row, from the place they had to the place they have, and whoever is new runs out from the squares.
// mem: what a page or a card remembers of its board, whichever part is drawing it: where everybody was (was), and whether it has arrived. Back to a board, or a phone turned on its side, and it is simply there.
// A card is often below what is on screen as its page opens, so it waits (view) until it is seen.
const SOC7_EASE = 'cubic-bezier(.16,1,.3,1)'; const SOC7_MOVE = 'cubic-bezier(.45,0,.2,1)'; const SOC7_PLAYED = new Set(); const SOC7_STILL = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const soc7CardMem = (key) => ({ was: null, view: true, has: () => SOC7_PLAYED.has(key), add: () => SOC7_PLAYED.add(key) });
const soc7Measure = (el) => [...el.children].filter((x) => x.dataset.kind).map((x) => ({ x, k: x.dataset.k, kind: x.dataset.kind, top: x.offsetTop, left: x.offsetLeft, h: x.offsetHeight, w: x.offsetWidth, bg: getComputedStyle(x).backgroundColor, ink: getComputedStyle(x).color, said: (x.querySelector('.soc7-sc') || x).textContent }));
const useSoc7Move = (deal, key, mem) => {
  const box = React.useRef(null);
  React.useLayoutEffect(() => {
    const el = box.current; if (!el) return undefined; const before = mem.was; const note = () => { mem.was = { deal, key, now: soc7Measure(el) }; }; const same = before && before.deal === deal;
    if (!el.animate || SOC7_STILL() || same || (!before && mem.has())) { note(); if (same && before.key !== key && el.animate && !SOC7_STILL()) soc7Settle(before.now, mem.was.now); return undefined; }
    let eye; let frame; el.style.opacity = 0;
    const play = () => { mem.add(); el.style.opacity = ''; note(); soc7Arrive(el, mem.was.now); };
    if (mem.view && !before) { eye = new IntersectionObserver(([x]) => { if (x.isIntersecting) { eye.disconnect(); play(); } }, { threshold: .2 }); eye.observe(el); } else frame = requestAnimationFrame(play);
    return () => { if (eye) eye.disconnect(); cancelAnimationFrame(frame); el.style.opacity = ''; };
  }, [deal, key]);
  return box;
};
const soc7Arrive = (el, l) => {
  const rows = l.filter((a) => a.kind === 'row').sort((a, b) => a.top - b.top); if (!rows.length) return;
  const mine = rows.findIndex((a) => a.x.dataset.me !== undefined); const base = Math.min(...rows.map((a) => a.h)); const cut = mine < 0 ? 0 : Math.max(0, rows[mine].h - base);
  const step = Math.min(55, 420 / rows.length); const open = Math.min(420, rows.length * step) + 380; const total = open + 640; const at = (ms) => Math.min(1, ms / total); const col = parseFloat(getComputedStyle(el).gridTemplateColumns);
  const run = (x, frames, o) => x.animate(frames, { fill: 'backwards', easing: SOC7_EASE, ...o }); const E = { easing: SOC7_EASE }; const line = { duration: total, easing: 'linear' };
  const nth = (a) => Math.max(0, rows.filter((r) => r.top <= a.top + 1).length - 1); const lift = (a) => (cut && mine >= 0 && a.top > rows[mine].top + 1 ? cut : 0);
  // Only your row is taller than the rest, so only what is under it has room to make.
  l.filter((a) => a.kind !== 'you' && lift(a)).forEach((a) => run(a.x, [{ transform: `translateY(${-cut}px)` }, { transform: 'none' }], { duration: 640, delay: open }));
  rows.forEach((a, i) => { const d = i * step; const c = i === mine ? cut : 0; const shut = `inset(0 100% ${c}px 0)`; const sq = `inset(0 calc(100% - ${col}px) ${c}px 0)`; const out = `inset(0 0% ${c}px 0)`;
    run(a.x, [{ clipPath: shut, offset: 0 }, { clipPath: shut, offset: at(d + 100) }, { clipPath: sq, offset: at(d + 170), ...E }, { clipPath: sq, offset: at(d + 250), ...E }, { clipPath: out, offset: at(Math.min(open, d + 690)), ...E }, { clipPath: out, offset: at(open), ...E }, { clipPath: 'inset(0 0% 0px 0)', offset: 1 }], line); });
  l.filter((a) => a.kind === 'tile').forEach((a) => { const d = nth(a) * step; const c = mine >= 0 && cut && a.top <= rows[mine].top + 1 && a.top + a.h > rows[mine].top + 1 ? cut : 0;
    run(a.x, [{ clipPath: `inset(0 100% ${c}px 0)`, offset: 0 }, { clipPath: `inset(0 100% ${c}px 0)`, offset: at(d), ...E }, { clipPath: `inset(0 0% ${c}px 0)`, offset: at(d + 170) }, { clipPath: `inset(0 0% ${c}px 0)`, offset: at(open), ...E }, { clipPath: 'inset(0 0% 0px 0)', offset: 1 }], line); });
  l.filter((a) => a.kind === 'quiet').forEach((a) => run(a.x.firstElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: Math.min(open, rows.length * step + 200) }));
  const me = l.find((a) => a.kind === 'you'); if (!me) return; if (mine < 0) { run(me.x, [{ transform: `translate(${me.w / 2}px, ${me.h / 2}px) scale(0)`, borderRadius: '0%' }, { transform: 'none', borderRadius: '50%' }], { duration: 640, delay: open }); return; } const r = rows[mine]; const d = mine * step; const go = (k) => ({ transform: `translate(${-me.left}px, ${r.top - me.top}px) scale(${k * col / me.w}, ${base / me.h})`, borderRadius: '0%' });
  run(me.x, [{ ...go(0), offset: 0 }, { ...go(0), offset: at(d), ...E }, { ...go(1), offset: at(d + 170) }, { ...go(1), offset: at(open - 80), ...E }, { transform: 'none', borderRadius: '50%', offset: 1 }], line);
  if (me.x.firstElementChild) run(me.x.firstElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: open + 80 });
  if (cut) { const text = r.x.querySelector('.soc7-in'); if (text) run(text, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: open + 80 }); }
};
const soc7Settle = (from, l) => {
  const had = new Map(from.map((a) => [a.k, a])); const go = (x, frames, delay = 0, duration = 720, easing = SOC7_MOVE) => x.animate(frames, { duration, delay, easing, fill: 'backwards' }); let fresh = 0;
  l.forEach((a) => { const o = had.get(a.k); const text = a.x.querySelector('.soc7-sc');
    if (a.kind === 'you') { if (o) go(a.x, [{ transform: `translate(${o.left - a.left}px, ${o.top - a.top}px) scale(${o.w / a.w})` }, { transform: 'none' }]); else go(a.x, [{ transform: 'scale(.2)', borderRadius: '0%' }, { transform: 'none', borderRadius: '50%' }]); return; }
    if (!o) { go(a.x, a.kind === 'quiet' ? [{ opacity: 0 }, { opacity: 1 }] : [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], 260 + 30 * (a.kind === 'row' ? fresh++ : fresh), 560, SOC7_EASE); return; }
    const end = Math.max(0, a.h - o.h);
    if (o.top !== a.top || (a.kind === 'tile' && end)) go(a.x, [{ transform: `translateY(${o.top - a.top}px)`, ...(a.kind === 'tile' ? { clipPath: `inset(0 0 ${end}px 0)` } : {}) }, { transform: 'none', ...(a.kind === 'tile' ? { clipPath: 'inset(0 0 0px 0)' } : {}) }]);
    if (o.bg !== a.bg) go(a.x, [{ backgroundColor: o.bg, color: o.ink }, { backgroundColor: a.bg, color: a.ink }], 260, 160);
    if (a.kind !== 'tile' && text && o.said !== a.said) go(text, [{ opacity: 0 }, { opacity: 1 }], 300, 360); });
};

// ---- You, and a row ---------------------------------------------------------------------
const Soc7Circle = ({ small, big }) => <span className="soc7-say" style={{ '--fit': big.length > 4 ? .27 : big.length > 3 ? .34 : .4 }}>{small && <small>{small}</small>}<b>{big}</b></span>;
// size: 'big' in the top half, 'low' under it, 'dot' where there is no row of places to stand in; else a square's own.
const Soc7O = ({ row, small, big, size = '', children }) => <li data-kind="you" data-k="you" aria-hidden="true" className={'soc7-o' + (size && ' is-' + size)} style={{ gridRow: row }}>{big ? <Soc7Circle small={small} big={big} /> : children}</li>;
const soc7Long = (t) => (t.length > 5 ? ' is-long' : t.length > 4 ? ' is-mid' : '');
// A square: over the place "Joint", under it a word more. On a long tie it stays at the top of the window while you pass its people.
const Soc7Tile = ({ k, row, span = 1, place, tied, under, cls = '', children }) => <li data-kind="tile" data-k={k} aria-hidden="true" className={'soc7-tile ' + cls} style={{ gridRow: `${row} / span ${span}` }}>{place ? <span className={'soc7-pl' + soc7Long(soc7Ord(place))}>{tied && <small>Joint</small>}{soc7Ord(place)}{under && <small className="is-under">{under}</small>}</span> : children}</li>;
// One line of the board. onClick makes it a button; you are never one.
const Soc7Row = ({ k, row, kind = 'row', me, cls = '', first, onClick, children, ...rest }) => <li data-kind={kind} data-k={k} data-me={me ? '' : undefined} tabIndex={me ? -1 : undefined} className={(kind === 'row' ? 'soc7-row ' : 'soc7-quiet ') + (first ? 'is-first ' : '') + cls} style={{ gridRow: row }} {...rest}>{React.createElement(onClick ? 'button' : 'div', { className: 'soc7-in', ...(onClick ? { type: 'button', onClick } : {}) }, children)}</li>;
const Soc7Name = ({ me, name, sub, pre }) => <span className="soc7-nm">{pre && <span className="gs-vh">{pre}</span>}{me ? <b>You</b> : <SpName name={name} />}{sub && <small>{sub}</small>}</span>;
// The figure, and its unit: always there to be read out, and seen where the board is wide enough to have room between a name and its score.
const Soc7Score = ({ n, unit }) => <span className="soc7-sc">{n}<span className="soc7-u"> {unit}</span></span>;

// ---- The board ----------------------------------------------------------------------------
const Soc7Rows = ({ gid, who, back, cut, mem, onAll }) => {
  const soc = useSoc(); const b = soc.board(gid, who, back); const blocks = soc7Blocks(soc, b, cut); const box = useSoc7Move(gid, [who, back, b.total].join(), mem); const many = !cut && b.total > 12; const l = []; let row = 1; const g = soc7Group(who); const person = (n) => () => spOpen.person(n, { group: g });
  const lone = b.total === 1 && b.mine;
  blocks.forEach((x) => {
    if (x.fold) { l.push(<Soc7Row key={x.key} k={x.key} row={row++} kind="quiet" cls="is-fold" onClick={onAll}><span>{spN(x.fold) + ' more'}</span><DS.Icon name="next" size={20} /></Soc7Row>); return; }
    const n = x.people.length + (x.more ? 1 : 0); const cls = (x.place === 1 ? 'is-top ' : '') + (many && x.step ? 'is-step ' : ''); const pre = lone || x.hush ? '' : (x.tied ? 'Joint ' : '') + soc7Ord(x.place) + ', '; const unit = x.say.replace(/^\S+ /, ''); const size = x.big ? 'big' : 'low';
    l.push(<Soc7Tile key={x.key} k={x.key} row={row} span={n} cls={many && x.step ? 'is-step' : ''} place={x.me ? 0 : x.place} tied={x.tied} under={many && x.note.replace('No wrong', '0 wrong').replace(/ guess(es)?$/, '')} />);
    if (x.me) l.push(<Soc7O key="you" row={row} size={size} small={!lone && x.tied && 'Joint'} big={lone ? 'You' : x.hush ? '' : soc7Ord(x.place)} />);
    x.people.forEach((p, i) => l.push(<Soc7Row key={'n-' + p.name} k={'n-' + p.name} row={row++} me={p.me} first={!i} cls={cls.replace('is-step', i ? '' : 'is-step') + (p.me ? 'is-you is-' + size : '')} onClick={p.me ? null : person(p.name)}>
      {lone ? <span className="soc7-nm"><span className="gs-vh">You, </span><b>{back ? 'Only you played' : 'First to finish'}</b>{x.note && <small>{x.note}</small>}</span> : <Soc7Name me={p.me} name={p.name} pre={pre} sub={many && !p.me ? x.note && <span className="gs-vh">{x.note}</span> : x.note} />}<Soc7Score n={x.score} unit={unit} /></Soc7Row>));
    if (x.more) l.push(<Soc7Row key={x.key + 'm'} k={x.key + 'm'} row={row++} first={!x.people.length} cls={'is-more ' + cls.replace('is-step', x.people.length ? '' : 'is-step')}><span className="soc7-nm">{!x.people.length && <span className="gs-vh">{pre}</span>}{x.people.length ? 'and ' + spN(x.more) + ' more' : spPeople(x.more)}</span><Soc7Score n={x.score} unit={unit} /></Soc7Row>);
  });
  soc7Rest({ b, l, row, cut, g, blocks });
  return <><ol ref={box} className={'soc7-bd' + (many ? ' is-many' : '')}>{l}</ol>{many && b.mine && b.mine.result.ok && <Soc7Ride box={box} b={b} hush={blocks.some((x) => x.hush)} k={[gid, who, back].join()} />}</>;
};
// Under the places: you, if you have none; whoever did not solve it, each with how far they got; and on one line whoever has not finished. Nobody is left off without being named or counted.
const soc7Rest = ({ b, l, row, cut, g, blocks }) => {
  const mine = b.late ? soc7LateSay(b) : b.mine && !b.mine.result.ok && b.ranked ? soc7Miss(b.gid, b.mine.result) : null; const cutShort = cut && blocks.some((x) => x.last);
  if (mine) { l.push(<Soc7O key="you" row={row} size="dot" />); l.push(<Soc7Row key="n-me" k="n-me" row={row++} kind="quiet" me cls="is-out"><Soc7Name me /><span className="soc7-wait">{mine}</span></Soc7Row>); }
  if (b.ranked && !cutShort) { const lost = b.rows.filter((r) => !r.result.ok && !r.me); lost.forEach((r) => l.push(<Soc7Row key={'n-' + r.name} k={'n-' + r.name} row={row++} kind="quiet" onClick={() => spOpen.person(r.name, { group: g })}><Soc7Name name={r.name} /><span className="soc7-wait">{soc7Miss(b.gid, r.result)}</span></Soc7Row>));
    const rest = b.places.filter((p) => !p.result.ok).reduce((n, p) => n + p.count, 0) - b.rows.filter((r) => !r.result.ok).length;
    if (rest > 0) l.push(<Soc7Row key="lost" k="lost" row={row++} kind="quiet"><span className="soc7-nm">{lost.length ? 'and ' + spN(rest) + ' more' : spPeople(rest)}</span><span className="soc7-wait">{SOC7_LOST[b.gid] || 'Not solved'}</span></Soc7Row>); }
  const w = b.unplayed; const free = GS_GAMES[b.gid].free || GS_GAMES[b.gid].first;
  if (w.length) l.push(<Soc7Row key="wait" k="wait" row={row++} kind="quiet" cls="is-wait" onClick={() => spOpen.people({ title: b.edition.back || !free ? 'Not played' : 'Still to play', names: w, group: g })}><span className="soc7-nm">{w.length > 5 ? spPeople(w.length) : <Soc7List names={w} />}</span><span className="soc7-wait">{b.edition.back || !free ? 'Not played' : 'Still to play'}</span></Soc7Row>);
};
const SOC7_LOST = { salvage: 'Not all found', where: 'Not found' };
const soc7LateSay = (b) => (b.ranked ? (b.late.result.ok ? soc7Said(b.gid, b.late.result) : soc7Miss(b.gid, b.late.result)) + ', played late' : b.late.result.short + ', finished late');
const Soc7List = ({ names }) => names.map((n, i) => <React.Fragment key={n}>{i > 0 && (i === names.length - 1 ? ' and ' : ' ')}<span className="soc7-one"><SpName name={n} />{i < names.length - 2 && ','}</span></React.Fragment>);
// On a long board your row rides at the foot of the window until you reach it. Pressed, it goes to your row and takes the focus there.
const Soc7Ride = ({ box, b, hush, k }) => {
  const [on, set] = React.useState(false); const row = () => box.current && box.current.querySelector('[data-me]'); const at = hush ? '' : soc7Ord(b.mine.place);
  React.useEffect(() => { const el = row(); if (!el) return undefined; const see = new IntersectionObserver(([x]) => set(!x.isIntersecting && x.boundingClientRect.top > window.innerHeight / 2), { rootMargin: '0px 0px -60px' }); see.observe(el); return () => see.disconnect(); }, [k]);
  return <div className={'soc7-ride' + (on ? ' is-on' : '')}><button type="button" tabIndex={on ? 0 : -1} aria-hidden={!on} onClick={() => { row().focus({ preventScroll: true }); row().scrollIntoView({ block: 'center', behavior: SOC7_STILL() ? 'auto' : 'smooth' }); }}><span className="soc7-o" aria-hidden="true">{at && <Soc7Circle small={b.mine.tied && 'Joint'} big={at} />}</span><span className="gs-vh">{at && (b.mine.tied ? 'Joint ' : '') + at}</span><b>You</b><span className="soc7-sc">{b.mine.result.mark}</span></button></div>;
};

// ---- Delve: a door where a place would be ---------------------------------------------------
// The cover's own doorway, once for each ending: open and lit, shut, and the stairs down. ink: drawn in your circle, where the only other colour is the circle's own.
const Soc7Door3 = ({ bin, ink }) => { const wall = ink ? 'var(--me-ink)' : bin === 'won' ? 'var(--cover-lilac)' : '#8a5f6d'; const light = ink ? 'var(--cover-cream)' : 'var(--cover-amber)'; const gap = ink ? 'var(--me)' : 'var(--cover-cream)';
  return <svg className="soc7-dr" viewBox="0 0 40 48" aria-hidden="true">{bin === 'ritual' ? <><path d="M2 48V20A18 18 0 0 1 19 2v46zM21 48V2a18 18 0 0 1 17 18v28z" fill={wall} /><path d="M13 26h3v4h-3zM24 26h3v4h-3z" fill={gap} /></>
    : <><path d="M2 48V20a18 18 0 0 1 36 0v28z" fill={wall} /><path d="M10 48V21a10 10 0 0 1 20 0v27z" fill={bin === 'won' ? light : ink ? 'var(--me)' : 'var(--cover-bg-indigo)'} />{bin === 'fell' && <path d="M10 27h20v4H10zM12.500 34h15v4h-15zM15 41h10v4H15z" fill={ink ? 'var(--me-ink)' : 'var(--cover-amber)'} />}</>}</svg>; };
const Soc7Fates = ({ who, back, cut, mem, onAll }) => {
  const soc = useSoc(); const b = soc.board('delve', who, back); const l = []; let row = 1; const g = soc7Group(who); const box = useSoc7Move('delve', [who, b.total].join(), mem); const word = (w) => <span className="soc7-sc is-word">{w}</span>;
  soc7Fates(soc, b).forEach((x) => { const cap = cut && x.people.length > 4 ? 3 : Infinity; const people = x.people.slice(0, cap); const more = x.more + x.people.length - people.length; const top = x.bin === 'won'; const size = top ? 'big' : 'low';
    l.push(<Soc7Tile key={x.bin} k={x.bin} row={row} span={people.length + (more ? 1 : 0)} cls="is-door">{!x.me && <Soc7Door3 bin={x.bin} />}</Soc7Tile>); if (x.me) l.push(<Soc7O key="you" row={row} size={size}><Soc7Door3 bin={x.bin} ink /></Soc7O>);
    people.forEach((p, i) => l.push(<Soc7Row key={'n-' + p.name} k={'n-' + p.name} row={row++} me={p.me} first={!i} cls={p.me ? 'is-you is-' + size : ''} onClick={p.me ? null : () => spOpen.person(p.name, { group: g })}><Soc7Name me={p.me} name={p.name} sub={p.hero} />{word(x.word)}</Soc7Row>));
    if (more) l.push(<Soc7Row key={x.bin + 'm'} k={x.bin + 'm'} row={row++} first={!people.length} cls="is-more" onClick={x.more ? null : onAll}><span className="soc7-nm">{people.length ? 'and ' + spN(more) + ' more' : spPeople(more)}</span>{word(x.word)}</Soc7Row>);
  });
  soc7Rest({ b, l, row, cut, g, blocks: [] });
  return <ol ref={box} className="soc7-bd is-delve">{l}</ol>;
};

// ---- Everyone ------------------------------------------------------------------------------
// The same board with a row for each score: the places the people on it hold, whom you know among them, and how many more. A band of scores leaves no room beside you for names.
const Soc7Everyone = ({ gid, back, mem }) => {
  const soc = useSoc(); const b = soc.board(gid, 'all', back); const bins = soc.spread(gid, back).filter((x) => x.count); const st = soc.standing(gid, 'all', back); const l = []; let row = 1; let start = 1; const box = useSoc7Move(gid, ['all', back, b.total].join(), mem);
  const top = st && b.mine.result.ok && (st.place <= 10 || st.aheadShare >= .5);
  bins.filter((x) => x.bin !== 'x').forEach((x, i) => {
    const place = start; start += x.count; const at = b.places.filter((p) => p.place >= place && p.place < place + x.count); const known = [...new Set([...x.friends, ...at.flatMap((p) => p.names)])].filter((n) => n !== soc.me.name); const n = x.label.match(/\d+/g) || ['0']; const range = n.length > 1; const score = /more/.test(x.label) ? n[0] + '+' : n.join('–'); const size = !x.me ? '' : top ? 'big' : 'low';
    const names = x.me && range ? [] : x.friends.length ? x.friends.slice(0, 2) : i < 2 ? known.slice(0, 1) : []; const rest = x.count - names.length - (x.me ? 1 : 0); const unit = gid === 'common' ? 'out of 15' : SOC7_ONE[gid][score === '1' ? 0 : 1]; const to = at.length > 1 ? soc7Ord(at[at.length - 1].place) : ''; const placed = st && st.place <= 10;
    l.push(<Soc7Tile key={'s' + x.bin} k={'s' + x.bin} row={row} place={x.me ? 0 : place} tied={!to && x.count > 1} under={to && 'to ' + to} />);
    if (x.me) l.push(<Soc7O key="you" row={row} size={size} small={!top ? '' : placed ? st.tied && 'Joint' : 'Ahead of'} big={!top ? '' : placed ? soc7Ord(st.place) : Math.floor(st.aheadShare * 100) + '%'} />);
    const pre = x.me ? (top ? (placed ? (st.tied ? 'Joint ' : '') + soc7Ord(st.place) : 'Ahead of ' + Math.floor(st.aheadShare * 100) + '%') + ', ' : '') : (to ? soc7Ord(place) + ' to ' + to : (x.count > 1 ? 'Joint ' : '') + soc7Ord(place)) + ', ';
    l.push(<Soc7Row key={'r' + x.bin} k={'r' + x.bin} row={row++} me={x.me} first cls={(i ? '' : 'is-top ') + (x.me ? 'is-you is-' + size : '') + (range ? ' is-range' : '')} onClick={known.length ? () => spOpen.people({ title: score + ' ' + unit, names: known, more: x.count - known.length - (x.me ? 1 : 0) }) : null}>
      <span className="soc7-nm"><span className="gs-vh">{pre}</span>{x.me ? <><b>You</b><small>{names.length ? <>also <Soc7List names={names.concat(rest ? [spN(rest) + ' more'] : [])} /></> : rest ? 'and ' + spN(rest) + ' more' : ''}</small></> : names.length ? <><Soc7List names={names} />{rest > 0 && <small>{'and ' + spN(rest) + ' more'}</small>}</> : spPeople(x.count)}</span>
      <Soc7Score n={score} unit={unit} /></Soc7Row>);
  });
  const lost = bins.find((x) => x.bin === 'x'); if (b.late || (lost && lost.me)) { l.push(<Soc7O key="you" row={row} size="dot" />); l.push(<Soc7Row key="n-me" k="n-me" row={row++} kind="quiet" me cls="is-out"><Soc7Name me /><span className="soc7-wait">{b.late ? soc7LateSay(b) : soc7Miss(gid, b.mine.result)}</span></Soc7Row>); }
  const left = lost ? lost.count - (lost.me ? 1 : 0) : 0; if (left) l.push(<Soc7Row key="lost" k="lost" row={row++} kind="quiet"><span className="soc7-nm">{(lost.me ? spN(left) + (left === 1 ? ' other' : ' others') : spPeople(left))}</span><span className="soc7-wait">{SOC7_LOST[gid] || 'Not solved'}</span></Soc7Row>);
  return <ol ref={box} className="soc7-bd">{l}</ol>;
};

// ---- Before you finish, and before anybody else is here ------------------------------------------
// The squares are down and have nothing on them yet. ask: the next one is for whoever you add.
const soc7Blank = (l, row, ask) => { if (ask) l.push(<Soc7Tile key="ta" k="ta" row={row} />, <Soc7Row key="ask" k="ask" row={row++} first cls="is-ask" onClick={ask.go}><span className="soc7-nm"><b>{ask.label}</b><small>Everybody gets the same puzzle</small></span><DS.Icon name="next" size={24} /></Soc7Row>);
  for (let i = 0; i < 3; i += 1) l.push(<Soc7Tile key={'tb' + i} k={'tb' + i} row={row} />, <Soc7Row key={'b' + i} k={'b' + i} row={row++} first aria-hidden="true" />); };
// The circle is yours to play.
const Soc7Shut = ({ b, who, onPlay, card, mem, ask }) => {
  const names = who === 'all' ? [] : b.rows.map((r) => r.name); const cap = card ? 5 : 60; const shown = names.slice(0, names.length > cap + 1 ? cap : cap + 1); const g = soc7Group(who); const box = useSoc7Move(b.gid, [who, b.edition.back, 'shut'].join(), mem); const l = [];
  l.push(<Soc7O key="you" row={1} size="big" small={b.locked ? '' : 'Your'} big={b.locked ? 'You' : 'turn'} />, <Soc7Tile key="t0" k="t0" row={1} />);
  l.push(<Soc7Row key="gate" k="gate" row={1} me first cls="is-you is-gate" onClick={onPlay && !b.locked ? onPlay : null}><span className="soc7-nm">{b.locked ? <SpPassLine gid={b.gid} /> : <><span className="soc7-do">Finish {soc1Finish(b.gid, b.edition)}</span><small>to see how everybody did</small></>}</span>{onPlay && !b.locked && <DS.Icon name="next" size={24} />}</Soc7Row>);
  shown.forEach((n, i) => l.push(<Soc7Tile key={'t' + n} k={'t' + i} row={i + 2} />, <Soc7Row key={n} k={'n-' + n} row={i + 2} first onClick={() => spOpen.person(n, { group: g })}><Soc7Name name={n} /></Soc7Row>));
  if (names.length > shown.length) l.push(<Soc7Row key="more" k="more" row={shown.length + 2} kind="quiet" cls="is-fold" onClick={() => spOpen.people({ title: b.ranked ? 'Played' : 'Finished', names, group: g })}><span>{spN(names.length - shown.length) + ' more'}</span><DS.Icon name="next" size={20} /></Soc7Row>);
  if (!shown.length) soc7Blank(l, 2, ask); if (!card) soc7Rest({ b: { ...b, late: null, rows: [], places: [], mine: null }, l, row: shown.length + 6, g, blocks: [] });
  return <ol ref={box} className="soc7-bd is-shut">{l}</ol>;
};
// Nobody but you could be here: your result on the board it will be part of.
const Soc7Alone = ({ b, mem, ask }) => { const box = useSoc7Move(b.gid, ['alone', b.edition.back].join(), mem); const r = (b.mine || b.late).result; const good = b.ranked && r.ok; const l = []; soc7Blank(l, 2, ask);
  return <ol ref={box} className="soc7-bd"><Soc7Tile k="t0" row={1} /><Soc7O row={1} size="big" big="You" /><Soc7Row k="n-me" row={1} me first cls="is-you is-alone"><span className="soc7-nm"><span className="gs-vh">You: </span><b>{good ? soc7Score(b.gid, r) : b.ranked ? soc7Miss(b.gid, r) : r.short}</b><small>{b.late ? 'Played late' : good ? soc7Detail(b.gid, r) : b.ranked ? '' : b.mine.hero}</small></span></Soc7Row>{l}</ol>; };

// ---- One board, whichever it is --------------------------------------------------------------
// solo: nobody else could be on it: no friends yet, or a group with only you in it.
const soc7Solo = (soc, who) => (who === 'friends' ? !soc.friends.length : who !== 'all' && soc.groups.some((g) => g.id === who && g.members.length < 2));
const soc7Ask = (soc, who) => (who === 'friends' || who === 'all' ? { label: 'Add a friend', go: () => spOpen.invite() } : { label: 'Invite to ' + spSetName(soc, who), go: () => spOpen.invite({ kind: 'group', id: who }) });
const Soc7Board = ({ gid, who, back, card, mem, onPlay, onAll }) => {
  const soc = useSoc(); const b = soc.board(gid, who, back); const solo = soc7Solo(soc, who); const shut = b.hidden || b.locked;
  const count = solo ? 'Only you' : b.total ? spN(b.total) + (b.ranked ? ' played' : ' finished') : 'None yet';
  const head = <p className="soc7-colhead"><span>{count}</span>{!shut && b.ranked ? <span>{SOC7_UNIT[gid]}</span> : !b.ranked ? <span>{b.edition.label}</span> : null}</p>;
  let body; const cut = card ? 10 : 0; const ask = solo || (who === 'all' && !soc.friends.length) ? soc7Ask(soc, who) : null;
  if (shut) body = <Soc7Shut b={b} who={who} onPlay={onPlay} card={card} mem={mem} ask={ask} />;
  else if (solo && (b.mine || b.late)) body = <Soc7Alone b={b} mem={mem} ask={ask} />;
  else if (!b.ranked) body = <Soc7Fates who={who} back={back} cut={cut} mem={mem} onAll={onAll} />;
  else if (who === 'all' && b.total > 24) body = <Soc7Everyone gid={gid} back={back} mem={mem} />;
  else body = <Soc7Rows gid={gid} who={who} back={back} cut={cut} mem={mem} onAll={onAll} />;
  return <div className={'soc7-board ' + soc7Ground(gid)}>{head}{body}{who === 'all' && !card && <SpSeen gid={gid} back={back} />}</div>;
};

// ---- Choosing: which game, whose board -------------------------------------------------------
const Soc7Stand = ({ text }) => { const m = text.match(/^(Joint )?(\d+(?:st|nd|rd|th))( of .+)$/) || text.match(/^(Ahead of )(\d+%)()$/); return <span className="soc7-stand">{m ? <>{m[1]}<b>{m[2]}</b>{m[3]}</> : text}</span>; };
const Soc7Pick = ({ label, art, text, on, onClick }) => <li><button type="button" className={'soc7-pick' + (on ? ' is-on' : '')} aria-current={on || undefined} onClick={onClick}>{art && <span className="soc7-art"><PhLead gid={art} /></span>}<span className="soc7-picknm">{label}</span><Soc7Stand text={text} /></button></li>;
const Soc7Games = ({ who, gid, onPick }) => { const soc = useSoc(); return <ul className="soc7-picks">{SOC_GAMES.map((g) => <Soc7Pick key={g} art={g} label={GS_GAMES[g].name} text={soc7Stand(soc, g, who)} on={g === gid} onClick={() => onPick(g)} />)}</ul>; };
const Soc7Whose = ({ who, gid, back, onPick }) => { const soc = useSoc(); return <ul className="soc7-picks">{[...new Set([...soc7Sets(soc), who])].map((w) => <Soc7Pick key={w} label={spSetName(soc, w)} text={soc7Stand(soc, gid, w, back)} on={w === who} onClick={() => onPick(w)} />)}</ul>; };
const Soc7New = ({ before }) => <div className="soc7-new"><DS.TextLink onClick={() => { if (before) before(); spOpen.newGroup(); }}>New group</DS.TextLink></div>;
const Soc7Panel = ({ open, onClose, gid, who, back, onGame, onWho }) => { const last = React.useRef(open); if (open) last.current = open; const kind = open || last.current; const pick = (f) => (x) => { onClose(); f(x); };
  return <DS.Popup kind="panel" open={!!open} onClose={onClose} title={kind === 'game' ? 'Games' : 'Leaderboards'}>{kind === 'game' ? <Soc7Games who={who} gid={gid} onPick={pick(onGame)} /> : <><Soc7Whose who={who} gid={gid} back={back} onPick={pick(onWho)} /><Soc7New before={onClose} /></>}</DS.Popup>; };
// The two questions a board answers, on two blocks that stand on it: which game, and whose.
const Soc7Bar = ({ gid, who, onGame, onWho }) => { const soc = useSoc(); const block = (on, cls, inner) => React.createElement(on ? 'button' : 'span', { className: 'soc7-set ' + cls, ...(on ? { type: 'button', onClick: on } : {}) }, inner, on && <DS.Icon name="down" size={20} />);
  return <div className="soc7-bar">{block(onGame, 'is-game', <><span className="soc7-art"><PhLead gid={gid} /></span><span>{GS_GAMES[gid].name}</span></>)}{who && block(onWho, '', <span>{spSetName(soc, who)}</span>)}</div>; };
// Which day: the day, then earlier and later, which stay where they are whatever the day is called.
const Soc7Days = ({ gid, back, onChange }) => { const soc = useSoc(); const l = soc.editions(gid); const go = (n, label, cls) => { const off = !l[n]; return <button type="button" className={'gs-iconbtn ' + cls} aria-label={label} aria-disabled={off || undefined} onClick={() => !off && onChange(n)}><DS.Icon name="next" size={20} /></button>; };
  return <div className={'soc7-days' + (l.length < 2 ? ' is-one' : '')}><span aria-live="polite">{back > 1 ? l[back].short : l[back].day}</span>{l.length > 1 && <>{go(back + 1, 'Earlier', 'is-back')}{go(back - 1, 'Later', '')}</>}</div>; };

// ---- Your last seven days: your place on each, and of how many, or your score where nobody else could be. The day shown is the round one, and pressing another takes the board to it. ----
const Soc7Week = ({ gid, who, back, onDay }) => {
  const soc = useSoc(); const solo = soc7Solo(soc, who); const l = [...soc.editions(gid)].reverse(); if (l.length < 2 || who === 'all') return null;
  const day = (e) => { const b = soc.board(gid, who, e.back); const wd = e.short.split(' ')[0]; if (b.locked) return null; const m = b.mine;
    if (m && m.result.ok && b.total > 1) return { wd, joint: m.tied, big: soc7Ord(m.place), of: 'of ' + b.total, say: (m.tied ? 'joint ' : '') + soc7Ord(m.place) + ' of ' + b.total };
    if (solo && m && m.result.ok) return { wd, big: m.result.mark, say: soc7Said(gid, m.result) };
    if (m || b.late) return { wd, words: b.late ? 'Late' : m.result.ok ? (e.back ? 'Only you' : 'First') : gid === 'salvage' ? m.result.short : soc7Miss(gid, m.result), of: b.late || b.total < 2 ? '' : 'of ' + b.total };
    return { wd, none: !!e.back, words: e.back ? 'Not played' : 'Your turn' }; };
  const days = l.map((e) => [e, day(e)]); if (days.some(([, d]) => !d) || days.every(([, d]) => d.none || d.words === 'Your turn')) return null;
  return <section className={'soc7-week ' + soc7Ground(gid)} aria-labelledby="soc7-week"><h2 id="soc7-week" className="mcp-t-card">Your last seven days</h2><ol>{days.map(([e, d]) => { const on = e.back === back; return <li key={e.back}><button type="button" aria-current={on || undefined} aria-label={e.day + ', ' + (d.say || d.words.toLowerCase())} onClick={(x) => onDay(e.back, x.currentTarget)}>
    <span className={'soc7-day' + (on ? ' is-on' : '') + (d.none ? ' is-none' : '')}>{d.big ? <span>{d.joint && <small>Joint</small>}{d.big}</span> : (on || !d.none) && <small>{d.words.replace(/^(Not|Only|Your) /, '$1\n')}</small>}</span><span className="soc7-wd">{d.wd}</span><small>{d.of}</small></button></li>; })}</ol></section>;
};

// ---- The page ----------------------------------------------------------------------------------
let SOC7_LAST = null;
const soc7Scroller = () => document.querySelector('.kit-phone-screen') || document.scrollingElement;
const Soc7Page = ({ gid, who: asked, back }) => {
  const gs = useGs(); const soc = useSoc(); const wide = useSoc7Wide(740); const roomy = useSoc7Wide(1000); const [open, setOpen] = React.useState(null); const g = GS_GAMES[gid]; const sets = soc7Sets(soc); const who = sets.includes(asked) || soc.groups.some((x) => x.id === asked) ? asked : sets[0]; const e = soc.editions(gid)[back];
  React.useEffect(() => { SOC7_LAST = { gid, who }; }, [gid, who]);
  const { prev, from, seen7 } = gs.route; const came = prev && from;
  // The board arrives when you come to it. The page's place in history remembers that it has, so Back finds it standing.
  const here = React.useRef(!!seen7); const [mem] = React.useState(() => ({ was: null, view: false })); mem.has = () => here.current; mem.add = () => { here.current = true; gs.keep({ seen7: true }); };
  // Another game, day or set of people is the same page turned. What was pressed stays where it is on the screen, though the app would start a page at its top.
  const to = (x, held) => { const pane = soc7Scroller(); const y = pane.scrollTop; const top = held && held.getBoundingClientRect().top; gs.go('board', { gid, who, back, from, seen7: true, ...x, replace: true }); setTimeout(() => { pane.scrollTop = y; if (held && held.isConnected) pane.scrollTop += held.getBoundingClientRect().top - top; }, 0); };
  const play = () => { const x = back && edList(gs, gid).find((y) => y.n === e.no); gs.go(g.route, { page: 'record', ...(x ? { list: true, pgeOpen: x.key } : {}) }); };
  const invite = soc7Solo(soc, who) || (who === 'all' && (soc.friends.length || soc.board(gid, who, back).hidden || soc.board(gid, who, back).locked)) ? null : soc7Ask(soc, who);
  const days = <Soc7Days gid={gid} back={back} onChange={(n) => to({ back: n })} />;
  const board = <section aria-label={g.name + ', ' + spSetName(soc, who)}><Soc7Board gid={gid} who={who} back={back} mem={mem} onPlay={play} />{invite && <div className="soc7-ask"><DS.TextLink onClick={invite.go}>{invite.label}</DS.TextLink></div>}</section>;
  const week = <Soc7Week gid={gid} who={who} back={back} onDay={(n, el) => to({ back: n }, el)} />; const game = (x) => to({ gid: x, back: 0 }); const set = (w) => to({ who: w });
  return <>{came && <div className="gs-wrap gs-backbar" style={{ paddingTop: 16 }}><LbBack label={from} onClick={gs.back} /></div>}
    <main className={'gs-wrap gs-main soc7-page' + (came ? ' is-came' : '') + (wide ? ' is-wide' : '')}>
      {wide ? <><div className="soc7-main"><div className="soc7-head"><div className="soc7-title"><span className="soc7-art"><PhLead gid={gid} /></span><h1 className="gs-h1">{g.name} leaderboard</h1></div><div className="soc7-sub"><h2 className="mcp-t-card">{spSetName(soc, who)}</h2>{days}</div></div>{board}{!roomy && week}</div>
        <aside><section aria-labelledby="soc7-g"><h2 id="soc7-g" className="mcp-t-card">Games</h2><Soc7Games who={who} gid={gid} onPick={game} /></section>
          {sets.length > 1 && <section aria-labelledby="soc7-w"><h2 id="soc7-w" className="mcp-t-card">Friends and groups</h2><Soc7Whose who={who} gid={gid} back={back} onPick={set} /><Soc7New /></section>}{roomy && week}</aside></>
        : <><div className="soc7-head"><div className="soc7-sub"><h1 className="gs-h1"><span className="gs-vh">{g.name} </span>Leaderboard</h1>{days}</div><Soc7Bar gid={gid} who={who} onGame={() => setOpen('game')} onWho={sets.length > 1 ? () => setOpen('who') : null} />{board}</div>{week}
          <Soc7Panel open={open} onClose={() => setOpen(null)} gid={gid} who={who} back={back} onGame={game} onWho={set} /></>}
    </main></>;
};

// ---- The card, on a finished play and on a game's Library page -----------------------------------
let SOC7_WHO = null;
const Soc7Card = ({ gid, back = 0, sid }) => {
  const gs = useGs(); const soc = useSoc(); const wide = useSoc7Wide(740); const roomy = useSoc7Wide(1000); const sets = soc7Sets(soc); const [picked, setPicked] = React.useState(SOC7_WHO); const [open, setOpen] = React.useState(null); const who = sets.includes(picked) ? picked : sets[0]; const e = soc.editions(gid)[back]; const b = soc.board(gid, who, back);
  const from = sid ? (gid === 'delve' ? e.label : 'No. ' + e.no) : GS_GAMES[gid].name; const all = () => gs.go('board', { gid, who, back, from }); const pick = (w) => { SOC7_WHO = w; setPicked(w); }; const solo = who === 'friends' && !soc.friends.length; const [mem] = React.useState(() => soc7CardMem(sid || gid));
  const foot = <div className="soc7-cardfoot">{!solo && <DS.TextLink onClick={all}>Full leaderboard</DS.TextLink>}{sid && !solo && <DS.TextLink onClick={() => spOpen.invite({ sid })}>Invite a friend</DS.TextLink>}</div>;
  const board = <Soc7Board gid={gid} who={who} back={back} card mem={mem} onAll={all} />;
  return <section className={'lb-card sp-card soc7-card' + (wide ? ' is-wide' : '')} aria-label="Leaderboard">
    {wide ? <><div className="soc7-cardside"><h2 className="mcp-t-card">Leaderboard</h2>{!solo && <Soc7Whose who={who} gid={gid} back={back} onPick={pick} />}{roomy && <Soc7Week gid={gid} who={who} back={back} onDay={(n) => gs.go('board', { gid, who, back: n, from })} />}{foot}</div>{board}</>
      : <><div className="soc7-cardhead"><h2 className="mcp-t-card">Leaderboard</h2>{sets.length > 1 ? <button type="button" className="soc7-who" onClick={() => setOpen('who')}>{spSetName(soc, who)}<DS.Icon name="down" size={20} /></button> : <span className="soc7-who">{spSetName(soc, who)}</span>}</div>{board}{foot}
        <Soc7Panel open={open} onClose={() => setOpen(null)} gid={gid} who={who} back={back} onWho={pick} /></>}</section>;
};

// ---- The way in ------------------------------------------------------------------------------------
// The game and people you last looked at, on today; else, of the games you have a place in today, the one most of your friends have; else the one most of them have and you can still play.
const soc7Best = (soc, who = null) => { const sets = soc7Sets(soc); if (!who && SOC7_LAST && sets.includes(SOC7_LAST.who)) return SOC7_LAST; const w = who || sets[0]; const l = SOC_GAMES.filter((g) => g !== 'delve').map((g) => soc.board(g, w)); const top = (x) => [...x].sort((p, q) => q.total - p.total)[0]; return { gid: (top(l.filter((b) => b.mine && b.mine.result.ok)) || top(l.filter((b) => b.mine)) || top(l.filter((b) => !b.locked)) || l[0]).gid, who: w }; };
// Your own line of today's board, and pressing it opens the rest: your circle on its square, run out into the game's ground.
const Soc7Door = () => {
  const gs = useGs(); const soc = useSoc(); const { gid, who } = soc7Best(soc); const b = soc.board(gid, who); const m = b.mine; const none = soc7Solo(soc, who); const st = m && b.total > 1 && m.result.ok ? soc7Stand(soc, gid, who).match(/^(Joint |Ahead of )?(\d+(?:st|nd|rd|th|%))/) : null; const when = gid === 'delve' ? ' this week' : ' today'; const fate = m && !b.ranked && !none;
  const say = none ? 'Add a friend to compare with' : (b.total ? spN(b.total) : 'Nobody has') + (b.ranked ? ' played' : ' finished') + when + (who === 'friends' || who === 'all' ? '' : ' in ' + spSetName(soc, who));
  return <button type="button" className={'soc7-door ' + soc7Ground(gid)} onClick={() => (none ? soc7Ask(soc, who).go() : gs.go('board', { gid, who, back: 0 }))}><span className="soc7-doorsq" aria-hidden="true"><span className="soc7-o">{st ? <Soc7Circle small={st[1] && st[1].trim()} big={st[2]} /> : fate ? <Soc7Door3 bin={m.bin} ink /> : none ? <Soc7Circle big="You" /> : b.hidden && !b.locked ? <Soc7Circle small="Your" big="turn" /> : null}</span></span>
    <span className="soc7-doorsay"><b>{none ? 'Leaderboards' : GS_GAMES[gid].name + ' leaderboard'}</b><span>{st && <span className="gs-vh">{'You are ' + st[0].replace(/^[JA]/, (c) => c.toLowerCase()) + '. '}</span>}{say}</span></span><DS.Icon name="next" size={24} /></button>;
};
const soc7Nav = (soc, gs) => { const n = spNav(soc, gs); return { ...n, links: [{ id: 'board', label: 'Leaderboards', go: (x) => x.go('board', { ...soc7Best(soc), back: 0 }) }, ...n.links] }; };

// ---- A group's page: its own leaderboard, first ------------------------------------------------------
const SOC7_GROUPGAME = {};
const Soc7Group = ({ id }) => {
  const soc = useSoc(); const gs = useGs(); const [open, setOpen] = React.useState(null); const [gid, setGid] = React.useState(() => SOC7_GROUPGAME[id] || soc7Best(soc, id).gid); const [mem] = React.useState(() => soc7CardMem('group' + id)); const pick = (g) => { SOC7_GROUPGAME[id] = g; setGid(g); }; const e = soc.editions(gid)[0]; const name = spSetName(soc, id);
  return <section className="soc7-grp" aria-label={GS_GAMES[gid].name + ', ' + e.day.toLowerCase()}><div className="soc7-bar"><button type="button" className="soc7-set is-game" onClick={() => setOpen('game')}><span className="soc7-art"><PhLead gid={gid} /></span><span>{GS_GAMES[gid].name}</span><DS.Icon name="down" size={20} /></button><span className="soc7-set">{e.day}</span></div>
    <Soc7Board gid={gid} who={id} back={0} mem={mem} onPlay={() => gs.go(GS_GAMES[gid].route, { page: 'record' })} /><div className="soc7-ask"><DS.TextLink onClick={() => gs.go('board', { gid, who: id, back: 0, from: name })}>{gid === 'delve' ? 'Full leaderboard' : 'Earlier days'}</DS.TextLink></div>
    <Soc7Panel open={open} onClose={() => setOpen(null)} gid={gid} who={id} back={0} onGame={pick} onWho={() => {}} /></section>;
};
// The shared page asks who may show your username to everyone; with no leaderboard of everyone there is nothing to ask.
const Soc7Friends = () => { const soc = useSoc(); return <div className={'soc7-shared' + (soc.everyone ? '' : ' is-later')}><SpFriends /></div>; };

export const Soc7 = {
  title: '7. The round one',
  Library: ({ gid, pos }) => (pos === 'after-now' ? <Soc7Card key={gid} gid={gid} /> : null),
  Session: ({ gid, back, sid, pos }) => (pos === 'mid' ? <Soc7Card key={sid} gid={gid} back={back} sid={sid} /> : null),
  Discover: Soc7Door, HomeLibrary: Soc7Door,
  screens: { friends: Soc7Friends, group: ({ id }) => <div className="soc7-shared is-group"><SpGroup id={id} today={<Soc7Group key={id} id={id} />} /></div>, board: Soc7Page, join: SpJoin },
  nav: soc7Nav,
};
