import React from 'react';
// The session card a game's session body is built on (Guess's, Accuse's, Where's, Chain's, Common's, Salvage's): the result
// statement top left; below it the game's board, and beside it a panel ruled off at its left, a captioned figure per row
// (Guesses, Hint) and an optional last row (the answer on a loss). Phone: the result, the board, then the figures side by side
// under a rule. Styles: session-card.css. Moved from canon's GsSessCard as it was.
export const SessionCard = ({ r, board, rows, last, className = '', style }) => (
  <section className={'dv2 gs-sc ' + className} style={style} aria-label="How it went">
    {r && <div className="dv7r-band"><h2 className={'dv7r-word is-' + r.tone}>{r.word}</h2></div>}
    <div className="gs-sc-duo">
      <div className="gs-sc-board">{board}</div>
      <div className="gs-sc-panel">
        {rows.map(([cap, fig]) => <div key={cap} className="gs-sc-row"><span className="gs-sc-cap">{cap}</span>{fig}</div>)}
        {last}
      </div>
    </div>
  </section>);
