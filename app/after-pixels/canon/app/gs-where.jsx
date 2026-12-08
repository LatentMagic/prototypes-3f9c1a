// ============================================================================
// Where's library now card, in canon: the last guess, then the globe and the chart as one group, centred on the whole card as
// Guess's is (Joe, 2026-10-31). The session page's body (the log, the globe and the chart on the shared session card, then Every
// move) is the design system's WhereSession (design-system/components/session/where.jsx), which also reads a play from its
// session's lines (WhereSession.read), so the cards and Every guess agree. Styles: app/gs-where.css.
// ============================================================================
import React from 'react';
import { DS, useGs, GS_SESSIONS } from './gs-data.jsx';
import { LbNowCard } from './gs-library.jsx';
import { edList } from './gs-history.jsx';
import { GS_SESSION_BODY, GS_NOW } from './registry.js';

// ---- The now card: the last guess (the hidden country on a loss), then the globe and the chart, one group that never splits.
// Not yet played, the same card with nothing in it: no result tag, no last guess, the globe unlit (0 of 6, grey) and the hint unused. ----
const WH_NOW_RESULT = { ok: { kind: 'ok', label: 'Solved' }, bad: { kind: 'bad', label: 'Failed' }, live: { kind: 'live', label: 'In progress' } };
const WH_FRESH = { g: [], hint: null, live: true };
const WhNow = ({ c, done, none, children }) => {
  const gs = useGs();
  if (none) return (
    <LbNowCard gid="where" title={'#' + GS_SESSIONS[c.today].number} play={() => gs.playReq({ kind: 'edition', e: edList(gs, 'where')[0] })} next={c.next} className="wh-now">
      <div className="wh-row">
        <div className="wh-last is-none"><span className="wh-cap">Last guess</span><b>None yet</b></div>
        <div className="wh-figs"><DS.WhereGlobe p={WH_FRESH} /><DS.WhereChart p={WH_FRESH} /></div>
      </div>
    </LbNowCard>);
  const sid = done ? c.today : c.liveSid; const s = GS_SESSIONS[sid]; if (!s) return children;
  const p = DS.WhereSession.read(s); const g = p.g[p.g.length - 1]; if (!g) return children;
  return (
    <LbNowCard gid="where" title={'#' + s.number} result={WH_NOW_RESULT[p.r.tone]} open={() => gs.go('session', { id: sid })} next={c.next} className="wh-now">
      <div className="wh-row">
        <div className={'wh-last is-' + (p.lost ? 'lost' : g.band)}>
          <span className="wh-cap">{p.lost ? 'The country' : 'Last guess'}</span>
          <b>{p.lost ? p.answer : g.c}</b>
          <span className="wh-km">{p.lost ? 'Not found' : g.dist}</span>
        </div>
        <div className="wh-figs"><DS.WhereGlobe p={p} /><DS.WhereChart p={p} /></div>
      </div>
    </LbNowCard>);
};

export const initGsWhere = () => { GS_SESSION_BODY.where = DS.WhereSession; GS_NOW.where = WhNow; };
