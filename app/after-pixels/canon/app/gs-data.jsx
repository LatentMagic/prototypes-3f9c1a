// ============================================================================
// After Pixels — seed data and the app context. Content is sample unless its comment says it is deployed.
// DS is the bound design system's namespace (loaded by _ds_bundle.js).
// ============================================================================
import React from 'react';

export const DS = window.MCPGameStoreDesignSystem_ef1abd;
// Delve's sample-run recorder is the design system's (DelveSession.record and its kin): canon's Delve plays are written as dice and turned into their records with it.
export const { record: dlRecord, recorder: dlRecorder, figures: dlFigures, shareRow: dlShareRow } = DS.DelveSession;
export const GsCtx = React.createContext(null);
export const useGs = () => React.useContext(GsCtx);

export const GS = {
  today: 'Tuesday 6 October',
  link: 'https://play.afterpixels.com',
  email: 'you@example.com',
  tax: 'Prices include tax', // no full stop where it stands alone (the user, 2026-11-18); Plans adds one because it runs into the purchase sentence.
  taxShort: 'includes tax',
  purchase: 'Purchases only ever happen on this site; your AI will never ask you to pay.',
  works: 'ChatGPT · Claude · Muse · Grok · Gemini · and more',
};

// Covers: a few flat basic shapes in the cover colours on a cover background. Each declares its ground and how it extends
// when a Cover fills a taller box (design system Cover `fill`, guidelines/game-art-motion.md "Extending a cover"):
// bottom when the shapes stand on the bottom edge, centre when they float. { ground, extend, svg }
export const GS_SVG = (body) => '<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">' + body + '</svg>';
export const GS_ART = {
  delve: { ground: 'wine', extend: 'bottom', svg: GS_SVG('<rect width="160" height="120" fill="#421A28"/><rect x="50" y="40" width="60" height="80" fill="#A390B2"/><circle cx="80" cy="40" r="30" fill="#A390B2"/><rect x="64" y="52" width="32" height="68" fill="#1D1B3A"/><circle cx="80" cy="52" r="16" fill="#1D1B3A"/><rect x="64" y="88" width="32" height="8" fill="#E5A63B"/><rect x="68" y="100" width="24" height="8" fill="#E5A63B"/><rect x="72" y="112" width="16" height="8" fill="#E5A63B"/><rect x="29" y="46" width="6" height="30" fill="#F2EBE0"/><circle cx="32" cy="38" r="8" fill="#D66847"/><rect x="125" y="46" width="6" height="30" fill="#F2EBE0"/><circle cx="128" cy="38" r="8" fill="#D66847"/>') },
  escape: { ground: 'indigo', extend: 'bottom', svg: GS_SVG('<rect width="160" height="120" fill="#1D1B3A"/><rect x="60" y="26" width="44" height="94" fill="#328A88"/><circle cx="94" cy="76" r="5" fill="#E5A63B"/><rect x="22" y="22" width="16" height="16" fill="#F2EBE0"/>') },
  murder: { ground: 'wine', extend: 'centre', svg: GS_SVG('<rect width="160" height="120" fill="#421A28"/><circle cx="72" cy="60" r="30" fill="none" stroke="#D66847" stroke-width="12"/><rect x="114" y="24" width="10" height="72" fill="#F2EBE0"/><rect x="114" y="24" width="10" height="20" fill="#E5A63B"/>') },
  // Daily Groups: four rows of four, one colour a group, as a solved board.
  groups: { ground: 'indigo', extend: 'centre', svg: GS_SVG('<rect width="160" height="120" fill="#1D1B3A"/>' + ['#E5A63B', '#328A88', '#D66847', '#A390B2'].map((c, r) => [0, 1, 2, 3].map((k) => '<rect x="' + (31 + k * 26) + '" y="' + (11 + r * 26) + '" width="20" height="20" fill="' + c + '"/>').join('')).join('')) },
  word: { ground: 'forest', extend: 'centre', svg: '<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice"><rect width="160" height="120" fill="#163328"/><rect x="24" y="44" width="32" height="32" fill="#4CC38A"/><rect x="64" y="44" width="32" height="32" fill="#E5A63B"/><rect class="wd-cover-miss" x="104" y="44" width="32" height="32" fill="#918B80" stroke="#918B80"/></svg>' },
  derelict: { ground: 'indigo', extend: 'centre', svg: GS_SVG('<rect width="160" height="120" fill="#1D1B3A"/><circle cx="100" cy="56" r="32" fill="none" stroke="#A390B2" stroke-width="10"/><rect x="28" y="74" width="20" height="20" fill="#D66847"/><circle cx="40" cy="30" r="4" fill="#F2EBE0"/>') },
  barrow: { ground: 'wine', extend: 'bottom', svg: GS_SVG('<rect width="160" height="120" fill="#421A28"/><path d="M20 120L56 52L92 120Z" fill="#E5A63B"/><path d="M68 120L104 64L140 120Z" fill="#328A88"/><rect x="100" y="20" width="16" height="16" fill="#F2EBE0"/>') },
  casebook: { ground: 'indigo', extend: 'bottom', svg: GS_SVG('<rect width="160" height="120" fill="#1D1B3A"/><rect x="30" y="40" width="18" height="80" fill="#D66847"/><rect x="62" y="28" width="18" height="92" fill="#A390B2"/><rect x="94" y="46" width="18" height="74" fill="#F2EBE0"/><circle cx="128" cy="26" r="12" fill="#E5A63B"/>') },
  hunter: { ground: 'forest', extend: 'bottom', svg: GS_SVG('<rect width="160" height="120" fill="#163328"/><circle cx="52" cy="74" r="26" fill="#E5A63B"/><path d="M40 120L88 50L136 120Z" fill="#A390B2"/><rect x="22" y="104" width="14" height="14" fill="#328A88"/><rect x="128" y="20" width="10" height="10" fill="#F2EBE0"/>') },
};

// Working names: one constant each, so a name changes in one place.
export const GS_NAME = { casebook: 'Casebook', hunter: '36,000 Summers Ago' };

// 'FREE' and 'PASS' render as the system's Free and Locked ("Pass") tags.
// category: one per game, printed as the product page’s cover label (proposed values).
// access: who plays what, held here once. 'daily' free to play (the current edition, a streak, its achievements); 'first' a free player
// gets the game's one first edition; 'pass' only with the Pass. free, first and the card's access tag are derived from it (gsAccess); never type them.
// once: the game has a fixed answer, so a finished play is never started again, with or without a schedule. Read it through gsStartsOver only.
// size: 'tiny' or 'small', mirroring the game spec's size line. A sized game's time chip is derived from it (gsAccess), never typed in tags or a page's facts.long. A game with no size types its own time once.
// edAll: the editions list's H1 and Show option where "Every " + ed[0] doesn't read (Daily Groups).
// edLink: the editions link's own text, where "Every " + ed[0] doesn't read (Daily Groups).
// ed: the game's own word for one of its editions, [singular, plural]. Players never see a platform-wide word.
// real: whether the game is a real After Pixels game. Only Guess, Accuse, Escape, Delve, Where, Chain, Salvage and Common are; every
// other game here is fake, a proof of concept or canned sample content, kept to show a kind of game or page. Nothing on screen reads it.
// a game with real: false is not a product game. Build nothing for it, and read no rule about the product from its pages.
// soon: the game is out for now and coming back. Every card, pick and tile shows it Coming soon, dimmed, with no way in.
export const GS_GAMES = {
  word: { real: true, access: 'daily', name: 'Guess', category: 'PUZZLE', art: 'word', route: 'word', ed: ['word', 'words'], daily: true, once: true, blurb: 'One hidden word a day: find it in six guesses.', tags: ['Daily'], size: 'tiny' },
  groups: { real: false, access: 'pass', name: 'Daily Groups', category: 'PUZZLE', art: 'groups', route: 'groups', ed: ['puzzle', 'puzzles'], edLink: 'See all groups', edAll: 'All groups', daily: true, once: true, blurb: 'Sixteen words hide four groups of four.', tags: ['Daily', '10 min'] },
  mystery: { real: true, access: 'daily', name: 'Accuse', category: 'PUZZLE', art: 'murder', route: 'mystery', ed: ['case', 'cases'], daily: true, once: true, blurb: 'Four suspects, four weapons, four places. Who do you accuse?', tags: ['Daily'], size: 'tiny' },
  escape: { real: true, access: 'first', soon: true, name: 'Escape', category: 'PUZZLE', art: 'escape', route: 'escape', ed: ['room', 'rooms'], blurb: 'The door’s locked and you’re on the wrong side of it.', tags: ['Weekly'], size: 'small' },
  // Casebook is episodic: cases are its editions, with no schedule.
  casebook: { real: false, access: 'pass', name: GS_NAME.casebook, category: 'MYSTERY', art: 'casebook', route: 'casebook', ed: ['case', 'cases'], once: true, blurb: 'Ask the question they haven’t prepared for.', tags: ['25–40 min'] },
  delve: { real: true, access: 'first', name: 'Delve', category: 'ADVENTURE', art: 'delve', route: 'delve', ed: ['run', 'runs'], blurb: 'A new world every week: fight room by room to the villain at its heart.', tags: ['Weekly'], size: 'small' },
  // Chapters are its editions; a free player gets chapter 1. Sample content.
  barrow: { real: false, access: 'first', name: 'The Barrow of Hollowmere', category: 'ADVENTURE', art: 'barrow', route: 'barrow', ed: ['chapter', 'chapters'], edLink: 'All chapters', edAll: 'All chapters', blurb: 'Bring the lost bell home from the barrow. Your hero carries on.', tags: ['Several sessions'] },
  hunter: { real: false, access: 'pass', name: GS_NAME.hunter, category: 'LEARNING', art: 'hunter', route: 'hunter', ed: ['summer', 'summers'], blurb: 'Grey dawn below Chauvet cave. Go where you like.', tags: ['2 hours'] },
};
// Derives a game's free, first and its access tag ('FREE' | 'FIRST' | 'PASS', first in tags) from access, and a sized game's time chip (last in tags).
// a sized game's time chip is its size's chip from the design system (DS.TIME_CHIPS), never typed per game.
export const gsAccess = (g) => { g.free = g.access === 'daily'; g.first = g.access === 'first'; g.tags = [{ daily: 'FREE', first: 'FIRST', pass: 'PASS' }[g.access], ...g.tags.filter((t) => !['FREE', 'FIRST', 'PASS'].includes(t)), ...(g.size ? [DS.TIME_CHIPS[g.size]] : [])]; return g; };
Object.values(GS_GAMES).forEach(gsAccess);
export const GS_GAME_ORDER = ['word', 'groups', 'mystery', 'escape', 'casebook', 'delve', 'barrow', 'hunter'];
// How often a game releases an edition, read from its card tags: 'daily', 'weekly', or null (no schedule). The Daily / Weekly filters use it.
export const gsRhythm = (k) => { const t = GS_GAMES[k].tags; return t.includes('Daily') ? 'daily' : t.includes('Weekly') ? 'weekly' : null; };
export const GS_RHYTHMS = [['daily', 'Daily'], ['weekly', 'Weekly']];
// Every earlier edition of every game that releases them can be played; the Pass decides who.
// Two kinds of game. A daily or weekly edition, and a game with a fixed answer, is played once: a finished one
// shows GS_ONCE_LINE and nothing that starts it. A story or adventure chapter (no schedule, no fixed answer) can be started over
// as a new session, which counts for nothing new. Read everywhere through this.
export const gsStartsOver = (k) => !!k && !!GS_GAMES[k] && !gsRhythm(k) && !GS_GAMES[k].once;
export const GS_ONCE_LINE = 'You’ve played this one. It can’t be played again.';
export const gsGameOfRoute = (route) => GS_GAME_ORDER.find((k) => GS_GAMES[k].route === route) || null;
// Which dailies each plan can play today, and the session of this edition's seeded play. Whether this edition has a play for this
// player is the record's (phThis, gs-history.jsx): Config → This edition and the free seed (cprStore freeNew) act there, not here.
// Daily Groups is Pass-only and Escape's free room is its first edition (cprFirstState), so a free account has neither here.
export const GS_TODAY_PLAYED = {
  out: {},
  free: { word: 'word-today', mystery: 'mystery-today' },
  pass: { word: 'word-today', groups: 'groups-today', mystery: 'mystery-today', escape: 'escape-week' },
};
// A new account (made in the prototype, or Config Account: New): nothing played anywhere.
export const gsFresh = (gs) => { gs = gs || window.gsApi; return !!(gs && gs.user && gs.user.fresh); };
// The one date a Pass ended on: the day this player's own Pass ended (sub.endedOn, set when it ends in the prototype
// or by Config Pass ended: Today), else the sample, 18 September. Every date printed about a Pass ending comes from here.
const GS_ENDED_SAMPLE = new Date(2026, 8, 18);
export const gsEndedOn = (gs) => { gs = gs || window.gsApi; return gs && gs.sub && gs.sub.endedOn ? new Date(gs.sub.endedOn) : GS_ENDED_SAMPLE; };
// Search text: lower case, no apostrophes, and a comma between digits dropped, so 36000 finds 36,000 Summers Ago.
export const gsNorm = (s) => (s || '').toLowerCase().replace(/(\d),(?=\d)/g, '$1').replace(/[’'‘]/g, '').trim();

// Coming soon: a game not out yet, and the Barrow's next chapter, chapter 3; its chip opens the Barrow's page.
export const GS_SOON = [
  { name: 'Derelict', art: 'derelict', line: 'The same game, in science fiction' },
  { name: GS_GAMES.barrow.name, art: 'barrow', line: GS_GAMES.barrow.blurb, label: 'CHAPTER 3', play: 'Play chapter 1', route: 'barrow' },
];

// The share card's link for the games whose deployed card names /discover/<game>.
// Guess and Accuse are the deployed ids of the routes word and mystery.
const GS_LINK_ID = { word: 'guess', mystery: 'accuse' };
export const gsLink = (gid) => 'https://afterpixels.com/' + (['word', 'mystery', 'casebook', 'escape', 'delve', 'barrow'].includes(gid) ? 'discover/' : '') + (GS_LINK_ID[gid] || GS_GAMES[gid].route);
// Required wherever the Barrow's rules material is used (verbatim).
export const GS_BARROW_CREDIT = 'Rules material from the System Reference Document 5.2.1 by Wizards of the Coast LLC, available at https://www.dndbeyond.com/srd, licensed under the Creative Commons Attribution 4.0 International License (https://creativecommons.org/licenses/by/4.0/legalcode).';

// ---- Move lines (1236 move-list delta, owner 2026-10-29: clinical). Each line says what the move was, in the game's own words,
// and holds only what the game's engine and spec allow. Every game writes { label, parts }: the label names the line, the first
// part is what happened, the rest qualify it. Sample plays; the wording follows each game's session-record.ts. ----
const GS_ORD = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];
const gsJoin = (xs) => (xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1]);
// Guess: what each letter of a guess scored, as the game's page says it: "S is in place. L and T are in the word."
// A letter the guess repeats is named by its place ("the second L"), so the two never read as one.
export const gsGuessParts = (word, answer) => {
  const w = word.split(''); const a = answer.split(''); const marks = w.map(() => 'miss'); const left = {};
  a.forEach((ch, i) => { if (w[i] === ch) marks[i] = 'hit'; else left[ch] = (left[ch] || 0) + 1; });
  w.forEach((ch, i) => { if (marks[i] !== 'hit' && left[ch]) { marks[i] = 'near'; left[ch] -= 1; } });
  if (marks.every((m) => m === 'hit')) return ['Every letter is in place'];
  const name = (ch, i) => (w.filter((x) => x === ch).length > 1 ? 'the ' + GS_ORD[w.slice(0, i + 1).filter((x) => x === ch).length - 1] + ' ' + ch : ch);
  const say = (kind, tail) => { const n = w.map((ch, i) => (marks[i] === kind ? name(ch, i) : null)).filter(Boolean); if (!n.length) return null;
    const t = gsJoin(n) + (n.length === 1 ? ' is ' : ' are ') + tail; return t.charAt(0).toUpperCase() + t.slice(1); };
  return [say('hit', 'in place'), say('near', 'in the word'), say('miss', 'not in the word')].filter(Boolean);
};
// A Guess play: each entry is a guess (a word) or a line passed through (the hint, as ['Hint', 'Letter 2 is T.']).
export const gsWordLines = (answer, seq) => { let n = 0; return seq.map((x) => (typeof x === 'string' ? ['Guess ' + (n += 1), x, ...gsGuessParts(x, answer)] : x)); };
// Escape: moves are numbered across moves only (hints and items are not moves). A name sits mid-sentence in lower case.
const gsEsLines = (steps) => { let n = 0; return steps.map((x) => (x[0] === 'Hint' || x[0] === 'Item' ? x : ['Move ' + (n += 1), ...x])); };
export const gsEsHint = (lock, rung, text) => ['Hint', 'The ' + lock, 'Hint ' + rung + ' of 3', text];
// Wrong answers a sample player types: the letters of a four-letter lock, then permutations of the cabinet's four digits.
export const GS_ES_WORDS4 = ['GEAR', 'TIME', 'HAND', 'BELL', 'HOUR', 'SAND', 'WIND', 'DUST'];
const GS_ES_DIG4 = ['1234', '1479', '9147', '4719', '7149', '1947', '4179', '9741', '7491', '1974', '4197', '9471', '7194', '1497', '4917', '9174', '7941', '4971'];
const GS_ES_WORDS5 = ['TRAIN', 'STEAM', 'TRACK', 'PLATE']; const GS_ES_DIG3 = ['123', '482', '907', '256'];
// Delve: a name sits mid-sentence in lower case ("Entered the warren"), as the engine writes it.
const gsDvName = (n) => n.replace(/^The /, 'the ');

// ---- Delve run 1, The Goblin Warren: two sample plays. ----
export const GS_DV_TURNCOAT = 'As the sentries come at you, a scrawny goblin chained to the wall behind them wrenches at his rusted staple, his back striped from the whip. It gives, and he scrambles free and turns on his masters with murder in his eyes.';
// ---- Delve's two seeded plays, written as the dice of a play and turned into their records by the design system's recorder (DelveSession.record) (the arithmetic is the recorder's, never typed). ----
// Run 1 won, Bryn the Fighter in the Goblin Warren: the chime run's obstacle, the sentries, Snaggle, then Grizzletooth (the ultimate and the weakness blow among the attacks).
// SAMPLE: the dice, the damage faces and the foes' rolls back.
const GS_DV_WON_STEPS = [
  ['chk', 'Wisdom', "Search the lock-keeper's niche", 'Perception', 17, 15],
  ['room', 'the chime run'],
  ['chk', 'Strength', null, null, 1, 10, { harm: 2 }],
  ['chk', 'Strength', null, null, 16, 18],
  ['chk', 'Dexterity', 'Gather up the fallen bones', null, 11, 15, { harm: 1 }],
  ['room', 'the warren'],
  ['raw', ['Turn', 'The turncoat joins', GS_DV_TURNCOAT]],
  ['atk', 7, { faces: [3], foe: { roll: 15, faces: [2] } }],
  ['atk', 13, { faces: [3] }],
  ['chk', 'Strength', 'Search the sentries', null, 17, 18, { threat: 1 }],
  ['chk', 'Dexterity', 'Rifle the stolen sacks', null, 20, 18],
  ['room', "Snaggle's den"],
  ['use', 'Gear', 'a healing draught', { heal: 10, foe: { roll: 15, faces: [2] } }],
  ['atk', 15, { faces: [2], foe: { roll: 4, faces: [1] } }],
  ['atk', 15, { faces: [3], foe: { roll: 3, faces: [1] } }],
  ['atk', 18, { faces: [4], foe: { roll: 5, faces: [1] } }],
  ['atk', 15, { faces: [3], foe: { roll: 6, faces: [1] } }],
  ['atk', 14, { faces: [1] }],
  ['raw', ['Gear', 'Took the iron key']],
  ['room', 'the flooded cellar'], ['chk', 'Dexterity', 'Cross the flooded cellar', null, 15, 14],
  ['room', 'the armoury'], ['chk', 'Strength', 'Pry the weapon locker', 'Athletics', 6, 15],
  ['room', 'the well shaft'], ['chk', 'Strength', 'Climb the well shaft', 'Athletics', 12, 12],
  ['room', 'the barracks'], ['chk', 'Wisdom', 'Listen at the barracks door', 'Perception', 8, 12],
  ['room', 'the chapel'], ['chk', 'Intelligence', 'Read the psalm board', null, 13, 12],
  ['room', 'the crypt'], ['chk', 'Strength', 'Shift the crypt lid', 'Athletics', 7, 15],
  ['back', 'the warren'],
  ['raw', ['Lock', 'Opened the bone gate with the iron key']],
  ['room', 'the shrine cavern'],
];
// Bryn's two ends in the shrine cavern: the average run's (the ultimate and the weakness blow among the attacks), and the one won by the ultimate's last blow (the played flask first).
const GS_DV_WON_END = [
  ['atk', 19, { faces: [3], foe: { roll: 5, faces: [1] } }],
  ['use', 'Ability', 'shield bash', { dmg: 8, foe: { roll: 7, faces: [1] } }],
  ['weak', 'A flask of lamp oil', 8],
  ['atk', 17, { faces: [3], foe: { roll: 7, faces: [1] } }],
  ['atk', 14, { faces: [4], foe: { roll: 7, faces: [1] } }],
  ['atk', 15, { faces: [2], foe: { roll: 7, faces: [1] } }],
  ['atk', 15, { faces: [1] }],
];
const GS_DV_WON_BY_USE_END = [
  ['atk', 19, { faces: [3], foe: { roll: 5, faces: [1] } }],
  ['weak', 'A flask of lamp oil', 8],
  ['atk', 17, { faces: [3], foe: { roll: 7, faces: [1] } }],
  ['atk', 14, { faces: [3], foe: { roll: 7, faces: [1] } }],
  ['atk', 15, { faces: [3], foe: { roll: 7, faces: [1] } }],
  ['atk', 15, { faces: [2], foe: { roll: 7, faces: [1] } }],
  ['use', 'Ability', 'shield bash', { dmg: 8 }],
];
export const GS_DV_WON = dlRecord('Bryn the Fighter', 24, [...GS_DV_WON_STEPS, ...GS_DV_WON_END], { name: 'delve' });
export const GS_DV_WON_BY_USE = dlRecord('Bryn the Fighter', 24, [...GS_DV_WON_STEPS, ...GS_DV_WON_BY_USE_END], { name: 'delve-won-by-use' });
// Run 1 in progress, Wren the Rogue: the sentries beaten and Snaggle hurt.
const GS_DV_LIVE = dlRecord('Wren the Rogue', 22, [
  ['room', 'the chime run'],
  ['chk', 'Dexterity', null, null, 3, 18, { harm: 1 }],
  ['chk', 'Dexterity', null, null, 13, 18, { harm: 1 }],
  ['room', 'the warren'],
  ['raw', ['Gear', 'Took a pepper pouch']],
  ['raw', ['Turn', 'The turncoat joins', GS_DV_TURNCOAT]],
  ['atk', 14, { faces: [2], foe: { roll: 3, faces: [1] } }],
  ['atk', 14, { faces: [3] }],
  ['chk', 'Dexterity', 'Search the sentries', null, 12, 15],
  ['chk', 'Intelligence', 'Study the wall scratchings', null, 19, 18],
  ['chk', 'Dexterity', 'Climb to the skeleton on the high ledge', null, 20, 18],
  ['room', "Snaggle's den"],
  ['atk', 14, { faces: [2], foe: { roll: 9, faces: [1] } }],
  ['atk', 18, { faces: [3], foe: { roll: 4, faces: [1] } }],
], { name: 'delve-live' });
export const GS_DV_ENDINGS = ['Elsie rescued', 'Too late: the chant was completed', 'Fell in the warren'];

// ---- Escape No. 1, The Clockmaker’s Study (par 30). GS_ES1 is the room's deployed text (content/escape/1.v3.json); GS_ES1_LINES is a
// sample play of it, written as the engine writes a line: a typed try keeps what was typed, a mechanism names its parts. ----
export const GS_ES1 = {
  bench: 'A workbench scattered with tools. On a tray sits a train of four brass gears with 20, 9, 3 and 11 teeth. The crank turns the 20-tooth gear, which turns the 9, which turns the 3, which turns the 11. The tray reads “One tooth, one letter.” Below it, a drawer with a four-letter lock.',
  clock: 'A tall case clock, stopped, its hands stiff. There is a winding hole in its face.',
  cabinet: 'A glass cabinet with a four-digit lock. Through the glass, four pocket watches hang on tagged chains: Thursday’s shows nine o’clock, Monday’s seven, Wednesday’s one, Tuesday’s four. A brass plate on the frame: “My code is my watches’ hours, Monday to Thursday.”',
  portrait: 'A girl of about ten, reaching up to a tall clock, a locket at her throat lost in the gloom. Beneath, in Ezra’s hand: “Ada.”',
  fire: 'Cold ashes in an iron grate. The panelling beside it is carved with tiny gears, too shadowed to make out.',
  door: 'A narrow oak door, hidden in the panelling until now, with a four-letter lock.',
  drawer: 'Inside the drawer lies a small brass key, its bow shaped like a clock face.',
  diary: 'Among the pocket watches lies a page torn from Ezra’s diary: “Ada went to live with her mother across the sea. Her train left at four o’clock. I said goodbye to her on the platform a quarter of an hour before it went, and stood there alone until it had gone. I stopped every clock in the house that day. Set the case clock to the moment I said goodbye, and this room will show you where I am.”',
  clockWound: 'A tall case clock, wound but silent. Its hands now turn freely: the hour hand to any hour, the minute hand to the hour, quarter past, half past or quarter to.',
  hands: 'The hands click home at a quarter to four, and the case clock begins to tick. The cloud outside breaks.',
};
const GS_ES1_LINES = gsEsLines([
  ['Examined the workbench', GS_ES1.bench],
  ['Tried GEAR on the workbench drawer', 'Wrong'],
  gsEsHint('workbench drawer', 1, 'Count the gears’ teeth, and read each count as a letter.'),
  ['Tried TICK on the workbench drawer', GS_ES1.drawer],
  ['Item', 'Picked up the brass winding key', 'A small brass key, its bow shaped like a clock face.'],
  ['Examined the case clock', GS_ES1.clock],
  ['Used the brass winding key on the case clock', 'Used up', GS_ES1.clockWound],
  ['Examined the glass cabinet', GS_ES1.cabinet],
  ['Tried 1479 on the cabinet lock', 'Wrong'],
  ['Tried 7419 on the cabinet lock', GS_ES1.diary],
  ['Set the clock hands: Hour hand 3, Minute hand 45', GS_ES1.hands],
  ['Examined the portrait', GS_ES1.portrait],
  ['Examined the fireplace', GS_ES1.fire],
  ['Examined the oak door', GS_ES1.door],
  ['Tried TOCK on the oak door lock', 'Out'],
]);

// ---- Casebook, Case 1: The Last Night at Gull Point (deployed case; this play of it is sample). Turn codes: F search found, N search found nothing, Q question,
// H evidence shown and the story stood, B lie exposed, A the accusation (unnumbered). ----
export const GS_CB_REC = [
  { c: 'F', act: 'Search', what: 'Searched the hotel bar', out: 'Found the bar ledger' },
  { c: 'F', act: 'Search', what: 'Searched the harbour noticeboard', out: 'Found the ferry notice' },
  { c: 'F', act: 'Search', what: 'Searched the lighthouse stairs', out: 'Found a green silk scarf, Pike’s broken watch' },
  { c: 'F', act: 'Search', what: 'Searched Pike’s office', out: 'Found a letter of dismissal, a partnership deed, Pike’s will' },
  { c: 'Q', act: 'Question', what: 'Asked Maeve Doyle about Tobias Pike' },
  { c: 'B', act: 'Show evidence', what: 'Showed the bar ledger to Maeve Doyle', out: 'Lie exposed' },
  { c: 'B', act: 'Show evidence', what: 'Showed the ferry notice to Tobias Pike', out: 'Lie exposed' },
  { c: 'Q', act: 'Question', what: 'Asked Dr. Celia Rourke about Pike’s broken watch' },
  { c: 'B', act: 'Show evidence', what: 'Showed a green silk scarf to Dr. Celia Rourke', out: 'Lie exposed' },
  { c: 'H', act: 'Show evidence', what: 'Showed Pike’s will to Dr. Celia Rourke', out: 'Their story stood' },
  { c: 'B', act: 'Show evidence', what: 'Showed What Tobias heard to Dr. Celia Rourke', out: 'Lie exposed' },
  { c: 'A', act: 'Accusation', what: 'Dr. Celia Rourke', out: 'Right' },
];
// The session page's rows: numbered turns, then the accusation.
const gsCbLines = (rec) => rec.map((r, i) => (r.c === 'A' ? ['Accused ' + r.what, r.out] : ['Turn ' + (i + 1), r.what, ...(r.out ? [r.out] : [])]));
// Case 1 as Config → This edition picks it (GS_ED_SIDS.casebook). SAMPLES, the same case and culprit. Hard: all 16 turns used, every lie exposed, still right.
// Failed: seven turns, then a wrong accusation.
export const GS_CB_HARD = [
  ...GS_CB_REC.slice(0, 5),
  { c: 'H', act: 'Show evidence', what: 'Showed a letter of dismissal to Maeve Doyle', out: 'Their story stood' },
  { c: 'Q', act: 'Question', what: 'Asked Tobias Pike about the ferry' },
  { c: 'H', act: 'Show evidence', what: 'Showed a partnership deed to Tobias Pike', out: 'Their story stood' },
  ...GS_CB_REC.slice(5, 11),
  { c: 'Q', act: 'Question', what: 'Asked Maeve Doyle about the harbour' },
  { c: 'H', act: 'Show evidence', what: 'Showed a green silk scarf to Maeve Doyle', out: 'Their story stood' },
  GS_CB_REC[11],
];
export const GS_CB_FAILED = [...GS_CB_REC.slice(0, 7), { c: 'A', act: 'Accusation', what: 'Tobias Pike', out: 'Wrong' }];

// Session records: sample plays.
export const GS_SESSIONS = {
  // Delve run 1 won, Bryn the Fighter.
  delve: {
    kind: 'delve', gid: 'delve', game: 'Delve', art: 'delve', result: 'Elsie rescued', date: 'Monday 5 October',
    figures: dlFigures(GS_DV_WON, 24),
    tracks: { progress: 12, threat: GS_DV_WON.threat, threatMax: 12 },
    lines: GS_DV_WON.lines, detail: GS_DV_WON.detail,
    endings: GS_DV_ENDINGS, reached: 'Elsie rescued',
    // What the session page's sheet and run card read (the design system's DelveSession): the setting, the hero, the tracks' ends, abilities used, inspiration.
    setting: 'The Goblin Warren', end: 'won', hero: 'Bryn the Fighter', hpMax: 24, threat: GS_DV_WON.threat, threatMax: 12, lightName: 'the torch', light: 1, lightMax: 6, sheet: { used: { 'Shield bash': 1 }, insp: true },
    share: 'Elsie rescued', foeMax: { "snaggle's den": 27, 'the shrine cavern': 44 },
    shareLines: ['The Goblin Warren', 'Bryn the Fighter · ✅ Elsie rescued · ' + GS_DV_WON.rolls + ' rolls', dlShareRow(GS_DV_WON)],
  },
  // Guess and Accuse tell one story per game on every surface: today's play, its in-progress form and one earlier play.
  'word-today': {
    kind: 'puzzle', gid: 'word', game: 'Guess', art: 'word', number: 34, answer: 'STILL', hints: 1, result: 'Solved in 3 of 6', date: GS.today,
    share: 'Solved in 3 of 6',
    lines: gsWordLines('STILL', ['CRANE', 'SLATE', ['Hint', 'Letter 2 is T.'], 'STILL']),
  },
  // Sample plays for the session page (1236). No. 32, the hard play (pushes the guess count to the limit, 6 of 6): solved on the sixth and last guess with the hint; after ROBOT only
  // letter 4 was green, so the hint gave letter 1. No. 30, lost: the SHA_E trap, four letters in place from guess 2 to 6.
  'word-hard': {
    kind: 'puzzle', gid: 'word', game: 'Guess', art: 'word', number: 32, answer: 'FLOOR', hints: 1, result: 'Solved in 6 of 6', date: 'Sunday 4 October',
    share: 'Solved in 6 of 6',
    lines: gsWordLines('FLOOR', ['CRANE', 'ROBOT', ['Hint', 'Letter 1 is F.'], 'FROGS', 'FLOAT', 'FLOUR', 'FLOOR']),
  },
  'word-failed': {
    kind: 'puzzle', gid: 'word', game: 'Guess', art: 'word', number: 30, answer: 'STEAL', loss: true, hints: 1, result: 'Failed', date: 'Friday 2 October',
    share: 'Failed',
    lines: gsWordLines('STEAL', ['CRANE', ['Hint', 'Letter 4 is A.'], 'METAL', 'PETAL', 'DECAL', 'SEPAL', 'SHOAL']),
  },
  // This week's room, No. 1 The Clockmaker’s Study, played on Tuesday: escaped in 28 min, under par, 1 hint, 2 wrong tries.
  'escape-week': {
    kind: 'puzzle', gid: 'escape', game: 'Escape', art: 'escape', result: 'Escaped in 28 min, under par', date: GS.today,
    figures: ['28 min, under par', '1 hint', '2 wrong tries'],
    share: 'Escaped in 28 min, under par', shareLines: ['Escape No. 1 · escaped in 28 min, under par · 1 hint 💡 · 2 wrong tries'],
    lines: GS_ES1_LINES,
  },
  'word-1005': {
    kind: 'puzzle', gid: 'word', game: 'Guess', art: 'word', number: 33, answer: 'CHAIN', result: 'Solved in 4 of 6', date: 'Monday 5 October',
    share: 'Solved in 4 of 6',
    lines: gsWordLines('CHAIN', ['CRANE', 'CHANT', 'CHAIR', 'CHAIN']),
  },
  // Daily Groups. Fish 🟦, weather 🟨, music 🟪, fence 🟩. Share rows hide every word.
  'groups-today': {
    kind: 'puzzle', gid: 'groups', game: 'Daily Groups', art: 'groups', result: 'All 4 groups, 1 mistake', date: GS.today,
    figures: ['4 of 4 groups', '1 mistake'], share: 'All 4 groups, 1 mistake',
    shareHead: 'Daily Groups #88 · 1 mistake', rows: ['🟪🟦🟦🟦', '🟦🟦🟦🟦', '🟨🟨🟨🟨', '🟪🟪🟪🟪', '🟩🟩🟩🟩'],
    lines: [['Try 1', 'BASS · PIKE · CARP · SOLE', 'One away'], ['Try 2', 'PIKE · CARP · SOLE · PERCH', 'Found: fish'],
      ['Try 3', 'FROST · MIST · HAIL · SLEET', 'Found: weather'], ['Try 4', 'BASS · CHORD · SCALE · NOTE', 'Found: music'], ['Try 5', 'RAIL · GATE · POST · PANEL', 'Found: parts of a fence']],
  },
  'groups-1005': {
    kind: 'puzzle', gid: 'groups', game: 'Daily Groups', art: 'groups', result: 'All 4 groups, no mistakes', date: 'Monday 5 October',
    figures: ['4 of 4 groups', 'No mistakes'], share: 'All 4 groups, no mistakes',
    shareHead: 'Daily Groups #87 · no mistakes', rows: ['🟨🟨🟨🟨', '🟦🟦🟦🟦', '🟩🟩🟩🟩', '🟪🟪🟪🟪'],
    lines: [['Try 1', 'OAK · ASH · ELM · YEW', 'Found: trees'], ['Try 2', 'JACK · KING · QUEEN · ACE', 'Found: playing cards'],
      ['Try 3', 'MARS · VENUS · PLUTO · EARTH', 'Found: planets'], ['Try 4', 'BOW · STERN · DECK · HULL', 'Found: parts of a ship']],
  },
  // Case 1, The Last Night at Gull Point, solved.
  casebook: {
    kind: 'case', gid: 'casebook', game: GS_NAME.casebook, art: 'casebook', result: 'Solved', date: 'Monday 5 October',
    figures: ['11 of 16 turns', '4 of 4 lies exposed', 'You accused Dr. Celia Rourke'], share: 'Solved',
    shareLines: ['Casebook: The Last Night at Gull Point', '✅ solved · 11 of 16 turns · 4 lies exposed'],
    lines: gsCbLines(GS_CB_REC),
  },
};
// This edition's play as Config → This edition picks it (gsEdPick): Average, Hard (every try and hint used, still won) or Failed.
// Same edition, same answer as today's play and its in-progress form. A game with no entry for a pick keeps its seeded play.
// now: the line and bar its library now card prints where it is not the seeded play's (CprPzNow reads it, else the game's own `done`).
Object.assign(GS_SESSIONS, {
  // Hard pushes to the limit: the guess count (6 of 6, the last guess) with the hint taken.
  'word-today-hard': { ...GS_SESSIONS['word-today'], result: 'Solved in 6 of 6', share: 'Solved in 6 of 6',
    lines: gsWordLines('STILL', ['CRANE', 'SLATE', ['Hint', 'Letter 2 is T.'], 'STOOL', 'STALL', 'SKILL', 'STILL']) },
  'word-today-failed': { ...GS_SESSIONS['word-today'], loss: true, result: 'Failed', share: 'Failed',
    lines: gsWordLines('STILL', ['CRANE', 'SLATE', ['Hint', 'Letter 2 is T.'], 'STALL', 'SPILL', 'SKILL', 'SWILL']) },
  // Hard pushes to the limit: the mistakes (3, the most a win allows) and the tries (7). Item length is unspecced, so words stay as they are.
  'groups-today-hard': { ...GS_SESSIONS['groups-today'], now: { line: 'You found all four groups with three mistakes, and no hints.', bar: ['4 of 4 groups', 4, 4] }, result: 'All 4 groups, 3 mistakes', share: 'All 4 groups, 3 mistakes', figures: ['4 of 4 groups', '3 mistakes'],
    shareHead: 'Daily Groups #88 · 3 mistakes', rows: ['🟪🟦🟦🟦', '🟦🟦🟦🟦', '🟨🟨🟨🟪', '🟨🟨🟨🟨', '🟪🟪🟪🟩', '🟪🟪🟪🟪', '🟩🟩🟩🟩'],
    lines: [['Try 1', 'BASS · PIKE · CARP · SOLE', 'One away'], ['Try 2', 'PIKE · CARP · SOLE · PERCH', 'Found: fish'], ['Try 3', 'FROST · MIST · HAIL · NOTE', 'One away'], ['Try 4', 'FROST · MIST · HAIL · SLEET', 'Found: weather'],
      ['Try 5', 'CHORD · SCALE · NOTE · RAIL', 'One away'], ['Try 6', 'BASS · CHORD · SCALE · NOTE', 'Found: music'], ['Try 7', 'RAIL · GATE · POST · PANEL', 'Found: parts of a fence']] },
  'groups-today-failed': { ...GS_SESSIONS['groups-today'], now: { line: 'You found 2 of the 4 groups before your fourth mistake.', bar: ['2 of 4 groups', 2, 4] }, loss: true, result: '2 of 4 groups', share: '2 of 4 groups', figures: ['2 of 4 groups', '4 mistakes'],
    shareHead: 'Daily Groups #88 · 4 mistakes', rows: ['🟪🟦🟦🟦', '🟦🟦🟦🟦', '🟨🟨🟨🟪', '🟨🟨🟨🟨', '🟪🟪🟪🟩', '🟪🟩🟩🟪'],
    lines: [['Try 1', 'BASS · PIKE · CARP · SOLE', 'One away'], ['Try 2', 'PIKE · CARP · SOLE · PERCH', 'Found: fish'], ['Try 3', 'FROST · MIST · HAIL · NOTE', 'One away'], ['Try 4', 'FROST · MIST · HAIL · SLEET', 'Found: weather'],
      ['Try 5', 'CHORD · SCALE · NOTE · RAIL', 'One away'], ['Try 6', 'NOTE · RAIL · GATE · BASS', 'Not a group']] },
});
Object.assign(GS_SESSIONS, {
  'casebook-hard': { ...GS_SESSIONS.casebook, figures: ['16 of 16 turns', '4 of 4 lies exposed', 'You accused Dr. Celia Rourke'], lines: gsCbLines(GS_CB_HARD) },
  'casebook-failed': { ...GS_SESSIONS.casebook, loss: true, result: 'Wrong accusation', share: 'Wrong accusation', figures: ['7 of 16 turns', '2 of 4 lies exposed', 'You accused Tobias Pike'],
    shareLines: ['Casebook: The Last Night at Gull Point', '❌ wrong accusation · 7 of 16 turns · 2 lies exposed'], lines: gsCbLines(GS_CB_FAILED) },
});
// Each game's finished play of this edition, by what Config → This edition picks: the one source every surface reads (gsEdPick).
// A pick a game cannot have is absent (Escape has no losing outcome); Escape's average follows Config → Escape. live: the in-progress form of a game with no PZ entry.
export const GS_ED_SIDS = {
  word: { average: 'word-today', hard: 'word-today-hard', failed: 'word-today-failed' },
  groups: { average: 'groups-today', hard: 'groups-today-hard', failed: 'groups-today-failed' },
  mystery: { average: 'mystery-today-avg', hard: 'mystery-today-hard', failed: 'mystery-today' },
  escape: { hard: 'escape-hard' },
  delve: { average: 'delve', hard: 'delve-hard', failed: 'delve-fallen', live: 'delve-live', 'won-by-use': 'delve-won-by-use', 'lost-no-roll': 'delve-lost-no-roll', 'long-run': 'delve-route-25', 'long-live': 'delve-route-20-live', 'five-moments': 'delve-five-moments' },
  casebook: { average: 'casebook', hard: 'casebook-hard', failed: 'casebook-failed' },
};
// How a finished session reads in a row: a loss (`loss`) is bad, anything else is ok.
export const gsSessStatus = (s) => ({ kind: s.live ? 'live' : s.loss ? 'bad' : 'ok', label: s.result });
// The finished play Config → This edition picks for a game, or null to keep the seeded one.
export const gsEdPick = (gid, gs) => { gs = gs || window.gsApi; const e = gs && gs.review && gs.review.ed; return (e && GS_ED_SIDS[gid] && GS_ED_SIDS[gid][e]) || null; };
// This edition in progress (Config: This week, or today): the record so far. No sharing until it ends.
Object.assign(GS_SESSIONS, {
  'word-live': { kind: 'puzzle', gid: 'word', game: 'Guess', art: 'word', number: 34, answer: 'STILL', live: true, result: 'In progress', date: GS.today, share: null,
    lines: gsWordLines('STILL', ['CRANE', 'SLATE']) },
  'groups-live': { kind: 'puzzle', gid: 'groups', game: 'Daily Groups', art: 'groups', live: true, result: 'In progress', date: GS.today, figures: ['2 of 4 groups', '1 mistake'], share: null,
    lines: [['Try 1', 'BASS · PIKE · CARP · SOLE', 'One away'], ['Try 2', 'PIKE · CARP · SOLE · PERCH', 'Found: fish'], ['Try 3', 'FROST · MIST · HAIL · SLEET', 'Found: weather']] },
  'escape-live': { kind: 'puzzle', gid: 'escape', game: 'Escape', art: 'escape', live: true, result: 'In progress', date: GS.today, share: null,
    lines: GS_SESSIONS['escape-week'].lines.slice(0, 4) },
  // Delve run 1 in progress, Wren the Rogue.
  'delve-live': { ...GS_SESSIONS.delve, live: true, result: 'In progress', figures: dlFigures(GS_DV_LIVE, 22), tracks: { progress: 4, threat: GS_DV_LIVE.threat, threatMax: 12 }, lines: GS_DV_LIVE.lines, detail: GS_DV_LIVE.detail, reached: null, share: null, shareLines: null,
    hero: 'Wren the Rogue', hpMax: 22, threat: GS_DV_LIVE.threat, light: 2, foeMax: { "snaggle's den": 27 }, sheet: { used: {}, insp: true } },
});
// In progress, nothing played yet: each game's begun play, `<game>-begun`, the `<game>-live` play with no moves. Config → This edition sets
// review.begun beside week 'live'; every surface that opens the in-progress play reads its id through gsLiveSid.
export const gsBegunId = (sid) => sid.replace(/-live$/, '-begun');
export const gsLiveSid = (sid, gs) => { gs = gs || window.gsApi; const b = gsBegunId(sid); return gs && gs.review && gs.review.begun && GS_SESSIONS[b] ? b : sid; };
Object.assign(GS_SESSIONS, {
  'word-begun': { ...GS_SESSIONS['word-live'], lines: [] },
  'groups-begun': { ...GS_SESSIONS['groups-live'], figures: ['0 of 4 groups', 'No mistakes'], lines: [] },
  'escape-begun': { ...GS_SESSIONS['escape-live'], lines: [] },
  'delve-begun': { ...GS_SESSIONS['delve-live'], figures: ['Threat 0/12', '0 rolls', 'HP 22/22'], tracks: { progress: 0, threat: 0, threatMax: 12 }, lines: [], threat: 0, light: 6, sheet: { used: {}, insp: true } },
});
// The old earlier-room id reads this week's.
GS_SESSIONS['escape-0928'] = GS_SESSIONS['escape-week'];

export const gsLapsed = (gs) => gs.view !== 'pass' && !!gs.sub.hadPass;
// A session's date is its play's, written onto it from the play log (gs-history.jsx).
export const gsSessDate = (s) => s.date;

// The scroller: the phone frame's screen when forced-mobile, else the document.
const gsScroller = () => document.querySelector('.kit-phone-screen') || document.scrollingElement || document.documentElement;
export const gsScrollTop = () => { gsScroller().scrollTop = 0; };

// ---- Results: one formatter per game. Every result line (rows, session pages, the now card) is built here from the play's facts. ----
export const gsMis = (n) => (n === 0 ? 'no mistakes' : n === 1 ? '1 mistake' : n + ' mistakes');
export const GS_RESULT = {
  word: (r) => (r.ok ? 'Solved in ' + r.guesses + ' of 6' : 'Failed'),
  groups: (r) => (r.found === 4 ? 'All 4 groups, ' + gsMis(r.mistakes) : r.found + ' of 4 groups'),
  mystery: (r) => (r.ok ? 'Solved' : 'Failed'),
  // Escape has no lost outcome: every room can be finished. par: 'under par' | 'at par' | 'over par'.
  escape: (r) => 'Escaped in ' + r.min + ' min, ' + r.par,
  casebook: (r) => (r.ok ? 'Solved' : 'Wrong accusation'),
  // The setting's own ending words (The Goblin Warren).
  delve: (r) => ({ won: 'Elsie rescued', ritual: 'Too late: the chant was completed', fell: 'Fell in the warren' })[r.end],
  // A restarted day (no ending) reads Not finished.
  hunter: (r) => (r.restarted ? 'Not finished' : 'Finished'),
};

// ---- Escape: what the room records beyond the moves, read by the session page and the now card (app/gs-escape.jsx). ----
// Par and the either-or exit are the room's; a mechanism's part count is the lock's. A typed lock answers only Open or Wrong.
export const GS_ES1_PAR = 30;
export const GS_ES1_CLOSED = { 'oak door lock': 'The chimney hatch' };
export const GS_ES_PARTS = { 'clock hands': 2 };
// Each finished play: its time and the minute each lock gave way, in the order they opened; esParts: a mechanism's
// wrong settings as [right, of], keyed by move. The in-progress play is this week's cut short, so it reads this week's minutes.
GS_SESSIONS['escape-week'].esTimes = { min: 28, opened: [6, 17, 19, 28] };
// Sample plays of this week's room, staged by Config → Escape (review.escape) and This edition: Hard. Exactly par counts as under.
GS_SESSIONS['escape-par'] = { ...GS_SESSIONS['escape-week'], result: GS_RESULT.escape({ min: 30, par: 'under par' }), share: GS_RESULT.escape({ min: 30, par: 'under par' }),
  figures: ['30 min, on par', '1 hint', '2 wrong tries'], shareLines: ['Escape No. 1 · escaped in 30 min, on par · 1 hint 💡 · 2 wrong tries'], esTimes: { min: 30, opened: [7, 18, 21, 30] } };
GS_SESSIONS['escape-over'] = { ...GS_SESSIONS['escape-week'], result: GS_RESULT.escape({ min: 41, par: 'over par' }), share: GS_RESULT.escape({ min: 41, par: 'over par' }),
  figures: ['41 min, over par', '4 hints', '7 wrong tries'], shareLines: ['Escape No. 1 · escaped in 41 min, over par · 4 hints 💡 · 7 wrong tries'],
  esTimes: { min: 41, opened: [9, 27, 34, 41] }, esParts: { 12: [1, 2] },
  lines: gsEsLines([
    ['Examined the workbench', GS_ES1.bench],
    ['Tried GEAR on the workbench drawer', 'Wrong'],
    ['Tried TIME on the workbench drawer', 'Wrong'],
    gsEsHint('workbench drawer', 1, 'Count the gears’ teeth, and read each count as a letter.'),
    ['Tried TICK on the workbench drawer', GS_ES1.drawer],
    ['Item', 'Picked up the brass winding key', 'A small brass key, its bow shaped like a clock face.'],
    ['Examined the case clock', GS_ES1.clock],
    ['Examined the glass cabinet', GS_ES1.cabinet],
    ['Tried 1479 on the cabinet lock', 'Wrong'],
    gsEsHint('cabinet lock', 1, 'Each watch has a day on its tag. The plate says what order to read them in.'),
    ['Tried 9147 on the cabinet lock', 'Wrong'],
    gsEsHint('cabinet lock', 2, 'Put the watches in order Monday to Thursday, then read the hour each one shows.'),
    ['Tried 4719 on the cabinet lock', 'Wrong'],
    gsEsHint('cabinet lock', 3, 'Monday 7, Tuesday 4, Wednesday 1, Thursday 9. The answer is 7419.'),
    ['Tried 7419 on the cabinet lock', GS_ES1.diary],
    ['Used the brass winding key on the case clock', 'Used up', GS_ES1.clockWound],
    ['Set the clock hands: Hour hand 4, Minute hand 45', '1 of 2 hands click into place.'],
    ['Set the clock hands: Hour hand 3, Minute hand 45', GS_ES1.hands],
    ['Examined the portrait', GS_ES1.portrait],
    ['Examined the fireplace', GS_ES1.fire],
    ['Examined the oak door', GS_ES1.door],
    ['Tried TICK on the oak door lock', 'Wrong'],
    ['Tried TOCK on the oak door lock', 'Out'],
  ]) };
// The hard play: a run built to the Escape spec's limits, to test every Escape surface. Hard pushes to the limit: all six locks, each with all
// three hints taken (18 hints, the most six locks give); the cabinet lock (typed) takes seventeen wrong tries; the clock hands (a mechanism)
// answer each setting with a count; a three-digit time (117 min, over par). No lock is forced: canon draws no forced lock. The desk and map case
// are invented, and so are their hints (the drawer, cabinet, clock and door hints are the deployed room's). Wrong-try and hint counts are counted from the lines.
GS_SESSIONS['escape-hard'] = (() => {
  const L = []; let n = 0; let wrong = 0; const parts = {};
  const mv = (what, res, more) => { n += 1; if (res === 'Wrong') wrong += 1; L.push(more ? [what, res, more] : [what, res]); };
  const tryOn = (lock, code, res) => mv('Tried ' + code + ' on the ' + lock, res || 'Wrong');
  const setHands = (h, m, lit) => { mv('Set the clock hands: Hour hand ' + h + ', Minute hand ' + m, lit === 2 ? 'Both hands click home.' : lit + ' of 2 hands click into place.');
    if (lit < 2) { wrong += 1; parts[n] = [lit, 2]; } };
  const hint = (lock, rung, text) => L.push(gsEsHint(lock, rung, text));
  mv('Examined the workbench', 'Gears of four sizes lie by the drawer.');
  tryOn('workbench drawer', 'GEAR'); hint('workbench drawer', 1, 'Count the gears’ teeth, and read each count as a letter.');
  tryOn('workbench drawer', 'TIME'); hint('workbench drawer', 2, 'Follow the gears from the crank, one to the next. A is 1, B is 2, and so on.');
  tryOn('workbench drawer', 'KCIT'); hint('workbench drawer', 3, '20 is T, 9 is I, 3 is C, 11 is K. The answer is TICK.');
  tryOn('workbench drawer', 'TICK', 'The drawer slides open.');
  L.push(['Item', 'Picked up the brass winding key', 'A small brass key, its bow shaped like a clock face.']);
  mv('Examined the glass cabinet', 'Seven watches behind glass, each stopped.');
  GS_ES_DIG4.slice(0, 9).forEach((c) => tryOn('cabinet lock', c)); hint('cabinet lock', 1, 'Each watch has a day on its tag. The plate says what order to read them in.');
  GS_ES_DIG4.slice(9, 13).forEach((c) => tryOn('cabinet lock', c)); hint('cabinet lock', 2, 'Put the watches in order Monday to Thursday, then read the hour each one shows.');
  GS_ES_DIG4.slice(13, 17).forEach((c) => tryOn('cabinet lock', c)); hint('cabinet lock', 3, 'Monday 7, Tuesday 4, Wednesday 1, Thursday 9. The answer is 7419.');
  tryOn('cabinet lock', '7419', 'The cabinet door swings open.');
  mv('Examined the case clock', 'Its hands are stopped; the winding hole is empty.');
  mv('Used the brass winding key on the case clock', 'Used up', GS_ES1.clockWound);
  setHands(5, 30, 0); hint('clock hands', 1, 'The moment to set is written on something kept in the glass cabinet.');
  setHands(3, 30, 1); setHands(4, 45, 1); hint('clock hands', 2, 'What the glass cabinet holds tells of a goodbye said a quarter of an hour before four o’clock.');
  setHands(3, 15, 1); setHands(4, 15, 0); hint('clock hands', 3, 'A quarter to four: set the hour hand to 3 and the minute hand to 45.');
  setHands(3, 45, 2);
  mv('Examined the writing desk', 'A three-dial lock on the lid.');
  tryOn('writing desk lock', GS_ES_DIG3[0]); hint('writing desk lock', 1, 'Look at what the blotter on the desk has been pressed against.');
  tryOn('writing desk lock', GS_ES_DIG3[1]); hint('writing desk lock', 2, 'Three marks show on the blotter. Read them from left to right.');
  tryOn('writing desk lock', GS_ES_DIG3[2]); hint('writing desk lock', 3, 'The marks read 7, 3 and 1. The answer is 731.');
  tryOn('writing desk lock', '731', 'The lid lifts.');
  mv('Examined the map case', 'A five-letter lock under the railway map.');
  tryOn('map case lock', GS_ES_WORDS5[0]); hint('map case lock', 1, 'The map marks one station in red.');
  tryOn('map case lock', GS_ES_WORDS5[1]); hint('map case lock', 2, 'Follow the line that runs to the red station. What do passengers call it?');
  tryOn('map case lock', GS_ES_WORDS5[2]); hint('map case lock', 3, 'The line to the red station is a route. The answer is ROUTE.');
  tryOn('map case lock', 'ROUTE', 'The drawer opens on a ticket.');
  mv('Examined the oak door', 'Four letters, and the ticket fits the slot.');
  tryOn('oak door lock', 'TICK'); hint('oak door lock', 1, 'Since the clock started, the light shows things it did not before. Look again at what the beam crosses.');
  tryOn('oak door lock', 'TCOK'); hint('oak door lock', 2, 'The beam touches four things in turn, and each shows a letter. Read them in the beam’s order.');
  tryOn('oak door lock', 'KCOT'); hint('oak door lock', 3, 'The workbench shows T and the cabinet shows C. The answer is TOCK.');
  tryOn('oak door lock', 'TOCK', 'Out');
  const r = GS_RESULT.escape({ min: 117, par: 'over par' }); const hints = L.filter((x) => x[0] === 'Hint').length;
  return { ...GS_SESSIONS['escape-week'], result: r, share: r, figures: ['117 min, over par', hints + ' hints', wrong + ' wrong tries'],
    shareLines: ['Escape No. 1 · escaped in 117 min, over par · ' + hints + ' hints 💡 · ' + wrong + ' wrong tries'], lines: gsEsLines(L),
    esTimes: { min: 117, opened: [6, 38, 59, 71, 96, 117] }, esParts: parts };
})();

// A row's result in its forms, longest first (ListRow): the short form is the score alone, or the game's own short word.
export const gsForms = (s) => {
  let m; if (!s) return s;
  if ((m = /^(?:Solved|Escaped) in (.+)$/.exec(s))) return [s, m[1]];
  if ((m = /^All 4 groups, (.+)$/.exec(s))) return [s, m[1][0].toUpperCase() + m[1].slice(1)];
  if ((m = /^Found in (.+)$/.exec(s)) || (m = /^All 5 wrecks, (.+)$/.exec(s))) return [s, m[1]];
  if ((m = /^Solved, (.+)$/.exec(s))) return [s, m[1][0].toUpperCase() + m[1].slice(1)];
  // a fallen Delve run's row reads "Fallen" in place of "Fell in the warren" when the row itself is under 440px wide (not the screen), so the library's plays column shows "Fallen" at every screen width and History only on narrow phones; ListRow picks the form from the row's width.
  if (s === 'Fell in the warren') return [s, 'Fallen'];
  if (/ (is|are) ready$/.test(s)) return [s, 'Ready'];
  if (/^Done (today|this week)$/.test(s) || /^(Every|Free) \w+ done$/.test(s)) return [s, 'Done'];
  return s;
};

