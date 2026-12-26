// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 5 (?pg=friends&concept=5): "Your place, lit". The flow is concept 1's; what is new is the leaderboard itself: a pile of flat
// sheets laid from the same bottom left corner. Its rules, which every board keeps:
//   - Each score is one sheet, and lies one equal step inside the better one before it. Yours always has a sheet to itself. Whoever used a hint has a line of their own on it.
//   - The tone deepens evenly from first to last, and only your sheet is bright, with your place across it as large as it will go.
//   - Lit is a place. A sheet with none is an empty outline on the ground, the last and innermost: before you finish, a day not solved or finished late, whoever is still to play, a friend not yet asked.
//   - The heavy figures only ever say a place. A score is in the text face, and the first that is not yours says what it counts.
// Everyone's is one sheet the size of the share you are ahead of; Delve, which is never ranked, is the doorways of its cover, one inside another.
// The store: social-data.jsx. What each part is given: social-wire.jsx. Styles: social-5.css.
// ============================================================================
import React from 'react';
import { useGs, DS, GS_GAMES } from './gs-data.jsx';
import { LbBack } from './gs-library.jsx';
import { edList } from './gs-history.jsx';
import { useSoc, SOC_GAMES } from './social-data.jsx';
import { SpStepper, SpSeen, SpPassLine, SpFriends, SpGroup, SpJoin, SpName, spNav, spOpen, spSetName, spStanding, spN, spPeople } from './social-people.jsx';
import { Soc1Finish, soc1Finish, soc1Left, soc1Sets, useSoc1Wide } from './social-1.jsx';

// ---- What it says -------------------------------------------------------------------
// The ground is the game's cover's, and the bright colour one of that cover's own.
const SOC5_INK = { word: 'is-forest is-green', where: 'is-forest is-amber', mystery: 'is-wine is-orange', chain: 'is-wine is-cream', delve: 'is-wine is-amber', salvage: 'is-indigo is-orange', common: 'is-indigo is-lilac' };
const soc5Miss = (gid) => ({ where: 'Not found', salvage: 'Not all found' })[gid] || 'Not solved';
// The same, as a sentence about other people.
const soc5MissedIt = (gid) => ({ where: ' did not find it', salvage: ' did not find them all' })[gid] || ' did not solve it';
const soc5Ord = (n) => { const t = n % 100; return spN(n) + (t > 10 && t < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); };
// A result in the game's own measure: the figure, what it counts, and what parts a tie.
const soc5Score = (gid, r) => {
  const n = r.mark; const s = n === '1' ? '' : 's'; const tie = /^No /.test(r.detail) ? '' : r.detail.replace(/ wrong guess(es)?$/, ' wrong');
  if (gid === 'mystery') return { n, unit: 'hint' + s, tie: '' };
  if (gid === 'chain') return { n, unit: 'wrong', tie: '' };
  if (gid === 'salvage') return { n, unit: 'dive' + s, tie: '' };
  if (gid === 'common') return { n, unit: 'of 15', tie };
  return { n, unit: n === '1' ? 'guess' : 'guesses', tie };
};
const soc5Said = (gid, r) => { const x = soc5Score(gid, r); return (x.n === '0' ? 'No' : x.n) + ' ' + x.unit + (x.tie ? ', ' + x.tie : ''); };
// Names, and how many are not named: "You, pipkin and 3 more". On a sheet they are a list, so only what is counted takes an "and"; in a sentence (flow) the last name does too.
// A name stays whole while there is room for it, and breaks where SpName allows only when it is wider than its line. Its comma goes with it.
const Soc5Names = ({ me, names, more = 0, flow }) => {
  const l = [...(me ? [<b className="soc5-you">You</b>] : []), ...names.map((n) => <span className="soc5-nm"><SpName name={n} /></span>)]; if (more > 0) l.push(<span className="soc5-nm">{l.length ? spN(more) + ' more' : spPeople(more)}</span>);
  const and = (i) => i === l.length - 1 && i > 0 && (more > 0 || flow || (me && l.length === 2));
  return l.map((x, i) => <React.Fragment key={i}>{i > 0 && ' '}{and(i) && 'and '}<span className="soc5-who1">{x}{i < l.length - 1 && !and(i + 1) && ','}</span></React.Fragment>);
};
const soc5Group = (who) => (who === 'friends' || who === 'all' ? undefined : who);

// The big words. Each is measured once in the heading face, in ems, so it fills its sheet at any width, starts exactly on the names' margin and takes up its ink and no more, which is what
// lets the space above and below it be even. like: other words to share a size with.
let SOC5_PEN;
const soc5Ink = (t) => { if (!SOC5_PEN) SOC5_PEN = document.createElement('canvas').getContext('2d'); SOC5_PEN.font = '700 100px "Bricolage Grotesque"'; const m = SOC5_PEN.measureText(t); const l = m.actualBoundingBoxLeft / 100;
  return { em: l + m.actualBoundingBoxRight / 100 - .05 * (t.length - 1), left: l, up: m.actualBoundingBoxAscent / 100, down: Math.max(0, m.actualBoundingBoxDescent / 100), base: (1 + (m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 100) / 2 }; };
const soc5Fit = (t, like = []) => { const k = soc5Ink(t); return { '--em': Math.max(k.em, ...like.map((x) => soc5Ink(x).em)).toFixed(3), '--tall': (k.up + k.down).toFixed(3) }; };
const Soc5Big = ({ t, like, className = '' }) => { const k = soc5Ink(t); return <span className={('soc5-big ' + className).trim()} style={{ ...soc5Fit(t, like), '--dy': (k.up - k.base).toFixed(3), '--dx': k.left.toFixed(3) }}><span className="soc5-ink">{t}</span></span>; };
const useSoc5Face = () => { const [, on] = React.useState(false); React.useEffect(() => { let live = true; document.fonts.load('700 100px "Bricolage Grotesque"').then(() => live && on(true)); return () => { live = false; }; }, []); };

// ---- The pile ------------------------------------------------------------------------------
// The sheets of a ranked board, best first. lines: the places on it, one, or one more for whoever used a hint. short: the card's few, which are who beat you, you, and everyone behind you as one.
const soc5Sheets = (soc, b, short) => {
  const me = soc.me && soc.me.name; const cap = b.who === 'all' ? 3 : Infinity; const ok = b.places.filter((p) => p.result.ok); const l = [];
  ok.forEach((p) => { const mine = p.names.includes(me); const all = p.names.filter((n) => n !== me); const names = all.slice(0, short ? (mine ? (all.length > 3 ? 2 : 3) : all.length > 4 ? 3 : 4) : cap); const x = soc5Score(b.gid, p.result);
    // A hint is always said. A wrong guess in Common, where nearly everyone has one, only where it parts two people.
    const tie = b.gid !== 'common' || ok.some((q) => q !== p && q.result.mark === p.result.mark) ? x.tie : '';
    const line = { place: p.place, count: p.count, all, names, more: p.count - names.length - (mine ? 1 : 0), tie }; const last = l[l.length - 1];
    if (last && !mine && !last.me && last.n === x.n) { last.lines.push(line); last.count += p.count; last.all = [...last.all, ...all]; } else l.push({ me: mine, n: x.n, unit: x.unit, place: p.place, count: p.count, all, lines: [line], result: p.result }); });
  if (!short) return l;
  const at = l.findIndex((x) => x.me);
  const fold = (part, few) => { if (part.length < 2) return part; const all = part.flatMap((x) => x.all); const count = part.reduce((n, x) => n + x.count, 0); const say = count <= few && all.length === count;
    return [{ rest: true, n: part[0].n + ' to ' + part[part.length - 1].n, unit: part[part.length - 1].unit, count, all, lines: [{ count, all, names: say ? all : [], more: say ? 0 : count, tie: '' }] }]; };
  if (at < 0) return l.length > 3 ? [...l.slice(0, 2), ...fold(l.slice(2), 2)] : l;
  return [...(at > 2 ? [l[0], ...fold(l.slice(1, at), 3)] : l.slice(0, at)), l[at], ...fold(l.slice(at + 1), 3)];
};
// Opens whoever is on a sheet: the one person, or the list of a tie.
const soc5Open = (who, x, title) => () => spOpen.people({ title, names: x.all, more: x.count - x.all.length - (x.me ? 1 : 0), group: soc5Group(who) });
const soc5Lay = (i, n) => ({ '--i': i, '--t': n > 1 ? (i / (n - 1)).toFixed(3) : 0 });
const soc5Nth = (x) => (x.count > 1 ? 'Joint ' : '') + soc5Ord(x.place);

// Yours: your place across it, and under it who shares it or how many played. On a phone's leaderboard "Joint" stands over the figure; with the width for it the two are one line, and a place you have to yourself is set at the size it would have beside a "Joint".
const Soc5Mine = ({ x, i, n, b, who, tall }) => {
  const tied = x.count > 1; const { names, more } = x.lines[0]; const Tag = x.all.length ? 'button' : 'div'; const said = soc5Said(b.gid, x.result); const nth = soc5Ord(x.place);
  const act = x.all.length ? { type: 'button', onClick: soc5Open(who, x, soc5Nth(x)), 'aria-label': 'You, ' + soc5Nth(x) + ', ' + said + ', with ' + names.join(', ') + (more > 0 ? ' and ' + spN(more) + ' more' : '') } : {};
  return <li className="soc5-sheet is-you" data-k="you" style={soc5Lay(i, n)}><i className="soc5-lay" /><Tag className="soc5-in" {...act}>
    <span className="soc5-top">{tall && tied ? <><Soc5Big t="Joint" className="is-joint" /><span className="gs-vh"> </span></> : <b className="soc5-you">You</b>}<span className="soc5-said">{said}</span></span>
    {tall ? <Soc5Big t={nth} /> : <Soc5Big t={soc5Nth(x)} like={['Joint ' + nth]} />}
    <span className="soc5-with">{!tied ? <>of {spPeople(b.total)}</> : tall ? <Soc5Names me flow names={names} more={more} /> : <>with <Soc5Names flow names={names} more={more} /></>}</span>
  </Tag></li>;
};
// said: it says what its score counts.
const Soc5Sheet = ({ x, i, n, who, said }) => {
  const Tag = x.all.length ? 'button' : 'div'; const act = x.all.length ? { type: 'button', onClick: soc5Open(who, x, x.rest || x.lines.length > 1 ? spPeople(x.count) : soc5Nth(x)) } : {};
  return <li className={'soc5-sheet' + (x.rest && x.lines[0].names.length > 1 ? ' is-few' : '')} data-k={(x.rest ? 'r' : 'p') + i} style={soc5Lay(i, n)}><i className="soc5-lay" /><Tag className="soc5-in" {...act}>
    <span className="soc5-names">{x.lines.map((y, j) => <span key={j}>{!x.rest && <span className="gs-vh">{soc5Nth(y) + ': '}</span>}<Soc5Names names={y.names} more={y.more} />{y.tie && <span className="soc5-tie"> with {y.tie}</span>}</span>)}</span>
    <span className="soc5-n"><b>{x.n}</b>{said ? ' ' : ''}{said ? <small>{x.unit}</small> : <span className="gs-vh">{' ' + x.unit}</span>}</span>
  </Tag></li>;
};

// ---- Movement --------------------------------------------------------------------------------------
// Arriving, the sheets are laid from first place inwards, in under a second. Another set or day moves each sheet from where it was to where it now lies.
// once: a card's own key. Come back to it from the leaderboard and it is lying where you left it.
const SOC5_EASE = 'cubic-bezier(.16,1,.3,1)'; const SOC5_LAID = new Set();
const useSoc5Laid = (key, once) => {
  const box = React.useRef(null); const was = React.useRef(null);
  React.useLayoutEffect(() => {
    const el = box.current; if (!el) return; const top = el.getBoundingClientRect().top; const l = [...el.querySelectorAll('[data-k]')]; const before = was.current; const now = {};
    l.forEach((x) => { const lay = x.querySelector(':scope > .soc5-lay') || x; const r = lay.getBoundingClientRect(); now[x.dataset.k] = { y: r.top - top, w: r.width }; });
    was.current = { key, now }; const seen = !before && once && SOC5_LAID.has(once);
    if (seen || (before && before.key === key) || !el.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lay = () => soc5LayAll(l, before, now);
    if (!once || before) { lay(); return; }
    // A card is often below what is on screen as its page opens. It is laid when it comes into view, once: held at the first sight of it until a third of it shows, and never for long.
    let held; let wait; const play = () => { clearTimeout(wait); eye.disconnect(); SOC5_LAID.add(once); held.forEach((a) => a.play()); };
    const eye = new IntersectionObserver(([x]) => { if (!x.isIntersecting) return; if (!held) { held = lay(); held.forEach((a) => a.pause()); wait = setTimeout(play, 1200); } if (x.intersectionRatio >= .33 || x.intersectionRect.height > window.innerHeight * .5) play(); }, { threshold: [0, .1, .2, .33, .5] });
    eye.observe(el); return () => { clearTimeout(wait); eye.disconnect(); if (held) held.forEach((a) => a.finish()); };
  }, once ? [key, once] : undefined);
  return box;
};
const soc5LayAll = (l, before, now) => { const all = []; const run = (x, ...o) => { const a = x.animate(...o); all.push(a); return a; };
    const gap = Math.min(70, 420 / Math.max(1, l.length)); const fade = (x, o) => run(x, [{ opacity: 0 }, { opacity: 1 }], { duration: 220, fill: 'backwards', ...o });
    l.forEach((x, i) => { const lay = x.querySelector(':scope > .soc5-lay'); const text = [...x.children].filter((c) => c !== lay && !c.dataset.k); const k = x.dataset.k; const old = before && before.now[k];
      // A line, or a doorway, which rises rather than being laid.
      if (!lay) { if (x.classList.contains('soc5-door') && !old) run(x, [{ transform: 'translateY(101%)' }, { transform: 'none' }], { duration: 440, delay: i * gap, easing: SOC5_EASE, fill: 'backwards' }); text.forEach((c) => fade(c, { delay: before ? 0 : i * gap + 180 })); return; }
      if (!before) { run(lay, [{ transform: 'translateX(-101%)' }, { transform: 'none' }], { duration: 440, delay: i * gap, easing: SOC5_EASE, fill: 'backwards' }); text.forEach((c) => fade(c, { delay: i * gap + 180 })); }
      else if (old) { run(x, [{ transform: 'translateY(' + (old.y - now[k].y) + 'px)' }, { transform: 'none' }], { duration: 420, easing: SOC5_EASE }); run(lay, [{ width: old.w + 'px' }, { width: now[k].w + 'px' }], { duration: 420, easing: SOC5_EASE }); text.forEach((c) => fade(c)); }
      else { run(lay, [{ transform: 'translateX(-101%)' }, { transform: 'none' }], { duration: 420, easing: SOC5_EASE }); text.forEach((c) => fade(c, { delay: 100 })); } });
  return all;
};

// ---- What a board is, in each of its states -----------------------------------------------------
// A sheet with no place, an outline on the ground: what it says at the top right, its words, and who else. Of yours, or of whoever is not in the pile yet.
const Soc5Out = ({ i, n, words, said, names = [], more = 0, who, short }) => { const cap = short ? 3 : Infinity; const open = names.length > 0; const Tag = open ? 'button' : 'div';
  return <li className="soc5-sheet is-out" data-k="you" style={soc5Lay(i, n)}><i className="soc5-lay" /><Tag className="soc5-in" {...(open ? { type: 'button', onClick: () => spOpen.people({ title: words, names, more, group: soc5Group(who) }) } : {})}>
    <span className="soc5-top"><b className="soc5-you">You</b>{said && <span className="soc5-said">{said}</span>}</span><Soc5Big t={words} />{(open || more > 0) && <span className="soc5-with">with <Soc5Names flow names={names.slice(0, cap)} more={more + Math.max(0, names.length - cap)} /></span>}</Tag></li>; };
const Soc5Wait = ({ i, n, onClick, children }) => <li className="soc5-sheet is-out is-wait" data-k="wait" style={soc5Lay(i, n)}><i className="soc5-lay" /><button type="button" className="soc5-in" onClick={onClick}>{children}</button></li>;
// The sheet that holds everybody, when nobody on it is named.
const Soc5Total = ({ b, n = 2 }) => <li className="soc5-sheet" data-k="p0" style={soc5Lay(0, n)}><i className="soc5-lay" /><div className="soc5-in"><span className="soc5-n"><b>{spN(b.total)}</b>{' '}<small>{b.ranked ? 'played' : 'finished'}</small></span></div></li>;

// Face down, or a game you cannot play: who has finished, and the empty outline your sheet will fill, which is what you press to go and finish. A card has the page's own Play above it, and only says so.
const Soc5Shut = ({ b, who, onPlay, short }) => {
  const line = useSoc1Wide(600); const names = b.rows.map((r) => r.name); const cap = short ? 5 : 40; const shown = b.who === 'all' ? [] : names.slice(0, names.length > cap ? cap - 1 : cap); const done = b.ranked ? 'played' : 'finished'; const it = soc1Finish(b.gid, b.edition);
  const say = line ? ['Finish ' + it] : ['Finish', it]; const Tag = shown.length ? 'button' : 'div'; const Hole = onPlay && !b.locked ? 'button' : 'div';
  return <ol className="soc5-pile is-shut" style={{ '--n': 2 }}>
    {!shown.length && b.total > 0 ? <Soc5Total b={b} /> : <li className="soc5-sheet" data-k="p0" style={soc5Lay(0, 2)}><i className="soc5-lay" /><Tag className="soc5-in" {...(shown.length ? { type: 'button', onClick: () => spOpen.people({ title: b.ranked ? 'Played' : 'Finished', names, more: b.total - names.length, group: soc5Group(who) }) } : {})}>
      <span className="soc5-names">{shown.length ? <span><Soc5Names names={shown} more={b.total - shown.length} /></span> : 'None yet'}</span>{b.total > 0 && <span className="soc5-n"><b>{spN(b.total)}</b>{' '}<small>{done}</small></span>}</Tag></li>}
    <li className="soc5-sheet is-hole" data-k="you" style={soc5Lay(1, 2)}><i className="soc5-lay" /><Hole className="soc5-in" {...(Hole === 'button' ? { type: 'button', onClick: onPlay } : {})}><b className="soc5-you">You</b>
      {b.locked ? <SpPassLine gid={b.gid} /> : short ? <p><Soc1Finish gid={b.gid} e={b.edition} /></p> : <><span className="soc5-lines">{say.map((t) => <React.Fragment key={t}><Soc5Big t={t} like={say} /> </React.Fragment>)}</span><span className="soc5-with">to see results</span></>}</Hole></li>
  </ol>;
};

// Your sheet when it has no place to say, or everyone's place: what you did, across it. before and after: the sheet it lies on and the one that lies on it. tail: what parts a tie, shown at the top and read after the score.
const Soc5One = ({ top, tail, big, under, className = '', before, after }) => { const n = 1 + !!before + !!after; const i = before ? 1 : 0;
  return <ol className={('soc5-pile is-one ' + className).trim()} style={{ '--n': n }}>{before}<li className="soc5-sheet is-you" data-k="you" style={soc5Lay(i, n)}><i className="soc5-lay" /><div className="soc5-in">
    <span className="soc5-top"><b className="soc5-you">You</b>{top && <span className="soc5-said">{top}</span>}{tail && <span className="soc5-said" aria-hidden="true">{tail}</span>}</span><Soc5Big t={big} />{tail && <span className="gs-vh">{', ' + tail}</span>}{under && <span className="soc5-with">{under}</span>}</div></li>{after && after(i + 1, n)}</ol>; };

// Everyone's, when you are ahead of at least half of them: one sheet, the size of the share you are ahead of. In the first ten it says your place.
const Soc5Share = ({ b, st, tall }) => {
  const near = st.place <= 10; const pc = Math.floor(st.aheadShare * 100) + '%'; const over = near ? (st.tied ? 'Joint' : '') : 'Ahead of'; const say = near ? soc5Ord(st.place) : pc; const big = tall || !over ? say : over + ' ' + say;
  return <div className="soc5-share" style={{ '--side': Math.sqrt(st.aheadShare).toFixed(4), ...soc5Fit(big) }}><div className="soc5-sharein" data-k="you"><i className="soc5-lay" /><div className="soc5-in">
    <span className="soc5-top"><b className="soc5-you">You</b><span className="soc5-said">{soc5Said(b.gid, b.mine.result)}</span></span>
    <span className="soc5-claim">{tall && over && <><Soc5Big t={over} className="is-joint" /><span className="gs-vh"> </span></>}<Soc5Big t={big} /><span className="soc5-of">of {spPeople(b.total)}</span></span>
  </div></div></div>;
};
// First place among everyone, while it is a few people: some of them named, and what they did.
const soc5Best = (b) => { const p = b.places[0]; return p && p.result.ok && p.count <= 12 && !(b.mine && b.mine.place === 1) ? { p, names: p.names.slice(0, p.count > 3 ? 1 : 3) } : null; };
const Soc5Best = ({ b }) => { const x = soc5Best(b); return x ? <>Best: <Soc5Names flow names={x.names} more={x.p.count - x.names.length} />, {soc5Said(b.gid, x.p.result).toLowerCase()}</> : null; };
// Everyone's otherwise: what you did, on the sheet that holds them all, and how many share your place. No share is drawn, since none is claimed.
const Soc5Crowd = ({ b, st }) => {
  const near = st.place <= 10; const [score, tie] = soc5Said(b.gid, b.mine.result).split(', '); const same = b.places.find((p) => p.place === b.mine.place).count - 1; const others = spN(same) + (same === 1 ? ' other' : ' others');
  return near ? <Soc5One className="is-crowd" before={<Soc5Total b={b} />} top={soc5Said(b.gid, b.mine.result)} big={(st.tied ? 'Joint ' : '') + soc5Ord(st.place)} under={st.tied ? 'with ' + others : null} />
    : <Soc5One className="is-crowd" before={<Soc5Total b={b} />} tail={tie} big={score} under={same ? 'The same as ' + others : null} />;
};

// Delve is never ranked: its cover's doorways, one inside another, the one you left by lit. On a phone each ending is written in its own door. With the width for it yours stands beside the drawing, with whoever left by it, and its doorway is only light.
const SOC5_DOORS = [['won', 'Rescued'], ['ritual', 'Too late'], ['fell', 'Fell']];
const Soc5Doors = ({ b, short }) => {
  const soc = useSoc(); const wide = useSoc1Wide(600); const crowd = b.who === 'all' && b.total >= 20; const spread = soc.spread('delve', b.edition.back);
  const doors = SOC5_DOORS.map(([bin, word]) => { const l = b.rows.filter((r) => r.bin === bin); const count = b.who === 'all' ? spread.find((x) => x.bin === bin).count : l.length; const others = l.filter((r) => !r.me).map((r) => r.name); const names = others.slice(0, crowd ? 0 : short && others.length > 4 ? 3 : b.who === 'all' ? 4 : undefined);
    return { bin, word, count, me: l.some((r) => r.me), all: others, names }; }).filter((d) => d.count);
  const mine = wide && doors.find((d) => d.me); const pc = (d) => Math.round(d.count / b.total * 100) + '%';
  const words = (d) => <>{d.me ? <Soc5Big t={d.word} /> : <span className="soc5-word">{d.word}</span>}<span className="soc5-names">{crowd ? <>{d.me && <>You{d.count > 1 && ' and ' + spN(d.count - 1) + ' more'}, </>}{pc(d)}{d === mine && ' of ' + spPeople(b.total)}</> : <Soc5Names me={d.me} names={d.names} more={d.count - d.names.length - (d.me ? 1 : 0)} />}</span></>;
  const put = (d, cls) => { const open = !crowd && d.all.length > 0; const Tag = open ? 'button' : 'div'; return <Tag className={cls} {...(open ? { type: 'button', onClick: soc5Open(b.who, d, d.word) } : {})}>{words(d)}</Tag>; };
  const draw = (i) => { const d = doors[i]; if (!d) return null; return <div className={'soc5-door' + (d.me ? ' is-you' : '')} data-k={d.bin} style={{ '--i': i, '--t': (i / 2).toFixed(1) }}>{d === mine ? null : put(d, 'soc5-in')}{draw(i + 1)}</div>; };
  return <div className={'soc5-doors' + (mine ? ' is-beside' : '') + (!crowd && b.total > 12 ? ' is-many' : '')}>{mine && <div className="soc5-beside" data-k="mine">{put(mine, 'soc5-in')}</div>}{draw(0)}</div>;
};

// Whoever has yet to play, where that can be said: everyone can play the game, so an absence is only an absence.
const soc5Waiting = (b) => (b.edition.back === 0 && (soc1Left(b) || !b.ranked) ? b.unplayed : []);
// One board, whatever its state. tall: a phone's leaderboard page. once: see useSoc5Laid.
const Soc5Board = ({ b, short, onPlay, once }) => {
  const soc = useSoc(); useSoc5Face(); const tall = !useSoc1Wide(600) && !short; const { gid, who } = b; const box = useSoc5Laid([gid, who, b.edition.back].join(), once);
  const st = soc.standing(gid, who, b.edition.back); const mine = b.mine; const ok = !!mine && mine.result.ok; const crowd = who === 'all' && b.total >= 60; const me = soc.me && soc.me.name;
  const lost = b.places.filter((p) => !p.result.ok); const missed = lost.flatMap((p) => p.names).filter((n) => n !== me); const unsaid = lost.reduce((n, p) => n + p.count - p.names.length, 0);
  const no = b.hidden || b.locked || !b.ranked ? null : b.late ? { words: 'Finished late', said: soc5Said(gid, b.late.result) } : mine && !ok ? { words: soc5Miss(gid), names: crowd ? [] : missed, more: crowd ? 0 : unsaid, said: gid === 'salvage' ? mine.result.short + ' found' : null } : null;
  const body = () => {
    if (b.hidden || b.locked) return <Soc5Shut b={b} who={who} onPlay={onPlay} short={short} />;
    if (!b.ranked) return <Soc5Doors b={b} short={short} />;
    // Nobody else has finished. While somebody still may, you are the first; otherwise it is your own result, and never a place. An outline waits for the next of them.
    if (b.total === 1 && ok) { const first = b.edition.back === 0 && (who === 'all' || b.unplayed.length > 0); const [score, tie] = soc5Said(gid, mine.result).split(', '); const left = soc5Waiting(b); const cap = short ? 3 : 8; const some = left.slice(0, left.length > cap ? cap - 1 : cap);
      return first ? <Soc5One top={soc5Said(gid, mine.result)} big={spStanding(soc, gid, who, 0)} after={left.length ? (i, n) => <Soc5Wait i={i} n={n} onClick={() => spOpen.people({ title: 'Still to play', names: left, group: soc5Group(who) })}><span className="soc5-names"><span><Soc5Names flow names={some} more={left.length - some.length} /> still to play</span></span></Soc5Wait> : null} />
        : <Soc5One tail={tie} big={score} after={who === 'friends' && !soc.friends.length ? (i, n) => <Soc5Wait i={i} n={n} onClick={() => spOpen.invite({})}><span className="soc5-word">Invite a friend</span></Soc5Wait> : null} />; }
    if (crowd && ok) return st.aheadShare >= .5 ? <Soc5Share b={b} st={st} tall={!short && tall} /> : <Soc5Crowd b={b} st={st} />;
    if (crowd) return <ol className="soc5-pile" style={{ '--n': no ? 2 : 1 }}><Soc5Total b={b} n={no ? 2 : 1} />{no && <Soc5Out {...no} i={1} n={2} who={who} short={short} />}</ol>;
    const l = soc5Sheets(soc, b, short); const n = l.length + (no ? 1 : 0); if (!n) return null; const unit = l.findIndex((x) => !x.me);
    return <ol className="soc5-pile" data-long={l.length > 5 || undefined} style={{ '--n': n }}>{l.map((x, i) => (x.me ? <Soc5Mine key="you" x={x} i={i} n={n} b={b} who={who} tall={tall} /> : <Soc5Sheet key={i} x={x} i={i} n={n} who={who} said={i === unit || x.rest} />))}{no && <Soc5Out key="you" {...no} i={l.length} n={n} who={who} short={short} />}</ol>;
  };
  return <div ref={box} className="soc5-board">{body()}</div>;
};

// ---- Under the pile ---------------------------------------------------------------------------------
// Who has no place, each a short sentence on the pile's own margin. Among a crowd, only who did best.
const Soc5Quiet = ({ b }) => {
  const soc = useSoc(); const me = soc.me.name; const { gid, who } = b; if (b.hidden || b.locked) return null; const out = []; const crowd = who === 'all' && b.total >= 60;
  const say = (names, tail, more = 0) => out.push({ k: tail, names, all: names, more, body: <><Soc5Names flow names={names} more={more} />{tail}.</> });
  if (crowd) { const x = b.ranked && soc5Best(b); if (x) out.push({ k: 'Best', names: x.names, all: x.p.names, more: x.p.count - x.p.names.length, body: <Soc5Best b={b} /> }); }
  else {
    const lost = b.places.filter((p) => !p.result.ok); const missed = lost.flatMap((p) => p.names).filter((n) => n !== me); const more = lost.reduce((n, p) => n + p.count - p.names.length, 0);
    if (b.ranked && missed.length + more && !(b.mine && !b.mine.result.ok)) say(missed, soc5MissedIt(gid), more);
    const left = soc5Waiting(b); if (left.length && !(b.ranked && b.total === 1 && b.mine && b.mine.result.ok)) say(left, ' still to play');
  }
  if (!out.length) return null; const title = (k) => (k === 'Best' ? k : k === ' still to play' ? 'Still to play' : soc5Miss(gid));
  return <ul className="soc5-quiet">{out.map((x) => { const open = x.all.length > 0; const Tag = open ? 'button' : 'div'; return <li key={x.k}><Tag className="soc5-line" {...(open ? { type: 'button', onClick: () => spOpen.people({ title: title(x.k), names: x.all, more: x.more || 0, group: soc5Group(who) }) } : {})}>{x.body}</Tag></li>; })}</ul>;
};

// Seven days as sheets stood on end, touching, each on its own left margin: taller and lighter for a better place, as in the pile, the best of them as tall as there is room for, and today's the bright one. Two days on one place are one sheet.
// A day with no place is the pile's low outline. A day only you finished is as tall as any, since nobody did better, and says so. A week of only those is not drawn. A day opens its leaderboard.
const Soc5Week = ({ gid, who, back, onDay }) => {
  const soc = useSoc(); const eds = soc.editions(gid); if (eds.length < 2) return null;
  const days = eds.slice(0, 7).map((e) => { const x = soc.board(gid, who, e.back); const m = x.mine; const ok = !!m && m.result.ok; const place = ok && x.total > 1 ? m.place : null; return { e, ok, on: !!m || !!x.late, place, tied: ok && m.tied, say: ok && !place ? (e.back ? 'Only you' : 'First to finish') : ok ? (m.tied ? 'Joint ' : '') + soc5Ord(m.place) : m ? soc5Miss(gid) : x.late ? 'Finished late' : 'Not played' }; }).reverse();
  const at = days.map((d) => d.place).filter(Boolean); if (!at.length) return null; const best = Math.min(...at); const low = Math.max(best + 3, ...at); const high = (d) => (d.place ? (low - d.place) / (low - best) : 1);
  return <section className="soc5-week"><h2>Last seven days</h2><ol>{days.map((d) => { const name = new Date(Date.UTC(2026, 9, 6 - d.e.back)).toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'UTC' });
    return <li key={d.e.back}><button type="button" className={'soc5-day' + (d.e.back ? '' : ' is-now') + (d.ok ? '' : d.on ? ' is-low' : ' is-off')} aria-current={d.e.back === back ? 'date' : undefined} aria-label={d.e.day + ', ' + d.say} onClick={(ev) => onDay(d.e.back, ev.currentTarget)} style={{ '--h': d.ok ? high(d).toFixed(3) : 0 }}>
      <span className="soc5-stand">{d.place ? <>{d.tied && !d.e.back && <small>Joint</small>}<b>{soc5Ord(d.place)}</b></> : d.on ? <small>{d.say === 'Finished late' ? 'Late' : d.say}</small> : null}</span><span className="soc5-dname">{name}</span></button></li>; })}</ol></section>;
};

// ---- Whose board --------------------------------------------------------------------------------------
// On a phone the set's own name opens the list of them. Wide, the sets are words in a row; past three groups, the groups are one word that opens the list.
const Soc5Sets = ({ gid, back, who, onPick, as: H = 'h2', label }) => {
  const soc = useSoc(); const wide = useSoc1Wide(); const own = soc1Sets(soc); const sets = own.includes(who) ? own : [who, ...own]; const groups = sets.filter((w) => w !== 'friends' && w !== 'all'); const name = spSetName(soc, who); const list = () => spOpen.who({ gid, back, who, onPick });
  const tri = <svg className="soc5-tri" viewBox="0 0 14 9" width="14" height="9" aria-hidden="true"><path d="M0 0h14L7 9z" fill="currentColor" /></svg>;
  if (sets.length < 2) return <H className="soc5-who"><span className="gs-vh">{label + ', '}</span><span>{name}</span></H>;
  if (!wide) return <H className="soc5-who"><span className="gs-vh">{label + ', '}</span><button type="button" aria-haspopup="dialog" onClick={list}><span>{name}</span>{tri}</button></H>;
  const many = groups.length > 3; const word = (w) => <button key={w} type="button" aria-current={w === who || undefined} onClick={() => onPick(w)}>{spSetName(soc, w)}</button>;
  return <><H className="gs-vh">{label + ', ' + name}</H><div className="soc5-sets" role="group" aria-label="Whose leaderboard">{sets.includes('friends') && word('friends')}
    {many ? <button type="button" aria-haspopup="dialog" aria-current={groups.includes(who) || undefined} onClick={list}><span>{groups.includes(who) ? name : 'Groups'}</span>{tri}</button> : groups.map(word)}{word('all')}</div></>;
};

const Soc5Alone = ({ sid }) => <div className="soc5-alone"><p>Play with people you know</p><DS.Button variant="secondary" onClick={() => spOpen.invite(sid ? { sid } : {})}>Invite a friend</DS.Button></div>;

// ---- The card, under a finished play and on a game's Library page ---------------------------------
// The set you last opened, on whichever game.
let SOC5_PICK;
const Soc5Card = ({ gid, back = 0, sid }) => {
  const soc = useSoc(); const gs = useGs(); const [pick, setPick] = React.useState(SOC5_PICK); const sets = soc1Sets(soc); const total = (w) => soc.board(gid, w, back).total;
  // It opens on your friends, or on the first set where somebody else has finished: a board of one says nothing yet.
  const who = sets.includes(pick) ? pick : sets.find((w) => total(w) > 1) || sets[0]; const b = soc.board(gid, who, back); const e = b.edition;
  const from = sid ? (gid === 'delve' ? e.label : 'No. ' + e.no) : undefined; const open = (x) => gs.go('board', { gid, who, back, from, ...x });
  // Before today's is finished, the day before's place is the one you have.
  const was = b.hidden && !b.locked && back === 0 && soc.editions(gid)[1] && !soc.board(gid, who, 1).hidden ? spStanding(soc, gid, who, 1) : null; const some = soc.friends.length || soc.groups.length;
  return <section className={'soc5-card soc5 ' + SOC5_INK[gid]} aria-label={b.ranked ? 'Leaderboard' : 'How others fared'}>
    <div className="soc5-head"><Soc5Sets gid={gid} back={back} who={who} label={b.ranked ? 'Leaderboard' : 'How others fared'} onPick={(w) => { SOC5_PICK = w; setPick(w); }} /></div>
    <Soc5Board b={b} short once={[gid, back, sid].join()} />
    <div className="soc5-foot">
      {!b.hidden || was || some ? <div className="soc5-links">
        {!b.hidden && (b.total > 1 || soc1Left(b) || soc.editions(gid).length > 1) && <DS.TextLink onClick={() => open()}>{b.ranked ? 'Full leaderboard' : 'Full results'}</DS.TextLink>}
        {was && <span><DS.TextLink onClick={() => open({ back: 1 })}>Yesterday</DS.TextLink> {was}</span>}
        {some ? <DS.TextLink onClick={() => spOpen.invite(sid ? { sid } : {})}>Invite a friend</DS.TextLink> : null}
      </div> : null}
      {!some && <Soc5Alone sid={sid} />}</div>
  </section>;
};

// ---- One edition's whole leaderboard -------------------------------------------------------------------
const Soc5Page = ({ gid, who, back }) => {
  const gs = useGs(); const soc = useSoc(); const g = GS_GAMES[gid]; const b = soc.board(gid, who, back); const e = b.edition; const sets = soc1Sets(soc);
  const { prev, from } = gs.route; const library = () => gs.go(g.route, { page: 'record' });
  // Back to where you came from: the play or the group that sent you here (from), else the game's Library page.
  const came = prev && from && (prev.name === 'session' ? from : prev.name === 'group' && spSetName(soc, from)); const fromLib = prev && prev.name === g.route && prev.page === 'record';
  const to = (x) => gs.go('board', { gid, who, back, from, ...x, replace: true });
  // Another day or set keeps you where you are on the page: the day pressed stays under the finger, whatever the board above it does. A change of route scrolls to the top on a timer, so this waits its turn.
  const held = React.useRef(null); const stay = (x, el) => { held.current = el ? { el, y: el.getBoundingClientRect().top } : null; const at = window.scrollY; to(x); setTimeout(() => { const h = held.current; window.scrollTo(0, at); if (h && h.el.isConnected) window.scrollBy(0, h.el.getBoundingClientRect().top - h.y); }, 0); };
  // Where this edition is played: today's from the Library page, an earlier one from its own panel in the game's list.
  const play = () => { const x = back && edList(gs, gid).find((y) => y.n === e.no); if (x) gs.go(g.route, { page: 'record', list: true, pgeOpen: x.key }); else library(); };
  // The game and the edition, less whichever of them the way back already says.
  const ed = gid === 'delve' ? e.label : 'No. ' + e.no; const title = [came ? g.name : null, came === ed ? null : ed].filter(Boolean).join(', ');
  return <div className={'soc5-page soc5 ' + SOC5_INK[gid]}>
    <div className="soc5-bar"><LbBack label={came || g.name} onClick={came || fromLib ? gs.back : library} /><SpStepper gid={gid} back={back} onChange={(n) => stay({ back: n })} /></div>
    <main>
      <div className="soc5-head"><Soc5Sets as="h1" gid={gid} back={back} who={who} label={g.name + (b.ranked ? ' leaderboard' : ' results')} onPick={(w) => stay({ who: w })} /><span className="soc5-ed">{title}</span></div>
      <Soc5Board b={b} onPlay={play} />
      <div className="soc5-foot"><Soc5Quiet b={b} />{who === 'all' && <SpSeen gid={gid} back={back} />}{sets.length === 1 && !(who === 'friends' && b.total === 1 && b.mine && b.mine.result.ok && b.ranked) && <Soc5Alone />}</div>
      {!b.locked && who !== 'all' && <Soc5Week gid={gid} who={who} back={back} onDay={(n, el) => stay({ back: n }, el)} />}
    </main>
  </div>;
};

// ---- A group's day ------------------------------------------------------------------------------------
// Each game's leaderboard as a small mark on its own ground: the pile with your sheet lit, the empty outline before you finish, or Delve's doorways. The mark is the only colour; your place is said beside it.
const Soc5Mark = ({ b }) => {
  const soc = useSoc(); const S = 64; const tone = (t) => 'color-mix(in oklab, var(--hi), var(--lo) ' + Math.round(t * 100) + '%)';
  const art = () => {
    if (b.hidden || b.locked) return <rect x="17.5" y="17.5" width="29" height="29" fill="none" stroke="var(--soft)" strokeWidth="3" />;
    if (!b.ranked) { const l = SOC5_DOORS.filter(([bin]) => b.rows.some((r) => r.bin === bin)); const mine = b.mine && b.mine.bin; return l.map(([bin], i) => { const x = 6 + i * 9; const r = 32 - x; return <path key={bin} d={'M' + x + ' ' + S + 'V' + (x + r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r * 2 + ' 0V' + S + 'z'} fill={bin === mine ? 'var(--lit)' : tone(i / 2)} />; }); }
    const l = b.total > 1 ? soc5Sheets(soc, b) : [{ me: b.mine && b.mine.result.ok }]; const out = b.mine && !b.mine.result.ok; const n = l.length + (out ? 1 : 0); const step = Math.min(13, 48 / Math.max(1, n - 1));
    return [...l.map((x, i) => { const w = S - i * step; return <rect key={i} x="0" y={S - w} width={w} height={w} fill={x.me ? 'var(--lit)' : tone(n > 1 ? i / (n - 1) : 0)} />; }),
      out ? <rect key="out" x="1" y={S - (S - l.length * step) + 1} width={S - l.length * step - 2} height={S - l.length * step - 2} fill="var(--ground)" stroke="var(--soft)" strokeWidth="2" vectorEffect="non-scaling-stroke" /> : null];
  };
  return <svg className="soc5-mark" viewBox="0 0 64 64" aria-hidden="true">{art()}</svg>;
};
const Soc5Today = ({ id }) => {
  const soc = useSoc(); const gs = useGs(); const list = SOC_GAMES.filter((g) => g === 'word' || g === 'mystery' || soc.board(g, id).total);
  return <section className="soc5-today" aria-labelledby="soc5-today"><h2 id="soc5-today" className="mcp-t-card">Today</h2><ul>{list.map((g) => { const b = soc.board(g, id); const st = soc.standing(g, id); const ok = b.mine && b.mine.result.ok;
    const words = !b.mine || (b.total === 1 && ok) ? spStanding(soc, g, id) : !b.ranked ? b.mine.result.mark : !ok ? soc5Miss(g) : (st.tied ? 'Joint ' : '') + soc5Ord(st.place);
    return <li key={g}><button type="button" className={'soc5-game soc5 ' + SOC5_INK[g] + (ok ? ' is-lit' : '')} onClick={() => gs.go('board', { gid: g, who: id, back: 0, from: id })}><Soc5Mark b={b} /><span className="soc5-gname">{GS_GAMES[g].name}</span><span className="soc5-gsay">{words}</span></button></li>; })}</ul></section>;
};

export const Soc5 = {
  title: '5. Your place, lit',
  Library: ({ gid, pos }) => (pos === 'after-now' ? <Soc5Card key={gid} gid={gid} /> : null),
  Session: ({ gid, back, sid, pos }) => (pos === 'mid' ? <Soc5Card key={sid} gid={gid} back={back} sid={sid} /> : null),
  screens: { friends: () => <SpFriends />, group: ({ id }) => <SpGroup id={id} today={<Soc5Today id={id} />} />, board: Soc5Page, join: SpJoin },
  nav: spNav,
};
