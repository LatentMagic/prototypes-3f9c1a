// ============================================================================
// After Pixels — Guess's own parts in canon: the session body's registration and the library's now card. The session page's
// body (the board, the ring, the hint, the word on a loss, then Every move) is the design system's GuessSession
// (design-system/components/session/guess.jsx). Reads the plays in app/gs-data.jsx (word-today, word-hard, word-failed, word-live).
// ============================================================================
import React from 'react';
import { DS, useGs, GS_SESSIONS } from './gs-data.jsx';
import { LbNowCard } from './gs-library.jsx';
import { edList } from './gs-history.jsx';
import { GS_SESSION_BODY, GS_SESSION_QUIET } from './registry.js';

// The head carries no result: the game's part has it (as Escape's).
export const registerWord = () => {
  GS_SESSION_BODY.word = DS.GuessSession;
  GS_SESSION_QUIET.word = (s) => ({ label: s.game, h1: 'No. ' + s.number });
};


// ---- The now card (Joe's pick, D2): the shared frame (LbNowCard) with the edition as its title ("#34"), and the play as a
// picture centred on the whole card: the guess it ended on at full tile size (the word in quiet outlined tiles on a loss), and
// under it the guesses as a small ring and the hint as one box. Not yet played: empty tiles, the ring at 0 and Play. ----
// The play's events and result statement come from the design system's reader (DS.GuessSession.read), so the now card and the
// session page mark guesses and name the result one way. The tile words below repeat the board's row label (GuessRow).
const WD_SAY = { hit: 'in place', near: 'in the word', miss: 'not in the word' };
export const wdSay = (g) => 'Guess ' + g.n + ', ' + g.word + ': ' + g.word.split('').map((ch, i) => ch + ' ' + WD_SAY[g.marks[i]]).join(', ');
const WD_NR_R = 52; const WD_NR_C = 2 * Math.PI * WD_NR_R; const WD_NR_SEG = WD_NR_C / 6; const WD_NR_GAP = 7;
const WdNowRing = ({ s, p }) => {
  const seg = (i) => (i <= p.n ? (p.won && i === p.n ? 'win' : s.loss ? 'lost' : 'used') : 'spare');
  return (
    <div className="wd-nring" role="img" aria-label={p.n + (p.n === 1 ? ' guess' : ' guesses') + ' of six'}>
      <svg viewBox="0 0 128 128" aria-hidden="true">
        {[1, 2, 3, 4, 5, 6].map((i) => <circle key={i} className={'is-' + seg(i)} cx="64" cy="64" r={WD_NR_R}
          strokeDasharray={(WD_NR_SEG - WD_NR_GAP) + ' ' + (WD_NR_C - WD_NR_SEG + WD_NR_GAP)} transform={'rotate(' + (-90 + (i - 1) * 60 + (WD_NR_GAP / WD_NR_C) * 180) + ' 64 64)'} />)}
      </svg>
      <span className="wd-nring-n" aria-hidden="true">{p.n}</span>
    </div>);
};
const WdNowHint = ({ s, p }) => (
  <div className="wd-nhint" role="img" aria-label={p.hint ? 'Hint: ' + p.hint.text : s.live ? 'Hint not used yet' : 'No hint'}>
    <span className={'wd-nhint-box' + (p.hint ? ' is-hint' : '')} aria-hidden="true">{p.hint ? p.hint.letter : ''}</span>
    {p.hint ? <span className="wd-nhint-cap" aria-hidden="true">Hint</span> : <span className="wd-nhint-note" aria-hidden="true">{s.live ? 'Not used yet' : 'None taken'}</span>}
  </div>);
const WdNowTiles = ({ s, p }) => (s.loss && s.answer
  ? <div className="wd-ntiles" role="img" aria-label={'The word was ' + s.answer}>{s.answer.split('').map((ch, j) => <span key={j} className="wd-t wd-nans-t" aria-hidden="true">{ch}</span>)}</div>
  : <div className="wd-ntiles" role="img" aria-label={wdSay(p.last)}>{p.last.word.split('').map((ch, j) => <span key={j} className={'wd-t is-' + p.last.marks[j]} aria-hidden="true">{ch}</span>)}</div>);
const WD_NONE = { n: 0, hint: null, won: false, last: { word: '     ', marks: ['empty', 'empty', 'empty', 'empty', 'empty'] } };
export const WdNow = ({ c, done, none }) => {
  const gs = useGs(); const sid = none || done ? c.today : c.liveSid; const s0 = GS_SESSIONS[sid];
  const s = none ? { ...s0, live: true, loss: false } : s0;
  const p = React.useMemo(() => { if (none) return WD_NONE; const ev = DS.GuessSession.read(s).events; const g = ev.filter((e) => e.kind === 'guess');
    return { n: g.length, last: g[g.length - 1] || WD_NONE.last, hint: ev.find((e) => e.kind === 'hint') || null, won: !s.live && !s.loss }; }, [s, none]);
  const r = DS.GuessSession.read(s).r;
  return (
    <LbNowCard gid="word" className="wd-now" title={'#' + s.number} result={none ? null : { kind: r.tone, label: r.word }}
      play={none ? () => gs.playReq({ kind: 'edition', e: edList(gs, 'word')[0] }) : null} open={() => gs.go('session', { id: sid })} next={c.next}>
      <div className="wd-now-pic"><WdNowTiles s={s} p={p} /><div className="wd-now-facts"><WdNowRing s={s} p={p} /><WdNowHint s={s} p={p} /></div></div>
    </LbNowCard>);
};
