// ============================================================================
// After Pixels — friends, groups and leaderboards: the people, their results and the store (?pg=friends only). No UI.
// Every play here is SAMPLE except the player's own, which are read from canon's play record (phVisible), so a board and the
// player's own pages agree. Another person's result of an edition is one function of their name, the game and the edition
// (SOC_HAND, else seeded), so every view of the same play agrees whatever the settings are. Settings only decide who has played.
//
// useSoc() returns the store and re-renders on a change of a setting, an action or the app's own state:
//   me                 { name, visible }, or null signed out: every list is then empty, every board hidden and nameless (everyone's keeps its total), and the actions do nothing.
//                      visible, off to begin with: whether your username can show to people who are neither friends nor in a group with you. Your result counts either way.
//   friends            [{ name, since }], A to Z; requestsIn, requestsOut: [{ name, when }]; blocked: [name]
//   groups             [{ id, name, owner, starter, mine, members: [name], link, since }]; members holds you; owner and starter are null once you block them; starter never changes
//   invite             the group invite: { kind: 'group', id, group: { id, name, owner, members }, from, joined }, or null once its sender is blocked
//   inviteFor(kind, id) the same for what a link opens: 'group' (invite.id, or the id of a group you are in or have left) or 'friend' (SOC_FRIEND_LINK); null: no such link
//   link               your own friend link
//   games, rule(gid), ranked(gid), editions(gid) → [{ back, label, day, short, no }], playOf(sid) → { gid, back } | null. Step through editions(gid), never past its end: Delve has one.
//   board, spread, standing, week, card, person: each described where it is built, in socViews
//   actions            each described in SOC_ACTIONS
// A result is { short, long, detail, mark, ok }: "3 of 6", "Solved in 3 of 6", "1 hint", "3", true. detail is '' where there is nothing to add.
// Hidden: until you have finished an edition its rows say who has played, A to Z, and nothing else; places and spread are empty and standing is null.
// Being seen: on everyone's board every play counts, and a username shows only for you, your friends, people in your groups and those who chose to show theirs
// (socShows). Someone unnamed is in every count and total and in no list of names.
// ============================================================================
import React from 'react';
import { useGs, GS_GAMES, GS_SESSIONS, GS_RESULT } from './gs-data.jsx';
import { lbCopy, lbShort } from './gs-library.jsx';
import { pzLong, PZ } from './gs-puzzles-library.jsx';
import { DV_ALL } from './gs-delve-library.jsx';
import { phVisible } from './gs-history.jsx';
import { cprLocked, cprStore } from './gs-pass-store.jsx';
import { pgSubscribe, pgSetting } from './playground.jsx';

export const SOC_GAMES = ['word', 'mystery', 'where', 'chain', 'salvage', 'common', 'delve'];
const SOC_RULE = {
  word: 'Fewest guesses, then no hint', mystery: 'Solved, then fewest hints', where: 'Found, then fewest guesses, then no hint', chain: 'Solved, then fewest wrong guesses',
  salvage: 'All five wrecks, then fewest dives', common: 'Highest score, then fewest wrong guesses', delve: null,
};
const socRanked = (gid) => gid !== 'delve';
const SOC_ME = '@me'; // the player inside the store; views print the account's username, which can change

// ---- People ----------------------------------------------------------------------
// [name, has the Pass, how often they play (0 to 1), friend since]
const SOC_FRIENDS = [
  ['pipkin', true, .95, '2 September'], ['wren_abbey', true, .9, '2 September'], ['slowburn88', false, .85, '6 September'],
  ['the_last_biscuit', true, .9, '9 September'], ['nightbus', true, .8, '14 September'], ['mossy_rock', true, .75, '15 September'],
  ['Quillfeather', true, .7, '21 September'], ['otterly', false, .55, '28 September'], ['tin_drum', false, .4, '1 October'],
];
const SOC_FRIENDS_MORE = [
  ['MarmaladeMammoth', true, .9, '3 September'], ['cloudberry', true, .8, '3 September'], ['Tuppence', false, .7, '4 September'], ['sixpence_none', true, .85, '5 September'],
  ['harbour_lights', true, .6, '7 September'], ['zigzag', false, .9, '8 September'], ['a_quiet_lagoon', true, .7, '10 September'], ['Bramblewick', true, .8, '11 September'],
  ['pebble', false, .6, '11 September'], ['umbrella_stand', true, .75, '12 September'], ['Halfpast9', false, .8, '13 September'], ['velvet_moth', true, .65, '16 September'],
  ['gingernut', false, .85, '18 September'], ['old_lighthouse', true, .5, '19 September'], ['tealeaf22', true, .9, '20 September'], ['Snowdrop_Lane', false, .55, '22 September'],
  ['rookery', true, .8, '24 September'], ['thistle_and_oat', true, .45, '25 September'], ['bold_as_brass', false, .7, '27 September'], ['Fennimoor', true, .6, '29 September'],
  ['jigsaw_missing_1', true, .8, '2 October'],
];
// People you share a group with who are not friends, and the people in requests and invites.
const SOC_OTHERS = [
  ['haddock7', true, .8], ['paperclip_99', false, .9], ['ravenous', false, .3], ['midweek_mel', true, .8], ['kettle_on', false, .7], ['saltmarsh', true, .7],
  ['saffronwell', true, .8], ['doorstop', false, .6], ['plumline', true, .7], ['Inkwell_Annie', true, .75], ['brisket', false, .8], ['copperbeech', true, .6],
  ['second_kettle', false, .7], ['larkrise12', true, .8],
];
const SOC_KNOWN = Object.fromEntries([...SOC_FRIENDS, ...SOC_FRIENDS_MORE, ...SOC_OTHERS].map(([name, pass, habit]) => [name, { name, pass, habit }]));

// ---- The three casts (the setting Friends). A group's first member after its owner has been there longest. ----
const socGroup = (id, name, owner, members, since, code) => ({ id, name, owner, starter: owner, members, since, code });
const SOC_QUIZ = socGroup('quiz-night', 'Quiz night', 'Quillfeather', ['Quillfeather', 'saffronwell', 'doorstop', 'plumline', 'larkrise12'], '20 September', 'qn7f2x');
export const SOC_FRIEND_LINK = { id: 'saffronwell', from: 'saffronwell' };
const socSeed = (cast) => {
  const people = (l) => l.map(([name, , , since]) => ({ name, since }));
  const sunday = socGroup('sunday-table', 'Sunday table', SOC_ME, [SOC_ME, 'pipkin', 'wren_abbey', 'the_last_biscuit', 'mossy_rock', 'haddock7'], '6 September', 'st4k9m');
  const lunch = socGroup('office-lunch', 'Office lunch', 'nightbus', ['nightbus', SOC_ME, 'slowburn88', 'tin_drum', 'paperclip_99', 'ravenous', 'midweek_mel'], '15 September', 'ol2h8c');
  const base = { cast, blocked: [], reported: {}, visible: false, made: 0, friends: [], in: [], out: [], groups: [], left: [] };
  if (cast === 'none') return base;
  if (cast === 'settled') return { ...base, friends: people(SOC_FRIENDS), in: [{ name: 'kettle_on', when: 'Today' }], out: [{ name: 'saltmarsh', when: 'Yesterday' }], groups: [sunday, lunch] };
  return { ...base, friends: people([...SOC_FRIENDS, ...SOC_FRIENDS_MORE]),
    in: [{ name: 'kettle_on', when: 'Today' }, { name: 'Inkwell_Annie', when: 'Yesterday' }, { name: 'brisket', when: '3 October' }],
    out: [{ name: 'saltmarsh', when: 'Yesterday' }, { name: 'copperbeech', when: '1 October' }],
    groups: [sunday, lunch,
      socGroup('crossword-refugees', 'Crossword refugees', 'MarmaladeMammoth', ['MarmaladeMammoth', 'sixpence_none', SOC_ME, 'cloudberry', 'jigsaw_missing_1', 'plumline'], '4 September', 'cr9d3w'),
      socGroup('upstairs-neighbours', 'The upstairs neighbours and us', SOC_ME, [SOC_ME, 'umbrella_stand', 'second_kettle'], '12 September', 'un5t7b'),
      socGroup('cousins', 'Cousins', 'Bramblewick', ['Bramblewick', 'pebble', 'gingernut', SOC_ME, 'Tuppence', 'zigzag', 'rookery', 'larkrise12'], '13 September', 'co3p6v'),
      socGroup('five-a-side', 'Five a side', 'harbour_lights', ['harbour_lights', 'bold_as_brass', 'Halfpast9', SOC_ME, 'doorstop'], '18 September', 'fa8n4r'),
      socGroup('tuesday-choir', 'Tuesday choir, second row', 'tealeaf22', ['tealeaf22', 'a_quiet_lagoon', SOC_ME, 'velvet_moth', 'Snowdrop_Lane', 'thistle_and_oat'], '22 September', 'tc6y2j'),
      socGroup('book-club', 'Book club', 'old_lighthouse', ['old_lighthouse', SOC_ME, 'Fennimoor'], '29 September', 'bc4z8g')] };
};

// ---- Seeded numbers ----
const socHash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
const socRng = (key) => { let a = Math.floor(socHash(key) * 4294967296); return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const socPick = (r, ws) => { let x = r() * ws.reduce((a, w) => a + w[1], 0); for (const [v, w] of ws) { x -= w; if (x < 0) return v; } return ws[ws.length - 1][0]; };

// ---- Everyone else: made-up usernames, the same people from day to day ----
const SOC_W1 = 'amber,ash,autumn,barley,birch,bracken,bright,brook,candle,cedar,chalk,clover,cobalt,copper,coral,cosy,damson,dapple,drift,dusty,early,ember,fern,flint,foggy,frosty,garden,gentle,golden,hazel,hidden,hollow,humble,indigo,iron,ivory,juniper,kind,late,lemon,linen,little,lucky,lunar,maple,mellow,merry,misty,noble,north,oaken,olive,paper,pepper,plain,quick,quiet,rusty,sandy,sleepy,slate,sorrel,spare,sunny,tidal,velvet,warm,wild,willow,winter'.split(',');
const SOC_W2 = 'acorn,anchor,badger,basket,beacon,bell,biscuit,bobbin,button,canoe,comet,cricket,cup,dumpling,falcon,finch,fox,gate,goose,hare,harbour,heron,kettle,kite,ladder,lantern,lark,magpie,marble,meadow,mitten,moth,mug,newt,otter,owl,parcel,pebble,pickle,pine,plum,pocket,pudding,puffin,quilt,raven,ribbon,robin,rook,saddle,sparrow,spoon,stoat,swift,teapot,thimble,ticket,toast,turnip,vole,wagon,walnut,whistle,window,wren'.split(',');
let SOC_POOL = null;
const socPool = () => {
  if (SOC_POOL) return SOC_POOL;
  const r = socRng('everyone'); const seen = new Set(Object.keys(SOC_KNOWN).map((n) => n.toLowerCase())); const out = [];
  const cap = (s) => s[0].toUpperCase() + s.slice(1); const of = (l) => l[Math.floor(r() * l.length)];
  while (out.length < 2400) {
    const a = of(SOC_W1); const b = of(SOC_W2); const n = 1 + Math.floor(r() * 99);
    const name = [a + '_' + b, a + b, cap(a) + cap(b), b + n, a + '_' + b + n, cap(b) + '_' + n][Math.floor(r() * 6)];
    if (name.length < 3 || name.length > 16 || seen.has(name.toLowerCase())) continue;
    seen.add(name.toLowerCase()); out.push(name);
  }
  SOC_POOL = out; return out;
};

// Who, of the people you do not know, chose to show their username on everyone's leaderboards: a little over a third.
const socShows = (n) => socHash('shows ' + n) < .36;

// ---- Results. A play's facts per game, from which its wording, rank and bin follow:
// word { ok, g, h }; mystery { ok, h }; where { ok, g, h }; chain { ok, w, f, of }; salvage { f, d }; common { s, w }; delve { end, hero, rolls }. ----
const socN = (n, one, many) => (n === 0 ? 'No ' + many : n + ' ' + (n === 1 ? one : many));
const socHints = (n) => socN(n, 'hint', 'hints');
const socWrong = (n) => socN(n, 'wrong guess', 'wrong guesses');
const SOC_ENDS = { won: ['Rescued', 'Elsie rescued'], ritual: ['Too late', 'Too late: the chant was completed'], fell: ['Fell', 'Fell in the warren'] };
const SOC_HEROES = ['Bryn the Fighter', 'Wren the Rogue'];
const SOC_KIND = {
  word: {
    roll: (r) => { const g = socPick(r, [[1, .2], [2, 6], [3, 23], [4, 33], [5, 22], [6, 10], [0, 6]]); return { ok: g > 0, g, h: r() < [.55, 0, .08, .2, .3, .42, .5][g] ? 1 : 0 }; },
    rank: (p) => (p.ok ? [0, p.g, p.h] : [1, 0, p.h]),
    say: (p) => ({ short: p.ok ? p.g + ' of 6' : 'Not solved', long: GS_RESULT.word({ ok: p.ok, guesses: p.g }), detail: socHints(p.h), mark: p.ok ? String(p.g) : 'X', ok: p.ok }),
    bin: (p) => (p.ok ? 'g' + p.g : 'x'), bins: [...[1, 2, 3, 4, 5, 6].map((n) => ['g' + n, String(n)]), ['x', 'Not solved']],
  },
  mystery: {
    roll: (r) => { const ok = r() < .71; return { ok, h: socPick(r, ok ? [[0, 46], [1, 32], [2, 22]] : [[0, 30], [1, 28], [2, 42]]) }; },
    rank: (p) => [p.ok ? 0 : 1, p.h],
    say: (p) => ({ short: p.ok ? 'Solved' : 'Not solved', long: GS_RESULT.mystery({ ok: p.ok }), detail: socHints(p.h), mark: p.ok ? String(p.h) : 'X', ok: p.ok }),
    bin: (p) => (p.ok ? 'h' + p.h : 'x'), bins: [['h0', 'Solved, no hints'], ['h1', 'Solved, 1 hint'], ['h2', 'Solved, 2 hints'], ['x', 'Not solved']],
  },
  where: {
    roll: (r) => { const g = socPick(r, [[1, .4], [2, 5], [3, 22], [4, 30], [5, 20], [6, 11], [0, 12]]); return { ok: g > 0, g, h: r() < [.8, 0, .25, .4, .55, .65, .75][g] ? 1 : 0 }; },
    rank: (p) => (p.ok ? [0, p.g, p.h] : [1, 0, p.h]),
    say: (p) => ({ short: p.ok ? p.g + ' of 6' : 'Not found', long: GS_RESULT.where({ ok: p.ok, guesses: p.g }), detail: socHints(p.h), mark: p.ok ? String(p.g) : 'X', ok: p.ok }),
    bin: (p) => (p.ok ? 'g' + p.g : 'x'), bins: [...[1, 2, 3, 4, 5, 6].map((n) => ['g' + n, String(n)]), ['x', 'Not found']],
  },
  chain: {
    roll: (r, of) => { if (r() < .14) { const f = of - socPick(r, [[1, 7], [2, 3]]); return { ok: false, f, of, w: 3 + Math.floor(r() * 6) }; } return { ok: true, w: socPick(r, [[0, 14], [1, 26], [2, 22], [3, 13], [4, 7], [5, 4], [6, 2], [7, 1]]) }; },
    rank: (p) => (p.ok ? [0, p.w] : [1, -p.f, p.w]),
    say: (p) => ({ short: p.ok ? p.w + ' wrong' : p.f + ' of ' + p.of, long: p.ok ? GS_RESULT.chain({ wrong: p.w }) : GS_RESULT.chain({ given: true, found: p.f, of: p.of }), detail: p.ok ? '' : socWrong(p.w), mark: p.ok ? String(p.w) : 'X', ok: p.ok }),
    bin: (p) => (p.ok ? 'w' + Math.min(p.w, 5) : 'x'), bins: [['w0', 'No wrong guesses'], ['w1', '1 wrong'], ['w2', '2 wrong'], ['w3', '3 wrong'], ['w4', '4 wrong'], ['w5', '5 or more wrong'], ['x', 'Not solved']],
  },
  salvage: {
    roll: (r) => { const d = socPick(r, [[14, .4], [15, 3], [16, 8], [17, 14], [18, 17], [19, 16], [20, 13], [0, 28]]); return d ? { f: 5, d } : { f: socPick(r, [[4, 16], [3, 9], [2, 3]]), d: 20 }; },
    rank: (p) => (p.f === 5 ? [0, p.d] : [1, -p.f]),
    say: (p) => ({ short: p.f === 5 ? p.d + ' dives' : p.f + ' of 5', long: GS_RESULT.salvage({ found: p.f, dives: p.d }), detail: '', mark: p.f === 5 ? String(p.d) : 'X', ok: p.f === 5 }),
    bin: (p) => (p.f !== 5 ? 'x' : p.d === 20 ? 'd20' : 'd' + (p.d - (p.d % 2))), bins: [['d14', '14 or 15 dives'], ['d16', '16 or 17 dives'], ['d18', '18 or 19 dives'], ['d20', '20 dives'], ['x', 'Not all found']],
  },
  common: {
    // The game's own rules: three threads, five guesses between them, 5, 3, 2 or 1 points with 1 to 4 items showing, and a wrong guess shows another item.
    roll: (r) => { let left = 5; let s = 0; let w = 0;
      for (let t = 0; t < 3 && left; t += 1) for (let n = 0; n < 4 && left; n += 1) {
        if (r() > [.5, .55, .6, .85][n]) { if (n === 3) break; continue; }
        left -= 1; if (r() < [.62, .72, .78, .8][n]) { s += [5, 3, 2, 1][n]; break; } w += 1;
      } return { s, w }; },
    rank: (p) => [-p.s, p.w],
    say: (p) => ({ short: p.s + ' of 15', long: GS_RESULT.common({ score: p.s }), detail: socWrong(p.w), mark: String(p.s), ok: true }),
    bin: (p) => 's' + (p.s >= 13 ? 13 : p.s >= 10 ? 10 : p.s >= 7 ? 7 : p.s >= 4 ? 4 : 0), bins: [['s13', '13 to 15'], ['s10', '10 to 12'], ['s7', '7 to 9'], ['s4', '4 to 6'], ['s0', '0 to 3']],
  },
  delve: {
    roll: (r) => ({ end: socPick(r, [['won', 46], ['ritual', 21], ['fell', 33]]), hero: SOC_HEROES[r() < .55 ? 0 : 1], rolls: 13 + Math.floor(r() * 16) }),
    rank: () => [0],
    say: (p) => ({ short: SOC_ENDS[p.end][0], long: SOC_ENDS[p.end][1], detail: p.rolls + ' rolls', mark: SOC_ENDS[p.end][0], ok: p.end === 'won' }),
    bin: (p) => p.end, bins: Object.entries(SOC_ENDS).map(([k, v]) => [k, v[1]]),
  },
};
const socCmp = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i += 1) { const d = (a[i] || 0) - (b[i] || 0); if (d) return d; } return 0; };

// Today's plays written by hand, for the people a small board shows: a spread of results, ties and one loss.
const SOC_HAND = {
  word0: { slowburn88: { ok: true, g: 2, h: 0 }, pipkin: { ok: true, g: 3, h: 0 }, the_last_biscuit: { ok: true, g: 3, h: 1 }, wren_abbey: { ok: true, g: 4, h: 0 }, mossy_rock: { ok: true, g: 4, h: 0 },
    nightbus: { ok: true, g: 5, h: 1 }, Quillfeather: { ok: false, g: 0, h: 1 }, haddock7: { ok: true, g: 4, h: 0 }, paperclip_99: { ok: true, g: 3, h: 0 }, midweek_mel: { ok: true, g: 6, h: 1 } },
  mystery0: { pipkin: { ok: true, h: 0 }, nightbus: { ok: true, h: 0 }, wren_abbey: { ok: true, h: 1 }, the_last_biscuit: { ok: true, h: 1 }, otterly: { ok: true, h: 2 }, slowburn88: { ok: true, h: 1 },
    Quillfeather: { ok: false, h: 1 }, mossy_rock: { ok: false, h: 2 }, haddock7: { ok: true, h: 2 }, midweek_mel: { ok: true, h: 0 } },
  salvage0: { pipkin: { f: 5, d: 17 }, wren_abbey: { f: 5, d: 15 }, the_last_biscuit: { f: 5, d: 19 }, mossy_rock: { f: 5, d: 16 }, Quillfeather: { f: 4, d: 20 }, nightbus: { f: 5, d: 19 }, haddock7: { f: 5, d: 18 } },
  delve0: { pipkin: { end: 'won', hero: 'Wren the Rogue', rolls: 19 }, wren_abbey: { end: 'fell', hero: 'Wren the Rogue', rolls: 14 }, slowburn88: { end: 'ritual', hero: 'Bryn the Fighter', rolls: 23 },
    the_last_biscuit: { end: 'won', hero: 'Bryn the Fighter', rolls: 21 }, nightbus: { end: 'fell', hero: 'Bryn the Fighter', rolls: 17 }, haddock7: { end: 'ritual', hero: 'Wren the Rogue', rolls: 20 } },
};
// Who never gets to today's Guess, so a small board always has someone yet to play. Everyone else, and every other edition, follows the person's habit.
const SOC_AWAY = { word0: ['otterly', 'tin_drum', 'ravenous'] };
// How many finished each game's current edition, by the setting Everyone; an earlier edition differs a little. With few, a game grows past its number, up to Guess's own 14,
// before anyone you know is left out, so the setting changes everyone's board and not your friends' or groups'.
const SOC_TOTAL = { many: { word: 1284, mystery: 902, where: 611, chain: 574, salvage: 438, common: 356, delve: 743 }, few: { word: 14, mystery: 11, where: 7, chain: 6, salvage: 6, common: 5, delve: 9 } };

// ---- Editions, from canon's own ----
const socAll = (gid) => (gid === 'delve' ? DV_ALL : PZ[gid].all);
const socEdition = (gid, back) => {
  const l = socAll(gid); const x = l[back]; if (!x) return null;
  if (gid === 'delve') return { label: x.title, day: back === 0 ? 'This week' : 'Week of ' + x.date, short: lbShort(x.date), no: l.length - back };
  const no = +PZ[gid].no(back).split('#')[1]; const long = pzLong(x.d);
  return { label: '#' + no, day: back === 0 ? 'Today' : back === 1 ? 'Yesterday' : long, short: long.slice(0, 3) + ' ' + lbShort(x.date), no };
};
const socChainOf = (back) => { const x = PZ.chain.all[back]; const s = GS_SESSIONS[back ? x && x.sid : 'chain-today']; return s && s.play ? s.play.w.length - 2 : 4; };
const socPlayOf = (sid) => {
  const s = GS_SESSIONS[sid]; if (!s || s.live || !SOC_GAMES.includes(s.gid)) return null;
  if (s.gid === 'delve') return { gid: 'delve', back: 0 };
  const back = socEdition(s.gid, 0).no - s.number; return socAll(s.gid)[back] ? { gid: s.gid, back } : null;
};
// A canon session read into the facts above.
const socRead = (s) => {
  const guesses = () => s.lines.filter((l) => /^Guess/.test(l[0])).length; const num = (re, t) => +(re.exec(t || '') || [0, 0])[1];
  switch (s.gid) {
    case 'word': return { ok: !s.loss, g: s.loss ? 0 : guesses(), h: s.hints || 0 };
    case 'mystery': return { ok: !s.loss, h: s.hints || 0 };
    case 'where': return { ok: !s.loss, g: s.loss ? 0 : guesses(), h: s.hints || 0 };
    case 'chain': { const w = num(/(\d+) wrong/, s.figures[1]); const m = /^(\d+) of (\d+)/.exec(s.result); return m ? { ok: false, w, f: +m[1], of: +m[2] } : { ok: true, w }; }
    case 'salvage': return { f: num(/^(\d) of 5/, s.figures[0]), d: num(/^(\d+) of/, s.figures[1]) };
    case 'common': return { s: num(/(\d+) of 15/, s.result), w: s.play.m.filter((m) => m[2] === false).length };
    default: return { end: !s.loss ? 'won' : /^Too late/.test(s.result) ? 'ritual' : 'fell', hero: s.hero, rolls: num(/(\d+) rolls?/, s.figures.join(' ')) };
  }
};

// ---- Who finished an edition, whoever they are to you: [{ name, play }] in no order. t: the settings. ----
const socFinishers = (t, gid, back, mine) => {
  if (t.all === 'one') return mine ? [{ name: SOC_ME, play: mine }] : [];
  const key = gid + back; const first = back === 0 && t.played === 'first';
  let known = first ? [] : t.known.filter((n) => { const p = SOC_KNOWN[n];
    if (GS_GAMES[gid].access === 'pass' && !p.pass) return false;
    if (SOC_HAND[key] && SOC_HAND[key][n]) return true;
    return !(SOC_AWAY[key] || []).includes(n) && socHash('plays ' + n + ' ' + key) < p.habit; });
  // Not played yet: it is earlier in the day, so five friends have finished Guess, and a little over half of everyone else who will.
  if (back === 0 && t.played === 'no') {
    const isF = (n) => t.friends.includes(n); const f = known.filter(isF);
    known = [...f.slice(0, gid === 'word' ? 5 : Math.ceil(f.length * .6)), ...known.filter((n) => !isF(n)).filter((_, i) => i % 2 === 0)];
  }
  const base = SOC_TOTAL[t.all][gid];
  const own = mine ? 1 : 0; let total = back === 0 ? base : Math.max(2, Math.round(base * (.86 + .2 * socHash('total ' + key))));
  // One more than you and everyone you know: a small everyone still holds a person you do not know.
  if (t.all === 'few') total = Math.min(SOC_TOTAL.few.word, Math.max(total, known.length + own + 1));
  known = known.slice(0, total - own);
  const need = total - known.length - own;
  const pool = t.all === 'few' ? socPool().slice(0, 24) : socPool();
  const rest = pool.map((n) => [socHash(n + ' ' + key), n]).sort((a, b) => a[0] - b[0]).slice(0, need).map((x) => x[1]);
  const play = (n) => (SOC_HAND[key] && SOC_HAND[key][n]) || SOC_KIND[gid].roll(socRng(n + ' plays ' + key), gid === 'chain' ? socChainOf(back) : 0);
  return [...(mine ? [{ name: SOC_ME, play: mine }] : []), ...known.concat(rest).map((name) => ({ name, play: play(name) }))];
};

// ---- The store ----------------------------------------------------------------------
let SOC = null; const socSubs = new Set();
const socSet = (patch) => { SOC = { ...SOC, ...(typeof patch === 'function' ? patch(SOC) : patch) }; socSubs.forEach((f) => f()); };
const socSame = (a, b) => a.toLowerCase() === b.toLowerCase();
const socHas = (l, n) => l.some((x) => socSame(x.name || x, n));
const socWithout = (l, n) => l.filter((x) => !socSame(x.name || x, n));
const socMyName = () => (window.gsApi ? window.gsApi.user.username : '');
const socTok = (n) => (n !== SOC_ME && socSame(n, socMyName()) ? SOC_ME : n);
const socEditGroup = (id, f) => socSet((s) => ({ groups: s.groups.map((g) => (g.id === id ? { ...g, ...f(g) } : g)).filter((g) => g.members.length) }));
const socBefriend = (s, n) => ({ friends: socHas(s.friends, n) ? s.friends : [...s.friends, { name: n, since: 'Today' }], in: socWithout(s.in, n), out: socWithout(s.out, n) });
// The name as the player's own lists spell it, whatever was typed; a name on none of them stays as typed, so nothing says whether it exists.
const socSpelt = (n) => [...SOC.friends, ...SOC.in, ...SOC.out].map((x) => x.name).concat(SOC.groups.flatMap((g) => g.members)).find((x) => socSame(x, n)) || n;
// Signed out, a link reads as it does to anyone: nobody is blocked and nothing is joined.
const socInvite = (kind, id, signed = true) => {
  const off = (n) => signed && socHas(SOC.blocked, n); const show = (n) => (n === SOC_ME ? socMyName() : n);
  if (kind === 'friend') return id === SOC_FRIEND_LINK.id && !off(SOC_FRIEND_LINK.from) ? { kind, id, group: null, from: SOC_FRIEND_LINK.from, joined: signed && socHas(SOC.friends, SOC_FRIEND_LINK.from) } : null;
  const own = SOC.groups.find((g) => g.id === id); const g = own || SOC.left.find((x) => x.id === id) || (id === SOC_QUIZ.id ? SOC_QUIZ : null);
  return g && !off(g.owner) ? { kind: 'group', id, group: { id, name: g.name, owner: show(g.owner), members: g.members.filter((n) => !off(n)).map(show) }, from: show(g.owner), joined: signed && !!own } : null;
};
const socUrl = (kind, id) => (kind === 'friend' ? 'https://afterpixels.com/add/mk3w8d' : (() => { const g = SOC.groups.find((x) => x.id === id); return g ? 'https://afterpixels.com/join/' + g.code : null; })());

// remove, cancel, decline, removeFromGroup and handOver each return a function that puts back what they changed, for an Undo in place; null where they changed nothing.
// Actions change memory only; a reload, or another cast, starts again from the seed. A name matches whatever its capitals, and is kept as your lists spell it.
// The store does not check that a group is yours: show rename, resetLink, addToGroup, removeFromGroup and handOver only where the group's mine is true.
const socPutIn = (l, i, x, n) => (socHas(l, n) ? l : [...l.slice(0, i), x, ...l.slice(i)]);
const socTakeOut = (key, n) => { const i = SOC[key].findIndex((x) => socSame(x.name, n)); if (i < 0) return null; const x = SOC[key][i];
  socSet((s) => ({ [key]: socWithout(s[key], n) })); return () => socSet((s) => (socHas(s.blocked, n) || socHas(s.friends, n) ? {} : { [key]: socPutIn(s[key], i, x, n) })); };
const SOC_ACTIONS = {
  // add: an exact username. { ok: true }, the same whether or not the name exists; accepted: true when they had already asked you.
  // { error }: 'format' (not a possible username), 'self', 'friend' (already one), 'sent' (already asked), 'blocked' (you blocked them).
  add: (username) => {
    const n = socSpelt((username || '').trim());
    if (!/^[A-Za-z][A-Za-z0-9_]{2,15}$/.test(n)) return { error: 'format' };
    if (socSame(n, socMyName())) return { error: 'self' };
    if (socHas(SOC.blocked, n)) return { error: 'blocked' };
    if (socHas(SOC.friends, n)) return { error: 'friend' };
    if (socHas(SOC.out, n)) return { error: 'sent' };
    if (socHas(SOC.in, n)) { SOC_ACTIONS.accept(n); return { ok: true, accepted: true }; }
    socSet((s) => ({ out: [{ name: n, when: 'Today' }, ...s.out] })); return { ok: true };
  },
  cancel: (n) => socTakeOut('out', n),
  accept: (n) => { const r = SOC.in.find((x) => socSame(x.name, n)); if (r) socSet((s) => socBefriend(s, r.name)); },
  decline: (n) => socTakeOut('in', n),
  // remove: no longer a friend; a group you share stays shared.
  remove: (n) => socTakeOut('friends', n),
  // block: gone from every list, group and board you see, and no longer a friend. unblock puts them back in shared groups and on boards, not among friends.
  block: (name) => { const n = socSpelt(name); if (socSame(n, socMyName()) || socHas(SOC.blocked, n)) return; socSet((s) => ({ blocked: [...s.blocked, n], friends: socWithout(s.friends, n), in: socWithout(s.in, n), out: socWithout(s.out, n) })); },
  unblock: (n) => socSet((s) => ({ blocked: socWithout(s.blocked, n) })),
  report: (n, reason) => { socSet((s) => ({ reported: { ...s.reported, [n.toLowerCase()]: reason || true } })); return { ok: true }; },
  // newGroup: returns the new group's id, or null for an empty name. Only friends can be put in a group, here and in addToGroup; anyone else comes in by its link.
  newGroup: (name, usernames) => {
    const t = (name || '').trim(); if (!t) return null; const id = 'group-' + (SOC.made + 1);
    socSet((s) => ({ made: s.made + 1, groups: [...s.groups, socGroup(id, t, SOC_ME, [SOC_ME, ...s.friends.map((f) => f.name).filter((n) => socHas(usernames || [], n))], 'Today', 'ng' + (s.made + 1) + 'r5q')] })); return id;
  },
  rename: (id, name) => { const t = (name || '').trim(); if (t) socEditGroup(id, () => ({ name: t })); },
  resetLink: (id) => socEditGroup(id, (g) => ({ code: Math.floor(socHash(g.code + g.id) * 2176782336).toString(36).padStart(6, '0') })),
  addToGroup: (id, n) => { const f = SOC.friends.find((x) => socSame(x.name, n)); if (f) socEditGroup(id, (g) => (socHas(g.members, f.name) ? {} : { members: [...g.members, f.name] })); },
  // removeFromGroup: never its owner, who hands it over first; your own name is leave.
  removeFromGroup: (id, n) => {
    if (socTok(n) === SOC_ME) { SOC_ACTIONS.leave(id); return null; }
    const g = SOC.groups.find((x) => x.id === id); const i = g ? g.members.findIndex((x) => socSame(x, n)) : -1; if (i < 0 || socSame(g.owner, n)) return null; const was = g.members[i];
    socEditGroup(id, (x) => ({ members: socWithout(x.members, n) })); return () => socEditGroup(id, (x) => ({ members: socPutIn(x.members, i, was, was) }));
  },
  handOver: (id, n) => { const g = SOC.groups.find((x) => x.id === id); const to = g && g.members.find((x) => socSame(x, socTok(n))); if (!to) return null; const was = g.owner;
    socEditGroup(id, () => ({ owner: to })); return () => socEditGroup(id, (x) => (x.members.includes(was) ? { owner: was } : {})); },
  // leave: the group is gone from your lists; its link still lets you back in. One you owned passes to the member who has been there longest, and one with nobody else in it ends.
  leave: (id) => { const g = SOC.groups.find((x) => x.id === id); if (!g) return; const members = g.members.filter((n) => n !== SOC_ME);
    socSet((s) => ({ groups: s.groups.filter((x) => x.id !== id), left: members.length ? [...s.left, { ...g, members, owner: g.owner === SOC_ME ? members[0] : g.owner }] : s.left })); },
  // join: takes what an invite link offers. A friend link makes you friends at once, since its owner gave it out. Returns the group's id, or true for a friend.
  join: (kind, id) => {
    const v = socInvite(kind, id); if (!v) return null;
    if (kind === 'friend') { socSet((s) => socBefriend(s, v.from)); return true; }
    if (!v.joined) socSet((s) => { const g = s.left.find((x) => x.id === id) || SOC_QUIZ; return { left: s.left.filter((x) => x.id !== id), groups: [...s.groups, { ...g, members: [...g.members, SOC_ME], since: 'Today' }] }; }); return id;
  },
  // setVisible: whether your username can show on everyone's leaderboards. No count, total, spread or standing changes with it.
  setVisible: (on) => socSet({ visible: !!on }),
  // copyLink: 'friend' (your own link), or 'group' with its id. A promise of whether it copied.
  copyLink: (kind, id) => { const u = socUrl(kind, id); return Promise.resolve(u ? lbCopy([u]) : false).then((x) => !!x); },
};

// Signed out there is no account to act on: nothing changes, and each answers what its failure answers. A join button signed out opens sign up instead (social-wire.jsx).
const SOC_ACTIONS_OUT = Object.fromEntries(Object.keys(SOC_ACTIONS).map((k) => [k, () => (k === 'add' || k === 'report' ? { error: 'signedout' } : k === 'copyLink' ? Promise.resolve(false) : null)]));

// ---- What the screens read ----------------------------------------------------------
const socViews = (gs) => {
  const signed = gs.view !== 'out'; const myName = gs.user.username;
  const show = (n) => (n === SOC_ME ? myName : n); const gone = (n) => signed && n !== SOC_ME && socHas(SOC.blocked, n);
  const seed = socSeed(SOC.cast);
  const t = { played: pgSetting('played') || 'yes', all: pgSetting('all') || 'many', friends: seed.friends.map((f) => f.name) };
  // Everyone the cast names, from the seed and not from what was done since, so adding or removing a friend changes nobody's play. Friends come first and people in requests last, the order a small everyone keeps them in.
  t.known = [...new Set([...t.friends, ...seed.groups.flatMap((g) => g.members), ...SOC_QUIZ.members, ...[...seed.in, ...seed.out].map((x) => x.name)])].filter((n) => n !== SOC_ME);
  const az = (a, b) => show(a.name).localeCompare(show(b.name), undefined, { sensitivity: 'base' });
  const friends = signed ? SOC.friends.slice().sort(az) : []; const isFriend = (n) => signed && socHas(SOC.friends, n);
  const groups = !signed ? [] : SOC.groups.map((g) => ({ id: g.id, name: g.name, owner: gone(g.owner) ? null : show(g.owner), starter: gone(g.starter) ? null : show(g.starter), mine: g.owner === SOC_ME, members: g.members.filter((n) => !gone(n)).map(show), link: socUrl('group', g.id), since: g.since }));
  const memo = {}; const once = (k, f) => (k in memo ? memo[k] : (memo[k] = f()));
  // The player's own plays, from canon's record: done, any finished play (it lifts Hidden); play, one that ranks (finished on its day); late, one that does not.
  const record = signed ? phVisible(gs) : [];
  const own = (gid, back) => once('own ' + gid + back, () => {
    const x = socAll(gid)[back]; const p = x && record.find((q) => q.gid === gid && q.ed === x.id && q.status.kind !== 'live'); const s = p && GS_SESSIONS[p.sid];
    return s ? { done: true, play: p.late ? null : socRead(s), late: p.late ? socRead(s) : null } : { done: false, play: null, late: null };
  });
  const finishers = (gid, back) => once('fin ' + gid + back, () => socFinishers(t, gid, back, own(gid, back).play).filter((f) => !gone(f.name)));
  const members = (who) => (!signed ? [] : who === 'friends' ? [SOC_ME, ...SOC.friends.map((f) => f.name)] : (SOC.groups.find((g) => g.id === who) || { members: [] }).members).filter((n) => !gone(n));
  const clamp = (gid, back) => Math.max(0, Math.min(back || 0, socAll(gid).length - 1));
  // The finishers a board counts, and, of those on everyone's, whose username you are shown.
  const mates = new Set(!signed ? [] : SOC.groups.flatMap((g) => g.members).map((n) => n.toLowerCase()));
  const named = (n) => n === SOC_ME || isFriend(n) || mates.has(n.toLowerCase()) || socShows(n);
  const inBoard = (gid, who, back) => { if (who === 'all') return finishers(gid, back); const m = new Set(members(who).map((n) => n.toLowerCase())); return finishers(gid, back).filter((f) => m.has(f.name.toLowerCase())); };
  // Best first; in a tie you, then friends, then A to Z.
  const rowsOf = (gid, who, back) => once('rows ' + [gid, who, back], () => {
    const K = SOC_KIND[gid]; const w = (r) => (r.me ? 0 : r.friend ? 1 : 2);
    const l = inBoard(gid, who, back).map((f) => ({ name: show(f.name), me: f.name === SOC_ME, friend: isFriend(f.name), named: who !== 'all' || named(f.name), key: K.rank(f.play), result: K.say(f.play), bin: K.bin(f.play),
      ...(gid === 'delve' ? { hero: f.play.hero, ending: SOC_ENDS[f.play.end][1], line: [f.play.hero, SOC_ENDS[f.play.end][1], f.play.rolls + ' rolls'].join(' · ') } : {}) }));
    l.sort((a, b) => socCmp(a.key, b.key) || w(a) - w(b) || az(a, b));
    if (socRanked(gid)) { const n = {}; l.forEach((r, i) => { r.place = i && !socCmp(l[i - 1].key, r.key) ? l[i - 1].place : i + 1; n[r.place] = (n[r.place] || 0) + 1; }); l.forEach((r) => { r.tied = n[r.place] > 1; }); }
    return l.map(({ key, ...r }) => r);
  });
  // A board's rows: everyone named, or on a board of over 60 the named people in the first ten places (at most 12 to a place), you, and the two either side of you.
  // skipped: how many people are left out just before a row, unnamed ones among them.
  const cut = (l) => {
    const long = l.length > 60; const at = l.findIndex((r) => r.me); const per = {}; const out = []; let last = -1;
    l.forEach(({ named: is, ...r }, i) => { if (!is) return; const p = r.place || 1; per[p] = (per[p] || 0) + 1;
      if (!long || (p <= 10 && per[p] <= 12) || (at >= 0 && Math.abs(i - at) <= 2)) { out.push({ ...r, skipped: i - last - 1 }); last = i; } });
    return out;
  };
  // board(gid, who, back): who is 'friends', a group's id or 'all'. rows, best first: { name, me, friend, place, tied, result, bin, skipped }, and hero, ending, line for Delve,
  // which has no place. places: [{ place, result, count, names }], names being you, friends, then others whose username you are shown, at most 20. unplayed: the friends or members yet to finish, not you ([] for 'all').
  // total: everyone who finished. mine: your row, or null. locked: your plan cannot play the game.
  // late: { result, bin } of a play you finished after its day, else null. It is in no row, place, count or total: a board can only say where it would have stood.
  // A back past the game's oldest edition gives the oldest, and edition.back says which: Delve's only edition is this week's.
  const board = (gid, who, back) => { back = clamp(gid, back); return once('board ' + [gid, who, back], () => {
    const all = rowsOf(gid, who, back); const hidden = !own(gid, back).done; const done = new Set(all.map((r) => r.name));
    const places = []; if (!hidden && socRanked(gid)) all.forEach((r) => { const p = places[places.length - 1]; if (p && p.place === r.place) { p.count += 1; if (r.named && p.names.length < 20) p.names.push(r.name); } else places.push({ place: r.place, result: r.result, count: 1, names: r.named ? [r.name] : [] }); });
    const names = all.filter((r) => r.named).map((r) => ({ name: r.name, me: r.me, friend: r.friend, skipped: 0 })).sort((a, b) => b.friend - a.friend || az(a, b));
    return { gid, who, edition: { back, ...socEdition(gid, back) }, ranked: socRanked(gid), rows: !signed ? [] : hidden ? names.slice(0, 60) : cut(all), places, total: all.length,
      unplayed: who === 'all' ? [] : members(who).filter((n) => n !== SOC_ME).map(show).filter((n) => !done.has(n)).sort((a, b) => az({ name: a }, { name: b })),
      mine: hidden ? null : cut(all).find((r) => r.me) || null, hidden, late: own(gid, back).late ? { result: SOC_KIND[gid].say(own(gid, back).late), bin: SOC_KIND[gid].bin(own(gid, back).late) } : null, locked: signed && cprLocked(gs, gid) };
  }); };
  // spread(gid, back): everyone who finished, by outcome, in the game's own order. share is 0 to 1. friends: their names, not yours. me: your outcome.
  const spread = (gid, back) => { back = clamp(gid, back); return once('spread ' + [gid, back], () => {
    if (!own(gid, back).done) return []; const l = rowsOf(gid, 'all', back); const K = SOC_KIND[gid]; const me = own(gid, back).play;
    return K.bins.map(([bin, label]) => { const x = l.filter((r) => r.bin === bin); return { bin, label, count: x.length, share: l.length ? x.length / l.length : 0, friends: x.filter((r) => r.friend).map((r) => r.name), me: !!me && K.bin(me) === bin }; });
  }); };
  // standing(gid, who, back): null when there is none to give (hidden, Delve or a late play). tied: how many others share your place. ahead: how many did less well than you,
  // aheadShare of the others (0 to 1). leader: the first name in first place (you before others), null where nobody there shows theirs; leaders: how many share it.
  const standing = (gid, who, back) => {
    const b = board(gid, who, back); if (b.hidden || !b.ranked || !b.mine) return null; const p = b.places.find((x) => x.place === b.mine.place); const top = b.places[0];
    const ahead = b.total - p.place - p.count + 1; return { place: p.place, of: b.total, tied: p.count - 1, ahead, aheadShare: b.total > 1 ? ahead / (b.total - 1) : 0, leader: top.names[0] || null, leaders: top.count, bestResult: top.result };
  };
  // The people a week or a card lists: you, then friends or members. 'all' lists you alone.
  const cast = (who) => (who === 'all' ? (signed ? [SOC_ME] : []) : members(who)).map((n) => ({ name: show(n), me: n === SOC_ME })).sort((a, b) => b.me - a.me || az(a, b));
  // One person's one play as a cell. state: 'done', 'hidden' (they finished, you have not), 'none' (not finished) or 'future'. best: the board's top result, once two have finished.
  const cell = (gid, who, back, name) => { const r = rowsOf(gid, who === 'all' ? 'all' : who, back).find((x) => x.name === name);
    if (!r) return { state: 'none', best: false }; if (!own(gid, back).done) return { state: 'hidden', best: false };
    return { state: 'done', short: r.result.short, long: r.result.long, mark: r.result.mark, best: r.place === 1 && r.result.ok && rowsOf(gid, who, back).length > 1 }; };
  // week(gid, who, weeksBack): one game, Monday to Sunday (0 this week, 1 the last). A weekly game has one column, its run, empty before the first. rows: most days on top first; best: on how many days they had the top result; played: days finished.
  const week = (gid, who, weeksBack = 0) => {
    const days = gid === 'delve' ? [{ key: 'w' + weeksBack, label: ['This week', 'Last week'][weeksBack] || weeksBack + ' weeks ago', back: weeksBack, today: !weeksBack, future: false }]
      : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, i) => { const back = 1 + 7 * weeksBack - i; return { key: 'd' + i, label, back, today: back === 0, future: back < 0 }; });
    const rows = cast(who).map((p) => { const cells = days.map((d) => (d.future ? { state: 'future', best: false } : socAll(gid)[d.back] ? cell(gid, who, d.back, p.name) : { state: 'none', best: false }));
      return { ...p, cells, best: cells.filter((c) => c.best).length, played: cells.filter((c) => c.state === 'done' || c.state === 'hidden').length }; });
    return { days, rows: rows.sort((a, b) => b.best - a.best || b.played - a.played || b.me - a.me || az(a, b)) };
  };
  // card(who): today, person by game. locked: the games your plan cannot play.
  const card = (who) => ({ games: SOC_GAMES, locked: SOC_GAMES.filter((g) => cprLocked(gs, g)), rows: cast(who).map((p) => ({ ...p, cells: SOC_GAMES.map((gid) => ({ gid, ...cell(gid, who, 0, p.name) })) })) });
  // person(username): what they are to you. It never says whether a name nobody has shown you exists.
  const person = (typed) => { if (!signed) return { name: typed, me: false, friend: false, since: null, requestIn: false, requestOut: false, blocked: false, reported: false, groups: [] };
    const n = socSame(typed, myName) ? myName : socSpelt(typed); const f = SOC.friends.find((x) => socSame(x.name, n)); return { name: n, me: n === myName, friend: !!f, since: f ? f.since : null, requestIn: socHas(SOC.in, n), requestOut: socHas(SOC.out, n),
    blocked: socHas(SOC.blocked, n), reported: !!SOC.reported[n.toLowerCase()], groups: groups.filter((g) => socHas(g.members, n)).map((g) => g.id) }; };
  return { me: signed ? { name: myName, visible: SOC.visible } : null, visible: SOC.visible, played: t.played, friends, requestsIn: signed ? SOC.in : [], requestsOut: signed ? SOC.out : [], blocked: signed ? SOC.blocked : [], groups,
    invite: socInvite('group', SOC_QUIZ.id, signed), inviteFor: (kind, id) => socInvite(kind, id, signed), link: signed ? socUrl('friend') : null,
    games: SOC_GAMES, ranked: socRanked, rule: (gid) => SOC_RULE[gid], editions: (gid) => socAll(gid).slice(0, 7).map((_, back) => ({ back, ...socEdition(gid, back) })), playOf: socPlayOf,
    everyone: pgSetting('everyone') === 'now',
    board, spread, standing, week, card, person, ...(signed ? SOC_ACTIONS : SOC_ACTIONS_OUT) };
};

// One answer per state of the app, shared by every component that asks: rebuilt when a setting, an action or the app's state it reads changes.
let SOC_LAST = { key: null, seen: null, v: null };
export const socStore = (gs) => {
  // A new account knows nobody yet, whatever the setting Friends says.
  const cast = gs.user.fresh ? 'none' : pgSetting('who') || 'settled';
  if (!SOC || SOC.cast !== cast) SOC = socSeed(cast);
  const key = JSON.stringify([gs.view, gs.user, gs.sub, gs.review, cprStore.get(), pgSetting('played'), pgSetting('all'), pgSetting('everyone')]);
  if (SOC_LAST.key !== key || SOC_LAST.seen !== SOC) SOC_LAST = { key, seen: SOC, v: socViews(gs) };
  return SOC_LAST.v;
};
export const useSoc = () => {
  const gs = useGs(); const [, bump] = React.useState(0);
  React.useEffect(() => { const f = () => bump((n) => n + 1); socSubs.add(f); const off = pgSubscribe(f); return () => { socSubs.delete(f); off(); }; }, []);
  return socStore(gs);
};
