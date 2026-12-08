// ============================================================================
// After Pixels — Accuse's seed data in canon: the case below and the plays of it. The session page's body (the notebook, the board and
// the panel, then Every move) is the design system's AccuseSession (design-system/components/session/accuse.jsx).
// Every session of Accuse is a play of the one case below, the deployed edition 1 case (ski-lodge cast): the earlier editions' plays too (pzSession in
// gs-puzzles-library.jsx). The now card (gs-accuse-now.jsx) reuses the panel's two cards.
// ============================================================================
import React from 'react';
import { DS, GS, GS_SESSIONS } from './gs-data.jsx';
import { GS_SESSION_BODY } from './registry.js';

const ACC_CASE = {
  no: 64,
  // The deployed case's scene, word for word: the setting's description, then who the victim was (case-generator.ts).
  scene: [{ id: 'scene', name: 'The scene', text: 'An avalanche has blocked the only road down the mountain, and the guests are stuck at the Edelweiss Lodge until the snowploughs come. Klaus Berger had raised the prices, called in old debts and insulted every one of his guests at dinner.' }],
  suspects: [['Mr Piers Fairfax', 'A land agent who wants to build a hotel where the lodge stands.'], ['Toby Lang', 'A young instructor whose job depends on Berger’s mood.'],
    ['Anneliese Berger', 'His wife, who wants a divorce he refuses to give.'], ['Rick Dawson', 'A champion skier whose medal Berger said was won by cheating.']],
  weapons: [['Hunting knife', 'With a short, sharp blade.'], ['Bottle of schnapps', 'Strong, and nearly full.'], ['Snow shovel', 'Steel-edged.'],
    ['Climbing rope', 'Red, and very strong.']],
  places: [['Great hall', 'Antlers over a stone fireplace.'], ['Games room', 'A dartboard and a chess table.'], ['Cable car hut', 'A cold hut at the top of the lift.'],
    ['Cellar bar', 'Low, warm and full of pipe smoke.']],
  clues: ['Whoever carried the snow shovel was not in the games room.', 'The killer was in the cable car hut.', 'Anneliese Berger was not in the great hall.',
    'Anneliese Berger carried the snow shovel.', 'Rick Dawson was in the cellar bar.'],
  hints: ['Anneliese Berger was not in the games room.', 'Whoever carried the snow shovel was not in the great hall.'],
  truth: ['Anneliese Berger', 'Snow shovel', 'Cable car hut'],
};
// A second case on edition 13's museum-gala cast, for Config → This edition "hard" only. Hard pushes to the limit: both hints used, the longest
// suspect name ("Lady Clementine Hartwell", three lines on a 390px phone), the longest weapon ("Poisoned toffee apple", cases 16 and 34), the longest
// place ("Portrait corridor", case 53), a clue line of 71 chars (the deployed longest is 73) and an 85-char suspect description (case 2). Weapon, place,
// clues and hints are edited from the deployed case 13 to carry them, and it still solves to one answer.
const ACC_CASE_13 = {
  scene: [{ id: 'scene', name: 'The scene', text: 'The city’s richest people have come in evening dress to see the museum’s new treasures, and the doors were locked at nine. Sir Basil had paid for every treasure in the building, and he had just accused one of his guests of selling him a fake without saying which.' }],
  suspects: [['Lady Clementine Hartwell', 'His sister, who has run the museum for twenty years and is afraid of being sent away.'], ['Mr Owen Price', 'A night watchman with a gambling problem.'],
    ['Dr Marion Pike', 'The curator, who chose every piece and would be ruined by a fake.'], ['Mr Teodor Lukas', 'A dealer who sold Sir Basil many of his finest pieces.']],
  weapons: [['Velvet rope', 'Unhooked from the barriers.'], ['Poisoned toffee apple', 'Sticky, and bitter underneath.'], ['Ceremonial sword', 'With a jewelled handle.'],
    ['Marble bust', 'The head of a Roman emperor.']],
  places: [['Grand foyer', 'Where the guests were greeted.'], ['Butterfly room', 'Glass cases of pinned wings.'], ['Dinosaur hall', 'A great skeleton under the dome.'],
    ['Portrait corridor', 'Where old portraits stare down from the walls.']],
  clues: ['The killer handled the poisoned toffee apple.', 'Whoever was in the portrait corridor handled the poisoned toffee apple.', 'Dr Marion Pike was in the dinosaur hall.',
    'Mr Teodor Lukas was not in the portrait corridor.', 'Lady Clementine Hartwell was in the butterfly room.'],
  hints: ['The killer was in the portrait corridor.', 'Mr Teodor Lukas was not the killer.'],
  truth: ['Mr Owen Price', 'Poisoned toffee apple', 'Portrait corridor'],
};
export const ACC_TRUTH = ACC_CASE.truth;
const accLow = (x) => x.charAt(0).toLowerCase() + x.slice(1);
// A wrong accusation gets one part wrong: part 0 the suspect, 1 the weapon, 2 the place.
export const accWrong = (part) => ACC_TRUTH.map((t, k) => (k === part ? [ACC_CASE.suspects, ACC_CASE.weapons, ACC_CASE.places][k].map((c) => c[0]).find((n) => n !== t) : t));
// A play of the case: the hints taken (0 to 2) and the accusation (suspect, weapon, place), or none while the case is open.
export const accSession = ({ no, date, hints, pick, cs = ACC_CASE }) => {
  const live = !pick; const right = !live && pick.every((x, i) => x === cs.truth[i]);
  // As the deployed record writes them: each hint labelled "Hint", and the accusation as one marked part per card, "Rick Dawson: Wrong".
  const hintLines = cs.hints.slice(0, hints).map((h) => ['Hint', h]);
  const accPart = (x, k) => (k ? 'the ' + accLow(x) : x) + ': ' + (x === cs.truth[k] ? 'Right' : 'Wrong');
  const lines = live ? hintLines : [...hintLines, ['Accusation', ...pick.map(accPart)]];
  const result = DS.AccuseSession.read({ acc: { live, right } }).r.word;
  // Share text as the game spec gives it: the verdict and the hints taken; a failed case adds a line marking each part, never naming a card.
  const shareLines = live ? null : [
    'Accuse No. ' + no + ' · ' + result.toLowerCase() + (hints ? ' · ' + hints + (hints === 1 ? ' hint ' : ' hints ') + '💡'.repeat(hints) : ''),
    ...(right ? [] : [['suspect', 'weapon', 'place'].map((k, i) => k + ' ' + (pick[i] === cs.truth[i] ? '✓' : '✗')).join(' · ')])];
  return { kind: 'puzzle', gid: 'mystery', game: 'Accuse', art: 'murder', number: no, date, hints, live, loss: !live && !right, result, share: live ? null : result,
    shareLines, lines, acc: { hints, pick, live, right, cs } };
};

// A session of another sid starts the notebook shut again.
const AccBody = ({ s, sid }) => <DS.AccuseSession key={sid} s={s} />;

// Today's edition in each play the demo bar and Config → This edition pick, its in-progress form and one earlier case. Today's seeded
// play is the failed one (an accusation with the suspect wrong, after two hints). Earlier editions: pzSession (gs-puzzles-library.jsx).
export const initGsAccuse = () => {
  GS_SESSION_BODY.mystery = AccBody;
  Object.assign(GS_SESSIONS, {
    'mystery-today': accSession({ no: ACC_CASE.no, date: GS.today, hints: 2, pick: ['Rick Dawson', 'Snow shovel', 'Cable car hut'] }),
    'mystery-today-avg': accSession({ no: ACC_CASE.no, date: GS.today, hints: 0, pick: ACC_TRUTH }),
    'mystery-today-hard': accSession({ no: ACC_CASE.no, date: GS.today, hints: 2, pick: ACC_CASE_13.truth, cs: ACC_CASE_13 }),
    'mystery-live': accSession({ no: ACC_CASE.no, date: GS.today, hints: 1, pick: null }),
    'mystery-begun': accSession({ no: ACC_CASE.no, date: GS.today, hints: 0, pick: null }),
    'mystery-1004': accSession({ no: 62, date: 'Sunday 4 October', hints: 1, pick: ACC_TRUTH }),
  });
};
