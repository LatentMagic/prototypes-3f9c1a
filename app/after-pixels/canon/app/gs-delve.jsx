// ============================================================================
// After Pixels — Delve in canon: the now card on its library game page, the session page's body (the design system's DelveSession, given
// the open roll and turn from the route and the phone layout from the width) and the sample plays staged by States. The session parts, the
// run's reader and the sample-run recorder are the design system's (design-system/components/session/delve.jsx). Styles: app/gs-delve-now.css.
// Reads the run's record (GS_SESSIONS.delve and its copies in app/gs-data.jsx). Loads after app/gs-word.jsx.
// ============================================================================
import React from 'react';
import { DS, useGs, GS_SESSIONS, GS_DV_TURNCOAT, GS_DV_WON_BY_USE, gsEdPick, gsLiveSid, dlRecord, dlFigures, dlShareRow } from './gs-data.jsx';
import { LbNowCard } from './gs-library.jsx';
import { DV_NEXT } from './gs-delve-library.jsx';
import { GS_SESSION_BODY, GS_SESSION_QUIET } from './registry.js';

// Delve's session parts and what the now card draws with (the ending word, the stop box, the die, the width hook) are statics of DelveSession.
const DL = DS.DelveSession;

// ---- The session page's own part, under the shared head: the design system's DelveSession, opening on the roll or turn the route names
// (a die pressed on the now card) and drawing the map's marks three to a row on a phone. ----
const DlBody = ({ s }) => { const gs = useGs();
  return <DS.DelveSession s={s} roll={gs.route && gs.route.roll} turn={gs.route && gs.route.turn} phone={gs.width < DL.phoneWidth} />; };

// ---- The now card on Delve's library game page, once this week's run is played or started: the shared frame (LbNowCard), with the
// session page's ending word as its result and the run's latest stops over its key moments in place of the line and bar. No sheet, no held roll. Nothing in the picture is pressable: the card opens the session page.
// a stop is drawn as the session page's map draws it (a 28px number box, a return keeping its back-arrow) and is never shrunk or wrapped; the row shows the latest stops that fit at the session map's pitch (a 44px column and a 6px gap), up to 12, so a phone card shows fewer.
// from 5 stops the boxes spread edge to edge on the card's content width; fewer sit centred at a 56px gap, wider than the session map's 32px (the user, 2026-11-26: "on 2-4 can we have a slighter greater spread?"), and never wider than the card.
// the key dice are the session page's 44px, centred on the card, the latest first, each named beneath; a run with no key moment draws no dice row, so the card keeps no gap where it would stand.
// a run started with no stop yet (nothing played) draws one stop box, [1], centred as the other stops are, and no dice row; "not started" is its own state, DlNowEmpty (the user, 2026-11-26: "i dont mind that we show just a [1] once its started ... the \"not started\" is just sort of its own state").
const DL_NOW_MAX = 12; const DL_NOW_GAP_FEW = 56;
// The roll that ended an overrun run is named "Latest roll" under its die, first among its names, whatever the held roll's title says.
const dlNowNames = (kickers) => DL.title(kickers.map((x) => x === DL.ends.overrun ? DL.ends.live : x)).split(' · ');
// the not-started card's picture is its own: the run's rooms as one strip of boxes on one row, none lit, as it was before the Now card took the latest stops. A strip too narrow for numbers (under 20px a room) draws each room as a small tick.
const DL_NOW_NUM_MIN = 20;
const useDlNowWide = (n) => { const ref = React.useRef(null); const measure = React.useCallback((el) => el.clientWidth / n >= DL_NOW_NUM_MIN, [n]); return [ref, DL.useWidth(ref, measure, true)]; };
const DlNowRooms = ({ rooms }) => { const [ref, numbered] = useDlNowWide(rooms);
  return (<div className="dl-now-rooms" role="img" aria-label={'No room entered yet'}>
    <div className="dl-now-strip"><div ref={ref} className="dl-now-boxes">{DL.emptyStops(rooms).map((st) => (numbered
      ? <span key={st.i} className={DL.num(st, '')}>{st.num}</span>
      : <i key={st.i} className="dl-now-tick" />))}</div>
      </div></div>); };
const dlNowFit = (el) => Math.max(1, Math.floor((el.clientWidth + DL.map.inset * 2 + DL.map.gap) / (DL.map.col + DL.map.gap)));
// the key dice stand in one row at every width, in equal columns (no wider than 96px each, a few dice centred as one group), each die centred over its name; the names stay on one line while every name fits its column, else every name takes two lines together (each word on its own line), so no die's name is shorter than another's (the user, 2026-11-27: "it's one row", "even across them all"). The fit is measured on the page's own font, and again once fonts arrive.
const DL_KEY_COL = 96; const DL_KEY_GAP = 4;
const DlNowKeys = ({ m, keys }) => { const ref = React.useRef(null); const n = keys.length; const [two, setTwo] = React.useState(false);
  const names = keys.map((r) => dlNowNames(m.mom[r.t].kickers)); const sig = names.map((x) => x.join('|')).join('/');
  React.useLayoutEffect(() => { const el = ref.current; if (!el) return undefined;
    const read = () => { const col = (el.clientWidth - DL_KEY_GAP * (n - 1)) / n; const cs = getComputedStyle(el.querySelector('.dl-now-name')); const ctx = document.createElement('canvas').getContext('2d');
      ctx.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; setTwo(!names.every((x) => x.every((t) => ctx.measureText(t).width <= col))); };
    read(); const ro = new ResizeObserver(read); ro.observe(el); if (document.fonts && document.fonts.ready) document.fonts.ready.then(read); return () => ro.disconnect(); }, [sig, n]);
  return (<div ref={ref} className={'dl-now-keys' + (two ? ' is-two' : '')} style={{ '--k': n, '--col': DL_KEY_COL + 'px', '--kgap': DL_KEY_GAP + 'px' }}>{keys.map((r, i) => (
    <span key={r.t} className="dl-now-key"><DL.Die r={r} size={44} even /><span className="dl-now-name">{names[i].map((k) => <span key={k} className="dl-now-k">{k.split(' ').map((w, j) => <React.Fragment key={j}>{j > 0 && ' '}<span>{w}</span></React.Fragment>)}</span>)}</span></span>))}</div>); };
const DlNowPic = ({ m }) => {
  const ref = React.useRef(null); const fit = DL.useWidth(ref, dlNowFit, DL_NOW_MAX);
  const shown = m.stops.length ? m.stops.slice(-Math.min(DL_NOW_MAX, fit)) : DL.emptyStops(1);
  const keys = m.turns.filter((r) => m.mom[r.t]).reverse();
  const few = shown.length <= DL.map.few;
  return (<div ref={ref} className="dl-now-pic" role="group" aria-label="The way you went">
    <div className={'dl-now-stops' + (few ? ' is-few' : '')} style={{ '--n': shown.length, '--few': DL_NOW_GAP_FEW + 'px' }} role="img" aria-label={m.stops.length ? 'The last ' + shown.length + ' stops' : 'The run has started, no stop yet'}>
      {shown.map((st) => <span key={st.i} className={DL.num(st, '')}>{st.back && <DL.BackArrow />}{st.num}{m.lostMark && m.lostMark.stop === st.i && <span className="dl-now-loss" role="img" aria-label={DL.say(m.lostMark)}><DL.Die r={m.lostMark} size={30} /></span>}</span>)}</div>
    {keys.length > 0 && <DlNowKeys m={m} keys={keys} />}
  </div>);
};
// The Now card of a run not started: the week's title (label: a free first run passes its own), five empty rooms whatever the edition's room count, none lit, Play, the next run. No line and no tag: the empty rooms say it (user, 2026-11-08, "looks fine").
// laterWeek: the free player's card once a later week is current: no Play, and the Pass sentence (passText) in the slot.
const DL_EMPTY_ROOMS = 5;
export const DlNowEmpty = ({ label, title, next, onPlay, laterWeek }) => (
  <LbNowCard gid="delve" className="dl-now" label={label} title={title} play={onPlay} next={next}
    {...(laterWeek ? { bare: true, pass: 'nostop', passText: 'Play it with the Pass.' } : {})}>
    <div className="dl-now-route"><DlNowRooms rooms={DL_EMPTY_ROOMS} /></div>
  </LbNowCard>);
export const DlNow = ({ s: wk, label, sids = ['delve', 'delve-live'], next = 'Next run: ' + DV_NEXT, pass }) => {
  const gs = useGs(); const sid = wk.end ? gsEdPick('delve', gs) || sids[0] : gsLiveSid(sids[1], gs); const s = GS_SESSIONS[sid]; const m = React.useMemo(() => DL.read(s), [s]);
  const open = () => gs.go('session', { id: sid });
  const result = m.end === 'live' ? { kind: 'live', label: 'In progress' } : { kind: m.end === 'won' ? 'ok' : 'bad', label: DL.word(m) };
  return (
    <LbNowCard gid="delve" className="dl-now" label={label} title={wk.title} result={result} open={() => open()} next={next} pass={pass}>
      <div className="dl-now-route"><DlNowPic m={m} /></div>
    </LbNowCard>
  );
};

// ---- Hooks into the app: the session page's body and quiet head (app/gs-session.jsx). The head names the run's setting. ----
export const registerDelve = () => {
  GS_SESSION_BODY.delve = (p) => <DlBody key={p.sid} {...p} />;
  GS_SESSION_QUIET.delve = (s, ed) => ({ label: s.game, h1: (ed && ed.title) || s.setting || s.game });
};

// Load-time code, run by main.jsx in index.html's old tag order.
export function initGsDelve() {
// ---- Sample plays beside the seeded ones, staged by States. Each is written as the dice of a play and turned into its record by the design system's recorder (DelveSession.record). ----
// A replay of the won run: the same play, marked so the shared session head carries the Replay tag.
GS_SESSIONS['delve-replay'] = { ...GS_SESSIONS.delve, replay: true };
const dvPlay = (rec, hpMax, base, more = {}) => ({ ...base, hpMax, lines: rec.lines, detail: rec.detail, threat: rec.threat, figures: dlFigures(rec, hpMax, more.threatMax || base.threatMax || 12), tracks: { ...base.tracks, threat: rec.threat }, ...more });
const dvTurn = ['raw', ['Turn', 'The turncoat joins', GS_DV_TURNCOAT]];
// A run that fell: Bryn loses to the goblin sentries after the chime run, every blow of his missing.
const dvFallen = dlRecord('Bryn the Fighter', 24, [
  ['chk', 'Wisdom', "Search the lock-keeper's niche", 'Perception', 12, 15, { harm: 1 }], ['room', 'the chime run'],
  ['chk', 'Strength', null, null, 3, 15, { harm: 2 }], ['chk', 'Strength', null, null, 17, 18], ['chk', 'Dexterity', 'Gather up the fallen bones', null, 13, 15, { harm: 1 }],
  ['room', 'the warren'], dvTurn,
  ['atk', 6, { foe: { roll: 14, faces: [3, 3] } }], ['atk', 5, { foe: { roll: 15, faces: [3, 2] } }], ['atk', 1, { foe: { roll: 16, faces: [3, 3] } }], ['atk', 4, { foe: { roll: 14, faces: [3, 3] } }],
], { name: 'delve-fallen' });
GS_SESSIONS['delve-fallen'] = dvPlay(dvFallen, 24, { ...GS_SESSIONS.delve, loss: true, end: 'fallen', result: 'Fell in the warren', reached: 'Fell in the warren', share: 'Fell in the warren', shareLines: null, light: 4, tracks: { progress: 3, threatMax: 12 }, sheet: { used: {}, insp: false } });
// A first run lost on its first room's story turn, with no roll or use anywhere: the route is that one room, ending on the loss cross (`lostOff`).
// SAMPLE: the room and the harm; the record keeps no turn for the story harm.
GS_SESSIONS['delve-lost-no-roll'] = { ...GS_SESSIONS.delve, loss: true, end: 'fallen', lostOff: { name: 'Collapsing tunnel', harm: 24 }, result: 'Fell in the warren', reached: 'Fell in the warren', share: 'Fell in the warren', shareLines: null,
  figures: ['Threat 0/12', '0 rolls', 'HP 0/24'], tracks: { progress: 1, threat: 0, threatMax: 12 }, threat: 0, sheet: { used: {}, insp: true }, lines: [['Room', 'Entered the warren']], detail: {} };
GS_SESSIONS['delve-no-roll-live'] = { ...GS_SESSIONS['delve-lost-no-roll'], live: true, loss: false, end: null, lostOff: null, result: 'In progress', figures: ['Threat 0/12', '0 rolls', 'HP 24/24'], lines: [['Room', 'Entered the gate'], ['Room', 'Entered the warren']] };
GS_SESSIONS['delve-no-roll-lost'] = { ...GS_SESSIONS['delve-lost-no-roll'], lines: [['Room', 'Entered the gate'], ['Room', 'Entered the warren']] };
// A run of Cold Sleep (edition 2) lost to the medbay's story turn: the crank panel deals 5 damage and the hero has 5 hit points. Its last room, the medbay, ends on the loss cross (`lostOff`).
// SAMPLE: the room order and rolls.
const dvStory = dlRecord('Wren the Rogue', 22, [
  ['room', 'the cryo deck'], ['chk', 'Intelligence', 'Read the wake log', null, 15, 15], ['chk', 'Dexterity', 'Slip the frozen vent', null, 5, 15, { harm: 4 }],
  ['room', 'the armoury'], ['chk', 'Strength', 'Pry the locker', null, 7, 15, { harm: 6 }], ['chk', 'Wisdom', 'Listen for the hunt', null, 11, 15, { threat: 1 }], ['chk', 'Dexterity', 'Force the cage', null, 4, 15, { harm: 7 }],
  ['room', 'the medbay'],
], { name: 'delve-story-fall' });
GS_SESSIONS['delve-story-fall'] = dvPlay(dvStory, 22, { ...GS_SESSIONS.delve, loss: true, end: 'fallen', lostOff: { name: 'Crank panel', harm: 5 }, setting: 'Cold Sleep', hero: 'Wren the Rogue', threatMax: 12, lightName: null, light: 0, lightMax: 0, foeMax: {},
  result: 'Fell in the medbay', reached: 'Fell in the medbay', share: 'Fell in the medbay', shareLines: null, tracks: { progress: 3, threatMax: 12 }, sheet: { used: {}, insp: false } }, { figures: dlFigures({ ...dvStory, hp: 0 }, 22) });
// The won play whose last turn is a use: the average run's play to the shrine cavern, then the flask, hits, and Bryn's ultimate (one use a run, kept for last) taking Grizzletooth's last health.
// Its sheet marks the ultimate used. Picked by its states only: it is no Config → This edition option.
GS_SESSIONS['delve-won-by-use'] = dvPlay(GS_DV_WON_BY_USE, 24, GS_SESSIONS.delve, { shareLines: ['The Goblin Warren', 'Bryn the Fighter · ✅ Elsie rescued · ' + GS_DV_WON_BY_USE.rolls + ' rolls', dlShareRow(GS_DV_WON_BY_USE)] });
// The hard play (Wren, a +1 dagger in every attack): every room, going back seven times, twenty stops in all, a natural 1 and a natural 20, three tries at a forced lock, ended overrun by the threat.
// Its natural 20 in Snaggle's den (the second roll there, a heavy attack) is also its biggest hit, so one roll earns Best roll and Biggest hit and the held roll reads "Best roll · Biggest hit".
// SAMPLE: it carries the fullest attack the game allows, the d20 and five parts (delve.md, Fighting a foe: the attack stat, proficiency, the weapon's magic bonus, the escalation die, less the heavy attack's cut),
// and a critical hit's damage, the d4 rolled twice with each flat part added once (the stat, the magic bonus, the rogue's heavy bonus of 4).
// The threat is full on the run's last turn and not before: seven goings back and five paid costs (one on the natural 1, one for each try at the lock, one on the last roll).
// `overrunBack` is the variant whose last going back fills it, with no roll after (ending on the loss cross): the lock costs one more.
const dvHardSteps = (overrunBack) => [
  ['chk', 'Wisdom', "Search the lock-keeper's niche", 'Perception', 1, 10, { harm: 2, threat: 1 }], ['room', 'the chime run'],
  ['chk', 'Dexterity', null, null, 8, 15, { harm: 1 }], ['chk', 'Dexterity', 'Check the chime wires', null, 16, 18], ['chk', 'Dexterity', 'Gather up the fallen bones', null, 9, 15, { harm: 1 }],
  ['room', 'the warren'], dvTurn,
  ['atk', 14, { faces: [2], foe: { roll: 6, faces: [1] } }], ['atk', 4, { foe: { roll: 11, faces: [1] } }], ['atk', 3, { foe: { roll: 15, faces: [1] } }], ['atk', 3, { foe: { roll: 4, faces: [1] } }], ['atk', 8, { faces: [3] }],
  ['back', 'the chime run'], ['chk', 'Intelligence', 'Read the chime wires', null, 13, 15, { harm: 1 }],
  ['back', 'the warren'], ['room', "Snaggle's den"],
  ['atk', 8, { faces: [3], foe: { roll: 9, faces: [1] } }], ['atk', 20, { heavy: true, faces: [4, 4], foe: { roll: 8, faces: [1] } }], ['atk', 12, { faces: [4] }],
  ['back', 'the warren'], ['back', "Snaggle's den"], ['chk', 'Wisdom', 'Listen at the den door', null, 11, 15, { harm: 1 }],
  ['back', 'the warren'],
  ['chk', 'Strength', 'Force the bone gate', null, 9, 15, { harm: 1, threat: 1 }], ['chk', 'Strength', 'Force the bone gate', null, 8, 15, { harm: 1, threat: 1 }],
  overrunBack ? ['chk', 'Strength', 'Force the bone gate', null, 14, 15, { threat: 2 }] : ['chk', 'Strength', 'Force the bone gate', null, 15, 15, { threat: 1 }],
  ['back', 'the chime run'], ['chk', 'Dexterity', 'Slip past the chime wires', null, 15, 18],
  ['room', 'the flooded cellar'], ['chk', 'Dexterity', 'Cross the flooded cellar', null, 14, 15],
  ['room', 'the armoury'], ['chk', 'Intelligence', "Read the maker's marks", null, 12, 10],
  ['room', 'the shrine of the drowned saint'], ['chk', 'Wisdom', "Hear the saint's bell", null, 15, 15], ['chk', 'Constitution', 'Hold your breath', null, 14, 15],
  ['room', 'the well shaft'], ['chk', 'Strength', 'Climb the well shaft', null, 12, 10], ['chk', 'Dexterity', 'Slip the rope', null, 17, 18],
  ['room', 'the barracks'], ['chk', 'Dexterity', 'Slip past the sleeping guard', null, 16, 18],
  ['room', 'the chapel'], ['chk', 'Wisdom', 'Listen at the altar', null, 14, 15], ['chk', 'Intelligence', 'Read the psalm board', null, 13, 10],
  ['room', 'the crypt'], ['chk', 'Dexterity', 'Pick the crypt lock', null, 15, 18],
  ['room', 'the bone pit'], ['chk', 'Strength', 'Cross the bone pit', null, 18, 18], ['chk', 'Dexterity', 'Slip the trap', null, 11, 10],
  ['room', 'the watchtower'],
  ['chk', 'Dexterity', 'Cross the watchtower', null, 14, 15],
  ['back', 'the warren'],
  ...(overrunBack ? [] : [['chk', 'Wisdom', 'Find the way out', null, 11, 15, { threat: 1 }]]),
];
const dvHardBase = { ...GS_SESSIONS.delve, loss: true, end: 'overrun', result: 'Too late: the chant was completed', reached: 'Too late: the chant was completed', share: 'Too late: the chant was completed', shareLines: null,
  hero: 'Wren the Rogue', foeMax: { 'the shrine cavern': 44 },
  // The light is The Midas Vault's (content/delve/7.v2.json), borrowed so the sheet carries the longest light name an edition has.
  lightName: 'the watchman\'s round', light: 0, lightMax: 9, tracks: { progress: 20, threatMax: 12 }, sheet: { used: {}, insp: false } };
const dvHard = dlRecord('Wren the Rogue', 22, dvHardSteps(false), { magic: 1, name: 'delve-hard' });
GS_SESSIONS['delve-hard'] = dvPlay(dvHard, 22, { ...dvHardBase, foeMax: { ...dvHardBase.foeMax, "snaggle's den": 27 } });
// The hard play with a last going-back to the warren (The chant +1) that filled the threat: no roll or use in that room, so the run ends on the loss cross.
const dvOver = dlRecord('Wren the Rogue', 22, dvHardSteps(true), { magic: 1, name: 'delve-overrun-back' });
GS_SESSIONS['delve-overrun-back'] = dvPlay(dvOver, 22, { ...dvHardBase, foeMax: { ...dvHardBase.foeMax, "snaggle's den": 27 }, lostOff: { over: true, name: 'Going back' } });
// A run in the Briar Keep (edition 3, content/delve/3.v1.json) that has climbed the thorn stair, a hazard of health 4: a partial success, a failure, a success, and the success that beats it.
// The rooms before the stair and the briar knight's blows are sample; the route follows the edition's order.
// noEd: the library lists one run (the Goblin Warren), so this sample names its own setting rather than that run's title.
const dvHazard = dlRecord('Hal the Woodcutter', 24, [
  ['chk', 'Intelligence', 'Read the rhyme on the gatepost', null, 17, 15],
  ['room', 'the rose walk'], ['chk', 'Dexterity', 'Climb the garden wall to the sundial', null, 16, 15],
  ['room', 'the well court'], ['chk', 'Charisma', 'Flatter the witch', null, 13, 15, { harm: 1 }],
  ['room', 'the great hall'],
  ['atk', 10, { faces: [2], foe: { roll: 4, faces: [1] } }], ['atk', 12, { faces: [3], foe: { roll: 13, faces: [2] } }], ['atk', 14, { faces: [2] }],
  ['room', 'the thorn stair'],
  ['chk', 'Strength', null, null, 11, 15], ['chk', 'Strength', null, null, 6, 15], ['chk', 'Strength', null, null, 15, 15], ['chk', 'Strength', null, null, 16, 15],
], { threatMax: 14, name: 'delve-hazard' });
GS_SESSIONS['delve-hazard'] = dvPlay(dvHazard, 24, { ...GS_SESSIONS.delve, noEd: true, date: 'Monday 12 October', live: true, loss: false, end: 'won', result: 'In progress', reached: null, share: null, shareLines: null,
  setting: 'The Briar Keep', hero: 'Hal the Woodcutter', threatMax: 14, lightName: null, light: 0, lightMax: 0, foeMax: {}, tracks: { progress: 4, threatMax: 14 }, sheet: { used: {}, insp: true } });

}
