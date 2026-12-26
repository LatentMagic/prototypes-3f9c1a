// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 4 (?pg=friends&concept=4): "A mark for everyone". The flow is concept 1's (social-1.jsx); what is new is the leaderboard
// itself. Every player has a mark of their own in the covers’ shapes, and a board is a staircase of them: one step across is one guess (or dive, hint, wrong guess, point), so how far
// a mark stands from the first is how it did. The same marks draw every surface: the card on a finished play and on a game's Library page, the board page, everyone as a field of
// one square a person, the last seven days as your own mark climbing or falling, Delve's three doors, and a group's day.
//
// How it is built: soc4Model reads one board of the store into groups of tied people; a layout function (soc4Down, soc4Across, soc4Columns…) turns that and a width into boxes and
// words at fixed places; Soc4Stage draws them and moves them. A layout never reads the store and never sets state.
// The store: social-data.jsx. What each part is given: social-wire.jsx. Styles: social-4.css.
// ============================================================================
import React from 'react';
import { createPortal } from 'react-dom/client';
import { useGs, DS, GS_GAMES } from './gs-data.jsx';
import { LbBack } from './gs-library.jsx';
import { edList } from './gs-history.jsx';
import { useSoc, SOC_GAMES } from './social-data.jsx';
import { SpSeen, SpPassLine, SpGroup, spOpen, spSetName, spStanding, spN } from './social-people.jsx';
import { Soc1, Soc1Finish, Soc1Invite, soc1Sets, soc1Left } from './social-1.jsx';

// ---- The marks --------------------------------------------------------------------------
// One grid of 64 with a live square of 48, and four pieces: square, circle, part of a circle, bar. a is the big form, b the small one, g cuts the ground back out of a.
const soc4Ci = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`;
const soc4Re = (x, y, w, h = w) => `M${x} ${y}h${w}v${h}h${-w}Z`;
// A quarter disc with its corner at x, y, opening towards sx, sy; and a half disc, the middle of its flat side at x, y, bulging left, right, up or down.
const soc4Qu = (x, y, r, sx, sy) => `M${x} ${y}H${x + sx * r}A${r} ${r} 0 0 ${sx * sy > 0 ? 1 : 0} ${x} ${y + sy * r}Z`;
const soc4Ha = (x, y, r, d) => (d === 'u' || d === 'd' ? `M${x - r} ${y}A${r} ${r} 0 0 ${d === 'u' ? 1 : 0} ${x + r} ${y}Z` : `M${x} ${y - r}A${r} ${r} 0 0 ${d === 'r' ? 1 : 0} ${x} ${y + r}Z`);
const SOC4_FORMS = [
  { a: soc4Qu(8, 56, 48, 1, -1), b: soc4Qu(8, 56, 22, 1, -1) },
  { a: soc4Re(8, 8, 24) + soc4Re(32, 32, 24), b: soc4Ci(44, 20, 12) + soc4Ci(20, 44, 12) },
  { a: soc4Ci(32, 32, 24), g: soc4Ci(32, 32, 14), b: soc4Ci(32, 32, 7) },
  { a: soc4Qu(8, 32, 24, 1, -1) + soc4Qu(56, 32, 24, -1, 1), b: soc4Qu(32, 8, 24, 1, 1) + soc4Qu(32, 56, 24, -1, -1) },
  { a: soc4Ha(32, 30, 20, 'l'), b: soc4Ha(32, 34, 20, 'r') },
  { a: soc4Ha(32, 56, 24, 'u'), b: soc4Ha(32, 32, 24, 'u') },
  { a: soc4Re(8, 24, 32), b: soc4Ci(44, 20, 12) },
  { a: soc4Re(8, 8, 48, 16) + soc4Re(8, 32, 24), b: soc4Ci(44, 44, 12) },
  { a: 'M8 8A48 48 0 0 1 56 56A48 48 0 0 1 8 8Z', b: soc4Ci(47, 17, 9) + soc4Ci(17, 47, 9) },
  { a: 'M8 8V56H56Z', b: soc4Ci(43, 21, 13) },
  { a: soc4Ha(32, 32, 24, 'r'), b: soc4Re(8, 8, 18, 48) },
  { a: soc4Ci(32, 32, 24), b: soc4Ci(32, 43, 13) },
  { a: 'M32 5L59 32L32 59L5 32Z', b: soc4Ci(32, 32, 10) },
  { a: soc4Ha(8, 32, 24, 'r'), b: soc4Ha(32, 32, 24, 'r') },
  { a: soc4Re(34, 8, 22, 48), b: soc4Ci(17, 16, 8) + soc4Ci(17, 32, 8) + soc4Ci(17, 48, 8) },
  { a: soc4Qu(32, 32, 24, -1, -1) + soc4Qu(32, 32, 24, 1, 1), b: soc4Ci(46, 18, 9) + soc4Ci(18, 46, 9) },
  { a: soc4Re(8, 8, 48), g: soc4Re(18, 18, 28), b: soc4Ci(32, 32, 8) },
  { a: 'M8 8H53L8 53Z', b: 'M56 11V56H11Z' },
  { a: soc4Re(8, 8, 24) + soc4Ci(44, 44, 12), b: soc4Qu(32, 32, 24, 1, -1) + soc4Qu(32, 32, 24, -1, 1) },
  { a: soc4Qu(8, 32, 24, 1, -1) + soc4Qu(32, 56, 24, 1, -1), b: soc4Qu(32, 32, 24, 1, -1) + soc4Qu(8, 56, 24, 1, -1) },
  { a: soc4Re(8, 8, 12, 48) + soc4Re(44, 8, 12, 48), b: soc4Re(26, 8, 12, 48) },
  { a: soc4Qu(8, 56, 48, 1, -1), g: soc4Qu(8, 56, 35, 1, -1), b: soc4Qu(8, 56, 22, 1, -1) },
  { a: soc4Re(8, 8, 48), b: soc4Qu(56, 56, 32, -1, -1) },
  { a: soc4Ci(32, 32, 24), b: soc4Re(32, 8, 24) },
  { a: soc4Ha(32, 8, 24, 'd'), b: soc4Ha(32, 56, 24, 'u') },
  { a: soc4Re(8, 8, 48, 20), b: soc4Ci(20, 44, 12) + soc4Ci(44, 44, 12) },
  { a: 'M8 56L32 8L56 56Z', b: soc4Ci(32, 42, 9) },
  { a: soc4Re(24, 8, 16, 48) + soc4Re(8, 24, 48, 16), b: soc4Ci(32, 32, 8) },
  { a: soc4Re(8, 40, 16) + soc4Re(24, 24, 16, 32) + soc4Re(40, 8, 16, 48), b: soc4Ci(17, 17, 9) },
  { a: 'M8 8H56L32 32Z', b: 'M8 56H56L32 32Z' },
  { a: soc4Qu(8, 8, 48, 1, 1), b: soc4Re(42, 42, 14) },
  { a: 'M8 56V32A24 24 0 0 1 56 32V56Z', b: 'M21 56V34A11 11 0 0 1 43 34V56Z' },
  { a: 'M8 8H32L56 32L32 56H8L32 32Z', b: soc4Ci(13, 32, 6) },
  { a: 'M8 8H28L56 36V56H36L8 28Z', b: soc4Ci(46, 18, 10) },
  { a: soc4Ci(32, 32, 24), g: soc4Ci(41, 23, 18), b: soc4Ci(45, 19, 9) },
  { a: soc4Ci(22, 32, 14), b: soc4Ci(42, 32, 14) },
  { a: 'M8 56V24L32 56V24L56 56Z', b: soc4Re(8, 8, 48, 10) },
  { a: soc4Re(8, 8, 22) + soc4Re(34, 34, 22), b: soc4Re(34, 8, 22) + soc4Re(8, 34, 22) },
  { a: 'M18 22A14 14 0 0 1 46 22V42A14 14 0 0 1 18 42Z', b: soc4Ci(32, 22, 7) },
  { a: soc4Re(8, 8, 48, 18), b: soc4Re(23, 30, 18, 26) },
  { a: 'M8 8H26V38H56V56H8Z', b: soc4Ci(44, 20, 12) },
  { a: 'M32 8L56 32H32ZM32 56L8 32H32Z', b: 'M56 32L32 56V32ZM8 32L32 8V32Z' },
  { a: 'M32 8H56V32A24 24 0 1 1 32 8Z', b: soc4Ci(32, 32, 10) },
  { a: soc4Qu(8, 8, 40, 1, 1), b: soc4Qu(56, 56, 26, -1, -1) },
  { a: soc4Re(8, 34, 48, 22), b: soc4Ci(43, 19, 11) },
];
const SOC4_GROUND = { f: 'var(--cover-bg-forest)', w: 'var(--cover-bg-wine)', i: 'var(--cover-bg-indigo)' };
const SOC4_INK = { g: 'var(--cover-green)', o: 'var(--cover-orange)', a: 'var(--cover-amber)', t: 'var(--cover-teal)', l: 'var(--cover-lilac)', c: 'var(--cover-cream)' };
// A mark is given when an account is made and kept for good, no two forms alike among people who know each other: form, ground, the two colours, quarter turns. Anybody else's
// follows from the letters of their username.
const SOC4_KEPT = {
  slowburn88: [9, 'fgc0'], pipkin: [13, 'wat0'], the_last_biscuit: [12, 'flo0'], mossy_rock: [22, 'wgl0'], wren_abbey: [8, 'ioc0'], nightbus: [15, 'fac0'], Quillfeather: [0, 'ila0'], otterly: [1, 'iga1'],
  tin_drum: [4, 'wco1'], haddock7: [31, 'ito0'], paperclip_99: [33, 'fag0'], ravenous: [2, 'wlc0'], midweek_mel: [28, 'iac0'], MarmaladeMammoth: [3, 'woa0'], cloudberry: [34, 'fal0'], Tuppence: [10, 'wol0'],
  sixpence_none: [20, 'wac1'], harbour_lights: [11, 'itc0'], zigzag: [41, 'igo0'], a_quiet_lagoon: [44, 'ftc0'], Bramblewick: [30, 'wga0'], pebble: [16, 'fgl0'], umbrella_stand: [5, 'fco0'], Halfpast9: [21, 'fgo3'],
  velvet_moth: [24, 'ilo1'], gingernut: [17, 'wal0'], old_lighthouse: [32, 'icg0'], tealeaf22: [42, 'wog0'], Snowdrop_Lane: [25, 'ilc0'], rookery: [19, 'flc0'], thistle_and_oat: [18, 'igl0'], bold_as_brass: [27, 'wcg0'],
  Fennimoor: [26, 'ita0'], jigsaw_missing_1: [40, 'ioa0'], kettle_on: [6, 'wtc0'], saltmarsh: [7, 'fta0'], saffronwell: [23, 'foa0'], doorstop: [39, 'ilt0'], plumline: [14, 'wlt0'], Inkwell_Annie: [35, 'fot0'],
  brisket: [36, 'wot0'], copperbeech: [37, 'ftl0'], second_kettle: [38, 'igt0'], larkrise12: [43, 'wgt0'],
};
const SOC4_PAIRS = { f: ['gc', 'lo', 'ac', 'tc', 'oa'], w: ['at', 'oc', 'la', 'tc', 'ga'], i: ['oc', 'la', 'tc', 'ag', 'lo'] };
const soc4Hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h ^ (h >>> 13)) >>> 0; };
const soc4Gene = (name) => { if (SOC4_KEPT[name]) return SOC4_KEPT[name]; const h = soc4Hash(name); const g = 'fwi'[h % 3]; return [(h >>> 3) % SOC4_FORMS.length, g + SOC4_PAIRS[g][(h >>> 11) % 5] + ((h >>> 17) % 4)]; };
// Yours, and only yours, stands on cream: a hill and the sun. off: someone still to play, or a day gone by, drawn in the page's own greys.
// on: the ground it lies on, where that is a cover's own; a mark on the same one is drawn a step lighter, so it still has edges.
export const Soc4Mark = ({ name, me, off, on }) => {
  if (me) return <svg className={'soc4-mk' + (off ? ' is-off' : '')} viewBox="0 0 64 64" aria-hidden="true"><path className="soc4-you-g" d="M0 0H64V64H0Z" /><path className="soc4-you-h" d={soc4Ci(24, 76, 44)} /><path className="soc4-you-s" d={soc4Ci(46, 18, 9)} /></svg>;
  const [form, code] = soc4Gene(name); const f = SOC4_FORMS[form]; const g = off ? 'var(--soc4-off-g)' : code[0] === on ? 'var(--soc4-step)' : SOC4_GROUND[code[0]];
  return <svg className="soc4-mk" viewBox="0 0 64 64" aria-hidden="true"><path d="M0 0H64V64H0Z" fill={g} />
    <g transform={`rotate(${code[3] * 90} 32 32)`}><path d={f.a} fill={off ? 'var(--soc4-off-a)' : SOC4_INK[code[1]]} />{f.g && <path d={f.g} fill={g} />}<path d={f.b} fill={off ? 'var(--soc4-off-b)' : SOC4_INK[code[2]]} /></g></svg>;
};
// ---- What a board says ------------------------------------------------------------------
const soc4Num = (t) => +(/\d+/.exec(t) || [0])[0];
const soc4S = (n, one, many = one + 's') => (n ? spN(n) : 'No') + ' ' + (n === 1 ? one : many);
const soc4Guesses = (gid) => gid === 'word' || gid === 'where';
// How far a play stands from the first. A tie-break is part of a step: half a guess for a hint, and in Common a sixth of a point for a wrong guess, since five are the most a day allows.
const soc4Level = (gid, r) => { const n = +r.mark; const d = soc4Num(r.detail); return gid === 'common' ? d / 6 - n : soc4Guesses(gid) ? n + d / 2 : n; };
const SOC4_MISSED = { where: 'Not found', salvage: 'Not all found' };
const SOC4_MISS = { where: 'did not find it', salvage: 'did not find all five' };
// A score in its two parts: what counts first, and the tie-break where there is one.
const soc4Base = (gid, n) => (soc4Guesses(gid) ? soc4S(n, 'guess', 'guesses') : gid === 'mystery' ? soc4S(n, 'hint') : gid === 'chain' ? n + ' wrong' : gid === 'salvage' ? soc4S(n, 'dive') : n + ' of 15');
const soc4Tie = (gid, r) => { const d = soc4Num(r.detail); return !d ? '' : soc4Guesses(gid) ? soc4S(d, 'hint') : gid === 'common' ? d + ' wrong' : ''; };
const soc4Say = (gid, r) => (r.ok ? [soc4Base(gid, +r.mark), soc4Tie(gid, r)].filter(Boolean).join(', ') : SOC4_MISSED[gid] || 'Not solved');
// Said on the page, a score breaks after its comma and nowhere else.
const Soc4Says = ({ t }) => t.split(', ').map((x, i, l) => <React.Fragment key={x}>{i > 0 && ' '}<span className="soc4-nb">{x + (i < l.length - 1 ? ',' : '')}</span></React.Fragment>);
const soc4Ord = (n) => { const t = n % 100; return n + (t > 10 && t < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th'); };
const soc4And = (l) => (l.length < 2 ? l : l.flatMap((x, i) => (i ? [i === l.length - 1 ? ' and ' : ', ', x] : [x])));
const soc4Key = (p) => (p.me ? 'me' : p.name);
const soc4Nm = (p) => p.name || '1 person';
// Everybody in a place. Whoever shows strangers no username is there too, as a square with nobody's mark on it.
const soc4Each = (g) => [...g.people.map((p) => ({ k: soc4Key(p), ...p, say: soc4Tell(g, p) })), ...Array.from({ length: g.more }, (_, i) => ({ k: g.place + '+' + i, plain: true, say: soc4Tell(g, {}) }))];
// One board of the store. up: the places on the stair, best first: { place, say, n, tie, lv, people: [{ name, me }], more: how many of them are not named }. off, offMore: who did not
// make it. people: everyone on the stair in one line, named or not, with the group each is in.
const soc4Model = (soc, gid, who, back) => {
  const b = soc.board(gid, who, back); const my = soc.me && soc.me.name; const up = []; const off = []; let offMore = 0;
  const put = (place, r, people, more) => up.push({ place, say: soc4Say(gid, r), n: +r.mark, tie: soc4Tie(gid, r), lv: soc4Level(gid, r), people, more });
  if (who !== 'all' && !b.hidden && b.ranked) b.rows.forEach((r) => { const p = { name: r.name, me: r.me }; if (!r.result.ok) { off.push(p); return; } const g = up[up.length - 1]; if (g && g.place === r.place) g.people.push(p); else put(r.place, r.result, [p], 0); });
  else if (b.ranked) b.places.forEach((p) => { const people = p.names.map((name) => ({ name, me: name === my })); if (p.result.ok) put(p.place, p.result, people, p.count - people.length); else { off.push(...people); offMore += p.count - people.length; } });
  const low = up.length ? up[0].lv : 0; up.forEach((g) => { g.lv -= low; });
  const people = up.flatMap((g, i) => (g.more > 60 ? [] : soc4Each(g)).map((p) => ({ ...p, g: i })));
  return { b, gid, who, back, up, off, offMore, people, count: up.reduce((n, g) => n + g.people.length + g.more, 0), range: up.length ? up[up.length - 1].lv : 0, mine: up.find((g) => g.people.some((p) => p.me)) || null };
};
// The answer, and what it is out of. kind: 'big' for a place, a share or an ending, the one thing the page is for; 'plain' for a count; 'soft' for a play that did not make it, which is
// said once and quietly. Delve ranks nobody, so its answer is your own ending and how many share it.
const soc4Answer = (soc, m) => {
  const { b, gid, who, back } = m; const t = spStanding(soc, gid, who, back);
  if (gid === 'delve' && b.mine && b.total > 1) { const end = b.mine.result.mark; const n = (who === 'all' ? (soc.spread(gid, back).find((x) => x.bin === SOC4_ENDS.find((y) => y[1] === end)[0]) || { count: 1 }).count : b.rows.filter((r) => r.result.mark === end).length) - 1; return { big: end, of: n ? 'with ' + soc4S(n, 'other') : spN(b.total) + ' finished', kind: 'big' }; }
  const place = t.match(/^(.*\d\S*) (of .+)$/); if (place && !/^Ahead/.test(t)) return { big: place[1], of: place[2], kind: 'big' };
  if (/^Ahead/.test(t)) return { big: t, of: 'of ' + spN(b.total) + ' people', kind: 'big' };
  return { big: t, of: /^Not/.test(t) ? spN(b.total) + ' played' : '', kind: /^First/.test(t) ? 'big' : /^Not/.test(t) ? 'soft' : 'plain' };
};

// ---- Measuring ---------------------------------------------------------------------------
let SOC4_PEN = null;
const SOC4_HEAD = '"Bricolage Grotesque", system-ui, sans-serif'; const SOC4_TEXT = '"Hanken Grotesk", system-ui, sans-serif';
const soc4Wide = (text, font) => { SOC4_PEN = SOC4_PEN || document.createElement('canvas').getContext('2d'); SOC4_PEN.font = font; return SOC4_PEN.measureText(text).width; };
const soc4Text = (size, weight = 400) => `${weight} ${size}px ${SOC4_TEXT}`;
const soc4Name = (p, size) => (p.me ? soc4Wide('You', `700 ${size + 6}px ${SOC4_HEAD}`) : soc4Wide(soc4Nm(p), soc4Text(size, 600)));
// The headline's width at a size, its tight spacing counted.
const soc4Big = (text, size) => soc4Wide(text, `700 100px ${SOC4_HEAD}`) * size / 100 - text.length * size * .035;
const soc4Fit = (text, room, cap) => Math.max(20, Math.min(cap, Math.floor(room / soc4Big(text, 100) * 100)));
const soc4OfW = (a) => (a.of ? soc4Wide(a.of, soc4Text(16)) + 14 : 0);
// A box's width, and the layouts again once the page's faces have loaded, since every one of them measures words. key: the last width a box of its kind had, so that a page coming back
// is drawn at its full height from the first and finds its place again.
const SOC4_LAST = {};
const useSoc4Width = (key) => {
  const el = React.useRef(null); const [w, set] = React.useState(SOC4_LAST[key] || 0); const [, bump] = React.useState(0);
  React.useLayoutEffect(() => { const f = () => { const now = el.current ? el.current.clientWidth : 0; if (now) { SOC4_LAST[key] = now; set(now); } }; f(); const ro = new ResizeObserver(f); ro.observe(el.current); return () => ro.disconnect(); }, []);
  React.useEffect(() => { let on = true; Promise.all([`700 40px ${SOC4_HEAD}`, soc4Text(16, 600), soc4Text(14)].map((f) => document.fonts.load(f))).then(() => on && bump(1)); return () => { on = false; }; }, []);
  return [el, w];
};
// How many lines a run of words takes in a width, and a username, which breaks after an underscore, before a capital and before its number.
const soc4Lines = (words, font, room, gap = ' ') => { let n = 1; let x = 0; const g = gap ? soc4Wide(gap, font) : 0; words.forEach((t) => { const w = soc4Wide(t, font); if (x && x + g + w > room) { n += 1; x = w; } else x += (x ? g : 0) + w; }); return n; };
const soc4Bits = (name) => name.split(/(?<=_)|(?<=[a-z])(?=[A-Z])|(?<=[a-z])(?=\d)/);
const soc4NameLines = (p, size, room) => (p.me || !p.name ? 1 : soc4Lines(soc4Bits(p.name), soc4Text(size, 600), room, ''));
const soc4Longest = (p, size) => (p.me || !p.name ? 0 : Math.max(...soc4Bits(p.name).map((t) => soc4Wide(t, soc4Text(size, 600)))));

// ---- Layouts -----------------------------------------------------------------------------
// Each returns { h, items, labels, feet?, head?, level?, under? }. An item is a mark: { k, name, me, x, y, w, plain, rest, empty, say }. A label is words: { k, to, x or r, y, w, h, cls, body };
// to: the mark they belong to, which a press on them presses. head, on a wide page, is where the answer stands: { x, y, size }. level, or a mark's own fx or fy, is where everyone stands as the page
// opens: on your line, so you stay where you are while whoever beat you rises and the rest fall. feet: how far down each part of the width is taken, so that whoever is off the stair can stand in the air under it.
// Marks stand 4px apart, as the squares of the brand mark do, so two on one ground never run together.
const SOC4_GAP = 4;
const soc4Tell = (g, p) => (p.me ? 'You' : soc4Nm(p)) + ', ' + (g.people.length + g.more > 1 ? 'joint ' : '') + soc4Ord(g.place) + ', ' + g.say;
const Soc4Name = ({ p, size }) => (p.me ? <b className="soc4-me" style={{ fontSize: size + 6 }}>You</b> : p.name ? <b className="soc4-nm" style={{ fontSize: size }}>{soc4Bits(p.name).map((t, i) => <React.Fragment key={i}>{i > 0 && <wbr />}{t}</React.Fragment>)}</b> : <span style={{ fontSize: size }}>1 person</span>);

// Phone: the line runs down the page and steps across it. A whole step is a mark's own width and the 4px between, so corners meet; where that will not fit the page, or the page would be
// left half empty, the first mark stands on one margin and the last on the other. Each name stands level with its own mark, its score under it. Words stand to the right until they no
// longer fit, and from there down to the left: the side changes once at most. solo: nobody else at all, so your mark is the whole picture.
const soc4Down = (m, W, a, { solo }) => {
  const l = m.people; const n = l.length; const tiny = W < 340; const z = tiny ? 15 : 16; const pad = tiny ? 10 : 14; const r = m.range;
  if (n < 2 && l[0].me) { const T = Math.min(W, solo ? 400 : 200); return { h: T + 34, items: l.map((p) => ({ ...p, x: 0, y: 0, w: T })), labels: [{ k: 'me', x: 0, y: T + 10, w: W, cls: 'is-under is-alone', body: <span><Soc4Says t={m.up[0].say} /></span> }] }; }
  let T = n < 4 ? 96 : tiny ? 56 : n < 8 ? 72 : n < 11 ? 64 : 48; const fit = r ? Math.floor((W - r * SOC4_GAP) / (r + 1)) : 0; if (fit > T * .84 && fit < T * 1.2) T = fit; const s = r ? Math.min((W - T) / r, T + SOC4_GAP) : 0; const items = []; const labels = []; let y = 0; let left = false;
  l.forEach((p) => { const g = m.up[p.g]; const x = Math.round(g.lv * s); const need = Math.max(...g.people.map((q) => soc4Name(q, q.me ? 18 : z)), soc4Wide(g.say, soc4Text(14))) + pad; const right = W - x - T; if (need > right && x > right) left = true;
    items.push({ ...p, x, y, w: T });
    labels.push({ k: p.k, to: p.name && p.k, ...(left ? { r: W - x + pad } : { x: x + T + pad }), y, w: (left ? x : right) - pad, h: T, cls: left ? 'is-left' : '', body: <><Soc4Name p={p} size={p.me ? 18 : z} /><span><Soc4Says t={g.say} /></span></> }); y += T + SOC4_GAP; });
  return { h: y - SOC4_GAP, items, labels, level: { x: 0 } };
};

// Wide: the line runs across the page and steps down it, and the answer stands in the air over your own mark, on its left edge. Whoever came before you rises beside it. Near the right
// margin, where it would have to shrink too far, its end stands on your mark's right edge instead.
const soc4Stand = (tiles, i, s, W, a, { cap, gap }) => {
  const t = tiles[i]; const of = soc4OfW(a); let size = soc4Fit(a.big, W - t.x - of, cap); let x = t.x;
  if (size < cap * .62) { const z = soc4Fit(a.big, t.x + t.w - of, cap); if (z > size) { size = z; x = t.x + t.w - soc4Big(a.big, z) - of; } }
  const over = tiles.filter((q) => q.x < x + soc4Big(a.big, size) + of + 12 && q.x + q.w > x - 12); const tall = size * .82 + gap; const y0 = Math.max(0, ...over.map((q) => tall - q.l * s));
  return { x: Math.round(x), size, y0, y: Math.round(Math.min(...over.map((q) => y0 + q.l * s)) - tall) };
};
// o: { most: a mark's largest, step: a step in marks, deep: the most height the whole may take, cap and gap: the answer's largest size and its distance, headed, named }.
const soc4Across = (m, W, a, o) => {
  const l = m.people; const n = l.length; const T = Math.floor(Math.min((W + SOC4_GAP) / n, o.most + SOC4_GAP) - SOC4_GAP); const P = T === o.most ? T + SOC4_GAP : (W + SOC4_GAP) / n; const X = (i) => Math.round(i * P); const lv = (p) => m.up[p.g].lv;
  const z = [20, 18, 16, 15, 14].find((q) => l.every((p) => soc4Name(p, q) <= T)) || 14; const lh = z > 17 ? 28 : 22; const sz = z > 17 ? 16 : 14; const sh = sz + 6;
  const tall = m.up.map((g) => { const names = Math.max(...g.people.map((p) => soc4NameLines(p, z, T))); return { names, h: 10 + names * lh + soc4Lines(g.say.split(', '), soc4Text(sz), T) * sh }; }); const lab = o.named ? Math.max(...tall.map((q) => q.h)) : 0;
  const me = o.headed ? l.findIndex((p) => p.me) : -1; const at = (s) => (me < 0 ? null : soc4Stand(l.map((p, i) => ({ x: X(i), w: T, l: lv(p) })), me, s, W, a, o));
  let s = m.range ? o.step * T : 0; let head = at(s); while (s > 8 && (head ? head.y0 : 0) + m.range * s + T + lab > o.deep) { s -= 1; head = at(s); }
  const y0 = head ? head.y0 : 0; const Y = (p) => Math.round(y0 + lv(p) * s);
  const items = l.map((p, i) => ({ ...p, x: X(i), y: Y(p), w: T }));
  const labels = o.named ? l.map((p, i) => ({ k: p.k, to: p.name && p.k, x: X(i), y: Y(p) + T + 10, w: T, cls: 'is-under', body: <><span className="soc4-line" style={{ height: tall[p.g].names * lh, lineHeight: lh + 'px' }}><Soc4Name p={p} size={z} /></span><span style={{ fontSize: sz, lineHeight: sh + 'px' }}><Soc4Says t={m.up[p.g].say} /></span></> })) : [];
  return { h: Math.max(...l.map((p) => Y(p) + T + (o.named ? tall[p.g].h : 0))), items, labels, head, level: { y: Y(l.find((p) => p.me) || l[0]) }, pitch: P, feet: l.map((p, i) => ({ x: X(i), w: T, y: Y(p) + T + (o.named ? tall[p.g].h : 0) })) };
};

// ---- More than ten people. The same stair with a block of marks on each step, and you four times the size of anybody else. ----
const soc4Blocks = (m) => { const l = []; m.up.forEach((g) => { const q = l[l.length - 1]; if (q && q.n === g.n) q.groups.push(g); else l.push({ n: g.n, lv: g.lv, base: soc4Base(m.gid, g.n), groups: [g] }); }); return l; };
// People set into k columns in their order, row by row, you on big by big cells. Gives each a column and a row, and how many rows it took.
const soc4Pack = (list, k, big = 2) => {
  const full = new Set(); let rows = 0; const cells = list.map((p) => { const z = p.me ? big : 1; for (let i = 0; ; i += 1) { const c = i % k; const r = Math.floor(i / k); if (c + z > k) continue; let ok = true; for (let a = 0; a < z && ok; a += 1) for (let b = 0; b < z; b += 1) if (full.has((r + a) * k + c + b)) { ok = false; break; } if (!ok) continue; for (let a = 0; a < z; a += 1) for (let b = 0; b < z; b += 1) full.add((r + a) * k + c + b); rows = Math.max(rows, r + z); return { ...p, c, r, z }; } });
  return { cells, rows };
};
const soc4Under1 = (p, z, sub) => <><span className="soc4-line"><Soc4Name p={p} size={p.me ? 18 : z} /></span>{sub && <span><Soc4Says t={sub} /></span>}</>;
// Phone: a block for each score, four to a row, names under their marks; a hint is said under the name it belongs to.
const soc4Crowd = (m, W) => {
  const z = W > 600 ? 14 : 13; const all = m.people; const k = Math.max(3, Math.min(W > 600 ? 6 : 4, Math.floor((W - 40) / (Math.max(...all.map((p) => soc4Longest(p, z))) + SOC4_GAP + 2)))); const shift = Math.min(W > 600 ? 200 : 64, W - k * 70); const u = Math.min(108, Math.floor((W - shift + SOC4_GAP) / k)); const T = u - SOC4_GAP; const s = m.range ? shift / m.range : 0;
  const items = []; const labels = []; let y = 0;
  soc4Blocks(m).forEach((q, i) => {
    if (i) y += 10; const x = Math.round(q.lv * s); const list = q.groups.flatMap((g) => soc4Each(g).map((p) => ({ ...p, sub: p.me ? g.say : g.tie }))); labels.push({ k: 's' + q.n, x, y, w: W - x, cls: 'is-score', body: <span className="soc4-nb">{q.base}</span> }); y += 24;
    const { cells, rows } = soc4Pack(list, Math.min(k, Math.max(list.length, list.some((p) => p.me) ? 2 : 1))); const deep = Array.from({ length: rows }, (_, r) => u + 6 + Math.max(...cells.filter((p) => !p.me && p.r === r).map((p) => soc4NameLines(p, z, T - 3) * 17 + (p.sub ? 17 : 0)), 17)); const Y = (r) => y + deep.slice(0, r).reduce((a, b) => a + b, 0);
    cells.forEach((p) => { const t = p.z * u - SOC4_GAP; items.push({ ...p, x: x + p.c * u, y: Y(p.r), w: t }); labels.push({ k: p.k, to: p.name && p.k, x: x + p.c * u, y: Y(p.r) + t + 4, w: t - 3, cls: 'is-under is-packed', body: soc4Under1(p, z, p.sub) }); }); y = Y(rows);
  });
  return { h: y, items, labels, level: { x: 0 } };
};
// Wide: a block for each score, side by side and stepping down the page. The rows are as few as let every name be read, so the marks are as large as they can be.
const soc4Steps = (m, W, a, o) => {
  const sets = soc4Blocks(m).map((q) => ({ lv: q.lv, head: q.base, mine: q.groups.includes(m.mine), list: q.groups.flatMap((g) => soc4Each(g).map((p) => ({ ...p, sub: p.me ? g.say : g.tie }))) })); const CH = sets.length > 8 ? 8 : 14; let best = null;
  for (let R = 1; R < 7; R += 1) {
    const packs = sets.map((q) => { let k = Math.max(q.mine ? 2 : 1, Math.ceil((q.list.length + (q.mine ? 3 : 0)) / R)); let f = soc4Pack(q.list, k); while (f.rows > Math.max(R, q.mine ? 2 : 1)) { k += 1; f = soc4Pack(q.list, k); } return { ...q, ...f, k }; }); const K = packs.reduce((n, q) => n + q.k, 0); const u = Math.min(136, Math.floor((W + SOC4_GAP - CH * (sets.length - 1)) / K)); const T = u - SOC4_GAP;
    const z = [15, 14, 13].find((q) => m.people.every((p) => soc4Longest(p, q) <= T - 2)); if (!z || T < 60) continue; const lh = 17; let x = 0; packs.forEach((q) => { q.x = x; q.w = q.k * u - SOC4_GAP; x += q.k * u + CH; const deep = Array.from({ length: q.rows }, (_, r) => u + 10 + Math.max(lh, ...q.cells.filter((p) => p.r === r && !p.me).map((p) => soc4NameLines(p, z, T - 3) * lh + (p.sub ? lh : 0)))); q.Y = (r) => deep.slice(0, r).reduce((a_, b_) => a_ + b_, 0); q.hh = 6 + 18 * soc4Lines(q.head.split(', '), soc4Text(14), q.w); q.h = Math.max(q.Y(q.rows), ...q.cells.filter((p) => p.me).map((p) => q.Y(p.r) + 2 * u + 50)); });
    const i = packs.findIndex((q) => q.mine); const at = (s) => (i < 0 ? null : soc4Stand(packs.map((q) => ({ x: q.x, w: q.w, l: q.lv })), i, s, W, a, { ...o, gap: o.gap - 8 + packs[i].hh })); const tall = (s, head) => Math.max(head ? head.y0 : 0, packs[0].hh) + Math.max(...packs.map((q) => q.lv * s + q.h)); let s = m.range ? Math.min(T * .6, 220 / m.range) : 0; let head = at(s); while (s * m.range > 90 && tall(s, head) > o.deep) { s -= 1; head = at(s); }
    if (tall(s, head) <= o.deep && (!best || T > best.T)) best = { T, u, z, lh, packs, s, head, mine: i }; }
  if (!best) return null; const { T, u, z, packs, s, head, mine } = best; const y0 = Math.max(head ? head.y0 : 0, packs[0].hh); const items = []; const labels = []; const feet = []; const level = mine < 0 ? 0 : packs[mine].lv;
  packs.forEach((q, i) => { const y = Math.round(y0 + q.lv * s); labels.push({ k: 'c' + i, x: q.x, y: y - q.hh, w: Math.max(q.w, 66), cls: 'is-score', body: <span className="soc4-nb">{q.head}</span> });
    q.cells.forEach((p) => { const t = p.z * u - SOC4_GAP; const top = y + q.Y(p.r); items.push({ ...p, x: q.x + p.c * u, y: top, w: t, fy: top - Math.round((q.lv - level) * s) }); labels.push({ k: p.k, to: p.name && p.k, x: q.x + p.c * u, y: top + t + 6, w: t - 3, cls: 'is-under is-packed', body: soc4Under1(p, z, p.sub) }); });
    feet.push({ x: q.x, w: q.w + 14, y: y + q.h }); });
  return { h: Math.max(...feet.map((f) => f.y)), items, labels, head, feet };
};
// The card, and a group's tile: three to a column, unnamed, a step down for each score.
const soc4Strip = (m, W, o) => {
  let c = 0; const cells = []; const R = o.rows || 3; const at = m.mine ? m.mine.n : m.up[0].n; const lv = (n) => Math.abs(n - m.up[0].n);
  soc4Blocks(m).forEach((q) => { const list = q.groups.flatMap(soc4Each); const f = soc4Pack(list, Math.max(q.groups.includes(m.mine) ? 2 : 1, Math.ceil((list.length + (q.groups.includes(m.mine) ? 3 : 0)) / R))); f.cells.forEach((p) => { cells.push({ ...p, c: c + p.c, lv: lv(q.n) }); }); c = Math.max(...cells.map((p) => p.c + p.z)); });
  const u = Math.min(o.most, Math.floor((W + SOC4_GAP) / c)); const G = u > 24 ? SOC4_GAP : 2; const span = lv(m.up[m.up.length - 1].n) || 1; const s = Math.min(u * .6, o.drop / span);
  const items = cells.map((p) => ({ ...p, x: p.c * u, y: Math.round(p.lv * s) + p.r * u, fy: Math.round(lv(at) * s) + p.r * u, w: p.z * u - G })); return { h: Math.max(...items.map((i) => i.y + i.w)), items, labels: [] };
};

// ---- Before you have finished: whoever has, all on one level, since nothing may say how it went, and your own place at the end of the line, empty until you play. ----
const soc4Start = (m, W, { most, named, open }) => {
  const l = m.b.locked ? Array.from({ length: m.b.total }, (_, i) => ({ k: 'p' + i, plain: true })) : [...m.b.rows.map((r) => ({ k: r.name, name: r.name, say: r.name + ', ' + (m.b.ranked ? 'played' : 'finished') })), ...Array.from({ length: Math.max(0, m.b.total - m.b.rows.length) }, (_, i) => ({ k: 'p' + i, plain: true, say: '1 person, ' + (m.b.ranked ? 'played' : 'finished') })), { k: 'me', me: true, empty: true, open }]; const n = l.length;
  const per = named ? Math.min(n < 9 ? n : 10, Math.floor((W + SOC4_GAP) / 104)) : Math.min(n, W > 600 ? 12 : 7, Math.floor((W + SOC4_GAP) / 48)); const P = Math.min((W + SOC4_GAP) / Math.max(per, 2), most + SOC4_GAP); const T = Math.floor(P - SOC4_GAP); const z = [18, 16, 15, 14].find((q) => l.every((p) => !p.name || soc4Name(p, q) <= T)) || 14;
  const lab = named && !m.b.locked ? 10 + 24 * Math.max(...l.map((p) => (p.name ? soc4NameLines(p, z, T) : 1))) + 12 : 0; const X = (i) => Math.round((i % per) * P); const Y = (i) => Math.floor(i / per) * (T + SOC4_GAP + lab);
  return { h: Y(n - 1) + T + lab, items: l.map((p, i) => ({ ...p, x: X(i), y: Y(i), w: T })), labels: lab ? l.map((p, i) => ({ k: p.k, to: p.k, x: X(i), y: Y(i) + T + 10, w: T, cls: 'is-under', body: <span className="soc4-line" style={{ lineHeight: '24px' }}><Soc4Name p={p} size={z} /></span> })) : [] };
};

// ---- Everyone: a square a person, a block for each score, stepping down as the board of your friends does. You stand where you fall, at the end of whoever you are level with: quiet is
// everyone before you, and lit is everyone you are ahead of, so the lit part is the share in the headline. Where the headline gives no share the blocks keep one tone and your mark is
// not among them: nobody is told they came low. ----
const soc4Dpr = (v) => { const d = window.devicePixelRatio || 1; return Math.round(v * d) / d; };
const soc4Squares = (l) => l.map(([x, y, c]) => `M${x} ${y}h${c}v${c}h${-c}Z`).join('');
const soc4BinSay = (gid, x) => { const t = /^\d+$/.test(x.label) ? soc4Base(gid, +x.label) : x.label.replace(/^Solved, /, ''); return gid === 'common' && /\d$/.test(t) ? t + ' of\u00a015' : t.replace(/^no /, 'No '); };
// The blocks: how many are quiet and how many lit in each, and whether you are in it.
const soc4Bins = (soc, m, a) => {
  const { b, gid, back } = m; const st = soc.standing(gid, 'all', back); const lit = !!(a.kind === 'big' && b.mine && b.mine.result.ok && st); let q = lit ? b.total - 1 - st.ahead : b.total;
  const l = b.hidden ? [{ n: b.total, quiet: b.total, on: 0 }] : soc.spread(gid, back).filter((x) => x.count).map((x) => { const n = x.count - (lit && x.me ? 1 : 0); const quiet = Math.min(q, n); q -= quiet; return { n, quiet, on: n - quiet, me: lit && x.me, say: soc4BinSay(gid, x) }; });
  return { l, lit };
};
const soc4Under2 = (l, W, h) => <svg className="soc4-field" width={W} height={h} aria-hidden="true"><path className="is-quiet" d={soc4Squares(l.quiet)} /><path className="is-on" d={soc4Squares(l.on)} /></svg>;
const soc4Gutter = (p) => { const d = window.devicePixelRatio || 1; return Math.max(1, Math.round(p * d * .24)) / d; };
// Across the page: every block one height, as wide as it has people. o: { tall: a block's largest height, mark, drop: how far the last stands below the first, headed, named, cap, gap, open }.
const soc4Field = (soc, m, W, a, o) => {
  const { l, lit } = soc4Bins(soc, m, a); const { b, gid } = m; const d = window.devicePixelRatio || 1; const open = b.hidden && !b.locked; const tail = o.named && l.length > 1 ? soc4Wide(l[l.length - 1].say, soc4Text(14)) : 0; let at = null;
  for (let q = Math.round(18 * d); q >= 3 * d && !at; q -= 1) { const p = q / d; const g = soc4Gutter(p); for (let R = Math.floor(o.tall * .6 / p); R * p <= o.tall; R += 1) { const M = lit || open ? Math.min(R, Math.round(o.mark / p)) : 0; const w = l.reduce((x, e) => x + (Math.ceil(e.quiet / R) + Math.ceil(e.on / R)) * p, 0) + M * p + (lit ? 8 : 0) + (tail ? Math.max(0, tail - Math.ceil(l[l.length - 1].n / R) * p) : 0); const ch = l.length > 1 ? 4 + p / 3 : 0; if (w + ch * (l.length - 1) - g <= W) { at = { p, g, R, M, ch: l.length > 1 ? Math.min(p * 1.6, (W + g - w) / (l.length - 1)) : 0 }; break; } } }
  if (!at) at = { p: 3, g: 1, R: Math.ceil(o.tall / 3), M: Math.round(o.mark / 3), ch: 2 }; const { p, g, R, M, ch } = at; const H = R * p - g; const step = l.length > 1 ? o.drop / (l.length - 1) : 0; let x = 0; const parts = [];
  l.forEach((e, i) => { const from = x; ['quiet', 'on'].forEach((t) => { if (t === 'on' && e.me) { if (e.quiet) x += 4; parts.push({ me: true, x, w: M * p - g, i }); x += M * p + 4; } if (e[t]) { parts.push({ t, n: e[t], x, w: Math.ceil(e[t] / R) * p - g, i }); x += Math.ceil(e[t] / R) * p; } }); e.x = from; x += ch; });
  const mine = parts.findIndex((q) => q.me); const named = o.named && !b.hidden; const top = named ? 22 : 0; const head = o.headed && mine >= 0 ? soc4Stand(parts.map((q, j) => ({ x: q.x, w: q.me || !named || (j && parts[j - 1].i === q.i) ? q.w : Math.max(q.w, soc4Wide(l[q.i].say, soc4Text(14))), l: q.i })), mine, step, W, a, { cap: o.cap, gap: o.gap }) : null; const y0 = Math.max(top, head ? head.y0 : 0); const Y = (i) => soc4Dpr(y0 + i * step); const sq = { quiet: [], on: [] };
  parts.forEach((q) => { if (!q.me) for (let j = 0; j < q.n; j += 1) sq[q.t].push([soc4Dpr(q.x + Math.floor(j / R) * p), soc4Dpr(Y(q.i) + (j % R) * p), p - g]); });
  const items = []; const labels = []; let h = Y(l.length - 1) + H;
  if (mine >= 0) { const q = parts[mine]; items.push({ k: 'me', me: true, x: soc4Dpr(q.x), y: Y(q.i), w: q.w, fx: 0, say: 'You, ' + soc4Say(gid, b.mine.result) }); if (named) { labels.push({ k: 'me', x: q.x, y: Y(q.i) + q.w + 10, w: 200, cls: 'is-under', body: <><span className="soc4-line"><Soc4Name p={{ me: true }} size={18} /></span><span><Soc4Says t={soc4Say(gid, b.mine.result)} /></span></> }); h = Math.max(h, Y(q.i) + q.w + 62); } }
  if (open) items.push({ k: 'me', me: true, empty: true, open: o.open, x: soc4Dpr(Math.max(x - ch, W - (M * p - g))), y: 0, w: M * p - g });
  // A score is said over its block, and not over yours, whose own words stand under your mark.
  if (named) l.forEach((e, i) => { if (e.me && !e.quiet && !e.on) return; const at_ = e.me && !e.quiet ? parts[mine].x + parts[mine].w + g : e.x; const w = soc4Wide(e.say, soc4Text(14)); labels.push({ k: 'b' + i, ...(at_ + w > W ? { r: 0 } : { x: at_ }), y: Y(i) - 22, cls: 'is-score', body: <span className="soc4-nb">{e.say}</span> }); });
  return { h, items, labels, head, under: soc4Under2(sq, W, h) };
};
// Down a phone: every block one width, as deep as it has people, its score beside it.
const soc4FieldDown = (soc, m, W, a, o) => {
  const { l, lit } = soc4Bins(soc, m, a); const { b, gid } = m; const d = window.devicePixelRatio || 1; const one = l.length < 2; const words = one ? 0 : Math.max(...l.map((e) => Math.min(76, soc4Wide(e.say, soc4Text(14))))) + 12; const BW = one ? W : W - 2 * words; const M = o.mark; let p; let K; let g; const rows = () => l.reduce((n, e) => n + Math.ceil(e.quiet / K) + Math.ceil(e.on / K), 0);
  for (let q = Math.round(14 * d); q >= 3 * d; q -= 1) { p = q / d; g = soc4Gutter(p); K = Math.floor((BW + g) / p); if (rows() * p <= o.tall) break; } const s = one ? 0 : (W - (K * p - g)) / (l.length - 1); const sq = { quiet: [], on: [] }; const items = []; const labels = []; let y = 0; let left = false;
  l.forEach((e, i) => { const x = soc4Dpr(i * s); let said = false; if (x > W - x - (K * p - g)) left = true;
    ['quiet', 'on'].forEach((t) => {
      if (t === 'on' && e.me) { items.push({ k: 'me', me: true, x, y, w: M, fx: 0, say: 'You, ' + soc4Say(gid, b.mine.result) }); labels.push({ k: 'me', x: x + M + 14, y, w: W - x - M - 14, h: M, body: <><Soc4Name p={{ me: true }} size={18} /><span><Soc4Says t={soc4Say(gid, b.mine.result)} /></span></> }); y += M + 6; }
      if (!e[t]) return; const n = Math.ceil(e[t] / K); for (let j = 0; j < e[t]; j += 1) sq[t].push([soc4Dpr(x + (j % K) * p), soc4Dpr(y + Math.floor(j / K) * p), p - g]);
      let deep = n * p - g; if (!one && !said) { said = true; const lines = soc4Lines(e.say.split(' '), soc4Text(14), words - 12); labels.push({ k: 'b' + i, ...(left ? { r: W - x + 12 } : { x: soc4Dpr(x + Math.min(K, e[t]) * p - g + 12) }), y: y - 3, w: words - 6, cls: 'is-score' + (left ? ' is-left' : ''), body: <span>{e.say}</span> }); deep = Math.max(deep, lines * 18 - 2); } y = soc4Dpr(y + deep + 6); }); });
  if (b.hidden && !b.locked) { items.push({ k: 'me', me: true, empty: true, open: o.open, x: 0, y: y + 6, w: M }); labels.push({ k: 'me', x: M + 14, y: y + 6, h: M, body: <Soc4Name p={{ me: true }} size={18} /> }); y += M + 12; }
  return { h: y - 6, items, labels, under: soc4Under2(sq, W, y) };
};

// ---- Delve: nobody is ranked, so there is no stair. One wall from its cover with the three ways a delve ends standing on the one floor, open and lit, shut, and stairs going down, and
// everyone outside the door their own delve ended at. ----
const SOC4_ENDS = [['won', 'Rescued'], ['ritual', 'Too late'], ['fell', 'Fell']];
const soc4Arch = (x, y, w, h) => `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`;
const soc4Door = (way, mid, floor, h) => {
  const w = Math.round(h * .62); const x = Math.round(mid - w / 2); const y = floor - h; const t = Math.round(w * .18); const iw = w - 2 * t; const ih = h - t; const bar = Math.max(3, Math.round(w * .1)); const st = Math.max(2, Math.round(h * .07));
  return <g key={way} className={'soc4-door is-' + way}><path className="is-arch" d={soc4Arch(x, y, w, h)} />{way === 'won' && <><path className="is-in" d={soc4Arch(x + t, y + t, iw, ih)} />{[x - bar * 3, x + w + bar * 2].map((bx) => <React.Fragment key={bx}><path className="is-torch" d={soc4Re(bx, floor - h * .56, bar, h * .3)} /><path className="is-fire" d={soc4Ci(bx + bar / 2, floor - h * .56 - bar * .9, bar * 1.15)} /></React.Fragment>)}</>}
    {way === 'ritual' && <path className="is-in" d={soc4Re(mid - 1, y, 2, h) + soc4Re(mid - t * .7 - 2, floor - h * .42, 4) + soc4Re(mid + t * .7 - 2, floor - h * .42, 4)} />}
    {way === 'fell' && <><path className="is-in" d={soc4Arch(x + t, y + t, iw, ih)} /><path className="is-step" d={[0, 1, 2].map((i) => soc4Re(x + t + i * iw * .1, floor - h * .42 + i * st * 2, iw * (1 - i * .2), st)).join('')} /></>}</g>;
};
// The largest square that lets everyone stand under their own door in its height.
const soc4Pitch = (widths, tall, want) => { const d = window.devicePixelRatio || 1; for (let q = Math.round(16 * d); ; q -= 1) { const p = q / d; const g = soc4Gutter(p); const { M, cells } = want(p); const Ks = widths.map((w) => Math.floor((w + g + .01) / p)); if (q <= 3 * d || Math.max(...cells.map((c, i) => Math.ceil(c / Ks[i]) * p)) <= tall) return { p, g, M, Ks }; } };
const soc4Scene = (soc, m, W, a, { card, wide, wall }) => {
  const { b } = m; const field = b.total > 60; const G = SOC4_GAP; const bins = soc.spread('delve', m.back); const half = (W - G) / 2; const split = !wide && !card; const items = []; const labels = []; const walls = []; const doors = []; const lit = []; const dim = [];
  const deep = wall || (card ? 92 : 264); const third = Math.round((W - 2 * G) * .27);
  const at = split ? [[0, W, 168], [0, half, 112], [half + G, half, 112]] : [[0, W - 2 * (third + G), deep], [W - 2 * third - G, third, deep], [W - third, third, deep]];
  const ends = SOC4_ENDS.map(([bin, name], i) => { const people = b.rows.filter((r) => r.result.mark === name).map((r) => ({ k: soc4Key(r), name: r.name, me: r.me, say: (r.me ? 'You' : r.name) + ', ' + name })).sort((p, q) => (q.me || 0) - (p.me || 0)); const count = m.who === 'all' ? (bins.find((q) => q.bin === bin) || { count: 0 }).count : people.length;
    return { bin, name, count, mine: b.mine && b.mine.result.mark === name, x: at[i][0], w: at[i][1], wall: at[i][2], all: field ? [] : [...people, ...Array.from({ length: count - people.length }, (_, j) => ({ k: bin + j, plain: true, more: j ? '' : people.length ? soc4S(count - people.length, 'other') : count + (count === 1 ? ' person' : ' people'), say: '1 person, ' + name }))] }; });
  // One size of mark at every door. With names, no cell is narrower than a name; without, the largest that keeps each door's people in two rows.
  let c = 0; let f = null; const per = (e) => Math.max(1, Math.floor((e.w + G + .5) / c)); const cells = (e, M) => e.count - (e.mine ? 1 : 0) + (e.mine ? M * M : 0);
  if (field) { f = soc4Pitch(ends.map((e) => e.w), card ? 60 : wall ? 96 : wide ? 190 : 104, (p) => { const M = Math.max(3, Math.round((card || wall ? 40 : wide ? 88 : 64) / p)); return { M, cells: ends.map((e) => cells(e, M)) }; }); }
  else if (card) { for (c = 60; c > 16; c -= 1) if (ends.every((e) => Math.ceil(e.count / per(e)) <= (c > 40 ? 1 : 2))) break; }
  else if (wide) c = Math.max(100, Math.min(132, ...ends.filter((e) => e.count).map((e) => (e.w + G) / e.count))); else c = (W + G) / Math.floor((W + G) / 84);
  const row = (e) => (field ? 0 : c + (card ? 0 : 8 + 18 * Math.max(1, ...e.all.filter((q) => q.name).map((q) => soc4NameLines(q, 14, c - G))) + 8)); let y = 0; let h = 0;
  ends.forEach((e, i) => {
    const floor = y + e.wall; const big = e.bin === 'won'; walls.push(split || !i ? [e.x, y, split ? e.w : W, e.wall] : [0, 0, 0, 0]); const door = Math.round(e.wall * (big ? .84 : split ? .74 : .56)); doors.push(soc4Door(e.bin, e.x + e.w / 2, floor, door)); let foot = floor;
    if (field) { const { p, g, M } = f; const k = f.Ks[i]; const n = e.count - (e.mine ? 1 : 0); let j = 0; for (let q = 0; j < n; q += 1) { const r = Math.floor(q / k); const s = q % k; if (e.mine && r < M && s < M) continue; (big ? lit : dim).push([soc4Dpr(e.x + s * p), soc4Dpr(floor + G + r * p), soc4Dpr(p - g)]); j += 1; }
      if (e.mine) items.push({ k: 'me', name: soc.me.name, me: true, x: e.x, y: floor + G, w: M * p - g, say: 'You, ' + e.name }); foot += G + Math.max(e.mine ? M : 0, Math.ceil(cells(e, M) / k)) * p; }
    else if (!card && !big) {
      // Too late and Fell are said quietly: marks half the size, on a phone one under the other with the names at their side.
      if (split) { foot += 8; e.all.forEach((q) => { const t = q.me ? 72 : 44; items.push({ ...q, x: e.x, y: foot, w: t, fx: Math.round(e.x + e.w / 2 - t / 2) }); if (q.name || q.more) labels.push({ k: q.k, to: q.name && q.k, x: e.x + t + 10, y: foot, w: e.w - t - 10, h: t, body: q.name ? <Soc4Name p={q} size={14} /> : <span>{q.more}</span> }); foot += t + G; }); }
      else { const k = per(e); let top = floor + G; for (let j = 0; j < e.all.length; j += k) { const line = e.all.slice(j, j + k); const t = line.some((q) => q.me) ? Math.floor(c - G) : 56; line.forEach((q, i2) => { const z = q.me ? t : 56; const x = Math.round(e.x + i2 * c); items.push({ ...q, x, y: top, w: z, fx: Math.round(e.x + e.w / 2 - z / 2) }); if (q.name || q.more) labels.push({ k: q.k, to: q.name && q.k, x, y: top + z + 4, w: c - G, cls: 'is-under is-small', body: q.name ? <Soc4Name p={q} size={14} /> : <span>{q.more}</span> }); }); top += t + 12 + 18 * Math.max(1, ...line.map((q) => soc4NameLines(q, 14, c - G))); } foot = Math.max(foot, top); } }
    else { const k = per(e); e.all.forEach((q, j) => { const x = Math.round(e.x + (j % k) * c); const top = floor + G + Math.floor(j / k) * row(e); items.push({ ...q, x, y: top, w: Math.floor(c - G), fx: Math.round(e.x + e.w / 2 - c / 2) });
      if (!card && (q.name || q.more)) labels.push({ k: q.k, to: q.name && q.k, x, y: top + c, w: c - G, cls: 'is-under is-small', body: q.name ? <Soc4Name p={q} size={14} /> : <span>{q.more}</span> }); }); foot += e.count ? G + Math.ceil(e.count / k) * row(e) : 0; }
    // The door your headline already names says nothing more.
    if (!card && (field || e.name !== a.big)) labels.push({ k: e.bin, x: split ? e.x + 12 : e.x, y: split ? y + 10 : floor - door - 32, w: split ? undefined : e.w, read: true, cls: 'is-wall' + (split ? '' : ' is-mid'), body: <><b>{e.name}</b>{field && <span>{spN(e.count)}</span>}</> });
    if (split && !i) { y = foot + 12; h = foot; } else h = Math.max(h, foot);
  });
  return { h, items, labels, under: <><svg className="soc4-field" width={W} height={h} aria-hidden="true"><path className="is-wall" d={walls.map(([x, t, w, d]) => soc4Re(x, t, w, d)).join('')} />{doors}<path className="is-dim" d={soc4Squares(dim)} /><path className="is-on" d={soc4Squares(lit)} /></svg></> };
};

// ---- The stage: draws a layout, slides marks to where a new one puts them, and on arrival brings everyone from one level to their own step --------------------------------
const soc4Still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// The cards that have arrived already: coming back to one finds it as it was left.
const SOC4_CAME = new Set();
// once: the card's name in that list. open: the whole picture is one thing to press, so its marks are not.
const Soc4Stage = ({ lay, id, room, once, open, children, after }) => {
  // Marks glide when the board changes, never when the page is only resized.
  const was = React.useRef(room); const still = was.current !== room; React.useEffect(() => { was.current = room; });
  const el = React.useRef(null); const came = React.useRef(false); const ready = !!lay; const wait = React.useRef(null);
  // Another board while it still waits: it has nothing left to arrive from, and stands where it should.
  React.useLayoutEffect(() => { if (wait.current) { wait.current(); wait.current = null; } }, [id, room]);
  React.useLayoutEffect(() => {
    if (!ready || came.current || !el.current) return undefined; came.current = true; if (soc4Still() || SOC4_CAME.has(once) || !(lay.level || lay.items.some((i) => i.fx !== undefined || i.fy !== undefined))) return undefined;
    const box = el.current; const moves = [...box.querySelectorAll('.soc4-t')].map((e) => { const x = +e.dataset.x; const y = +e.dataset.y; const from = e.dataset.fx ? [+e.dataset.fx, y] : e.dataset.fy ? [x, +e.dataset.fy] : !lay.level ? [x, y] : lay.level.y === undefined ? [lay.level.x, y] : [x, lay.level.y];
      return e.animate([{ transform: `translate(${from[0]}px,${from[1]}px)`, offset: 0 }], { duration: 760, delay: 80, easing: 'cubic-bezier(.3,.9,.25,1)', fill: 'backwards' }); });
    box.querySelectorAll('.soc4-l:not(.is-wall)').forEach((e) => moves.push(e.animate([{ opacity: 0, offset: 0 }], { duration: 240, delay: 600, fill: 'backwards' })));
    // In view as the page opens, it moves at once. Below the fold it waits on its one level and moves as soon as its edge is scrolled into view, so nobody is ever left looking at people
    // who did not tie standing level.
    const top = () => box.getBoundingClientRect().top; const go = () => { if (once) SOC4_CAME.add(once); moves.forEach((x) => x.play()); }; if (top() < window.innerHeight) { go(); return undefined; }
    const on = () => { if (top() < window.innerHeight - 8) { off(); wait.current = null; go(); } }; const off = () => window.removeEventListener('scroll', on, true);
    moves.forEach((x) => x.pause()); wait.current = () => { off(); moves.forEach((x) => x.cancel()); }; window.addEventListener('scroll', on, { capture: true, passive: true }); return off;
  }, [ready]);
  // A press on somebody's name is a press on their mark, which is also where the focus comes back to.
  const press = (e) => { if (open) { open(); return; } const at = e.target.closest('[data-to]'); const to = at && el.current.querySelector(`button[data-k="${CSS.escape(at.dataset.to)}"]`); if (to) { to.focus({ preventScroll: true }); to.click(); } };
  return <div ref={el} className={'soc4-stage' + (still ? ' is-still' : '') + (open ? ' is-open' : '')} style={lay ? { height: lay.h } : room ? { display: 'none' } : { height: 320 }} onClick={press}>
    {children}{lay && <>{lay.under}
      {lay.items.map((i) => { const Tag = !open && (i.open || (!i.me && i.name)) ? 'button' : 'div'; const at = { width: i.w, height: i.w, transform: `translate(${i.x}px,${i.y}px)` };
        return <Tag key={i.k} className={'soc4-t' + (i.plain ? ' is-plain' : '') + (i.empty ? ' is-empty' : '')} data-k={i.k} data-x={i.x} data-y={i.y} data-fx={i.fx} data-fy={i.fy} style={at} {...(Tag === 'button' ? { type: 'button', 'aria-label': i.empty ? 'Your place: finish to see results' : i.say, onClick: (e) => { e.stopPropagation(); if (i.open) i.open(); else soc4Person(i.name); } } : i.say && !open ? { role: 'img', 'aria-label': i.say } : { 'aria-hidden': true })}>{!i.plain && !i.empty && <Soc4Mark name={i.name} me={i.me} />}</Tag>; })}
      {lay.labels.map((l) => <div key={id + l.k} aria-hidden={l.read ? undefined : true} data-to={l.to || undefined} className={'soc4-l ' + (l.cls || '')} style={{ left: l.x, right: l.r, top: l.y, width: l.w, height: l.h }}>{l.body}</div>)}</>}{after}
  </div>;
};

// ---- One person's panel: the shared one, with their mark at its head and what they and you did on the board it was opened from ----
let SOC4_ON = null;
const soc4Person = (name, group) => spOpen.person(name, group ? { group } : undefined);
// The panel is the shared part's own, so the mark is put into it from here: it is found as it opens, by its heading.
const Soc4Face = () => {
  const soc = useSoc(); const [name, set] = React.useState(null); const [hosts] = React.useState(() => ['soc4-face', 'soc4-facesay'].map((c) => { const e = document.createElement('div'); e.className = c; return e; }));
  React.useEffect(() => {
    const look = () => { const body = [...document.querySelectorAll('.sp-pbody')].pop(); const head = body && body.previousElementSibling; const h3 = head && head.querySelector('h3'); const n = h3 ? h3.textContent : null;
      if (h3 && hosts[0].nextSibling !== head.querySelector('.sp-pheadtx')) { head.querySelector('.sp-pheadtx').before(hosts[0]); h3.after(hosts[1]); } set(n); };
    const seen = new MutationObserver(look); seen.observe(document.body, { childList: true, subtree: true }); look(); return () => { seen.disconnect(); hosts.forEach((e) => e.remove()); };
  }, []);
  if (!name) return null; const at = SOC4_ON; const b = at && soc.board(at.gid, at.who, at.back); const r = b && !b.hidden && b.rows.find((x) => x.name === name); const mine = b && (b.mine || b.late); const said = (x) => (b.ranked ? soc4Say(at.gid, x) : x.mark);
  const day = b && (at.gid === 'delve' ? 'this week' : b.edition.back < 2 ? b.edition.day.toLowerCase() : b.edition.short);
  return <>{createPortal(<Soc4Mark name={name} />, hosts[0])}{createPortal(r && r.result ? <p><b>{said(r.result)}</b> on {GS_GAMES[at.gid].name + ' ' + day}{mine && <><br />You: {said(mine.result)}</>}</p> : null, hosts[1])}</>;
};

// ---- The board, as every page holds it -----------------------------------------------------
// Whose board: every set of people by name where they fit on a line, else Friends, the group you are looking at, and Everyone, with the groups behind the middle one.
const soc4SetsWide = (soc, sets) => sets.reduce((a, w) => a + soc4Wide(spSetName(soc, w), soc4Text(16, 600)), 0);
const Soc4Sets = ({ gid, who, back, set, room }) => {
  const soc = useSoc(); const sets = soc1Sets(soc); if (sets.length < 2) return null;
  const wide = soc4SetsWide(soc, sets); const fits = wide + (sets.length - 1) * 14 <= room; const gap = Math.min(28, fits ? (room - wide) / (sets.length - 1) : 24);
  const one = (w) => <button key={w} type="button" className="soc4-set" aria-current={w === who || undefined} onClick={() => set(w)}><span>{spSetName(soc, w)}</span></button>;
  const group = who !== 'friends' && who !== 'all';
  return <div className="soc4-sets" role="group" aria-label="Leaderboards" style={{ columnGap: gap }}>{fits ? sets.map(one) : <>{sets.includes('friends') && one('friends')}
    <button type="button" className="soc4-set is-pick" aria-current={group || undefined} onClick={() => spOpen.who({ gid, back, who, onPick: set })}><span>{group ? spSetName(soc, who) : 'Groups'}</span><DS.Icon name="down" size={20} /></button>{one('all')}</>}</div>;
};
// Which one of the game's this is, and the way to the ones either side of it. The arrows stay where they are, so a run of days is one place to press.
const soc4DaySay = (e, lead) => [lead, e.back < 2 ? (lead ? e.day.toLowerCase() : e.day) : e.short].filter(Boolean).join(', ');
const Soc4Day = ({ gid, back, lead, onChange }) => {
  const soc = useSoc(); const l = soc.editions(gid); const e = l[back]; if (l.length < 2) return <span className="soc4-daynow">{e.label}</span>;
  const arrow = (to, label) => <button type="button" className={'gs-iconbtn' + (label === 'Earlier' ? ' is-back' : '')} aria-label={l[to] ? label + ', ' + l[to].day : label} aria-disabled={l[to] ? undefined : true} onClick={() => l[to] && onChange(to)}><DS.Icon name="next" /></button>;
  return <div className="soc4-daynow" role="group" aria-label="Edition"><span aria-live="polite">{soc4DaySay(e, lead)}</span>{arrow(back + 1, 'Earlier')}{arrow(back - 1, 'Later')}</div>;
};
// The answer. under: what it is out of goes on a line of its own, where beside it would make it small. lead: your mark, where you are not on the stair, so the page opens with you all the
// same: a play that did not make it, one finished after its day, or a place among strangers that is not said.
const Soc4Answer = ({ a, Tag, size, under, style, lead, own }) => { const words = <><Tag className="soc4-big" style={{ fontSize: size }}><span className="gs-vh">{lead}</span>{a.big}</Tag>{own && own.say ? <span className="soc4-own">{!own.alone && <b>You </b>}<Soc4Says t={own.say} /></span> : a.of && <span>{a.of}</span>}</>;
  return <div className={'soc4-ans is-a-' + a.kind + (own ? ' is-own' : under ? ' is-under' : '')} style={style}>{own ? <><i style={{ width: own.size, height: own.size }}><Soc4Mark me /></i><div>{words}</div></> : words}</div>; };
const soc4Head = (a, W, cap, own) => { const c = a.kind === 'big' ? cap : Math.min(cap, W > 600 ? 72 : 44); if (own) return { size: soc4Fit(a.big, W - own.size - (W > 600 ? 24 : 16), c), own }; const by = soc4Fit(a.big, W - soc4OfW(a), c); const under = by < c * .72; return { size: under ? soc4Fit(a.big, W, c) : by, under }; };
const soc4Own = (m, a, size) => { const { b, gid } = m; if (b.hidden || b.locked || gid === 'delve') return null; if (b.late) return { size, say: soc4Say(gid, b.late.result) + ', finished late' }; if (!b.mine) return null; if (!b.mine.result.ok) return { size, say: a.kind === 'soft' ? '' : SOC4_MISSED[gid] || 'Not solved' }; return soc4IsField(m) && a.kind !== 'big' ? { size, say: soc4Say(gid, b.mine.result) } : null; };

// Whoever is off the stair, in one line on its foot: who did not make it, then who is still to play. Three of a kind stand one by one (six on a wide page); more are one thing to press.
const soc4Off = (soc, m, { field, most }) => {
  const { b, gid, who } = m; const out = []; if (b.locked || b.hidden) return out;
  const put = (names, more, say, off) => { if (names.length + more > most) { out.push({ k: say, many: names, more, say, off }); return; } names.forEach((n) => out.push({ k: n, name: n, say, off })); for (let i = 0; i < more; i += 1) out.push({ k: say + i, plain: true, say }); };
  if (!field) put(m.off.filter((p) => !p.me).map((p) => p.name), m.offMore, SOC4_MISSED[gid] || 'Not solved');
  if (who !== 'all' && soc1Left(b)) put(b.unplayed, 0, 'Still to play', true);
  return out;
};
// cell: a column's width. mark: a mark's.
const Soc4Off = ({ W, cells, cell, mark, style }) => { const one = cells.filter((c) => !c.many);
  return <div className="soc4-off" style={style}>
    {one.length > 0 && <div className="soc4-offs" style={{ gridTemplateColumns: `repeat(auto-fill, ${Math.floor(cell) - SOC4_GAP}px)`, width: Math.min(W || 9999, one.length * Math.floor(cell)) }}>{one.map((c) => { const Tag = c.name ? 'button' : 'div';
      return <Tag key={c.k} className="soc4-one" {...(c.name ? { type: 'button', onClick: () => soc4Person(c.name) } : {})}><i className={c.plain ? 'is-plain' : undefined} style={{ width: mark, height: mark }}>{!c.plain && <Soc4Mark name={c.name} off={c.off} />}</i>
        <span className="soc4-words"><Soc4Name p={c} size={14} /><span>{c.say}</span></span></Tag>; })}</div>}
    {cells.filter((c) => c.many).map((c) => <button key={c.k} type="button" className="soc4-many" onClick={() => spOpen.people({ title: c.say, names: c.many, more: c.more })}><span className="soc4-minis">{c.many.map((n) => <i key={n}><Soc4Mark name={n} off={c.off} /></i>)}{Array.from({ length: c.more }, (_, i) => <i key={i} className="is-plain" />)}</span><span>{spN(c.many.length + c.more) + ' ' + c.say.toLowerCase()}</span></button>)}
  </div>; };
// Where they stand on a wide page: in the air under the first steps, or right of a short line, and only below the board where neither has room.
const soc4Under = (lay, cells, W, { cell, tall }) => {
  if (!lay || !lay.feet || !cells.length || cells.some((c) => c.many)) return null; const w = cells.length * cell; const end = Math.max(...lay.feet.map((f) => f.x + f.w)); if (w > W) return null;
  if (W - end >= w + 24) return { left: end + SOC4_GAP, bottom: 0, width: W - end, h: Math.max(lay.h, tall) };
  const top = Math.max(...lay.feet.filter((f) => f.x < w).map((f) => f.y)) + 32; const h = Math.max(lay.h, top + tall); return { left: 0, bottom: 0, width: w, h };
};
const SOC4_TONE = { word: 'is-forest is-green', where: 'is-forest is-amber', mystery: 'is-wine', chain: 'is-wine is-amber', delve: 'is-wine is-amber', salvage: 'is-indigo', common: 'is-indigo is-amber' };
const soc4IsField = (m) => m.who === 'all' && m.b.total > 60 && (m.b.ranked || m.b.hidden);
const Soc4Board = ({ gid, who, back, W, play }) => {
  const soc = useSoc(); const m = soc4Model(soc, gid, who, back); const a = soc4Answer(soc, m); const { b } = m; const wide = W >= 680; const field = soc4IsField(m); const crowd = m.count > 10 || (wide && m.people.some((p) => soc4Longest(p, 14) > (W + SOC4_GAP) / m.count - SOC4_GAP)); const e = b.edition; let own = soc4Own(m, a, wide ? 144 : 80); let cells = soc4Off(soc, m, { field, most: wide ? 6 : 3 });
  // Nobody else yet, on a wide page: the answer stands at the foot of your own mark, drawn large.
  const alone = wide && !own && m.count === 1 && m.mine && !b.hidden && gid !== 'delve'; if (alone) own = { size: cells.length ? 240 : 360, say: [a.of, m.mine.say].filter(Boolean).join(', '), alone };
  const o = { most: 285, step: .74, deep: 640, cap: Math.min(140, Math.round(W * .13)), gap: 36, headed: true, named: true, solo: !cells.length };
  let lay = null; if (W && b.total && !alone) lay = field ? (wide ? soc4Field(soc, m, W, a, { ...o, tall: 216, mark: 216, drop: b.hidden ? 0 : 250, open: play }) : soc4FieldDown(soc, m, W, a, { tall: b.hidden ? 260 : 330, mark: 72, open: play })) : b.hidden ? soc4Start(m, W, { most: wide ? 240 : 96, named: wide, open: play }) : gid === 'delve' ? soc4Scene(soc, m, W, a, { wide })
    : !m.people.length ? null : crowd ? (wide && soc4Steps(m, W, a, { ...o, deep: 780, gap: 30 })) || (m.up.length > m.count * .6 && !wide ? soc4Down : soc4Crowd)(m, W, a, o) : (wide ? soc4Across : soc4Down)(m, W, a, o);
  const inside = lay && lay.head; const h = soc4Head(a, W || 358, wide ? 140 : 76, own);
  const seat = Math.max(120, lay && lay.pitch ? Math.min(lay.pitch, 165) : 132); const seats = wide ? Math.min(6, Math.floor((W + SOC4_GAP) / seat + .1)) : 4; let most = wide ? 6 : 3;
  while (most > 1 && cells.filter((c) => !c.many).length > seats) { most -= 1; cells = soc4Off(soc, m, { field, most }); } const mark = wide ? (lay && lay.pitch ? Math.max(48, Math.min(80, Math.round(lay.pitch / 2))) : 56) : 48;
  const cell = wide ? seat : (W + SOC4_GAP) / (cells.length > 3 ? 4 : 3); const under = soc4Under(lay, cells, W, { cell, tall: mark + 72 });
  const off = <Soc4Off W={W} cells={cells} cell={cell} mark={mark} style={under ? { position: 'absolute', left: under.left, bottom: under.bottom, width: under.width } : undefined} />;
  const lead = (gid === 'delve' ? e.label : GS_GAMES[gid].name + ' No. ' + e.no) + ', ' + spSetName(soc, who) + ': ';
  // Before you play, on a phone, the marks are named in a sentence.
  const names = b.hidden && !b.locked && !wide && !field && b.total ? b.rows.map((r) => r.name) : [];
  return <div className={'soc4-board ' + SOC4_TONE[gid] + (wide ? ' is-wide' : '')}>
    {!inside && <Soc4Answer a={a} Tag="h1" lead={lead} {...h} />}
    <Soc4Stage lay={lay && under ? { ...lay, h: under.h } : lay} id={who + back} room={W} after={under && off}>{inside && <Soc4Answer a={a} Tag="h1" lead={lead} size={inside.size} style={{ position: 'absolute', left: inside.x, top: inside.y }} />}</Soc4Stage>
    {field && !b.hidden && <ul className="gs-vh">{soc.spread(gid, back).map((x) => <li key={x.bin}>{soc4BinSay(gid, x) + ': ' + (x.count === 1 ? '1 person' : spN(x.count) + ' people')}</li>)}</ul>}
    {names.length > 0 && <p className="soc4-beat"><Soc4Names l={names} more={b.total - names.length} most={5} />{b.total > 1 ? ' have ' : ' has '}{b.ranked ? 'played' : 'finished'}</p>}
    {!under && cells.length > 0 && off}
  </div>;
};
// ---- The card, on a finished play and on a game's Library page: the board in small, its picture one thing to press -----------------------
// The set you last opened, on whichever game, here or on a board's own page.
let SOC4_PICK;
const Soc4Names = ({ l, more = 0, most = 3 }) => { const cut = l.length + more > most + 1; const shown = cut ? l.slice(0, most) : l; const rest = l.length - shown.length + more;
  return <>{soc4And([...shown.map((n) => <button key={n} type="button" className="soc4-in" onClick={() => soc4Person(n)}>{n}</button>), ...(rest ? [<button key="+" type="button" className="soc4-in is-more" onClick={() => spOpen.people({ title: 'Everyone else', names: l.slice(shown.length), more })}>{spN(rest) + ' more'}</button>] : [])]).map((x, i) => <React.Fragment key={i}>{x}</React.Fragment>)}</>; };
// Who beat you, in a sentence, since the card's marks go unnamed; and under it whoever the picture leaves out.
const Soc4Beat = ({ m }) => {
  const { b, gid, who } = m; const i = m.up.indexOf(m.mine); const first = m.up[0]; if (b.hidden || !b.total) return null;
  if (gid === 'delve') { const l = b.mine && who !== 'all' ? b.rows.filter((r) => !r.me && r.result.mark === b.mine.result.mark).map((r) => r.name) : []; return l.length ? <p className="soc4-beat">With <Soc4Names l={l} /></p> : null; }
  if (soc4IsField(m)) return null; const off = m.off.filter((p) => !p.me).map((p) => p.name); const n = off.length + m.offMore; const miss = SOC4_MISS[gid] || 'did not solve it';
  const last = n > 0 && <p className="soc4-beat is-last">{n < 3 && !m.offMore ? <><Soc4Names l={off} /> {miss}</> : spN(n) + ' ' + miss}</p>; let line = null;
  if (i < 0) line = first && first.people.length ? <><Soc4Names l={first.people.map((p) => p.name)} more={first.more} most={2} /> came first</> : null;
  else {
    const before = m.up.slice(0, i); const ahead = before.flatMap((g) => g.people.map((p) => p.name)); const more = before.reduce((x, g) => x + g.more, 0); const with_ = m.mine.people.filter((p) => !p.me).map((p) => p.name); const next = m.up[i + 1]; const many = ahead.length + more > 3;
    const level = with_.length || m.mine.more ? (with_.length + m.mine.more > 2 ? spN(with_.length + m.mine.more) + ' others' : <Soc4Names l={with_} more={m.mine.more} />) : null;
    line = ahead.length || more ? <>Behind <Soc4Names l={ahead} more={more} most={many ? 2 : 3} />{level && <>, level with {level}</>}</> : level ? <>Level with {level}</> : next && next.people.length ? <>Next, <Soc4Names l={next.people.map((p) => p.name)} more={next.more} most={2} />, {next.say}</> : null;
  }
  return <>{line && <p className="soc4-beat">{line}</p>}{last}</>;
};
const Soc4Card = ({ gid, back = 0, sid }) => {
  const gs = useGs(); const soc = useSoc(); const [el, W] = useSoc4Width('card'); const [pick, setPick] = React.useState(SOC4_PICK); const sets = soc1Sets(soc); const wide = W >= 680;
  // It opens on your friends, or on the first set where somebody else has finished too: a board of one says nothing yet.
  const start = sets.find((w) => soc.board(gid, w, back).total > 1) || sets[0]; const who = sets.includes(pick) ? pick : start; const m = soc4Model(soc, gid, who, back); const { b } = m; const a = soc4Answer(soc, m); SOC4_ON = { gid, who, back };
  const e = b.edition; const from = sid ? (gid === 'delve' ? e.label : 'No. ' + e.no) : undefined; const field = soc4IsField(m); const open = !b.hidden && (b.total > 1 || soc1Left(b)); const go = () => gs.go('board', { gid, who, back, from });
  const o = wide ? { most: 161, step: .42, deep: 436, cap: 96, gap: 24, headed: true, named: true } : { most: 88, step: .6, deep: 176, cap: 60, gap: 12, headed: true }; let lay = null;
  if (W && b.total) lay = field ? soc4Field(soc, m, W, a, wide ? { tall: 132, mark: 132, drop: b.hidden ? 0 : 120, headed: true, cap: 96, gap: 24 } : { tall: 128, mark: 56, drop: b.hidden ? 0 : 48 }) : b.hidden ? soc4Start(m, W, { most: wide ? 132 : 72, named: wide }) : gid === 'delve' ? soc4Scene(soc, m, W, a, wide ? { wide, wall: 168 } : { card: true })
    : !m.people.length ? null : m.count > 10 ? soc4Strip(m, W, { most: wide ? 72 : 40, drop: wide ? 90 : 44 }) : m.count < 2 ? { h: 88, items: m.people.map((p) => ({ ...p, x: 0, y: 0, w: 88 })), labels: [] } : soc4Across(m, W, a, o);
  const inside = lay && lay.head; const own = soc4Own(m, a, wide ? 120 : 72);
  // Before today's is finished, the day before's result is the one you have.
  const prior = soc.editions(gid)[1] && soc.board(gid, who, 1); const was = b.hidden && !b.locked && back === 0 && prior && !prior.hidden && prior.total > 1 ? spStanding(soc, gid, who, 1) : null; const lead = spSetName(soc, who) + ': ';
  // Another set can make a shorter card. At the foot of a page that would pull the names out from under the finger that pressed one, so there the card keeps its height.
  const held = React.useRef(null); React.useLayoutEffect(() => { const h = held.current; held.current = null; if (!h || !el.current) return; const box = el.current; const top = box.getBoundingClientRect().top; if (Math.abs(top - h.top) > 1) { box.style.minHeight = h.h + 'px'; (document.querySelector('.kit-phone-screen') || document.scrollingElement).scrollTop += box.getBoundingClientRect().top - h.top; } }, [who]);
  const set = (w) => { const box = el.current; held.current = { top: box.getBoundingClientRect().top, h: box.offsetHeight }; SOC4_PICK = w; setPick(w); };
  return <section ref={el} className={'soc4-card ' + SOC4_TONE[gid] + (wide ? ' is-wide' : '')} aria-label={b.ranked ? 'Leaderboard' : 'How others fared'}>
    <Soc4Sets gid={gid} who={who} back={back} set={set} room={W} />
    {!inside && <Soc4Answer a={a} Tag="h2" lead={lead} {...soc4Head(a, W || 358, wide ? 88 : 60, own)} />}
    {lay && <Soc4Stage lay={lay} id={who + back} room={W} once={(sid || 'page') + gid + back} open={open ? go : undefined}>{inside && <Soc4Answer a={a} Tag="h2" lead={lead} size={inside.size} style={{ position: 'absolute', left: inside.x, top: inside.y }} />}</Soc4Stage>}
    <div className="soc4-says"><div><Soc4Beat m={m} /></div>
    <div className="soc4-foot">{b.locked ? sid && <SpPassLine gid={gid} /> : b.hidden ? <p className="gs-muted"><Soc1Finish gid={gid} e={e} /></p> : open && <DS.TextLink onClick={go}>{b.ranked ? 'Full leaderboard' : 'Full results'}</DS.TextLink>}
      {was && <DS.TextLink onClick={() => gs.go('board', { gid, who, back: 1 })}>{was + ' yesterday'}</DS.TextLink>}
      {!b.locked && !was && soc.friends.length > 0 && <DS.TextLink onClick={() => spOpen.invite(sid ? { sid } : {})}>Invite a friend</DS.TextLink>}</div></div>
    {!b.locked && !soc.friends.length && <Soc1Invite sid={sid} />}<Soc4Face />
  </section>;
};

// ---- The last seven days: every day a small board of its own, the same stair as above it, with a square for everybody else and your mark where you came. Read across, you climb or fall. The
// day you are looking at is the one that is lit: quiet for whoever came before you, lit for whoever came after. ----
const Soc4Week = (p) => {
  const soc = useSoc(); if (p.gid === 'delve' || p.who === 'all') return null; const days = soc.editions(p.gid).map((e) => soc4Model(soc, p.gid, p.who, e.back)).reverse();
  return days[0].b.locked || !days.some(({ b }) => b.total > 1 && !b.hidden && b.mine) ? null : <Soc4Days {...p} days={days} />;
};
// One day in a width: everybody in line and stepping across on a phone, down on a wide page; three to a step where they are many.
const soc4Mini = (m, w, wide, crowd) => {
  const M = wide ? 40 : w < 40 ? 20 : 24; const sq = []; let me = null; const l = m.people; const n = l.length; const i = l.findIndex((p) => p.me); const put = (x, y, z, j) => sq.push([soc4Dpr(x), soc4Dpr(y), z, i >= 0 && j > i]); const r = m.range || 1;
  if (crowd) { const cols = wide ? soc4Blocks(m).reduce((c, q) => c + Math.ceil((q.groups.reduce((x, g) => x + g.people.length + g.more, 0) + (q.groups.includes(m.mine) ? 15 : 0)) / 4), 0) : 0; const u = wide ? Math.max(6, Math.min(11, Math.floor((w - 3 * soc4Blocks(m).length) / (cols + 1)))) : 6; const g = wide ? (u > 8 ? 3 : 2) : 1.5; const big = Math.round(M / u); const s = Math.min((w - 4 * u) / r, u); let x = 0; let y = 0; let j = 0; const R = wide ? 4 : 99;
    soc4Blocks(m).forEach((q) => { const list = q.groups.flatMap(soc4Each); const has = list.some((p) => p.me); const f = soc4Pack(list, wide ? Math.max(has ? big : 1, Math.ceil((list.length + (has ? big * big - 1 : 0)) / Math.max(R, big))) : has || list.length > 3 ? big : list.length, big); const x0 = wide ? x : q.lv * s; const y0 = wide ? q.lv * 7 : y; f.cells.forEach((p) => { const at = [x0 + p.c * u, y0 + p.r * u]; if (p.me) me = [...at, big * u - g]; else put(...at, u - g, j); j += 1; }); x = x0 + Math.max(...f.cells.map((p) => p.c + p.z)) * u + 3; y += f.rows * u + 2; }); }
  else if (wide) { const u = Math.min(16, (w - M - 4) / Math.max(1, n - 1)); const s = Math.min(16, 44 / r); let x = 0; l.forEach((p, j) => { const y = m.up[p.g].lv * s; if (p.me) { me = [x, y, M]; x += M + 3; } else { put(x, y, u - 3, j); x += u; } }); }
  else { const u = 8; const s = (w - M) / r; let y = 0; l.forEach((p, j) => { const x = m.up[p.g].lv * s; if (p.me) { me = [x, y, M]; y += M + 2; } else { put(x, y, u - 2, j); y += u; } }); }
  const h = Math.max(0, ...sq.map((q) => q[1] + q[2]), me ? me[1] + me[2] : 0); if (!me) me = [0, h ? h + 6 : 0, M]; return { sq, me: me.map(soc4Dpr), h: Math.max(h, me[1] + me[2]) };
};
const Soc4Days = ({ gid, back, days, pick, W }) => {
  const wide = W > 600; const day = W / 7; const w = Math.floor(day - (wide ? 16 : 6)); const crowd = days.some((m) => m.count > 10); const minis = days.map((m) => (m.b.hidden ? null : soc4Mini(m, w, day > 130, crowd))); const h = Math.max(...minis.map((x) => (x ? x.h : 0)));
  return <section className={'soc4-week ' + SOC4_TONE[gid]}><h2 className="mcp-t-card">Last seven days</h2>
    <div className="soc4-days">{days.map(({ b }, i) => { const e = b.edition; const on = e.back === back; const ok = b.mine && b.mine.result.ok; const x = minis[i]; const pathOf = (f) => soc4Squares(x.sq.filter(f));
      const said = b.hidden ? (e.back ? 'Not played' : 'Still to play') : !b.mine ? 'Finished late' : !ok ? SOC4_MISSED[gid] || 'Not solved' : b.total === 1 ? (e.back ? 'Only you' : 'First to finish') : (b.mine.tied ? 'Joint ' : '') + soc4Ord(b.mine.place);
      return <button key={e.back} type="button" className={'soc4-day' + (on ? ' is-on' : '')} aria-current={on ? 'date' : undefined} aria-label={e.day + ', ' + said} onClick={(y) => pick(e.back, y.currentTarget)}>
        <span className="soc4-climb" style={{ height: h, width: w }}>{x && <svg width={w} height={h} aria-hidden="true"><path className="is-quiet" d={pathOf((q) => !on || !q[3])} /><path className="is-on" d={pathOf((q) => on && q[3])} /></svg>}{x && <i style={{ left: x.me[0], top: x.me[1], width: x.me[2], height: x.me[2] }}><Soc4Mark me off={!on} /></i>}</span>
        <b>{e.short.slice(0, 3)}</b><span>{said === 'First to finish' ? 'First' : said === 'Finished late' ? 'Late' : W < 340 && said === 'Not played' ? '' : said}</span></button>; })}</div>
  </section>;
};

// ---- One edition's whole leaderboard -------------------------------------------------------------------
const Soc4BoardPage = ({ gid, who, back }) => {
  const gs = useGs(); const soc = useSoc(); const [el, W] = useSoc4Width('page'); const g = GS_GAMES[gid]; const { prev, from } = gs.route; const library = () => gs.go(g.route, { page: 'record' }); SOC4_ON = { gid, who, back };
  const came = prev && from && (prev.name === 'session' ? from : prev.name === 'group' && spSetName(soc, from)); const fromLib = prev && prev.name === g.route && prev.page === 'record';
  const to = (x) => gs.go('board', { gid, who, back, from, ...x, replace: true }); const b = soc.board(gid, who, back); const set = (w) => { SOC4_PICK = w; to({ who: w }); };
  // Where this edition is played: today's from the Library page, an earlier one from its own panel in the game's list.
  const play = () => { const x = back && edList(gs, gid).find((y) => y.n === b.edition.no); if (x) gs.go(g.route, { page: 'record', list: true, pgeOpen: x.key }); else library(); };
  // A new page opens at its top (main.jsx). Another day of the same board is not a new page, so what was pressed stays where it is.
  const stay = (n, at) => { const was = at.getBoundingClientRect().top; to({ back: n }); setTimeout(() => { const d = at.isConnected ? at.getBoundingClientRect().top - was : 0; (document.querySelector('.kit-phone-screen') || document.scrollingElement).scrollTop += d; }, 0); };
  // The page's top line: the way back, whose board, which day. The sets take a line of their own where they do not fit between the two.
  const label = came || g.name; const lead = came ? g.name : W && W < 330 ? '' : 'No. ' + b.edition.no; const w600 = soc4Text(16, 600); const dayW = Math.max(...soc.editions(gid).map((e) => soc4Wide(gid === 'delve' ? e.label : soc4DaySay(e, lead), w600))) + 84; const mid = W - soc4Wide(label, w600) - 28 - dayW - 96;
  const sets = soc1Sets(soc); const need = Math.min(soc4SetsWide(soc, sets) + (sets.length - 1) * 24, 250); const one = W >= 680 && mid >= need; const two = W > 0 && soc4Wide(label, w600) + 28 + 16 + dayW + 4 > W;
  return <main className="gs-wrap gs-main soc4-page"><div ref={el} className="soc4-frame">
    <div className={'soc4-bar' + (one ? '' : ' is-near') + (two ? ' is-two' : '')}><LbBack label={label} onClick={came || fromLib ? gs.back : library} />{one && <Soc4Sets gid={gid} who={who} back={back} set={set} room={mid} />}<Soc4Day gid={gid} back={back} lead={lead} onChange={(n) => to({ back: n })} /></div>
    {W > 0 && !one && <Soc4Sets gid={gid} who={who} back={back} set={set} room={W} />}
    <Soc4Board gid={gid} who={who} back={back} W={W} play={play} />
    <div className="soc4-notes">{b.locked && <SpPassLine gid={gid} />}{b.hidden && !b.locked && <p><Soc1Finish gid={gid} e={b.edition} go={play} /></p>}{who === 'all' && <SpSeen gid={gid} back={back} />}</div>
    {!soc.friends.length && <Soc1Invite />}
    {W > 0 && <Soc4Week gid={gid} who={who} back={back} pick={stay} W={W} />}<Soc4Face />
  </div></main>;
};

// ---- A group's day: a block a game, each its own small stair on its own cover's ground; and its people, by their marks -------------------------------------------------
const soc4On = (gid) => ({ forest: 'f', wine: 'w', indigo: 'i' })[/is-(\w+)/.exec(SOC4_TONE[gid])[1]];
// The people of one game in a tile's width, as large as it lets them be: the board's own stair, or three to a step where they are many. Before you play, and in Delve, they stand level.
const Soc4Small = ({ m, W, most }) => {
  const { b, gid } = m; const on = soc4On(gid); const flat = b.hidden || !b.ranked; const mine = !b.hidden && !b.ranked && b.mine ? b.mine.result.mark : null; const G = W > 200 ? 4 : 2; let x0 = 0; let l; let door = null;
  if (mine) { const way = SOC4_ENDS.find((x) => x[1] === mine)[0]; const H = most > 60 ? 96 : 80; const w = Math.round(H * .62); door = <svg width={w} height={H} aria-hidden="true" className="soc4-field">{way === 'won' ? <g className="soc4-door is-won"><path className="is-arch" d={soc4Arch(0, 0, w, H)} /><path className="is-in" d={soc4Arch(w * .18, w * .18, w * .64, H - w * .18)} /></g> : soc4Door(way, w / 2, H, H)}</svg>; x0 = w + 8; const who = b.rows.filter((r) => r.result.mark === mine).sort((p, q) => (q.me || 0) - (p.me || 0)); const room = W - x0; const k = who.length > 4 || room < who.length * 24 ? Math.ceil(who.length / Math.ceil(who.length / Math.max(3, Math.floor(room / 26)))) : who.length; const u = Math.min(44, Math.floor((room + G) / k)); const rows = Math.ceil(who.length / k);
    l = who.map((p, i) => ({ ...p, x: x0 + (i % k) * u, y: H - (rows - Math.floor(i / k)) * u + G, w: u - G })); return <span className="soc4-small" style={{ height: Math.max(H, rows * u) }}>{door}{l.map((p) => <i key={p.name} style={{ left: p.x, top: p.y, width: p.w, height: p.w }}><Soc4Mark name={p.name} me={p.me} on={on} /></i>)}</span>; }
  if (!flat && m.count > 8) { const f = soc4Strip(m, W, { most: Math.min(most, 44), drop: most * .7 }); const end = Math.max(...f.items.map((p) => p.x + p.w)); const z = m.off.length ? Math.min(24, Math.floor(end / m.off.length)) : 0; l = [...f.items, ...m.off.map((p, i) => ({ ...p, x: i * z, y: f.h + 6, w: z - 2 }))]; }
  else { const all = b.locked ? Array.from({ length: b.total }, (_, i) => ({ k: 'p' + i, plain: true, lv: 0 })) : flat ? b.rows.map((r) => ({ name: r.name, me: r.me, lv: 0 })) : [...m.people.map((p) => ({ ...p, lv: m.up[p.g].lv })), ...m.off.map((p) => ({ ...p, lv: m.range + 1 }))]; const k = Math.max(3, Math.min(all.length, Math.max(8, Math.floor(W / 28)))); const u = Math.min(most, Math.floor((W + G) / k)); const r = Math.max(1, ...all.map((p) => p.lv)); const s = Math.min(u * .6, most * 1.3 / r); l = all.map((p, i) => ({ ...p, x: (i % k) * u, y: Math.round(p.lv * s) + Math.floor(i / k) * u, w: u - G })); }
  return <span className="soc4-small" style={{ height: Math.max(0, ...l.map((p) => p.y + p.w)) }}>{l.map((p, i) => <i key={p.name || 'p' + i} className={p.plain ? 'is-plain' : undefined} style={{ left: p.x, top: p.y, width: p.w, height: p.w }}>{!p.plain && <Soc4Mark name={p.name} me={p.me} on={on} />}</i>)}</span>;
};
const Soc4Today = ({ id }) => {
  const soc = useSoc(); const gs = useGs(); const [el, W] = useSoc4Width('group'); const list = SOC_GAMES.filter((g) => g === 'word' || g === 'mystery' || soc.board(g, id).total); const cols = W >= 620 ? 4 : 2; const w = (W - (cols - 1) * 4) / cols; const g = soc.groups.find((x) => x.id === id);
  const wide = list.length % cols ? cols - (list.length % cols) + 1 : 1; const inner = (k) => k * w + (k - 1) * 4 - (W > 900 ? 32 : 24); const per = W > 900 ? 7 : W > 600 ? 6 : 3; SOC4_ON = { gid: 'word', who: id, back: 0 };
  const people = [...g.members].sort((a, b) => (b === soc.me.name) - (a === soc.me.name) || a.localeCompare(b, undefined, { sensitivity: 'base' }));
  return <section className="soc4-today" ref={el}><h2 className="mcp-t-card">Today</h2><div className="soc4-games" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>{W > 0 && list.map((k, i) => { const m = soc4Model(soc, k, id, 0); const { b } = m; const span = i ? 1 : wide; const stand = spStanding(soc, k, id); const text = !b.ranked && b.mine && b.total > 1 ? soc4Answer(soc, m).big + ' ' + soc4Answer(soc, m).of : !b.ranked ? stand + ' this week' : b.mine && !b.mine.result.ok && !/^Not/.test(stand) ? (SOC4_MISSED[k] || 'Not solved') + ', ' + stand.toLowerCase() : stand;
    return <button key={k} type="button" className={'soc4-game ' + SOC4_TONE[k]} style={span > 1 ? { gridColumn: 'span ' + span } : undefined} aria-label={GS_GAMES[k].name + ', ' + text} onClick={() => gs.go('board', { gid: k, who: id, back: 0, from: id })}><Soc4Small m={m} W={inner(span)} most={span > 1 ? (W > 900 ? 88 : 72) : 48} /><b>{GS_GAMES[k].name}</b><span>{text}</span></button>; })}</div>
    <h2 className="mcp-t-card">People</h2><div className="soc4-people" style={{ gridTemplateColumns: `repeat(${per}, minmax(0, 1fr))` }}>{people.map((p) => { const me = p === soc.me.name; const Tag = me ? 'div' : 'button'; return <Tag key={p} className="soc4-one" {...(me ? {} : { type: 'button', onClick: () => soc4Person(p, id) })}><Soc4Mark name={p} me={me} /><span className="soc4-words">{me ? <b className="soc4-me">You</b> : <Soc4Name p={{ name: p }} size={14} />}{p === g.owner && <span>Owner</span>}</span></Tag>; })}</div><Soc4Face /></section>;
};

export const Soc4 = { ...Soc1, title: '4. A mark for everyone',
  Library: ({ gid, pos }) => (pos === 'after-now' ? <Soc4Card key={gid} gid={gid} /> : null),
  Session: ({ gid, back, sid, pos }) => (pos === 'mid' ? <Soc4Card key={sid} gid={gid} back={back} sid={sid} /> : null),
  screens: { ...Soc1.screens, group: ({ id }) => <SpGroup id={id} today={<Soc4Today id={id} />} />, board: Soc4BoardPage } };
