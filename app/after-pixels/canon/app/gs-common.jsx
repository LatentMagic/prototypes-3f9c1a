// ============================================================================
// After Pixels — Common's library now card, in canon (1236): the board without words, each thread's points, the score and the guesses.
// The session page's body (the threads on the shared session card, the score and the guesses, then Every move) is the design system's
// CommonSession (design-system/components/session/common.jsx), which also replays a play (CommonSession.read). Theme: earned colour. Joe's
// picks from the 2026-11-03 rounds (business-ops common-game session-page-picks.md). Styles: app/gs-common.css.
// ============================================================================
import React from 'react';
import { DS, useGs, GS_SESSIONS } from './gs-data.jsx';
import { LbNowCard } from './gs-library.jsx';
import { edList } from './gs-history.jsx';
import { cmPlay } from './gs-where-chain-salvage.jsx';
import { GS_SESSION_BODY, GS_NOW } from './registry.js';

// ---- The now card: the board without words (each thread's tiles and points), then the score and the guesses; beside the board on a wide
// card, under it as one centred pair on a phone. Before a play the board is all outlines and every guess spare. ----
const CmMini = ({ x }) => (
  <div className={'cmn-row is-' + x.state + ' th-' + x.k} aria-hidden="true">
    <span className="cmn-tiles">{[0, 1, 2, 3].map((i) => <span key={i} className={'cmn-t is-' + DS.CommonSession.item(x, i)} />)}</span>
    <span className="cmn-pts">{DS.CommonSession.closed(x) ? x.pts : ''}</span>
  </div>);
const cmBoardLabel = (p) => p.t.map((x) => 'thread ' + (x.k + 1) + ': ' + (x.state === 'found' ? 'named, ' + x.pts + (x.pts === 1 ? ' point' : ' points')
  : x.state === 'passed' ? 'passed' : x.state === 'lost' ? 'out of guesses' : x.state === 'open' ? 'open' : 'not reached')).join('; ');
const CmNowPic = ({ p }) => (
  <div className="cmn-pic">
    <div className="cmn-board" role="img" aria-label={cmBoardLabel(p)}>{p.t.map((x) => <CmMini key={x.k} x={x} />)}</div>
    <div className="cmn-sum">
      <div className="cmn-score" role="img" aria-label={DS.CommonSession.total(p) + ' of 15 points'}><b aria-hidden="true">{DS.CommonSession.total(p)}</b><span aria-hidden="true">/ 15</span></div>
      <DS.CommonPool p={p} />
    </div>
  </div>);
// Not yet played: no thread open, so nothing of today's items is drawn before Play.
const cmFresh = (play) => { const p = cmPlay({ c: play.c, m: [] }, true); return { ...p, t: p.t.map((x) => ({ ...x, shown: 0, state: 'waiting' })) }; };
const CM_NOW_RESULT ={ done: { kind: 'ok', label: 'Completed' }, live: { kind: 'live', label: 'In progress' } };
export const CmNow = ({ c, done, none, children }) => {
  const gs = useGs();
  const today = GS_SESSIONS[c.today]; if (!today || !today.play) return children;
  const title = '#' + today.number;
  if (none) return (
    <LbNowCard gid="common" title={title} play={() => gs.playReq({ kind: 'edition', e: edList(gs, 'common')[0] })} next={c.next} className="cmn">
      <CmNowPic p={cmFresh(today.play)} />
    </LbNowCard>);
  const sid = done ? c.today : c.liveSid; const s = GS_SESSIONS[sid]; if (!s || !s.play) return children;
  return (
    <LbNowCard gid="common" title={title} result={CM_NOW_RESULT[done ? 'done' : 'live']} open={() => gs.go('session', { id: sid })} next={c.next} className="cmn">
      <CmNowPic p={cmPlay(s.play, !done)} />
    </LbNowCard>);
};

export const initGsCommon = () => { GS_SESSION_BODY.common = DS.CommonSession; GS_NOW.common = CmNow; };
