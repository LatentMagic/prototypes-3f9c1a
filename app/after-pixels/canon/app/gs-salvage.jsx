// ============================================================================
// After Pixels — Salvage in canon: the plays on the invented edition 21, held here once as move lists, and the session body's registration.
// The page's parts (the sea, the haul and the kit on the shared session card) and the game's rules that work a play out from its moves are the
// design system's SalvageSession (design-system/components/session/salvage.jsx); this file runs each list through DS.SalvageSession.read.
// The plays: won (salvage-today), hard (salvage-today-hard), lost (salvage-today-failed), in progress (salvage-live).
// gs-where-chain-salvage.jsx builds those four sessions, the now card, the history and the chat from them. An earlier edition's
// session carries no play and keeps the plain result and list (SalvageSession with no play).
// ============================================================================
import React from 'react';
import { DS } from './gs-data.jsx';
import { GS_SESSION_BODY } from './registry.js';

// What the engine's rules fix, read back from the design system: the sea's wrecks, the dives allowed, the tools, the result words, the share text.
export const SLV_WRECKS = DS.SalvageSession.rules.wrecks;
export const SLV_DIVES = DS.SalvageSession.rules.dives;
export const SLV_ALL = DS.SalvageSession.rules.tools;
export const SLV_RESULT = DS.SalvageSession.result;
export const slvShareLinesOf = DS.SalvageSession.shareLines;

const slvDive = (s) => s.split(' ').map((d) => ({ dive: d }));
// Won in 16 of 20 dives, all three tools used. Hard: the same won play with four more misses before its last wreck, so the win comes on the 20th dive.
const SLV_WON_HEAD = [{ sonar: { axis: 'col', name: 'G' } }, ...slvDive('A5 B5 C5 D5'), { detector: 'F4' }, ...slvDive('D3 E3 F3 G3'),
  { net: { axis: 'row', name: 6, from: 'left' } }, ...slvDive('G6 H6 G7 G8 H8')];
export const SLV_MOVES = {
  begun: [],
  won: [...SLV_WON_HEAD, ...slvDive('C3 C2 C1')],
  hard: [...SLV_WON_HEAD, ...slvDive('A1 H1 H2 A8 C3 C2 C1')],
  // Lost: all 20 dives spent with two wrecks not raised; the dragnet not used.
  lost: [...slvDive('A1 B1 C1 C2 D3 E3 F3 G3 A5 B5 C5 D5'), { sonar: { axis: 'row', name: 8 } }, { detector: 'G5' }, ...slvDive('H4 F5 G6 G7 E8 F8 A8 B8')],
  // In progress: 9 dives, sonar and detector used, a hit on the wreck in column C.
  live: [{ sonar: { axis: 'col', name: 'A' } }, ...slvDive('A5 B5 C5 D5'), { detector: 'E4' }, ...slvDive('D3 E3 F3 G3 C1')],
};
export const SLV_PLAYS = Object.fromEntries(Object.entries(SLV_MOVES).map(([fx, moves]) => [fx, DS.SalvageSession.read(moves)]));
// A play as it stood after its nth dive (the tools used before it included).
export const slvPlayAt = (fx, n) => { let c = 0; const at = SLV_MOVES[fx].findIndex((m) => m.dive && ++c === n); return DS.SalvageSession.read(SLV_MOVES[fx].slice(0, at + 1)); };
const SlvSessBody = ({ s }) => <DS.SalvageSession s={s} play={SLV_PLAYS[s.fx]} />;

export const initGsSalvage = () => { GS_SESSION_BODY.salvage = SlvSessBody; };
