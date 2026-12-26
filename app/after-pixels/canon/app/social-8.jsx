// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 8 (?pg=friends&concept=8): "One block a place". A leaderboard is one solid block sawn into places. What every board keeps:
//   - Colour is for people. A person's row stands on the game's own cover ground, strongest at first place; everything round the rows, pickers, panel, headings and links, is the site's warm neutral.
//   - A place is one slab, as tall as the people in it: a tie is one slab with two names. Every cut is the same width; the results say how far apart people are.
//   - One badge a page: the game's own art, small, with no ground round it. On a phone it stands beside the game's name, on desktop in the panel at the left of the places.
//   - One line over the columns says the rule at the left and what the figures count at the right, so no row has to.
//   - Only your own bar is lit, and where you came is the largest thing in it. With no place to give (not solved, finished late) the same bar lies unlit under the block.
//   - Name and result are the largest things on a row; the place is an ordinal and the result a plain figure, with any hint beside it, so the figures keep one line and one edge.
//   - Nobody is left out without a word: whoever has no result is named under the block, and a card says how many people it skips where it skips them.
//   - Before you finish, nobody is placed: the block is uncut, with a row for everyone who has played and a blank where their result will be.
// Delve is cut by ending, and everyone (soc.everyone, from 60 people) by result, each slab filled across by its share of people, with the ones you know named in it.
//
// soc8Model turns one board of the store into slabs; Soc8Cut draws them, on the page and on a card; useSoc8Motion cuts the block on arrival and after a change.
// The store: social-data.jsx. What each part is given: social-wire.jsx. Styles: social-8.css.
// ============================================================================
import React from 'react';
import { useGs, DS, GS_GAMES } from './gs-data.jsx';
import { GsArt } from './gs-parts.jsx';
import { LbBack } from './gs-library.jsx';
import { edList } from './gs-history.jsx';
import { useSoc, SOC_GAMES } from './social-data.jsx';
import { SpStepper, SpSeen, SpPassLine, SpFriends, SpGroup, SpJoin, SpName, spNav, spOpen, spSetName, spStanding, spN, spPeople } from './social-people.jsx';
import { soc1Finish, soc1Left, soc1Sets } from './social-1.jsx';

// ---- What it says -------------------------------------------------------------------
// The cover's ground, and the one colour of that cover your bar takes.
const SOC8_INK = { word: 'is-forest is-green', where: 'is-forest is-amber', mystery: 'is-wine is-orange', chain: 'is-wine is-lilac', delve: 'is-wine is-amber', salvage: 'is-indigo is-orange', common: 'is-indigo is-lilac' };
// The part of its 4:3 cover each game's shapes take up, in the cover's own 160 by 120: x, y, width, height.
const SOC8_CROP = { word: [24, 44, 107, 32], mystery: [36, 24, 88, 72], where: [26, 34, 102, 52], chain: [24, 52, 112, 16], salvage: [26, 30, 108, 60], common: [24, 50, 112, 21], delve: [24, 9, 112, 111] };
const SOC8_COL = { word: 'Guesses', where: 'Guesses', mystery: 'Hints', chain: 'Wrong', salvage: 'Dives', common: 'Out of 15', delve: 'Hero' };
const SOC8_UNIT = { word: ['guess', 'guesses'], where: ['guess', 'guesses'], mystery: ['hint', 'hints'], chain: ['wrong', 'wrong'], salvage: ['dive', 'dives'], common: ['of 15', 'of 15'] };
const SOC8_ENDS = [['won', 'Rescued'], ['ritual', 'Too late'], ['fell', 'Fell']];
const soc8Unit = (gid, mark) => (SOC8_UNIT[gid] || ['', ''])[mark === '1' ? 0 : 1];
const soc8Miss = (gid) => ({ where: 'Not found', salvage: 'Not all found' })[gid] || 'Not solved';
// How somebody who did not make it did: how far they got, where the game says.
const soc8Got = (gid, r) => (/^\d+ of \d+/.test(r.short) ? r.long.replace(/ found$/, '') : soc8Miss(gid));
const soc8Ord = (n) => { const t = n % 100; return spN(n) + (t > 10 && t < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); };
// What parts equal results, said only where there is something to say.
const soc8Tie = (gid, r) => (!['word', 'where', 'common'].includes(gid) || !r.detail || /^No /.test(r.detail) ? '' : r.detail.replace(/ wrong guess(es)?$/, ' wrong'));
// What everybody gets the same of: a word, a case; for the games whose own word for it would not stand alone, a puzzle.
const soc8Thing = (gid) => { const w = GS_GAMES[gid].ed[0]; return ['day', 'sea'].includes(w) ? 'puzzle' : w; };
const soc8Group = (who) => (who === 'friends' || who === 'all' ? undefined : who);
// Friends are always one of the sets, with or without any; everyone only where there is a leaderboard of everyone.
const soc8Sets = (soc) => ['friends', ...soc1Sets(soc).filter((w) => w !== 'friends' && (w !== 'all' || soc.everyone))];
// The set a leaderboard opens on: the first where somebody other than you has played.
const soc8First = (soc, gid, back = 0) => { const l = soc8Sets(soc); return l.find((w) => { const b = soc.board(gid, w, back); return b.total > (b.mine ? 1 : 0); }) || l[0]; };
// Among strangers nobody is told they came low: true where fewer than half of everyone did less well than you.
const soc8Low = (soc, gid, who, back) => { if (who !== 'all') return false; const st = soc.standing(gid, who, back); return !!st && st.place > 1 && st.aheadShare < .5; };
// A standing in parts: your place, and out of how many. A play with no place says what it is.
const soc8Stand = (soc, gid, who, back = 0) => {
  const b = soc.board(gid, who, back); if (b.ranked && b.mine && !b.mine.result.ok) return { say: soc8Miss(gid), all: soc8Miss(gid) };
  if (soc8Low(soc, gid, who, back)) { const n = spN(b.total) + ' played'; return { say: n, all: n }; }
  const t = spStanding(soc, gid, who, back); const m = t.match(/^(Joint )?(\d+(?:st|nd|rd|th)) of (.+)$/);
  if (m) return { joint: !!m[1], place: m[2], of: m[3], all: t };
  if (!b.hidden && !b.ranked && b.mine) return { word: b.mine.result.mark, all: b.mine.result.mark };
  return { say: t, all: t };
};
// ---- A board, as slabs -------------------------------------------------------------
// { b, slabs: [{ key, place, joint, word, why, count, share, rows: [{ name, me, fig, tie, note, of, sub }], known: [name], more, fig }], uncut: { names, more }, mine: you with no place, or null, tail: [{ say, names, more }] }
const soc8Model = (soc, gid, who, back) => {
  const b = soc.board(gid, who, back); const my = soc.me && soc.me.name; const all = who === 'all'; const crowd = all && b.total >= 60; const slabs = []; const tail = []; let mine = null; let uncut = null;
  const put = (say, names, more = 0) => { const t = tail.find((x) => x.say === say); if (t) { t.names.push(...names); t.more += more; } else if (names.length + more) tail.push({ say, names: [...names], more }); };
  const order = (l, at = () => 0) => [...l].sort((x, y) => at(x) - at(y) || (y === my) - (x === my));
  if (b.hidden || b.locked) {
    const names = b.rows.filter((r) => !all || r.friend).map((r) => r.name); uncut = { names, more: b.total - names.length }; if (!b.locked) mine = { kind: 'todo' };
  } else if (!b.ranked) {
    SOC8_ENDS.forEach(([bin, word]) => {
      const rows = b.rows.filter((r) => r.bin === bin && (!crowd || r.me || r.friend)); const n = all ? soc.spread(gid, back).find((x) => x.bin === bin).count : rows.length; if (!n) return;
      const why = rows[0] && /^(?:Too late:|Fell) (.+)/.exec(rows[0].result.long); slabs.push({ key: bin, word: bin === 'won' && rows[0] ? rows[0].result.long : word, why: bin === 'won' ? null : why && why[1][0].toUpperCase() + why[1].slice(1), count: n, rows: rows.map((r) => ({ name: r.name, me: r.me, note: r.hero })), more: n - rows.length });
    });
  } else if (crowd) {
    const st = soc.standing(gid, who, back); const got = (n) => (n === my ? b.mine : b.places.find((p) => p.names.includes(n)));
    soc.spread(gid, back).forEach((x) => {
      if (!x.count) return; if (x.bin === 'x') { if (x.me) mine = { kind: 'lost', say: soc8Got(gid, b.mine.result) }; put(soc8Miss(gid), x.friends, x.count - x.friends.length - (x.me ? 1 : 0)); return; }
      const fig = soc8Range(x.label); const wide = !/^\d+$/.test(fig);
      const known = order(x.friends, (n) => (got(n) || { place: 1e9 }).place).map((n) => { const r = (got(n) || {}).result; return { name: n, mark: wide && r ? r.mark : '' }; }); const r = x.me && b.mine.result;
      slabs.push({ key: x.bin, count: x.count, share: x.count, known, fig, more: 0, rows: r ? [{ name: my, me: true, fig: r.mark, tie: gid !== 'common' ? soc8Tie(gid, r) : '', sub: st ? (st.place <= 10 ? (st.tied ? 'Joint ' : '') + soc8Ord(st.place) : st.aheadShare >= .5 ? 'Ahead of ' + Math.floor(st.aheadShare * 100) + '%' : null) : null }] : [] });
    });
  } else {
    b.places.forEach((p) => {
      const names = order(all ? p.names : b.rows.filter((r) => r.place === p.place).map((r) => r.name)); const more = p.count - names.length;
      if (!p.result.ok) { if (names.includes(my)) mine = { kind: 'lost', say: soc8Got(gid, p.result) }; put(soc8Got(gid, p.result), names.filter((n) => n !== my), more); return; }
      const tie = soc8Tie(gid, p.result); slabs.push({ key: 'p' + p.place, place: soc8Ord(p.place), joint: p.count > 1, rows: names.map((n) => ({ name: n, me: n === my, fig: p.result.mark, tie })), more, fig: p.result.mark, tie });
    });
    // Common's wrong guesses decide only between equal scores, so they are said only there.
    if (gid === 'common') slabs.forEach((s) => { if (!slabs.some((x) => x !== s && x.fig === s.fig)) { s.tie = ''; s.rows.forEach((r) => { r.tie = ''; }); } });
    // Nobody else has finished: you are the first, or the only one, and that is not a place.
    if (b.total === 1 && b.mine && slabs[0]) { slabs[0].place = ''; const t = spStanding(soc, gid, who, back); slabs[0].rows[0].sub = soc.friends.length || who !== 'friends' ? t : null; }
    if (soc8Low(soc, gid, who, back)) slabs.slice(slabs.findIndex((s) => s.rows.some((r) => r.me))).forEach((s) => { s.place = ''; });
    slabs.forEach((s) => s.rows.forEach((r) => { if (r.me && s.place) r.of = b.total; }));
  }
  const most = Math.max(...slabs.map((s) => s.share || 0)); slabs.forEach((s) => { if (s.share) s.share /= most; });
  if (b.late) mine = { kind: 'late', say: b.ranked ? 'Finished late' : b.late.result.mark + ', late', fig: b.ranked && b.late.result.ok ? b.late.result.mark : '', tie: b.ranked && b.late.result.ok ? soc8Tie(gid, b.late.result) : '' };
  // Whoever has not played is always named. "Still to play" is only for an edition that is open, in a game anybody can play.
  if (!b.locked && !all && b.unplayed.length) put(!b.ranked ? 'Still to finish' : soc1Left(b) ? 'Still to play' : 'Not played', b.unplayed);
  return { b, gid, who, slabs, uncut, mine, tail, crowd, people: slabs.reduce((n, s) => n + s.rows.length, 0), says: b.hidden || b.locked ? soc8Did(b, who) : !b.ranked ? b.edition.label + ', not ranked' : crowd ? spPeople(b.total) : soc.rule(gid), col: b.hidden || b.locked || !slabs.length ? '' : SOC8_COL[gid] };
};
// A band of results as its column's figure: "7–9".
const soc8Range = (l) => l.replace(/^Solved, |hints?|dives?|wrong|guesses/g, '').replace(/^no\b/i, '0').replace(/ (or|to) (\d)/, '–$2').replace(/ or more/, '+').trim();

// A card: all of a small board; of a larger one first place, you and either side of you, with the number of people skipped wherever some are.
const soc8Short = (m) => {
  if (m.uncut) return m; const size = (s) => (m.crowd ? s.count : s.rows.length + s.more);
  const cut = (s, n) => { if (s.rows.length + (m.crowd ? 0 : s.more) <= n + 1) return s; const rows = s.rows.slice(0, n); const at = s.rows.findIndex((r) => r.me); if (at >= n) rows[n - 1] = s.rows[at]; return { ...s, rows, more: s.rows.length + (m.crowd ? 0 : s.more) - n }; };
  if (m.people <= 8 && !m.crowd) return m; const at = m.slabs.findIndex((s) => s.rows.some((r) => r.me)); const keep = !m.b.ranked ? m.slabs.map((_, i) => i) : at < 1 ? [0, 1, 2] : [0, at - 1, at, at + 1];
  const slabs = []; let skip = 0; m.slabs.forEach((s, i) => { if (!keep.includes(i)) { skip += size(s); return; } slabs.push({ ...cut(s, m.b.ranked && !s.rows.some((r) => r.me) ? 2 : 3), skip }); skip = 0; });
  return { ...m, slabs, after: skip };
};

// ---- Drawing it -------------------------------------------------------------------------
// The badge: the game's own art, small in a corner of its board, with no ground of its own. One a page. on: its movement is playing.
const Soc8Badge = ({ gid, on }) => { const [x, y, w, h] = SOC8_CROP[gid]; return <span className={'soc8-badge gs-host' + (on ? ' is-on' : '')} aria-hidden="true" style={{ '--ar': w / h }}><span style={{ width: 16000 / w + '%', left: -x / w * 100 + '%', top: -y / h * 100 + '%' }}><GsArt art={GS_GAMES[gid].art} shape="landscape" /></span></span>; };
// Its cover, which marks a game in a list of games, as the Library's own list has it.
const Soc8Cover = ({ gid }) => <span className="soc8-cover gs-host" aria-hidden="true"><GsArt art={GS_GAMES[gid].art} shape="landscape" /></span>;
// A result: the figure, and what parts it from its equals beside it. The unit is over the column, and said with each figure to a screen reader.
const Soc8Fig = ({ gid, fig, tie, unit }) => (fig ? <span className="soc8-fig" data-m=""><b>{fig}</b>{unit ? <small>{' ' + soc8Unit(gid, fig)}</small> : <span className="gs-vh">{' ' + soc8Unit(gid, fig)}</span>}{tie && <small className="soc8-tie">{' ' + tie}</small>}</span> : null);
const Soc8Lab = ({ s }) => <span className="soc8-lab" data-m="">{s.joint && <small>Joint </small>}{s.place}</span>;
const Soc8Name = ({ name, long }) => <b className={'soc8-n' + (long ? ' is-long' : '')} data-m="">{name ? <SpName name={name} /> : 'You'}</b>;
const Soc8Go = () => <DS.Icon name="next" size={16} />;
// Your bar: you, where you came as the largest thing on it, and your result in the same column as everybody's.
const Soc8Spot = ({ s, r }) => (s.place ? <span className="soc8-spot">{(s.joint ? 'Joint ' : '') + s.place}<small>{' of ' + r.of}</small></span> : r.sub ? <span className="soc8-spot is-said">{r.sub}</span> : null);
const Soc8You = ({ gid, s, r }) => <div className="soc8-yours"><span className={'soc8-ghost' + (s.place || r.sub ? '' : ' is-bare')} aria-hidden="true">You</span><div className={'soc8-you' + (s.place || r.sub ? '' : ' is-bare')} data-p="you" tabIndex={-1}><span className="soc8-who"><Soc8Name /> <Soc8Spot s={s} r={r} /></span> {r.note ? <span className="soc8-note">{r.note}</span> : <Soc8Fig gid={gid} fig={r.fig} tie={r.tie} />}</div></div>;
// The slab's own ground: the cover's, strongest at first place and falling quiet towards the last.
const soc8Tone = (i, n) => 'color-mix(in srgb, var(--hi) ' + Math.round((n > 1 ? 1 - i / (n - 1) : 1) * 100) + '%, var(--lo))';
const Soc8Known = ({ s, m, cap }) => { const l = s.known.length > cap + 1 ? s.known.slice(0, cap) : s.known; const n = s.known.length - l.length;
  return <button type="button" className="soc8-known" onClick={() => spOpen.people({ title: s.fig + ' ' + soc8Unit(m.gid, s.fig), names: s.known.map((k) => k.name), more: 0 })}><span>{l.map((k, i) => <React.Fragment key={k.name}>{i > 0 && ', '}<b><SpName name={k.name} /></b>{k.mark && ' ' + k.mark}</React.Fragment>)}{n > 0 && ' and ' + spN(n) + ' more'}</span><Soc8Go /></button>; };
// onMore: where people a card leaves out are found; on the page there is nowhere more to go.
const Soc8Slab = ({ s, i, n, m, onMore }) => {
  const { gid } = m; const More = onMore ? 'button' : 'span'; const go = onMore ? { type: 'button', onClick: onMore } : {}; const big = i === 0 && m.b.ranked && !m.crowd && s.rows.length < 3; const Cap = m.crowd ? 'div' : 'h2';
  const me = s.rows.find((r) => r.me); const rest = s.rows.filter((r) => !r.me); const say = s.place ? (s.joint ? 'Joint ' : '') + s.place + ', ' : '';
  return <>{s.skip > 0 && <li className="soc8-skip"><More {...go}>{spN(s.skip) + ' more'}</More></li>}
    <li className={'soc8-slab' + (big ? ' is-first' : '') + (s.skip ? ' is-apart' : '')} data-s={s.key} style={{ '--tone': m.crowd ? 'var(--bed)' : soc8Tone(i, n), '--prev': m.crowd ? 'var(--bed)' : soc8Tone(Math.max(0, i - 1), n) }}><i className="soc8-bg" /><i className="soc8-saw" />
      {m.crowd && <i className="soc8-share" style={{ width: s.share * 100 + '%' }} />}
      {(s.word || s.count) && <div className="soc8-cap"><Cap className="soc8-n" data-m="">{s.word || spPeople(s.count)}</Cap>{s.word ? <span data-m="">{spPeople(s.count)}</span> : <Soc8Fig gid={gid} fig={s.fig} />}{s.why && <p data-m="">{s.why}</p>}</div>}
      {s.known && s.known.length > 0 && <Soc8Known s={s} m={m} cap={onMore ? 2 : 4} />}
      {me && <Soc8You gid={gid} s={s} r={me} />}
      {(rest.length > 0 || (s.more > 0 && !m.crowd)) && <div className="soc8-rest">{s.place && <div className="soc8-side" aria-hidden="true"><Soc8Lab s={s} /></div>}<ul>
        {rest.map((r) => <li key={r.name}><button type="button" className="soc8-row" data-n={r.name} onClick={() => spOpen.person(r.name, { group: soc8Group(m.who) })}><span className="gs-vh">{say}</span><Soc8Name name={r.name} long={r.name.length > 9} />{r.note ? <span className="soc8-note" data-m="">{r.note}</span> : <Soc8Fig gid={gid} fig={r.fig} tie={r.tie} />}<Soc8Go /></button></li>)}
        {s.more > 0 && <li><More className="soc8-row is-more" {...go}><span>{s.rows.length ? 'and ' + spN(s.more) + ' more' : spPeople(s.more)}</span>{!s.rows.length && <Soc8Fig gid={gid} fig={s.fig} tie={s.tie} />}{onMore && <Soc8Go />}</More></li>}</ul></div>}</li></>;
};
// How many have played, before you may see how they did.
const soc8Did = (b, who) => { const n = b.total; return (n ? (who === 'friends' ? (n === 1 ? '1 friend' : spN(n) + ' friends') : spPeople(n)) + (n === 1 ? ' has' : ' have') : 'Nobody has') + (b.ranked ? ' played' : ' finished') + (n ? '' : ' yet'); };
// Before there are places: a row for everyone who has played, and a blank where their result will be.
const Soc8Uncut = ({ m, cap }) => { const { names, more } = m.uncut; const l = names.length > cap + 1 ? names.slice(0, cap) : names; const n = names.length - l.length + more; if (!l.length && !n) return null;
  return <li className="soc8-slab is-uncut" data-s="in" style={{ '--tone': 'var(--gr)' }}><i className="soc8-bg" /><ul>{l.map((x) => <li key={x}><button type="button" className="soc8-row" data-n={x} onClick={() => spOpen.person(x, { group: soc8Group(m.who) })}><Soc8Name name={x} /><i className="soc8-blank" data-m="" /><Soc8Go /></button></li>)}
    {n > 0 && (names.length ? <li><button type="button" className="soc8-row is-more" onClick={() => spOpen.people({ title: m.says, names, more, group: soc8Group(m.who) })}><span>{'and ' + spN(n) + ' more'}</span><Soc8Go /></button></li> : <li><span className="soc8-row is-more">{spPeople(n)}</span></li>)}</ul></li>; };
// You with no place: still to play, over the block; not solved, or finished late, under it. onPress: where this edition is played.
const Soc8Mine = ({ mine, gid, e, onPress }) => { const todo = mine.kind === 'todo'; const Tag = onPress ? 'button' : 'div';
  return <Tag className={'soc8-mine' + (todo ? ' is-todo' : '')} data-p="you" tabIndex={onPress ? undefined : -1} {...(onPress ? { type: 'button', onClick: onPress } : {})}><span className="soc8-who"><b className="soc8-n">You</b> <span className="soc8-minesay">{todo ? 'Finish ' + soc1Finish(gid, e) + ' to see results' : mine.say}</span></span> {mine.fig && <Soc8Fig gid={gid} fig={mine.fig} tie={mine.tie} />}{onPress && <DS.Icon name="next" size={24} />}</Tag>; };
const Soc8Tail = ({ tail, who, cap = 6 }) => (tail.length > 0 && <ul className="soc8-tail">{tail.map(({ say, names, more }) => { const l = names.length > cap + 1 ? names.slice(0, cap) : names; const n = names.length - l.length + more; const words = <><span>{l.map((x, i) => <React.Fragment key={x}>{i > 0 && ', '}<b><SpName name={x} /></b></React.Fragment>)}{n > 0 && (l.length ? <> <i>{'and ' + spN(n) + ' more'}</i></> : spPeople(n))}</span> <span className="soc8-say">{say}</span></>;
  return <li key={say}>{names.length ? <button type="button" onClick={() => spOpen.people({ title: say, names, more, group: soc8Group(who) })}>{words}<Soc8Go /></button> : <div>{words}</div>}</li>; })}</ul>);

// The board, whatever its state. short: a card's. onPlay: opens where this edition is played. sid: the play an invitation would come from.
const Soc8Cut = ({ gid, who, back, short, onPlay, onMore, sid }) => {
  const soc = useSoc(); const full = soc8Model(soc, gid, who, back); const m = short ? soc8Short(full) : full; const { b, mine } = m; const box = React.useRef(null);
  useSoc8Motion(box, [gid, who, back, b.hidden].join(), short ? [gid, back, sid].join() : null, gid);
  const alone = who === 'friends' && !soc.friends.length; const close = m.people > 12; const todo = mine && mine.kind === 'todo'; const you = mine && <Soc8Mine mine={mine} gid={gid} e={b.edition} onPress={todo && !short ? onPlay : null} />;
  // is-flush: no places on this board, so nothing keeps their column.
  return <div ref={box} className={'soc8-board' + (close ? ' is-close' : '') + (short ? ' is-cardcut' : '') + (m.crowd || m.uncut || !b.ranked || !m.slabs.some((s) => s.place) ? ' is-flush' : '') + (m.crowd ? ' is-crowd' : '')}>
    <div className="soc8-cols"><span>{m.says}</span>{m.col && <span aria-hidden="true">{m.col}</span>}</div>
    {todo && you}
    <ol className="soc8-cut">
      {m.uncut && <Soc8Uncut m={m} cap={short ? 4 : 8} />}
      {m.slabs.map((s, i) => <Soc8Slab key={s.key} s={s} i={i} n={m.slabs.length} m={m} onMore={onMore} />)}
      {m.after > 0 && <li className="soc8-skip"><button type="button" onClick={onMore}>{spN(m.after) + ' more'}</button></li>}
      {alone && !b.locked && <li className="soc8-slab is-ask" data-s="ask" style={{ '--tone': 'var(--gr)', '--prev': 'var(--gr)' }}><i className="soc8-bg" /><div className="soc8-ask"><h2>Who else plays?</h2><p>Everyone gets the same {soc8Thing(gid)}. Add a friend, and their result goes on this board.</p><DS.Button onClick={() => spOpen.invite(sid ? { sid } : {})}>Invite a friend</DS.Button></div></li>}
    </ol>
    {!todo && you}
    {b.locked && <div className="soc8-lock"><SpPassLine gid={gid} /></div>}
    <Soc8Tail tail={m.tail} who={who} cap={short ? 3 : 6} />
  </div>;
};

// ---- Movement --------------------------------------------------------------------------------------
// Arriving: one uncut block comes down with every name in it, it is sawn into its places one cut after another, the places and results slide up into them, and your bar is drawn across.
// After a change of day or set everybody who is still there travels to where they now stand, you too, while the slabs stretch or shrink to hold them; whoever is new slides up.
// once: a card's own key: it is cut when it is first properly on screen, and is lying cut when you come back.
const SOC8_EASE = 'cubic-bezier(.16,1,.3,1)'; const SOC8_CUT = new Set();
const SOC8_UP = [{ transform: 'translateY(100%)', clipPath: 'inset(-10% -4px 110% -4px)' }, { transform: 'none', clipPath: 'inset(-10% -4px -20% -4px)' }];
// Where everything last stood on a game's page. A change of day or set is a change of route, which mounts the page afresh, so it is kept here; it is out of date a moment after the page goes.
const SOC8_STOOD = { page: null, left: 0 }; const soc8Here = (gid) => !!SOC8_STOOD.page && SOC8_STOOD.page.gid === gid && performance.now() - SOC8_STOOD.left < 400;
const soc8Still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const useSoc8Motion = (box, key, once, gid) => {
  const was = React.useRef(null); React.useLayoutEffect(() => (once ? undefined : () => { SOC8_STOOD.left = performance.now(); }), []);
  React.useLayoutEffect(() => {
    const el = box.current; if (!el) return undefined; const top = el.getBoundingClientRect().top; const all = (q) => [...el.querySelectorAll(q)];
    const at = (x) => { const r = x.getBoundingClientRect(); return { y: r.top - top, h: r.height }; };
    const bar = el.querySelector('[data-p]'); const you = bar && at(bar); const slabs = all('[data-s]').map(at); const names = {}; all('[data-n]').forEach((x) => { names[x.dataset.n] = at(x).y; }); const old = was.current || (!once && soc8Here(gid) ? SOC8_STOOD.page : null); was.current = { key, gid, you, slabs, names }; if (!once) SOC8_STOOD.page = was.current;
    if (old && old.key === key) return undefined; if (!el.animate || soc8Still()) return undefined;
    const l = []; const run = (x, f, o) => x && l.push(x.animate(f, { easing: SOC8_EASE, fill: 'backwards', ...o }));
    if (old) {
      all('[data-s] > .soc8-bg').forEach((x, i) => { const n = slabs[i]; const o = old.slabs[i]; run(x, o ? [{ transform: 'translateY(' + (o.y - n.y) + 'px)', height: o.h + 'px' }, { transform: 'none', height: n.h + 'px' }] : [{ transform: 'scaleY(0)', transformOrigin: '0 0' }, { transform: 'none', transformOrigin: '0 0' }], { duration: 520 }); });
      if (bar && old.you) run(bar, [{ transform: 'translateY(' + (old.you.y - you.y) + 'px)' }, { transform: 'none' }], { duration: 520 });
      const rows = all('.soc8-cut [data-m]').filter((x) => !x.closest('.soc8-you')).map((x) => ({ x, y: at(x).y })).sort((a, b) => a.y - b.y); const h = Math.max(1, ...rows.map((r) => r.y));
      rows.forEach(({ x, y }) => { const row = x.matches('.soc8-n') && x.closest('[data-n]'); const from = row ? old.names[row.dataset.n] : undefined;
        if (from !== undefined) run(x, [{ transform: 'translateY(' + (from - names[row.dataset.n]) + 'px)' }, { transform: 'none' }], { duration: 620 }); else run(x, SOC8_UP, { duration: 380, delay: 90 + y / h * 240 }); });
      all('.soc8-share').forEach((x) => run(x, [{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 520 })); run(el.querySelector('.soc8-tail'), [{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: 300 });
      return undefined;
    }
    if (once && SOC8_CUT.has(once)) return undefined;
    const go = () => {
      const cut = el.querySelector('.soc8-cut'); const t = once ? 80 : 440; const parts = [...cut.children];
      if (!once) run(cut, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], { duration: 560 });
      parts.forEach((x, i) => run(x.querySelector('.soc8-saw'), [{ transform: 'none' }, { transform: 'scaleX(0)' }], { duration: 520, delay: t + Math.min(i, 9) * 70 }));
      all('.soc8-share').forEach((x, i) => run(x, [{ transform: 'scaleX(0)' }, { transform: 'none' }], { duration: 620, delay: t + i * 60 }));
      all('.soc8-cut [data-m]:not(.soc8-n)').forEach((x) => { if (x.closest('.soc8-you')) return; const i = parts.findIndex((p) => p.contains(x)); run(x, SOC8_UP, { duration: 420, delay: t + 90 + Math.min(i, 9) * 70 }); });
      const lit = el.querySelector('.soc8-cut .soc8-you'); if (lit) { run(lit, [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)' }], { duration: 620, delay: t + 260 }); run(lit.previousElementSibling, [{ opacity: 1 }, { opacity: 1 }], { duration: t + 800, easing: 'linear' }); }
      run(el.querySelector('.soc8-board > .soc8-mine'), [{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: t + 260 }); run(el.querySelector('.soc8-tail'), [{ opacity: 0 }, { opacity: 1 }], { duration: 320, delay: t + 420 });
    };
    if (!once) { go(); return undefined; }
    // A card lies uncut until you have properly reached it: a third of it, or two fifths of the screen.
    go(); l.forEach((a) => a.pause()); const eye = new IntersectionObserver(([x]) => { if (x.intersectionRect.height < Math.min(x.boundingClientRect.height * .34, window.innerHeight * .4)) return; eye.disconnect(); SOC8_CUT.add(once); l.forEach((a) => a.play()); }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
    eye.observe(el); return () => { eye.disconnect(); l.forEach((a) => a.finish()); };
  }, once ? [key, once] : undefined);
};

// Whether there is room for the panel. Right from the first drawing: a board drawn narrow and then again wide would count as already arrived, and never move.
const useSoc8Wide = (from) => {
  const at = () => (document.querySelector('.gs-root') || document.documentElement).clientWidth >= from; const [wide, set] = React.useState(at);
  React.useLayoutEffect(() => { const ro = new ResizeObserver(() => set(at())); ro.observe(document.querySelector('.gs-root') || document.documentElement); set(at()); return () => ro.disconnect(); }, []);
  return wide;
};

// ---- Choosing a game, a set or a day ----------------------------------------------------------------------
const Soc8At = ({ s }) => <span className="soc8-at">{s.place ? <>{s.joint && 'Joint '}<b>{s.place}</b><i>{' of ' + s.of}</i></> : s.word ? <b>{s.word}</b> : s.say}</span>;
const Soc8List = ({ items, on, onPick }) => <ul className="soc8-list">{items.map(({ id, name, s, cover }) => <li key={id}><button type="button" className={'soc8-item' + (id === on ? ' is-here' : '')} aria-current={id === on || undefined} onClick={() => onPick(id)}>{cover && <Soc8Cover gid={id} />}<b>{name}</b><Soc8At s={s} /></button></li>)}</ul>;
// With nobody else to stand among, a game says your result instead.
const soc8Own = (soc, gid, back) => { const { mine } = soc.board(gid, 'friends', back); return !mine ? '' : mine.result.ok ? mine.result.mark + ' ' + soc8Unit(gid, mine.result.mark) : soc8Miss(gid); };
const soc8Games = (soc, who, back) => SOC_GAMES.map((g) => ({ id: g, cover: true, name: GS_GAMES[g].name, s: soc8Stand(soc, g, who, back) }));
const soc8SetsAt = (soc, gid, back) => soc8Sets(soc).map((w) => ({ id: w, name: spSetName(soc, w), s: soc8Stand(soc, gid, w, back) }));
// Every game with your place in it on the day the board shows, across the page on desktop.
const Soc8Strip = ({ who, gid, back, onPick }) => { const soc = useSoc(); return <nav className="soc8-strip" aria-label="Games"><ul>{soc8Games(soc, who, back).map(({ id, name, s }) => <li key={id}><button type="button" className={id === gid ? 'is-here' : ''} aria-current={id === gid || undefined} aria-label={name + ', ' + s.all} onClick={() => onPick(id)}><b>{name}</b><span>{s.place ? (s.joint ? 'Joint ' : '') + s.place : s.word || (soc.friends.length || who !== 'friends' ? s.say : soc8Own(soc, id, back))}</span></button></li>)}</ul></nav>; };
// A name that opens a list to choose from, where there is a choice.
const Soc8Pick = ({ as: Tag = 'span', className, text, title, vh, children }) => {
  const [open, set] = React.useState(false); if (!children) return <Tag className={className}>{text}{vh && <span className="gs-vh">{vh}</span>}</Tag>;
  return <><Tag className={className}><button type="button" className="soc8-pick" aria-haspopup="dialog" onClick={() => set(true)}><span>{text}</span>{vh && <span className="gs-vh">{vh}</span>}<DS.Icon name="down" size={24} /></button></Tag>
    <DS.Popup kind="panel" open={open} onClose={() => set(false)} title={title}>{open && children(() => set(false))}</DS.Popup></>;
};
const Soc8SetPick = ({ gid, back, who, onPick }) => { const soc = useSoc(); const l = soc8SetsAt(soc, gid, back); return <Soc8Pick className="soc8-set" text={spSetName(soc, who)} title="Whose results">{l.length > 1 || l[0].id !== who ? (close) => <div className={'soc8-inpop ' + SOC8_INK[gid]}><Soc8List items={l} on={who} onPick={(w) => { close(); onPick(w); }} /></div> : null}</Soc8Pick>; };

// Your last seven days, newest first: the day, where you came and your result. Each opens its day. Among everyone it is not drawn, since a place there may be a low one.
const Soc8Days = ({ gid, who, back, onDay }) => {
  const soc = useSoc(); const eds = soc.editions(gid).slice(0, 7); if (eds.length < 2 || who === 'all') return null;
  const days = eds.map((e) => { const b = soc.board(gid, who, e.back); const r = (b.mine || b.late || {}).result; const s = soc8Stand(soc, gid, who, e.back); const lost = r && !r.ok;
    return { e, s, r: r && r.ok ? r.mark + ' ' + soc8Unit(gid, r.mark) : '', locked: b.locked, say: b.hidden ? (e.back ? 'Not played' : 'Still to play') : b.late ? 'Finished late' : lost ? soc8Miss(gid) : s.all }; });
  if (!days.some((d) => d.s.place) || days.every((d) => d.locked)) return null;
  return <section className="soc8-days"><h2 className="mcp-t-card">Last seven days</h2><ol>{days.map((d) => <li key={d.e.back}><button type="button" className={d.e.back === back ? 'is-here' : ''} aria-current={d.e.back === back || undefined} onClick={(x) => onDay(d.e.back, x.currentTarget)}>
    <span className="soc8-day">{d.e.back === 0 ? 'Today' : d.e.short.split(' ')[0]}</span> <span className="soc8-dayat">{d.s.place ? <>{d.s.joint && 'Joint '}<b>{d.s.place}</b>{' of ' + d.s.of}</> : d.say}</span> <span className="soc8-dayres">{d.r}</span></button></li>)}</ol></section>;
};

// ---- You, while you are off the foot of the screen --------------------------------------------------------------
const Soc8Pin = ({ m }) => {
  const [on, set] = React.useState(false); const s = m.slabs.find((x) => x.rows.some((r) => r.me)); const r = s && s.rows.find((x) => x.me); const low = m.mine && m.mine.kind !== 'todo' ? m.mine : null; const need = (!!r || !!low) && (m.people > 8 || m.crowd); const mine = () => document.querySelector('.soc8-page [data-p]');
  React.useEffect(() => { if (!need) { set(false); return undefined; } const eye = new IntersectionObserver(([x]) => set(x.boundingClientRect.top >= x.rootBounds.bottom), { rootMargin: '0px 0px -40px 0px' }); eye.observe(mine()); return () => eye.disconnect(); }, [need, s && s.key, m.who, m.b.edition.back, m.gid]);
  if (!need) return null; const go = () => { const x = mine(); x.focus({ preventScroll: true }); x.scrollIntoView({ block: 'center', behavior: soc8Still() ? 'auto' : 'smooth' }); };
  return <div className={'soc8-pin' + (on ? ' is-on' : '') + (low ? ' is-low' : '')} inert={on ? undefined : ''}><button type="button" onClick={go}><span className="soc8-who"><b className="soc8-n">You</b> {r && <Soc8Spot s={s} r={r} />}</span> {r ? (r.note ? <span className="soc8-note">{r.note}</span> : <Soc8Fig gid={m.gid} fig={r.fig} tie={r.tie} />) : <span className="soc8-say">{low.say}</span>}</button></div>;
};

// ---- The page ---------------------------------------------------------------------------------------
// The game and the set last looked at, which the main navigation returns to.
const SOC8_LAST = { gid: null, who: null };
const soc8Start = (soc) => { const gid = SOC8_LAST.gid || SOC_GAMES.find((g) => soc8Sets(soc).some((w) => soc.board(g, w, 0).mine)) || 'word'; return { gid, who: soc8Sets(soc).includes(SOC8_LAST.who) ? SOC8_LAST.who : soc8First(soc, gid), back: 0 }; };
const Soc8Page = ({ gid, who, back }) => {
  const gs = useGs(); const soc = useSoc(); const wide = useSoc8Wide(1000); const mid = useSoc8Wide(700); const g = GS_GAMES[gid]; const b = soc.board(gid, who, back); const e = b.edition; const { prev, from } = gs.route;
  const off = who === 'all' && !soc.everyone; React.useEffect(() => { if (off) gs.go('board', { gid, back, who: soc8First(soc, gid, back), replace: true }); else { SOC8_LAST.gid = gid; SOC8_LAST.who = who; } }, [off, gid, who]);
  // The cover's own movement plays once as the block is cut.
  const [lit, setLit] = React.useState(false); const [same] = React.useState(() => soc8Here(gid)); React.useEffect(() => { if (same) return undefined; setLit(false); const a = setTimeout(() => setLit(true), 400); const z = setTimeout(() => setLit(false), 1500); return () => { clearTimeout(a); clearTimeout(z); }; }, [gid]);
  // Another game brings its name up as its block comes down.
  const name = React.useRef(null); React.useLayoutEffect(() => { const x = name.current; if (!x || same || !x.animate || soc8Still() || performance.now() - SOC8_STOOD.left > 400) return; x.animate([{ transform: 'translateY(24px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: 60, easing: SOC8_EASE, fill: 'backwards' }); }, [gid, wide, off]);
  if (off) return null;
  const came = prev && from && (prev.name === 'session' ? from : prev.name === 'friends' ? 'Friends' : prev.name === 'group' && spSetName(soc, from)); const fromLib = prev && GS_GAMES[prev.gid || prev.name] && prev.page === 'record' && GS_GAMES[prev.gid || prev.name].name;
  // Another day or set keeps the page where it is; what was pressed stays under the finger. A change of route scrolls to the top on a timer, so this waits its turn.
  const to = (x) => gs.go('board', { gid, who, back, from, ...x, replace: true });
  const stay = (x, el) => { const y = el && el.getBoundingClientRect().top; const at = window.scrollY; to(x); setTimeout(() => { window.scrollTo(0, at); if (el && el.isConnected) window.scrollBy(0, el.getBoundingClientRect().top - y); }, 0); };
  const play = () => { const x = back && edList(gs, gid).find((y) => y.n === e.no); if (x) gs.go(g.route, { page: 'record', list: true, pgeOpen: x.key }); else gs.go(g.route, { page: 'record' }); };
  const game = (x) => to({ gid: x }); const m = soc8Model(soc, gid, who, back); const days = <Soc8Days gid={gid} who={who} back={back} onDay={(n, el) => stay({ back: n }, el)} />;
  const badge = <Soc8Badge gid={gid} on={lit} />; const step = <SpStepper gid={gid} back={back} onChange={(n) => stay({ back: n })} />;
  const title = <header className="soc8-title" ref={name}><Soc8Pick as="h1" className="soc8-game" text={g.name} vh={b.ranked ? ' leaderboard' : ' results'} title="Leaderboards">{mid ? null : (close) => <div className={'soc8-inpop ' + SOC8_INK[gid]}><Soc8List items={soc8Games(soc, who, back)} on={gid} onPick={(x) => { close(); game(x); }} /></div>}</Soc8Pick>{!wide && badge}</header>;
  const pick = <Soc8SetPick gid={gid} back={back} who={who} onPick={(w) => stay({ who: w })} />;
  const board = <><Soc8Cut key={gid} gid={gid} who={who} back={back} onPlay={play} />
    {who === 'all' && <div className="soc8-foot"><SpSeen gid={gid} back={back} /></div>}
    {who !== 'all' && soc.friends.length > 0 && <div className="soc8-foot"><DS.TextLink onClick={() => spOpen.invite(who === 'friends' ? {} : { kind: 'group', id: who })}>{who === 'friends' ? 'Invite a friend' : 'Invite to ' + spSetName(soc, who)}</DS.TextLink></div>}</>;
  return <main className={'soc8-page soc8 ' + SOC8_INK[gid] + (wide ? ' is-spread' : '') + (gid === 'delve' ? ' is-stood' : '')}>
    {(came || fromLib) && <div className="soc8-back"><LbBack label={came || fromLib} onClick={gs.back} /></div>}
    {mid && <Soc8Strip who={who} gid={gid} back={back} onPick={game} />}
    {wide ? <div className="soc8-spread"><div className="soc8-spine"><div>{title}<div className="soc8-row2">{pick}{step}</div>{badge}{days}</div></div><div className="soc8-teeth">{board}</div></div>
      : <>{title}<div className="soc8-block"><div className="soc8-row2">{pick}{step}</div>{board}</div>{days}</>}
    <Soc8Pin m={m} />
  </main>;
};

// ---- On a finished play, and on a game's Library page ----------------------------------------------------
let SOC8_PICK;
const Soc8Card = ({ gid, back = 0, sid }) => {
  const gs = useGs(); const soc = useSoc(); const wide = useSoc8Wide(900); const [pick, setPick] = React.useState(SOC8_PICK);
  // It opens on your friends, or on the first set where somebody else has finished.
  const who = soc8Sets(soc).includes(pick) ? pick : soc8First(soc, gid, back); const b = soc.board(gid, who, back); const e = b.edition; const from = sid ? (gid === 'delve' ? e.label : 'No. ' + e.no) : undefined;
  const open = (x) => gs.go('board', { gid, who, back, from, ...(x && x.back !== undefined ? x : {}) }); const choose = (w) => { SOC8_PICK = w; setPick(w); }; const title = b.ranked ? 'Leaderboard' : 'How others fared'; const sets = soc8SetsAt(soc, gid, back);
  const was = b.hidden && !b.locked && back === 0 && soc.editions(gid)[1] && !soc.board(gid, who, 1).hidden ? spStanding(soc, gid, who, 1) : null; const some = soc.friends.length || soc.groups.length;
  const foot = <div className="soc8-foot">{!b.hidden && <DS.TextLink onClick={() => open()}>{b.ranked ? 'Full leaderboard' : 'Full results'}</DS.TextLink>}{was && <span><DS.TextLink onClick={() => open({ back: 1 })}>Yesterday</DS.TextLink> {was}</span>}{some ? <DS.TextLink onClick={() => spOpen.invite(sid ? { sid } : {})}>Invite a friend</DS.TextLink> : null}</div>;
  const cut = <Soc8Cut gid={gid} who={who} back={back} short sid={sid} onMore={() => open()} />;
  return <section className={'soc8-card soc8 ' + SOC8_INK[gid] + (wide ? ' is-spread' : '')} aria-label={title}>
    {wide ? <div className="soc8-spread"><div className="soc8-spine"><div><h2 className="soc8-cardtitle">{title}</h2>{sets.length > 1 && <Soc8List items={sets} on={who} onPick={choose} />}{foot}</div></div><div className="soc8-teeth">{cut}</div></div>
      : <div className="soc8-block"><div className="soc8-cardhead"><h2 className="mcp-t-card">{title}</h2><Soc8SetPick gid={gid} back={back} who={who} onPick={choose} /></div>{cut}{foot}</div>}
  </section>;
};

// ---- The way in ----------------------------------------------------------------------------------------
// One game's leaderboard in brief: who is in front with what, and you. { say } where there is nobody to put in front.
const soc8Brief = (soc, gid, who) => {
  const m = soc8Model(soc, gid, who, 0); const { b } = m; const s = m.slabs[0]; const mine = m.slabs.find((y) => y.rows.some((r) => r.me)); const me = mine && mine.rows.find((r) => r.me); const lone = who === 'friends' && !soc.friends.length; const shut = b.hidden || b.locked;
  const front = b.ranked && s && mine !== s && !shut; const first = front && (s.rows[0] ? s.rows[0].name : s.known && s.known[0] && s.known[0].name); const size = s && (s.count || s.rows.length + s.more);
  const won = !b.ranked && !shut && b.rows.filter((r) => r.bin === 'won').length; const tied = mine === s && s && s.rows.length + s.more - 1; const other = tied > 0 && s.rows.find((r) => !r.me);
  const say = shut ? (lone ? 'Nobody you know has played yet' : m.says) : !b.ranked ? (who === 'all' ? null : won + ' of ' + b.total + ' rescued') : !s ? 'Nobody has solved it' : other ? <>with <SpName name={other.name} />{tied > 1 && ' and ' + spN(tied - 1) + ' more'}</> : null;
  return { b, s, me, mine, front, first, size, say, shut, st: soc8Stand(soc, gid, who) };
};
const Soc8Front = ({ x }) => <span className="soc8-n">{x.first ? <SpName name={x.first} /> : spPeople(x.size)}{x.first && x.size > 1 && <small>{' and '}{x.size === 2 && x.s.rows[1] ? <SpName name={x.s.rows[1].name} /> : spN(x.size - 1) + ' more'}</small>}</span>;
// Under the title of Discover and of the Library: the top of one leaderboard, first place and you, and the whole of it is the button. Only the two places are coloured.
const Soc8Way = () => {
  const gs = useGs(); const soc = useSoc(); const at = (g) => { const who = soc8First(soc, g); return { gid: g, who, b: soc.board(g, who, 0) }; }; const l = SOC_GAMES.map(at).filter((x) => !x.b.locked);
  const { gid, who } = l.find((y) => y.b.ranked && y.b.mine && y.b.mine.result.ok && y.b.total > 1) || l.find((y) => y.b.hidden && y.b.total) || l.find((y) => y.b.ranked && y.b.mine) || l[0]; const x = soc8Brief(soc, gid, who); const lone = who === 'friends' && !soc.friends.length;
  const spot = x.mine && x.mine.place;
  return <section className="soc8-way" aria-label="Leaderboards"><button type="button" className={'soc8-slip soc8 ' + SOC8_INK[gid]} onClick={() => gs.go('board', { gid, who, back: 0 })}>
    <span className="soc8-sliphead"><Soc8Badge gid={gid} /><b>{GS_GAMES[gid].name + ' leaderboard'}</b><span>{lone ? 'Who else plays?' : spSetName(soc, who)}</span></span>
    {x.front && <span className="soc8-sliprow">{x.s.place && <span className="soc8-cell"><Soc8Lab s={x.s} /></span>}<Soc8Front x={x} /><Soc8Fig gid={gid} fig={x.s.fig} unit /></span>}
    {!x.shut && <span className="soc8-sliprow is-you">{spot && <span className="soc8-cell"><Soc8Lab s={x.mine} /></span>}<span className="soc8-n">You{!x.front && x.say && spot && <small>{x.say}</small>}</span>{spot ? null : <span className="soc8-say">{x.me && x.me.sub ? x.me.sub : !x.me || !x.b.ranked ? x.st.say || x.st.word : ''}</span>}{x.me && x.b.ranked && <Soc8Fig gid={gid} fig={x.me.fig} unit />}</span>}
    {x.shut && <span className="soc8-sliprow is-said">{x.say}</span>}
    <DS.Icon name="next" size={24} /></button></section>;
};
// A friends' or a group's games: a line each, the game by its badge, who is in front, and you.
const Soc8Today = ({ who }) => { const gs = useGs(); const soc = useSoc(); const l = SOC_GAMES.map((g) => ({ g, x: soc8Brief(soc, g, who) })); const heads = l.some(({ x }) => x.front);
  return <section className="soc8-today" aria-labelledby="soc8-today"><div className="soc8-todayhead"><h2 id="soc8-today" className="mcp-t-card">Leaderboards</h2>{heads && <><span className="soc8-headfront" aria-hidden="true">First place</span><span aria-hidden="true">You</span></>}</div><ul>{l.map(({ g, x }) => { const { mine, me, st, b } = x; return <li key={g}><button type="button" className={'soc8-game1 soc8 ' + SOC8_INK[g]} onClick={() => gs.go('board', { gid: g, who, back: 0, from: who })}>
    <Soc8Cover gid={g} /><b className="soc8-gamename">{GS_GAMES[g].name}</b>
    <span className="soc8-gamefront">{x.front ? <><span className="soc8-gamelab">{(x.s.joint ? 'Joint ' : '') + x.s.place} </span><Soc8Front x={x} /> <Soc8Fig gid={g} fig={x.s.fig} unit /></> : <span className="soc8-gamesay">{x.say}</span>}</span>
    <span className="soc8-gameyou"><span className="gs-vh">You: </span>{mine && mine.place ? <><span className="soc8-gameat">{mine.joint && <small>Joint </small>}<b>{mine.place}</b></span> <Soc8Fig gid={g} fig={me.fig} unit /></> : x.shut ? <span className="soc8-gamesay">{b.locked ? 'With the Pass' : 'Still to play'}</span> : !b.ranked && st.word ? <b>{st.word}</b> : <span className="soc8-gamesay">{me && me.sub ? me.sub : st.say || st.word}</span>}</span>
    <DS.Icon name="next" size={16} /></button></li>; })}</ul></section>; };
const Soc8Friends = () => { const soc = useSoc(); return <div className={'soc8-friends' + (soc.everyone ? '' : ' is-known')}><SpFriends today={soc.friends.length ? <Soc8Today who="friends" /> : null} /></div>; };

export const Soc8 = {
  title: '8. One block a place',
  Library: ({ gid, pos }) => (pos === 'after-now' ? <Soc8Card key={gid} gid={gid} /> : null),
  Session: ({ gid, back, sid, pos }) => (pos === 'mid' ? <Soc8Card key={sid} gid={gid} back={back} sid={sid} /> : null),
  Discover: Soc8Way, HomeLibrary: Soc8Way,
  screens: { friends: Soc8Friends, group: ({ id }) => <SpGroup id={id} today={<Soc8Today who={id} />} />, board: Soc8Page, join: SpJoin },
  nav: (soc, gs) => { const n = spNav(soc, gs); return { ...n, links: [{ id: 'board', label: 'Leaderboards', routes: ['board'], go: (x) => x.go('board', soc8Start(soc)) }, ...n.links] }; },
};
