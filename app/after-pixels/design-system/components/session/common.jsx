import React from 'react';
import { SessionCard } from './shared/session-card.jsx';
import { SessionMoves } from './shared/session-moves.jsx';
// Common's session parts (1236). Theme: earned colour. A thread's item tiles stay grey until its connection is named, then take the thread's
// own colour from Common's cover (orange, teal, lilac); a thread not named stays grey. Green is for the result statement alone. Joe's picks
// from the 2026-11-03 rounds. One card on the shared session card: "Completed" top left, the board (a row of four item tiles per thread, its
// connection under them, its points at the end), and beside it (under it on a phone) the score and the five guesses. Every move follows,
// closed. A session carries the play it replays (`play`), which CommonSession.read replays, writing the record's lines too.
// Moved from canon's gs-common.jsx and gs-where-chain-salvage.jsx (cmPlay) as they were; canon registers CommonSession as Common's body.
// Styles: common.css.

const CM_PTS = [5, 3, 2, 1];
const cmCount = (n) => n + (n === 1 ? ' point' : ' points');
const CM_HOW = { found: 'Found', passed: 'Passed', lost: 'Out of guesses' };
// Lines follow the platform's record: a thread opens with Item 1, a wrong guess is followed by the item it shows, and a closed thread reads
// Connection, How it fits, then its points. A thread the run out closes before it opens gets its heading and closing lines, no item.
const cmPlay = ({ c, m }, live) => {
  const t = c.map((x, k) => ({ k, items: x.items, link: x.link, shown: 0, state: 'waiting', pts: 0, at: 0 }));
  const pool = []; const lines = [];
  const open = (k) => { if (!t[k]) return; t[k].state = 'open'; t[k].shown = 1; lines.push(['Thread ' + (k + 1)], ['Item 1', c[k].items[0]]); };
  const close = (x, how, pts) => { if (x.state === 'waiting') lines.push(['Thread ' + (x.k + 1)]);
    x.state = how; x.pts = pts; lines.push(['Connection', c[x.k].link], ['How it fits', c[x.k].fits], [CM_HOW[how], cmCount(pts)]); };
  const runOut = () => t.forEach((x) => { if (x.state === 'open' || x.state === 'waiting') close(x, 'lost', 0); });
  open(0);
  m.forEach(([k, a, right]) => {
    const x = t[k];
    if (a === 'more') { x.shown += 1; lines.push(['Item ' + x.shown, c[k].items[x.shown - 1]]); return; }
    if (a === 'pass') { close(x, 'passed', 0); open(k + 1); return; }
    pool.push({ k, right }); const last = pool.length === 5;
    lines.push(['Guess', a, right ? 'Right' : 'Wrong']);
    if (right) { x.at = x.shown; close(x, 'found', CM_PTS[x.shown - 1]); if (last) runOut(); else open(k + 1); return; }
    if (last) { runOut(); return; }
    if (x.shown < 4) { x.shown += 1; lines.push(['Item ' + x.shown, c[k].items[x.shown - 1]]); }
  });
  // A thread as the share card and figures read it: [items showing when it closed, points, how it closed when not found].
  const day = t.map((x) => [x.shown, x.pts, ...(x.state === 'found' ? [] : [x.state])]);
  return { t, pool, lines, day, live: !!live };
};

// ---- An item: seen (shown in play), unseen (never shown, revealed once its thread closed) or hidden (its thread still open or not reached). ----
const cmClosed = (x) => x.state === 'found' || x.state === 'passed' || x.state === 'lost';
const cmItem = (x, i) => (i < x.shown ? 'seen' : cmClosed(x) ? 'unseen' : 'hidden');
const cmTotal = (p) => p.t.reduce((a, x) => a + x.pts, 0);
const cmPoolLabel = (p) => p.pool.length + ' of 5 guesses used' + (p.pool.length ? ': ' + p.pool.map((g) => 'thread ' + (g.k + 1) + (g.right ? ' right' : ' wrong')).join(', ') : '');

// ---- The guesses: five squares in the order spent. A right guess fills with the colour of the thread it named, with a tick; a wrong one
// is grey with a cross; one not spent is an outline. ----
export const CommonPool = ({ p }) => (
  <div className="cm-pool" role="img" aria-label={cmPoolLabel(p)}>
    {[0, 1, 2, 3, 4].map((j) => { const g = p.pool[j];
      return <span key={j} aria-hidden="true" className={'cm-q ' + (g ? (g.right ? 'is-right th-' + g.k : 'is-wrong') : 'is-spare')}>{g ? (g.right ? '✓' : '×') : ''}</span>; })}
  </div>);

// ---- The session page. A thread's row: the four item tiles, its points at the end, its connection under the tiles. Phone (card under
// 520px): the tiles across the card, then the connection and the points on the line under them.
// the four tiles are equal columns (minmax(0, 1fr)) in one grid, two by two under a 520px card; a long item wraps inside its
// tile and never widens it, and the tile grows past its minimum height rather than clip. ----
export const CommonRow = ({ x }) => (
  <div className={'cm-row is-' + x.state + ' th-' + x.k}>
    <div className="cm-tiles">{[0, 1, 2, 3].map((i) => { const st = cmItem(x, i);
      return <span key={i} className={'cm-t is-' + st}>{st === 'hidden' ? '' : x.items[i]}</span>; })}</div>
    <span className="cm-pts">{cmClosed(x) ? x.pts : ''}</span>
    {cmClosed(x) && <p className="cm-conn"><b>{x.link}</b></p>}
  </div>);
export const CommonScore = ({ p }) => (
  <div className="cm-score" role="img" aria-label={cmTotal(p) + ' of 15 points'}><b aria-hidden="true">{cmTotal(p)}</b><span aria-hidden="true">/ 15</span></div>);
export const CommonSession = ({ s }) => {
  if (!s.play) return s.lines.length ? <SessionMoves s={s} /> : null;
  const p = cmPlay(s.play, s.live);
  return <>
    <SessionCard r={s.live ? { tone: 'live', word: 'In progress' } : { tone: 'ok', word: 'Completed' }} className="cm-card"
      board={<div className="cm-board">{p.t.map((x) => <CommonRow key={x.k} x={x} />)}</div>}
      rows={[['Score', <CommonScore p={p} />], ['Guesses', <CommonPool p={p} />]]} />
    <SessionMoves s={s} />
  </>;
};

// The play of a session: CommonSession.read(s) replays s.play (live when s.live). Canon's now card, which stays in canon, reads it with
// the same three helpers the board uses: a thread closed, an item's kind (seen, unseen, hidden) and the day's score.
CommonSession.read = (s) => cmPlay(s.play, s.live);
CommonSession.closed = cmClosed;
CommonSession.item = cmItem;
CommonSession.total = cmTotal;
// One play, copied once from canon's seeded play that the library-common state opens (common-today): No. 7, three threads named for
// 8 of 15 points. For the design system's own pages and the socials design page. Canon keeps its own seed data.
const CM_SAMPLE_C = [
  { items: ['EGG', 'TORTOISE', 'PEANUT', 'HERMIT CRAB'], link: 'Shell', fits: 'An egg, a tortoise, a peanut and a hermit crab all have one.' },
  { items: ['A PRINTER', 'A ZIP', 'A DOOR', 'A RADIO SIGNAL'], link: 'Jam', fits: 'A printer, a zip, a door and a radio signal can all jam.' },
  { items: ['A DRUM', 'THE TRAFFIC', 'A DUSTY RUG', 'THE OTHER TEAM'], link: 'Beat', fits: 'You can beat a drum, the traffic, a dusty rug and the other team.' }];
const CM_SAMPLE_PLAY = { c: CM_SAMPLE_C, m: [[0, 'more'], [0, 'Things that are slow.', false], [0, 'They all have a shell.', true], [1, 'A jam.', true],
  [2, 'more'], [2, 'more'], [2, 'more'], [2, 'Beat.', true]] };
CommonSession.sample = {
  kind: 'puzzle', gid: 'common', game: 'Common', art: 'common', number: 7, date: 'Tuesday 6 October', play: CM_SAMPLE_PLAY,
  result: 'Completed · 8 of 15', figures: ['8 of 15', '3 of 3 connections found'], share: 'Completed · 8 of 15',
  shareLines: ['Common No. 7 · 8/15', '🟧🟧🟧⬛  2', '🟦⬛⬛⬛  5', '🟪🟪🟪🟪  1'],
  lines: cmPlay(CM_SAMPLE_PLAY, false).lines,
};
