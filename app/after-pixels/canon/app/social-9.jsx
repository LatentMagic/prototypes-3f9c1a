// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 9 (?pg=friends&concept=9): "You came in". A leaderboard is a stack of flat slabs, set in from the edges of the page. You are the one
// thing in colour and the one thing wider than the stack, and you divide it: whoever came before you is light, from cream down, and whoever came after is the game's own deep ground.
// Its rules, which every board keeps:
//   - A row a person: place, name, result, always in the same columns. Slabs that touch share a place, and a gap is the next place.
//   - A place is an ordinal ("=5th" where it is shared) and a result a bare figure under the word for it, so neither is taken for the other.
//   - Whoever shares your place is light and over you, touching you: nobody is drawn as beaten who was not.
//   - Colour is kept to the people's rows. Everything round them, the way in and the other games is the site's own dark card, and a game is told by its cover, small.
//   - The lit colour is you, and it is said of a place. With none to give, your row still runs past the stack, but deep and low, and only your name is lit.
//   - Delve has no places, so none is given: its slabs are how a run ended, light for a rescue and deep for the rest, and the word stands where a figure would.
//   - Whoever is left out is counted where they are missing. There are no pictures in a row.
//   - Coming in is played once for a board. After that people only travel from where they were to where they are.
// How it is built: soc9Model reads one board of the store into rows; Soc9Stack draws rows and moves them; the card, the page, the door and the seven days are made of those.
// The store: social-data.jsx. What each part is given: social-wire.jsx. Styles: social-9.css. Friends, groups, inviting and the panels are the shared parts (social-people.jsx).
// ============================================================================
import React from 'react';
import { useGs, DS, GS_GAMES } from './gs-data.jsx';
import { LbBack } from './gs-library.jsx';
import { edList, PhLead } from './gs-history.jsx';
import { GsArt } from './gs-parts.jsx';
import { useSoc, SOC_GAMES } from './social-data.jsx';
import { SpStepper, SpSeen, SpPassLine, SpFriends, SpGroup, SpJoin, SpName, spNav, spOpen, spSetName, spStanding, spN, spPeople } from './social-people.jsx';
import { soc1Finish, soc1Sets, useSoc1Wide } from './social-1.jsx';

// ---- What it says -------------------------------------------------------------------
// ground: the game's own cover ground. ink: yours, one of the colours of its cover.
const SOC9_LOOK = { word: ['forest', 'green'], mystery: ['wine', 'orange'], where: ['forest', 'amber'], chain: ['wine', 'lilac'], salvage: ['indigo', 'orange'], common: ['indigo', 'teal'], delve: ['wine', 'amber'] };
const soc9Look = (gid) => ' on-' + SOC9_LOOK[gid][0] + ' is-' + SOC9_LOOK[gid][1];
const SOC9_HEAD = { word: 'Guesses', mystery: 'Hints', where: 'Guesses', chain: 'Wrong', salvage: 'Dives', common: 'Out of 15', delve: 'Ending' };
const soc9Ord = (n) => { const t = n % 100; return spN(n) + (t > 10 && t < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); };
const soc9Did = (gid) => (gid === 'delve' ? 'finished' : 'played');
const soc9Miss = (gid, r) => (gid === 'where' ? 'Not found' : gid === 'salvage' ? r.short + ' wrecks' : 'Not solved');
// What is said beside a figure: a hint, or in Common the wrong guesses.
const soc9Tie = (gid, r) => (['mystery', 'chain', 'salvage', 'delve'].includes(gid) || /^No /.test(r.detail) ? '' : r.detail.replace(/ wrong guess(es)?$/, ' wrong'));
const soc9Said = (gid, r) => { const n = r.mark; const s = n === '1' ? '' : 's'; return !r.ok ? soc9Miss(gid, r) : { mystery: n === '0' ? 'No hints' : n + ' hint' + s, chain: n + ' wrong', salvage: n + ' dive' + s, common: n + ' of 15' }[gid] || n + (n === '1' ? ' guess' : ' guesses'); };
const soc9List = (names) => names.map((n, i) => <React.Fragment key={n}>{i > 0 && (i === names.length - 1 ? ' and ' : ', ')}<b><SpName name={n} /></b></React.Fragment>);
// The sets of people that have a leaderboard; everyone's only where there is one.
const soc9Sets = (soc) => soc1Sets(soc).filter((w) => w !== 'all' || soc.everyone);
const soc9Group = (who) => (who === 'friends' || who === 'all' ? undefined : who);
const soc9Set = (soc, who) => (who === 'friends' ? 'friends' : who === 'all' ? 'everyone' : spSetName(soc, who));
// Among strangers a place is given in the first three, or where half the others did less well, and never below that: to you, or about anybody.
const soc9High = (b, place, count) => b.who !== 'all' || place <= 3 || (b.total - place + 1 - count) / Math.max(1, b.total - 1) >= .5;
const soc9Stand = (soc, gid, who, back = 0) => { const b = soc.board(gid, who, back); const st = who === 'all' && b.ranked && b.mine && b.mine.result.ok && b.total > 1 && soc.standing(gid, who, back); return st && !soc9High(b, st.place, st.tied + 1) ? spN(b.total) + ' played' : spStanding(soc, gid, who, back); };
// Delve's endings, in the order the story tells them.
const SOC9_ENDS = [['won', 'Rescued'], ['ritual', 'Too late'], ['fell', 'Fell']];
const soc9Run = (r) => r.hero + ', ' + r.result.detail;

// ---- One board as rows ----------------------------------------------------------------
// { k, me, name, zone, t, join, place, tied, was, n, word, tie, miss, big, sub, more, names, count }, or { k, cut, n, of } for people left out: how many, between which results, or of which ending.
// zone: up (before you, or level with you), level (you), down (came after), out (no place). t: how far down its zone, 0 to 1. join: touches the row above it.
// big: on your row, what is written across it. was: the place it had before you came. word: a result that is a word.
const soc9Tones = (rows) => { ['up', 'down'].forEach((z) => { const l = rows.filter((r) => r.zone === z); const steps = [...new Set(l.map((r) => r.step))]; const by = Math.min(.36, 1 / Math.max(1, steps.length - 1)); l.forEach((r) => { r.t = steps.indexOf(r.step) * by; }); }); return rows; };
const soc9Model = (soc, gid, who, back) => {
  const b = soc.board(gid, who, back); const me = soc.me && soc.me.name; const st = soc.standing(gid, who, back); const crowd = who === 'all' && b.total >= 60; const over = { b, gid, who, back, crowd };
  if (b.hidden || b.locked) return { ...over, rows: b.rows.filter((r) => !r.me && (who !== 'all' || r.friend)).map((r) => ({ k: r.name, name: r.name })) };
  // Finished after its day, you are on no board: your row stands at its foot, in colour and low, and says so.
  const late = b.late && { k: 'me', me: true, name: me, zone: 'out', miss: 'Finished late', tie: b.ranked ? soc9Said(gid, b.late.result) : b.late.result.mark };
  const mineOk = b.mine && b.mine.result.ok; const shown = (p) => soc9High(b, p.place, p.count); const cutOf = (l) => { const n = l.filter((p) => p.result.ok).map((p) => p.result.mark); return n.length ? (n[0] === n[n.length - 1] ? n[0] : n[0] + ' to ' + n[n.length - 1]) : null; }; let rows = [];
  if (!b.ranked) {
    const zone = (bin) => (bin === 'won' ? 'up' : 'down');
    if (crowd) { const l = soc.spread(gid, back); SOC9_ENDS.forEach(([bin, word], i) => { const x = l.find((y) => y.bin === bin); if (x && x.count) rows.push({ k: x.me ? 'me' : 'b' + bin, me: x.me, zone: zone(bin), step: i, names: x.friends, count: x.count, n: Math.round(x.share * 100) + '%', title: word, big: x.me && mineOk ? word : null, tie: x.me && !mineOk ? word : '' }); }); }
    else SOC9_ENDS.forEach(([bin, word], i) => b.rows.filter((r) => r.bin === bin).sort((p, q) => p.me - q.me).forEach((r, j) => rows.push({ k: r.me ? 'me' : r.name, me: r.me, name: r.name, zone: zone(bin), step: i, end: word, join: j > 0, word: r.me && mineOk ? null : word, big: r.me && mineOk ? word : null, tie: r.me ? soc9Run(r) : '', sub: r.me ? null : soc9Run(r) })));
    const unseen = crowd ? 0 : b.total - b.rows.length; if (unseen > 0) rows.push({ k: 'cut', cut: unseen }); if (late) rows.push(late); return { ...over, rows: soc9Tones(rows) };
  }
  const mine = mineOk ? b.mine.place : null; const zone = (p) => (!p.result.ok ? 'out' : mine && p.place > mine ? 'down' : 'up');
  const big = !mineOk ? null : b.total === 1 ? (back || !soc9Sets(soc).length ? soc9Said(gid, b.mine.result) : 'First to finish') : !soc9High(b, st.place, st.tied + 1) ? soc9Said(gid, b.mine.result) : crowd && st.place > 10 ? 'Ahead of ' + Math.floor(st.aheadShare * 100) + '%' : (st.tied ? 'Joint ' : '') + soc9Ord(mine);
  const ok = b.places.filter((p) => p.result.ok); const no = b.places.filter((p) => !p.result.ok);
  if (crowd) {
    // First, second and third, whoever you know wherever they came, you, and whoever is either side of you. The rest are counted where they stand.
    const known = new Set([...soc.friends.map((f) => f.name), ...soc.groups.flatMap((g) => g.members)]); const mates = (p) => p.names.filter((n) => n !== me && known.has(n)); const all = no.length ? [...ok, { result: no[0].result, count: no.reduce((n, p) => n + p.count, 0), names: no.flatMap((p) => p.names), last: true }] : ok;
    const at = all.findIndex((p) => p.names.includes(me)); let left = [];
    const cut = (k) => { if (left.length) rows.push({ k, cut: left.reduce((n, p) => n + p.count, 0), n: cutOf(left) }); left = []; };
    all.forEach((p, i) => { if (!(i < 3 || p.last || mates(p).length || (at >= 0 && Math.abs(i - at) < 2))) { left.push(p); return; }
      cut('cut' + i); const m = i === at; const near = mates(p); const named = near.length ? near.slice(0, m ? 1 : 2) : m ? [] : p.names.slice(0, 1);
      rows.push({ k: m ? 'me' : 'p' + p.place, me: m, zone: p.last ? 'out' : m ? 'level' : zone(p), step: i, place: p.last || !shown(p) || (at >= 0 && i > at) ? null : p.place, tied: p.count > 1, n: p.last ? null : p.result.mark, tie: p.last ? '' : soc9Tie(gid, p.result), miss: p.last ? soc9Miss(gid, p.result).replace(/^\d.*/, 'Not all found') : null, named, all: [...near, ...p.names.filter((n) => n !== me && !near.includes(n))], count: p.count, big: m ? big : null }); });
    cut('cutz'); if (late) rows.push(late);
    rows.forEach((r) => { if (r.me && r.big && r.big === soc9Said(gid, b.mine.result)) r.n = null; }); return { ...over, rows: soc9Tones(rows) };
  }
  // In a place you share you are the last of it, so that you stand between whoever is level with you or ahead and whoever is not.
  [...ok, ...no].forEach((p, i) => { const names = p.names.filter((n) => n !== me); const mine2 = p.names.includes(me); const one = { step: i, zone: zone(p), place: p.result.ok && shown(p) ? p.place : null, tied: p.count > 1, n: p.result.ok ? p.result.mark : null, tie: p.result.ok ? soc9Tie(gid, p.result) : '', miss: p.result.ok ? null : soc9Miss(gid, p.result) }; const more = p.count - p.names.length; const put = []; const you = { ...one, k: 'me', name: me, me: true, zone: one.zone === 'out' ? 'out' : 'level', big };
    if (mine2 && !p.result.ok) put.push(you); names.forEach((n) => put.push({ ...one, k: n, name: n })); if (more > 0) put.push({ ...one, k: '+' + i, more, first: !put.length }); if (mine2 && p.result.ok) put.push(you);
    put.forEach((r, j) => { r.join = j > 0; rows.push(r); }); });
  // Nobody who has no place stands before another: you, then A to Z, all touching. Salvage keeps the order of what was found, since it says it.
  const outs = rows.filter((r) => r.zone === 'out'); if (outs.length && gid !== 'salvage') { outs.sort((x, y) => !!y.me - !!x.me || (x.name || '~').localeCompare(y.name || '~', undefined, { sensitivity: 'base' })); outs.forEach((r, i) => { r.join = i > 0; }); rows = [...rows.filter((r) => r.zone !== 'out'), ...outs]; }
  if (late) rows.push(late);
  // Where each stood before you did.
  if (mine) { const same = rows.filter((r) => r.place === mine).length; rows.forEach((r) => { if (!r.me && r.place >= mine) { const p = r.place === mine ? mine : r.place - 1; const was = (r.tied && !(r.place === mine && same === 2) ? '=' : '') + soc9Ord(p); if (was !== (r.tied ? '=' : '') + soc9Ord(r.place)) r.was = was; } }); }
  // What you did is said once, where it is what your row says.
  rows.forEach((r) => { if (r.me && r.big && r.big === soc9Said(gid, b.mine.result)) r.n = null; });
  return { ...over, rows: soc9Tones(rows) };
};
// A piece of a long board: its top, and you with whoever is either side. Whoever is missing is counted in their place, and in Delve under their own ending.
const soc9Piece = (rows, room = 11) => {
  if (rows.length <= room) return rows; const at = rows.findIndex((r) => r.me); const low = at < 0 || !rows[at].big; const keep = new Set([0, 1, 2, ...(at < 0 ? [] : low ? [at] : [at - 1, at, at + 1])]); rows.forEach((r, i) => { if (r.end && (i === 0 || rows[i - 1].end !== r.end)) keep.add(i); });
  // One row alone is never left out: saying so would take the room it needs.
  rows.forEach((r, i) => { if (!keep.has(i) && !r.cut && (i === 0 || keep.has(i - 1)) && (i === rows.length - 1 || keep.has(i + 1))) keep.add(i); });
  const out = []; let left = []; const cut = (k) => { if (!left.length) return; const n = left.map((r) => r.n).filter((x) => x != null); out.push({ k, cut: left.reduce((x, r) => x + (r.cut || r.count || r.more || 1), 0), n: n.length ? (n[0] === n[n.length - 1] ? n[0] : n[0] + ' to ' + n[n.length - 1]) : null, of: left[0].end }); left = []; };
  rows.forEach((r, i) => { if (left.length && left[0].end !== r.end) cut('cut' + i); if (!keep.has(i)) { left.push(r); return; } const gap = left.length > 0; cut('cut' + i); out.push(gap && r.join ? { ...r, join: false } : r); }); cut('cutz'); return out;
};

// ---- Your row's large words ---------------------------------------------------------------
// Measured once in the heading face, in ems, so they fill the row at any width and never leave it.
let SOC9_PEN;
const soc9Em = (t) => { if (!SOC9_PEN) SOC9_PEN = document.createElement('canvas').getContext('2d'); SOC9_PEN.font = '700 100px "Bricolage Grotesque"'; return SOC9_PEN.measureText(t).width / 100 - .04 * t.length; };
const useSoc9Face = () => { const [, on] = React.useState(false); React.useEffect(() => { let live = true; document.fonts.load('700 100px "Bricolage Grotesque"').then(() => live && on(true)); return () => { live = false; }; }, []); };
const Soc9Big = ({ t }) => <span className="soc9-big" style={{ '--em': Math.max(1.9, soc9Em(t) + .06).toFixed(3) }}>{t}</span>;

// ---- Movement ---------------------------------------------------------------------------------
// The first time a board is seen: the stack is drawn out from under its first slab, without you. Then you come in from the side underneath it, and it opens over you as you arrive, so no hole is ever
// seen and no name is ever covered; the places after yours change, and what stands under the board appears.
// After that, another day, game or set moves each person from where they were. A piece on a longer page waits until it is on screen.
const SOC9_EASE = 'cubic-bezier(.16,1,.3,1)'; const SOC9_SEEN = new Set();
const soc9Still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const soc9Enter = (el) => {
  const all = []; const run = (x, frames, o) => { const a = x.animate(frames, { easing: SOC9_EASE, fill: 'backwards', ...o }); all.push(a); };
  const rows = [...el.children]; if (!rows.length) return all; const me = rows.findIndex((x) => x.classList.contains('is-you')); const you = rows[me]; const top = rows[0].offsetTop; const next = you && rows[me + 1]; const gap = !you ? 0 : next ? next.offsetTop - you.offsetTop : you.offsetHeight;
  const others = rows.length - (you ? 1 : 0); const land = others ? Math.min(620, 340 + others * 40) : 0; const open = land + 110;
  rows.forEach((x, i) => { if (x === you) return; const under = you && i > me ? gap : 0; const wait = Math.min(i * 28, 220);
    // Two moves on one element, the second added to the first.
    run(x, [{ transform: `translateY(${top + under - x.offsetTop}px)` }, { transform: 'none' }], { duration: 560, delay: wait });
    // What a slab says comes once it is clear of the one it is drawn from under, so no name is ever seen cut in half.
    if (i > 0) run(x.firstElementChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: wait + 170, easing: 'ease-out' });
    if (under) run(x, [{ transform: `translateY(${-under}px)` }, { transform: 'none' }], { duration: 560, delay: open, composite: 'add' });
    const was = x.querySelector('.soc9-was'); if (was) { run(was, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-10px)' }], { duration: 260, delay: open + 240 }); run(x.querySelector('.soc9-is'), [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: open + 240 }); } });
  if (you) { run(you, [{ transform: 'translateX(101%)' }, { transform: 'none' }], { duration: 480, delay: land }); const big = you.querySelector('.soc9-big'); if (big) run(big, [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 560, delay: open + 130 }); }
  for (let x = el.parentElement.nextElementSibling; x; x = x.nextElementSibling) run(x, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: Math.min(land, 420), easing: 'ease-out' });
  return all;
};
const soc9Watch = (el, held, seen) => { held.forEach((a) => a.pause()); const eye = new IntersectionObserver(([x]) => { if (x.intersectionRatio >= .33 || x.intersectionRect.height > Math.min(260, window.innerHeight * .4)) { eye.disconnect(); seen(); held.forEach((a) => a.play()); } }, { threshold: [.05, .1, .2, .33, .5, .75] }); eye.observe(el); return () => { eye.disconnect(); held.forEach((a) => a.cancel()); }; };
// id: the board, whose arrival is seen once wherever it is seen. key: the board as it is now, so that a person who joins it comes in and the rest make room.
const useSoc9Move = (id, key, wait) => {
  const box = React.useRef(null); const was = React.useRef(null);
  React.useLayoutEffect(() => {
    const el = box.current; if (!el) return undefined; const now = {}; [...el.children].forEach((x) => { now[x.dataset.k] = x.offsetTop; }); const before = was.current; was.current = { key, now };
    if (!el.animate || soc9Still()) { SOC9_SEEN.add(id); return undefined; }
    if (before && before.key !== key) { SOC9_SEEN.add(id); [...el.children].forEach((x) => { const old = before.now[x.dataset.k]; const o = { duration: 520, easing: SOC9_EASE }; if (old === undefined) x.animate([{ transform: 'translateX(101%)' }, { transform: 'none' }], o); else if (old !== now[x.dataset.k]) x.animate([{ transform: `translateY(${old - now[x.dataset.k]}px)` }, { transform: 'none' }], o); }); return undefined; }
    if (before || SOC9_SEEN.has(id)) return undefined;
    const held = soc9Enter(el); if (!wait) { SOC9_SEEN.add(id); return undefined; }
    // Held as it was before you came until enough of it shows to be watched.
    return soc9Watch(el, held, () => SOC9_SEEN.add(id));
  }, [key]);
  return box;
};

// ---- The stack ------------------------------------------------------------------------------------
const soc9Label = (r, gid) => [r.title, r.name || (r.named && r.named.length ? r.named.join(', ') + (r.count > r.named.length ? ' and ' + spPeople(r.count - r.named.length) : '') : r.count ? spPeople(r.count) : ''), r.place ? (r.tied ? 'joint ' : '') + soc9Ord(r.place) : null, r.word, r.sub, r.miss || (r.n != null ? (r.title ? 'Share' : SOC9_HEAD[gid]) + ' ' + r.n : null), r.tie || null].filter(Boolean).join(', ');
const Soc9Row = ({ r, m, i, first }) => {
  const { gid, who, b } = m; if (r.cut) return <li className="soc9-cut" data-k={r.k}><span>{r.of ? spN(r.cut) + ' more ' + r.of.toLowerCase() : spPeople(r.cut)}</span>{r.n && <span>{r.n}</span>}</li>;
  const cls = 'soc9-row in-' + r.zone + (r.join ? ' is-join' : '') + (first ? ' is-first' : ''); const style = { zIndex: 80 - i, '--t': (r.t || 0).toFixed(3) };
  const result = r.word ? <span className="soc9-word">{r.word}</span> : r.miss ? <span className="soc9-miss">{r.miss}</span> : r.n == null ? null : <span className="soc9-n">{r.n}</span>;
  if (r.me) { const near = r.named || (r.names || []).slice(0, 1); const rest = r.count ? r.count - 1 - near.length : 0; const body = <>
      <span className="soc9-name">You{r.count > 1 && <small className="soc9-sub">{near.length ? <>with {near.map((n) => <SpName key={n} name={n} />)}{rest > 0 && ' and ' + spN(rest) + '\u00a0more'}</> : 'with ' + spN(rest) + (rest === 1 ? ' other' : ' others')}</small>}</span>
      {r.tie && <span className="soc9-tie">{r.tie}</span>}{result}{r.big && <Soc9Big t={r.big} />}</>;
    const all = r.all || r.names || []; const say = ['You', b.ranked && r.big && !soc9Said(gid, b.mine.result).includes(r.big) ? r.big : null, r.title || r.end, b.ranked && b.mine ? soc9Said(gid, b.mine.result) : r.miss, r.tie === r.title ? null : r.tie, r.title ? 'Share ' + r.n : null, r.count > 1 ? 'with ' + spPeople(r.count - 1) : null].filter(Boolean).join(', ');
    return <li className={'soc9-row is-you' + (r.big ? ' is-large' : ' is-quiet') + (r.join ? ' is-join' : '')} data-k="me">{r.count > 1 && all.length ? <button type="button" className="soc9-in" aria-label={say} onClick={() => spOpen.people({ title: r.title || soc9Said(gid, b.mine.result), names: all, more: r.count - 1 - all.length })}>{body}</button> : <div className="soc9-in" role="group" tabIndex={-1} aria-label={say}>{body}</div>}</li>; }
  const many = r.count != null; const named = many ? (r.named || r.names.slice(0, 2)) : []; const all = r.all || r.names || []; const over = many ? r.count - named.length : 0;
  const act = r.name ? () => spOpen.person(r.name, { group: soc9Group(who) }) : all.length ? () => spOpen.people({ title: r.title || (r.place ? (r.tied ? 'Joint ' : '') + soc9Ord(r.place) : r.miss || SOC9_HEAD[gid] + ' ' + r.n), names: all, more: r.count - all.length }) : null; const Tag = act ? 'button' : 'div';
  const who2 = <>{named.map((n, j) => <React.Fragment key={n}>{j > 0 && ', '}<SpName name={n} /></React.Fragment>)}</>;
  return <li className={cls} data-k={r.k} style={style}><Tag className="soc9-in" {...(act ? { type: 'button', onClick: act, 'aria-label': soc9Label(r, gid) } : {})}>
    {b.ranked && <span className="soc9-place">{r.place ? <>{r.was && <span className="soc9-was" aria-hidden="true">{r.was}</span>}<span className="soc9-is">{(r.tied ? '=' : '') + soc9Ord(r.place)}</span></> : null}</span>}
    <span className="soc9-name">{r.name ? <SpName name={r.name} /> : r.title ? <>{r.title}<small className="soc9-sub">{named.length ? <>{who2}{over > 0 && ' and ' + spN(over) + '\u00a0more'}</> : spPeople(r.count)}</small></> : r.more ? (r.first ? spPeople(r.more) : spN(r.more) + ' more') : named.length ? <><SpName name={named[0]} />{r.count > 1 && <small className="soc9-sub">{named[1] ? <>with <SpName name={named[1]} />{over > 0 && ' and ' + spN(over) + '\u00a0more'}</> : 'and ' + spN(over) + '\u00a0more'}</small>}</> : spPeople(r.count)}{r.name && r.sub && <small className="soc9-sub">{r.sub}</small>}</span>
    {r.tie && <span className="soc9-tie">{r.tie}</span>}{result}
  </Tag></li>;
};
// Nobody to show a leaderboard of: the next slab is the invitation.
const Soc9Room = ({ sid }) => <li className="soc9-row in-up is-first is-room" data-k="room" style={{ '--t': 0, zIndex: 30 }}><button type="button" className="soc9-in" onClick={() => spOpen.invite(sid ? { sid } : {})}><span className="soc9-name">Invite a friend<small className="soc9-sub">Play with people you know</small></span><DS.Icon name="next" size={24} /></button></li>;
// onPlay: before you have finished, where it is played. sid: the finished play this is on.
const Soc9Stack = ({ m, piece, onPlay, sid }) => {
  useSoc9Face(); const soc = useSoc(); const { b, gid, who, back } = m; const box = useSoc9Move([gid, who, back, b.hidden].join(), [gid, who, back, b.hidden, b.total].join(), piece); const g = GS_GAMES[gid]; const alone = !soc9Sets(soc).length; const bare = b.hidden || b.locked;
  let list;
  if (b.locked) list = [<li key="l" className="soc9-row in-down is-locked" data-k="l" style={{ '--t': .3, zIndex: 60 }}><div className="soc9-in"><span className="soc9-name">{b.total ? (who === 'friends' ? spN(b.total) + (b.total === 1 ? ' friend' : ' friends') : spPeople(b.total)) + ' played' : 'Nobody has played yet'}</span><SpPassLine gid={gid} /></div></li>];
  else if (b.hidden) list = [onPlay && <li key="me" className="soc9-row is-you is-large" data-k="me"><button type="button" className="soc9-in is-go" onClick={onPlay}><Soc9Big t={'Play ' + (back ? 'No. ' + b.edition.no : g.name)} /><span className="soc9-say">{'Finish ' + soc1Finish(gid, b.edition) + ' to see results'}<DS.Icon name="next" size={24} /></span></button></li>, alone && <Soc9Room key="room" />];
  else { const rows = piece ? soc9Piece(m.rows) : m.rows; const tops = rows.filter((r) => r.place === 1).length; list = rows.map((r, i) => <Soc9Row key={r.k} r={r} m={m} i={i} first={r.place === 1 && tops <= 2 && !r.me} />);
    if (alone) list.push(<Soc9Room key="room" sid={sid} />); }
  list = list.flat().filter(Boolean); const long = m.rows.length > 12; if (!list.length) return null;
  return <div className={'soc9-clip' + soc9Look(gid)}><ol ref={box} className={'soc9-stack' + (b.ranked || bare ? '' : ' is-ends') + (m.crowd ? ' is-mass' : '') + (long && !piece && !bare ? ' is-long' : '')}>{list}</ol></div>;
};
// People who have no result to show, side by side, since there is no order to be had from it: who has finished, before you have, and who is still to play, when you are the first.
const Soc9Names = ({ title, names, gid, who, all, off }) => { const cap = names.length > 12 ? 11 : 12;
  return <section className={'soc9-who' + soc9Look(gid) + (off ? ' is-off' : '')}><h2>{title}</h2>{names.length > 0 && <ul>{names.slice(0, cap).map((x) => <li key={x}><button type="button" onClick={() => spOpen.person(x, { group: soc9Group(who) })}><SpName name={x} /></button></li>)}{names.length > cap && <li><button type="button" onClick={() => spOpen.people({ title: all, names, group: soc9Group(who) })}>{names.length - cap + ' more'}</button></li>}</ul>}</section>; };
// In a game that comes with the Pass nobody is waited for, since a friend may not have it: it is only said that they have not played.
const soc9Wait = (m) => m.b.edition.back === 0 && (GS_GAMES[m.gid].free || GS_GAMES[m.gid].first);
const soc9First = (m) => m.b.total === 1 && !!m.b.mine && m.b.edition.back === 0 && m.b.unplayed.length > 0;
const Soc9Who = ({ m, alone }) => { const { b, gid, who } = m; if (b.locked) return null;
  if (!b.hidden) return soc9First(m) ? <Soc9Names gid={gid} who={who} off names={b.unplayed} title={spN(b.unplayed.length) + (soc9Wait(m) ? ' still to play' : b.unplayed.length === 1 ? ' has not played' : ' have not played')} all={soc9Wait(m) ? 'Still to play' : 'Not played'} /> : null;
  if (!b.total) return alone ? null : <p className="soc9-left">Nobody has finished yet</p>;
  return <Soc9Names gid={gid} who={who} names={m.rows.map((r) => r.name)} title={(who === 'all' ? spPeople(b.total) + ' ' : spN(b.total) + ' ') + soc9Did(gid)} all="Finished" />; };
// What the columns are, over them, and what puts one person before another.
const Soc9Cap = ({ m }) => { const { b, gid, crowd } = m; const rule = useSoc().rule(gid); if (b.locked || b.hidden || !b.total || (b.total === 1 && b.ranked && m.rows[0].n == null)) return null; const head = !b.ranked ? (crowd ? 'Share' : SOC9_HEAD[gid]) : b.places.some((p) => p.result.ok) ? SOC9_HEAD[gid] : '';
  return <div className="soc9-cap"><span>{b.ranked ? rule : b.edition.label}</span><span>{head}</span></div>; };
// How many, and who is not among them.
const Soc9Left = ({ m }) => { const { b, gid, who } = m; const soc = useSoc(); if (b.hidden || b.locked || soc9First(m)) return null; const wait = soc9Wait(m); const rest = b.unplayed; const won = b.ranked ? 0 : who === 'all' ? (soc.spread(gid, b.edition.back).find((x) => x.bin === 'won') || { count: 0 }).count : b.rows.filter((r) => r.bin === 'won').length;
  const n = b.total < 2 ? '' : !b.ranked ? spN(won) + ' of ' + (who === 'all' ? spPeople(b.total) : spN(b.total)) + ' rescued' : (who === 'all' ? spPeople(b.total) : spN(b.total)) + ' ' + soc9Did(gid); if (!rest.length) return n ? <p className="soc9-left">{n}</p> : null;
  const few = rest.length <= 8; const did = wait ? ' still to play' : b.edition.back ? ' did not play' : rest.length === 1 ? ' has not played' : ' have not played'; const open = () => spOpen.people({ title: wait ? 'Still to play' : 'Not played', names: rest, group: soc9Group(who) });
  return <p className="soc9-left"><button type="button" onClick={open}>{n && <span>{n}</span>}{few ? soc9List(rest) : <>{rest.slice(0, 6).map((x) => <React.Fragment key={x}><b><SpName name={x} /></b>{', '}</React.Fragment>)}<b>{rest.length - 6 + ' more'}</b></>}{did}</button></p>; };
// On a long board, your place and whose board it is, under the site's bar whenever your own row is off the screen.
const Soc9Here = ({ m, name }) => {
  const [on, set] = React.useState(false); const ref = React.useRef(null); const row = () => ref.current && ref.current.parentElement.querySelector('.soc9-stack .is-you'); const r = m.rows.find((x) => x.me); const long = m.rows.length > 12 && !!r && !m.b.hidden;
  // low: your row starts under the first screen of a phone, so the bar has a place of its own over the board and is there from the start. Otherwise it only shows once it hangs.
  const low = long && m.rows.indexOf(r) > 6;
  React.useEffect(() => { const x = long && row(); if (!x) { set(false); return undefined; } const seen = { row: true, top: true }; const eye = new IntersectionObserver((l) => { l.forEach((e) => { seen[e.target === x ? 'row' : 'top'] = e.isIntersecting; }); set(seen.top ? low : !seen.row); }, { rootMargin: '-66px 0px 0px 0px' }); eye.observe(x); eye.observe(ref.current.previousElementSibling); return () => eye.disconnect(); }, [long, low, m.gid, m.who, m.back]);
  return <><i className="soc9-top" aria-hidden="true" /><div ref={ref} className={'soc9-here' + soc9Look(m.gid) + (low ? ' is-low' : '') + (on ? ' is-on' : '')}>{long && <button type="button" tabIndex={on ? 0 : -1} aria-hidden={!on} onClick={() => { const x = row(); if (!x) return; x.firstElementChild.focus({ preventScroll: true }); x.scrollIntoView({ block: 'center', behavior: soc9Still() ? 'auto' : 'smooth' }); }}><b>{r.big || r.miss}</b><span>{name}</span></button>}</div></>;
};

// The game's own cover, small: the one picture on a page of a leaderboard, and what says which game it is wherever a game is named to be opened.
const Soc9Cover = ({ gid, square }) => <span className={'soc9-cover' + (square ? ' is-square' : '')} aria-hidden="true">{square ? <GsArt art={GS_GAMES[gid].art} shape="square" /> : <PhLead gid={gid} />}</span>;

// ---- Choosing ------------------------------------------------------------------------------------------
const soc9Rows = (list) => <div className="sp-dos sp-who">{list.map((x) => <button key={x.id} type="button" className={'sp-do' + (x.on ? ' is-on' : '')} aria-current={x.on || undefined} onClick={x.go}>{x.art && <Soc9Cover gid={x.art} />}<span>{x.name}</span><span className="sp-stand">{x.stand}</span></button>)}</div>;
// A word that opens a list of the others, each with where you stand.
// wrap: what the word stands in, so that the list it opens is not inside a heading.
const Soc9Switch = ({ className = '', title, name, list, onPick, wrap = (x) => x }) => {
  const [open, set] = React.useState(false); if (list.length < 2) return wrap(<span className={className}>{name}</span>);
  return <>{wrap(<button type="button" className={('soc9-switch ' + className).trim()} aria-haspopup="dialog" onClick={() => set(true)}><span>{name}</span><svg viewBox="0 0 14 9" width="14" height="9" aria-hidden="true"><path d="M0 0h14L7 9z" fill="currentColor" /></svg></button>)}
    <DS.Popup kind="panel" open={open} onClose={() => set(false)} title={title}>{soc9Rows(list.map((x) => ({ ...x, go: () => { set(false); onPick(x.id); } })))}</DS.Popup></>;
};
const soc9SetList = (soc, gid, who, back) => soc9Sets(soc).map((w) => ({ id: w, name: spSetName(soc, w), stand: soc9Stand(soc, gid, w, back), on: w === who }));
const soc9GameList = (soc, who, gid) => SOC_GAMES.map((g) => ({ id: g, art: g, name: GS_GAMES[g].name, stand: soc9Stand(soc, g, who), on: g === gid }));
const Soc9Tabs = ({ list, label, onPick }) => <div className="soc9-tabs" role="group" aria-label={label}>{list.map((x) => <button key={x.id} type="button" aria-current={x.on || undefined} onClick={() => onPick(x.id)}>{x.name}</button>)}</div>;
// The sets as words where a phone has room for them all, else one word that opens the list.
const soc9Fits = (list) => list.length < 5 && list.reduce((n, x) => n + x.name.length * 8.4 + 24, -24) <= 340;
// A place is the figure of its row; anything else is said quietly.
const Soc9Stand = ({ t }) => { const p = t.match(/^((?:Joint )?\d\S*(?:st|nd|rd|th))( of .+)$/) || t.match(/^(Ahead of \d+%)()$/); return p ? <span className="soc9-stand"><b>{p[1]}</b>{p[2] && <span>{p[2]}</span>}</span> : <span className="soc9-stand">{t}</span>; };
// Beside a board on desktop: every set of people that has one, and where you stand in each, under a line level with the board's own.
const Soc9Choose = ({ list, onPick }) => <div className="soc9-choose" role="group" aria-label="Whose leaderboard"><div className="soc9-cap" aria-hidden="true"><span>Friends and groups</span></div>{list.map((x) => <button key={x.id} type="button" aria-current={x.on || undefined} onClick={() => onPick(x.id)}><span>{x.name}</span><Soc9Stand t={x.stand} /></button>)}</div>;

// ---- The last seven days ------------------------------------------------------------------------------
// A column a day, as high as you came: your place is the slab on top of it and the deep ground under it is whoever you were ahead of. The day on show is the one in colour. They rise when they are first seen, and go from height to height for another game or group.
const useSoc9Rise = (key) => { const box = React.useRef(null); const was = React.useRef(null);
  React.useLayoutEffect(() => { const el = box.current; if (!el) return undefined; const cols = [...el.querySelectorAll('.soc9-col')]; const now = {}; cols.forEach((x) => { now[x.dataset.k] = x.offsetHeight; }); const before = was.current; was.current = now; const id = 'week,' + key; if (!el.animate || soc9Still()) { SOC9_SEEN.add(id); return undefined; }
    const go = (x, from, o) => x.animate([{ transform: `translateY(${from}px)` }, { transform: 'none' }], { easing: SOC9_EASE, fill: 'backwards', duration: 620, ...o });
    if (before) { cols.forEach((x) => go(x, now[x.dataset.k] - (before[x.dataset.k] || 0))); SOC9_SEEN.add(id); return undefined; } if (SOC9_SEEN.has(id)) return undefined;
    return soc9Watch(el, cols.map((x, i) => go(x, now[x.dataset.k], { delay: 260 + i * 70 })), () => SOC9_SEEN.add(id)); }, [key]);
  return box; };
const Soc9Week = ({ gid, who, back, onDay }) => {
  const soc = useSoc(); const box = useSoc9Rise([gid, who].join()); const eds = soc.editions(gid); if (eds.length < 2 || who === 'all') return null;
  const days = eds.slice(0, 7).map((e) => { const x = soc.board(gid, who, e.back); const m = x.mine; const placed = !!m && m.result.ok && x.total > 1; const same = placed ? x.rows.filter((r) => r.place === m.place).length : 1; const of = ' of ' + spN(x.total);
    return { e, on: !!m || !!x.late, placed, up: placed ? 1 - (m.place - 1) / Math.max(1, x.total - same) : 0, of, say: !m ? (x.late ? 'Late' : 'Not played') : !m.result.ok ? (gid === 'salvage' ? m.result.short : soc9Miss(gid, m.result)) : x.total < 2 ? 'Only you' : (m.tied ? '=' : '') + soc9Ord(m.place), long: placed ? (m.tied ? 'joint ' : '') + soc9Ord(m.place) + of : null }; }).reverse();
  if (!days.some((d) => d.placed)) return null;
  return <section className={'soc9-week' + soc9Look(gid)}><h2>Your last seven days</h2><ol ref={box}>{days.map((d) => { const name = new Date(Date.UTC(2026, 9, 6 - d.e.back)).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' });
    return <li key={d.e.back}><button type="button" aria-current={d.e.back === back ? 'date' : undefined} aria-label={d.e.day + ', ' + (d.long || d.say.toLowerCase())} onClick={() => onDay(d.e.back)}><span className="soc9-day">{d.on ? <span className={'soc9-col' + (d.placed ? '' : ' is-low')} data-k={d.e.back} style={{ '--up': d.up.toFixed(3) }}>{d.placed ? <><b className={d.say.length > 4 ? 'is-tight' : ''}>{d.say}</b><span>{d.of}</span></> : <span>{d.say}</span>}</span> : <span className="soc9-off">{d.say}</span>}</span><small>{name}</small></button></li>; })}</ol></section>;
};

// ---- The card, on a finished play and on a game's Library page --------------------------------------------------
let SOC9_WHO = 'friends'; let SOC9_GAME = null;
// Where a piece of a board leads: the rest of it, or, when it is all here already, the other days and games.
const soc9More = (m) => (m.b.hidden || m.b.locked || soc9Piece(m.rows).some((r) => r.cut) ? 'Full leaderboard' : 'All leaderboards');
const Soc9Card = ({ gid, back = 0, sid }) => {
  const gs = useGs(); const soc = useSoc(); const wide = useSoc1Wide(); const sets = soc9Sets(soc); const [pick, set] = React.useState(SOC9_WHO);
  const who = sets.includes(pick) ? pick : sets[0] || 'friends'; const m = soc9Model(soc, gid, who, back); const { b } = m; const choose = (w) => { SOC9_WHO = w; set(w); }; const list = soc9SetList(soc, gid, who, back); const from = sid ? (gid === 'delve' ? soc.editions(gid)[0].label : 'No. ' + b.edition.no) : undefined; const alone = !sets.length; const beside = wide && list.length > 1;
  const foot = !alone && <div className="soc9-foot"><DS.TextLink onClick={() => gs.go('board', { gid, who, back, from })}>{soc9More(m)}</DS.TextLink><DS.TextLink onClick={() => spOpen.invite(sid ? { sid } : {})}>Invite a friend</DS.TextLink></div>;
  return <section className="soc9-card" aria-label="Leaderboard"><div className="soc9-cardhead"><h2 className="mcp-t-section">Leaderboard</h2>{!beside && !alone && <Soc9Switch className="soc9-set" title="Leaderboards" name={spSetName(soc, who)} list={list} onPick={choose} />}</div>
    <div className="soc9-split"><div className="soc9-main"><Soc9Cap m={m} /><Soc9Stack m={m} piece sid={sid} /><Soc9Who m={m} alone={alone} />{b.hidden && !b.locked && <p className="soc9-left">{'Finish ' + soc1Finish(gid, b.edition) + ' to see results'}</p>}<Soc9Left m={m} />{!beside && foot}</div>
      {beside && <div className="soc9-side"><Soc9Choose list={list} onPick={choose} />{foot}</div>}</div></section>;
};

// ---- One edition's whole leaderboard ----------------------------------------------------------------------
const soc9Scroller = () => document.querySelector('.kit-phone-screen') || document.scrollingElement;
const Soc9Page = ({ gid, who: asked, back }) => {
  const gs = useGs(); const soc = useSoc(); const wide = useSoc1Wide(); const sets = soc9Sets(soc); const who = (asked === 'all' && !soc.everyone) || (asked === 'friends' && !sets.includes(asked)) ? sets[0] || 'friends' : asked; const g = GS_GAMES[gid]; const m = soc9Model(soc, gid, who, back); const { b } = m; const e = b.edition;
  React.useEffect(() => { SOC9_GAME = gid; if (sets.includes(who)) SOC9_WHO = who; }, [gid, who]);
  const { prev, from } = gs.route; const library = () => gs.go(g.route, { page: 'record' }); const to = (x) => gs.go('board', { gid, who, back, from, ...x, replace: true });
  // A day is chosen from under the board, and every move to a route goes to the top of its page: the day pressed is put back where it was on the screen.
  const toDay = (n) => { const at = document.activeElement; const y = at && at.closest('.soc9-week') ? at.getBoundingClientRect().top : null; to({ back: n }); if (y !== null) setTimeout(() => { if (at.isConnected) soc9Scroller().scrollTop += at.getBoundingClientRect().top - y; }, 0); };
  // Back to the play, the game's Library page or the group that sent you here.
  const played = prev && prev.page === 'record' && SOC_GAMES.find((x) => GS_GAMES[x].route === prev.name); const came = prev && (prev.name === 'session' && from ? from : prev.name === 'group' && from ? spSetName(soc, from) : played ? GS_GAMES[played].name : null);
  const play = () => { const x = back && edList(gs, gid).find((y) => y.n === e.no); if (x) gs.go(g.route, { page: 'record', list: true, pgeOpen: x.key }); else library(); };
  const games = soc9GameList(soc, who, gid); const list = soc9SetList(soc, gid, who, back); const pickGame = (x) => to({ gid: x, back: 0 }); const pickSet = (w) => to({ who: w }); const alone = sets.length === 0;
  const week = !alone && !b.locked && <Soc9Week gid={gid} who={who} back={back} onDay={toDay} />; const group = soc9Group(who);
  const beside = wide && (list.length > 1 || !!week);
  const board = <><Soc9Cap m={m} /><Soc9Stack m={m} onPlay={play} /><Soc9Who m={m} alone={alone} /><Soc9Left m={m} />{who === 'all' && !b.hidden && <SpSeen gid={gid} back={back} />}</>;
  const invite = !alone && <div className="soc9-foot">{group && <DS.TextLink onClick={() => gs.go('group', { id: group })}>{'Go to ' + spSetName(soc, group)}</DS.TextLink>}<DS.TextLink onClick={() => spOpen.invite(group ? { kind: 'group', id: group } : {})}>{group ? 'Invite someone' : 'Invite a friend'}</DS.TextLink></div>;
  return <main className="gs-wrap gs-main soc9-page">
    <div className="soc9-head">
      {came && <LbBack label={came} onClick={gs.back} />}
      <Soc9Cover gid={gid} square />
      {(() => { const head = (x) => <h1><span className="soc9-kicker">Leaderboard</span>{x}</h1>; return wide ? head(<span>{g.name}</span>) : <Soc9Switch title="Games" name={g.name} list={games} onPick={pickGame} wrap={head} />; })()}
      <SpStepper gid={gid} back={back} onChange={(n) => to({ back: n })} />
      {wide && <Soc9Tabs label="Games" list={games} onPick={pickGame} />}
      {!wide && (list.length > 1 || who === 'all') && (soc9Fits(list) && list.length > 1 ? <Soc9Tabs label="Whose leaderboard" list={list} onPick={pickSet} /> : <Soc9Switch className="soc9-set is-page" title="Leaderboards" name={spSetName(soc, who)} list={list} onPick={pickSet} />)}
    </div>
    <div className="soc9-split"><div className="soc9-main">{!wide && <Soc9Here m={m} name={g.name + ', ' + soc9Set(soc, who)} />}{board}{!beside && week}{!beside && invite}</div>
      {beside && <div className="soc9-side">{list.length > 1 && <Soc9Choose list={list} onPick={pickSet} />}{week}{invite}</div>}</div>
  </main>;
};

// ---- The way in ----------------------------------------------------------------------------------------------
// Both ways in open the same one: the leaderboard you looked at last, else the first of today's games you have finished, else Guess; never one your plan keeps shut.
const soc9Way = (soc) => { const sets = soc9Sets(soc); const who = sets.includes(SOC9_WHO) ? SOC9_WHO : sets[0] || 'friends'; const open = (g) => { const b = soc.board(g, who, 0); return !b.hidden && !b.locked; }; return { who, gid: SOC9_GAME && !soc.board(SOC9_GAME, who, 0).locked ? SOC9_GAME : SOC_GAMES.find(open) || 'word' }; };
// Under the title of Discover and of the Library, on the site's own dark ground: the game's cover and where you came in it.
const Soc9Door = () => {
  const gs = useGs(); const soc = useSoc(); const { who, gid } = soc9Way(soc); const b = soc.board(gid, who, 0); const name = GS_GAMES[gid].name; const ok = !b.hidden && !!b.mine && b.mine.result.ok;
  const when = gid === 'delve' ? ' this week' : ' today'; const n = b.total - (b.mine ? 1 : 0); const of = who === 'friends' ? (n === 1 ? ' friend' : ' friends') : who === 'all' ? (n === 1 ? ' person' : ' people') : '';
  const stand = ok && b.ranked && b.total > 1 ? soc9Stand(soc, gid, who).replace(/ of \d+$/, '') : null; const alone = !soc9Sets(soc).length;
  const say = alone ? 'Play with friends' : stand && !/ played$/.test(stand) ? stand + when : ok && b.total === 1 ? 'First to finish' : ok && !b.ranked ? b.mine.result.mark + when : n ? spN(n) + of + ' ' + soc9Did(gid) : 'Nobody has played yet';
  return <button type="button" className="soc9-door" onClick={() => gs.go('board', { gid, who, back: 0 })}><Soc9Cover gid={gid} square /><span className="soc9-doorsay"><span>{alone ? 'Leaderboards' : name + (soc9Group(who) ? ', ' + spSetName(soc, who) : ' leaderboard')}</span><b>{say}</b></span><DS.Icon name="next" size={24} /></button>;
};
const soc9Nav = (soc, gs) => { const s = spNav(soc, gs); return { ...s, links: [{ id: 'board', label: 'Leaderboards', go: (x) => x.go('board', { ...soc9Way(soc), back: 0 }) }, ...s.links] }; };

// ---- A group's day --------------------------------------------------------------------------------------------
// The group's leaderboard itself, for the first of today's games that has one to show, then the other games, each by its cover: who is first, and where you are. On desktop they stand beside it.
const Soc9Today = ({ id }) => {
  const soc = useSoc(); const gs = useGs(); const top = SOC_GAMES.find((g) => { const b = soc.board(g, id); return !b.hidden && !b.locked && b.total > 1; }) || 'word'; const m = soc9Model(soc, top, id, 0); const l = SOC_GAMES.filter((g) => g !== top && (g === 'word' || g === 'mystery' || soc.board(g, id).total)); const open = (g) => gs.go('board', { gid: g, who: id, back: 0, from: id });
  return <section className="soc9-today soc9-split"><div className="soc9-main"><div className="soc9-tophead"><h2 className="mcp-t-section"><Soc9Cover gid={top} />{GS_GAMES[top].name + (top === 'delve' ? ' this week' : ' today')}</h2>{!m.b.hidden && <span>{SOC9_HEAD[top]}</span>}</div><Soc9Stack m={m} piece onPlay={() => gs.go(GS_GAMES[top].route, { page: 'record' })} /><Soc9Who m={m} /><Soc9Left m={m} /><div className="soc9-foot"><DS.TextLink onClick={() => open(top)}>{GS_GAMES[top].name + ' leaderboard'}</DS.TextLink></div></div>
    <div className="soc9-side"><div className="soc9-tophead"><h2 className="mcp-t-section">Other games</h2></div><ol className="soc9-games">{l.map((g) => { const b = soc.board(g, id); const st = soc.standing(g, id); const lead = !!st && st.place === 1 && b.mine.result.ok && b.total > 1; const tops = b.places && b.places[0] && b.places[0].result.ok ? b.places[0].names.filter((n) => n !== soc.me.name) : [];
      const who = g === 'delve' && !b.hidden ? b.rows.filter((r) => r.bin === 'won').length + ' of ' + b.total + ' rescued' : !tops.length ? null : lead ? <>Level with {soc9List(tops.slice(0, 2))}</> : tops.length > 2 ? spPeople(tops.length) + ' joint first' : <>{soc9List(tops)}{tops.length > 1 ? ' joint first' : ' first'}</>;
      return <li key={g}><button type="button" onClick={() => open(g)}><Soc9Cover gid={g} /><span className="soc9-name">{GS_GAMES[g].name}{who && <small className="soc9-sub">{who}</small>}</span>{b.mine && !b.ranked ? <span className="soc9-stand"><b>{b.mine.result.mark}</b></span> : <Soc9Stand t={soc9Stand(soc, g, id)} />}<DS.Icon name="next" size={20} /></button></li>; })}</ol></div></section>;
};
// With no leaderboard of everyone, nobody has strangers to be seen by, and the page does not ask.
const Soc9Friends = () => { const soc = useSoc(); return <div className={'soc9-friends' + (soc.everyone ? '' : ' is-later')}><SpFriends /></div>; };

export const Soc9 = {
  title: '9. You came in',
  Library: ({ gid, pos }) => (pos === 'after-now' ? <Soc9Card key={gid} gid={gid} /> : null),
  Session: ({ gid, back, sid, pos }) => (pos === 'mid' ? <Soc9Card key={sid} gid={gid} back={back} sid={sid} /> : null),
  Discover: Soc9Door, HomeLibrary: Soc9Door,
  screens: { friends: Soc9Friends, group: ({ id }) => <div className="soc9-group"><SpGroup id={id} today={<Soc9Today id={id} />} /></div>, board: Soc9Page, join: SpJoin },
  nav: soc9Nav,
};
