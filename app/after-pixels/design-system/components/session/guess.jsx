import React from 'react';
import { SessionCard } from './shared/session-card.jsx';
import { SessionMoves } from './shared/session-moves.jsx';
// Guess's session parts (1236): the board, the guesses ring, the hint in its place and the word on a loss, on the shared
// session card, then Every move. Canon registers GuessSession as Guess's body.
// The record holds each guess with its marks and each hint as "Letter N is X." (game spec guess.md § 2): the place of
// the first letter not yet green. The answer is never printed; the session's answer only computes the marks.

// ---- The model: the record's lines read as guesses (with the engine's marks) and the hint, in the order they came. ----
// The engine's marking: greens first, then each remaining letter of the answer lights at most one amber, left to right.
const wdScore = (word, answer) => {
  const w = word.split(''); const a = answer.split(''); const marks = w.map(() => 'miss'); const left = {};
  a.forEach((ch, i) => { if (w[i] === ch) marks[i] = 'hit'; else left[ch] = (left[ch] || 0) + 1; });
  w.forEach((ch, i) => { if (marks[i] !== 'hit' && left[ch]) { marks[i] = 'near'; left[ch] -= 1; } });
  return marks;
};
const wdRead = (s) => {
  const events = []; let n = 0;
  (s.lines || []).forEach((l) => {
    if (/^Guess/.test(l[0])) { n += 1; events.push({ kind: 'guess', n, word: l[1], marks: wdScore(l[1], s.answer || l[1]) }); }
    else if (l[0] === 'Hint') { const m = /Letter (\d) is ([A-Z])/.exec(l[1]); if (m) events.push({ kind: 'hint', pos: Number(m[1]) - 1, letter: m[2], text: l[1], after: n }); }
  });
  return { events };
};
const WD_SAY = { hit: 'in place', near: 'in the word', miss: 'not in the word' };

// ---- The board (playground v6, agreed 2026-10-28): square tiles, each guess row numbered at its left; the hint a half-height
// row where it was taken, its letter and "Hint" in a dashed grey tile at its letter's column, the rest of the row empty. In
// progress shows only the rows played; the "In progress" tag carries the rest (owner, 2026-10-28). Tiles have no hover. ----
const wdSay = (g) => 'Guess ' + g.n + ', ' + g.word + ': ' + g.word.split('').map((ch, i) => ch + ' ' + WD_SAY[g.marks[i]]).join(', ');
export const GuessRow = ({ g }) => (
  <div className="wd-row" role="img" aria-label={wdSay(g)}>
    {g.word.split('').map((ch, i) => <span key={i} className={'wd-t is-' + g.marks[i]} aria-hidden="true">{ch}</span>)}
  </div>);
// the hint tile starts at its letter's column, one tile wide; the empty spans either side hold its place.
export const GuessHint = ({ h }) => (
  <div className="wd-hrow" role="img" aria-label={'Hint, after guess ' + h.after + ': ' + h.text} style={{ '--p': h.pos }}>
    {h.pos > 0 && <span className="wd-dots is-l" aria-hidden="true" />}
    <span className="wd-t is-hint" aria-hidden="true">{h.letter}</span>
    <span className="wd-dots" aria-hidden="true" />
  </div>);
// guessesOnly: the board without its hint row, for a result that draws the hint itself.
export const GuessBoard = ({ s, guessesOnly }) => {
  const p = React.useMemo(() => wdRead(s), [s]);
  const rows = p.events.filter((e) => !guessesOnly || e.kind === 'guess').map((e, i) => [e.kind === 'guess' ? e.n : null, e.kind === 'guess' ? <GuessRow g={e} /> : <GuessHint h={e} />, i]);
  return (
    <div className="wd-board">
      {rows.map(([num, el, key]) => <div key={key} className="wd-nrow"><span className="wd-n" aria-hidden="true">{num}</span>{el}<span aria-hidden="true" /></div>)}
    </div>);
};

// ---- The result statement: Solved, Failed or In progress. It is the element every game's session page has. ----
const wdResult = (s) => (s.live ? { tone: 'live', word: 'In progress' } : s.loss ? { tone: 'bad', word: 'Failed' } : { tone: 'ok', word: 'Solved' });

// ---- The session page's own part, under the shared head (Joe, 2026-10-30, 6a Ring lifted): the shared session card
// with the board (guesses only), the guesses as a ring and the hint in its place among five; the word on a loss as the panel's
// last row, never on the left. Every guess is the store's plain list, collapsed. ----
// The play: also carries the record's events and the result statement, which canon's now card reads (GuessSession.read).
const wdPlay = (s) => {
  const ev = wdRead(s).events; const guesses = ev.filter((e) => e.kind === 'guess');
  return { n: guesses.length, hint: ev.find((e) => e.kind === 'hint') || null, won: !s.live && !s.loss, events: ev, r: wdResult(s) };
};
// The ring: six segments, one per guess: green for the guess that solved it, amber when all six were spent, grey for one used,
// the card's line for one not reached (in progress too: no mark for the next guess, Joe). The panel names it, so it holds the number alone.
const WD_RING_R = 52; const WD_RING_C = 2 * Math.PI * WD_RING_R; const WD_RING_SEG = WD_RING_C / 6; const WD_RING_GAP = 7;
export const GuessRing = ({ s, p }) => {
  const seg = (i) => (i <= p.n ? (p.won && i === p.n ? 'win' : s.loss ? 'lost' : 'used') : 'spare');
  return (
    <div className="wd-ring" role="img" aria-label={p.n + (p.n === 1 ? ' guess' : ' guesses') + ' of six'}>
      <svg viewBox="0 0 128 128" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((i) => <circle key={i} className={'is-' + seg(i)} cx="64" cy="64" r={WD_RING_R}
          strokeDasharray={(WD_RING_SEG - WD_RING_GAP) + ' ' + (WD_RING_C - WD_RING_SEG + WD_RING_GAP)} transform={'rotate(' + (-90 + (i - 1) * 60 + (WD_RING_GAP / WD_RING_C) * 180) + ' 64 64)'} />)}
      </svg>
      <span className="wd-ring-n" aria-hidden="true"><b>{p.n}</b></span>
    </div>);
};
// The hint in its place among the word's five letters: the hint's square dashed with its letter (the hint edge), the others flat
// in the line colour, so only the hint reads. Where the five do not fit beside the board, the hint's square alone (guess.css).
export const GuessPlaces = ({ s, p }) => (
  <div className={'wd-places' + (p.hint ? '' : ' is-none')} role="img" aria-label={p.hint ? 'Hint: ' + p.hint.text : s.live ? 'Hint not used yet' : 'No hint'}>
    <div className="wd-places-row" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((j) => (p.hint && p.hint.pos === j ? <span key={j} className="wd-place is-hint">{p.hint.letter}</span> : <span key={j} className="wd-place" />))}
    </div>
    {p.hint && <span className="wd-place wd-place-one is-hint" aria-hidden="true">{p.hint.letter}</span>}
    {!p.hint && <span className="wd-places-note" aria-hidden="true">{s.live ? 'Not used yet' : 'None taken'}</span>}
  </div>);
// A loss: the word in outlined tiles at half the board's.
export const GuessAnswer = ({ s }) => (s.loss && s.answer ? (
  <div className="wd-ans" role="img" aria-label={'The word was ' + s.answer}>
    <span className="gs-sc-cap" aria-hidden="true">The word</span>
    <div className="wd-ans-row" aria-hidden="true">{s.answer.split('').map((ch, i) => <span key={i} className="wd-t wd-ans-t">{ch}</span>)}</div>
  </div>) : null);
export const GuessSession = ({ s }) => { const p = wdPlay(s); return <>
  <SessionCard className="wd-card" r={p.r} board={<GuessBoard s={s} guessesOnly />}
    rows={[['Guesses', <GuessRing s={s} p={p} />], ['Hint', <GuessPlaces s={s} p={p} />]]} last={<GuessAnswer s={s} />} />
  <SessionMoves s={s} />
</>; };
GuessSession.read = wdPlay;
GuessSession.say = wdSay;
// One play, copied once from canon's seeded play that the library-word state opens (word-today), for the design system's
// own pages and the socials design page. Canon keeps its own seed data.
GuessSession.sample = {
  kind: 'puzzle', gid: 'word', game: 'Guess', art: 'word', number: 34, answer: 'STILL', hints: 1, result: 'Solved in 3 of 6', date: 'Tuesday 6 October',
  share: 'Solved in 3 of 6',
  lines: [
    ['Guess 1', 'CRANE', 'C, R, A, N and E are not in the word'],
    ['Guess 2', 'SLATE', 'S is in place', 'L and T are in the word', 'A and E are not in the word'],
    ['Hint', 'Letter 2 is T.'],
    ['Guess 3', 'STILL', 'Every letter is in place'],
  ],
};
