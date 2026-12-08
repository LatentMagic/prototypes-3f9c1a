import React from 'react';
// The result and figures for a play with no board of its own: a game with no body of its own tells them under the session head.
// Styles: session-result.css. Moved from canon's GsSessResult as it was; a missing result or figure shows as a dash, canon's "not decided yet" gap.
const srOr = (v) => (v == null ? <span className="sr-gap" title="Not decided yet">—</span> : v);
export const SessionResult = ({ s, title }) => (
  <section className="sr-stack">
    <h2 className="mcp-t-sec">{srOr(s.result)}</h2>
    {(s.figures || []).filter((f) => f !== title).length > 0 && <div className="sr-figs">{s.figures.filter((f) => f !== title).map((f, i) => <span key={i} className="sr-fig">{srOr(f)}</span>)}</div>}
  </section>);
