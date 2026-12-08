import React from 'react';
// A count as a figure: the number large, then "/of" and an optional word, small. Styles: count-figure.css.
// Moved from canon's Big (gs-salvage.jsx) as it was.
export const CountFigure = ({ n, of, cap }) => (<div className="slv-big" role="img" aria-label={n + ' of ' + of + (cap ? ' ' + cap : '')}><b aria-hidden="true">{n}</b><small aria-hidden="true">/{of}{cap ? ' ' + cap : ''}</small></div>);
