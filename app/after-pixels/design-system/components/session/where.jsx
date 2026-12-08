import React from 'react';
import { SessionCard } from './shared/session-card.jsx';
import { SessionMoves } from './shared/session-moves.jsx';
// Where's session parts (1236): the board (a ruled log of the guesses made, never the hint), and the panel's Guesses (the globe)
// and Hint (the chart), on the shared session card, then Every move. Moved from canon's gs-where.jsx as they were; canon registers
// WhereSession as Where's body. A play is read from its session's lines (WhereSession.read), so every card agrees with Every guess.
// Styles: where.css.

const whKm = (km) => km.toLocaleString('en-GB') + ' km';
const whDist = (km) => (km === null ? 'Found' : km === 0 ? 'Border' : whKm(km));
// The share marks' bands: 1,000 km or more far, 100 to 999 mid, under 100 (a shared border included) near, found.
const whBand = (km) => (km === null ? 'found' : km >= 1000 ? 'far' : km >= 100 ? 'mid' : 'near');
const WH_POINTS = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];

// A guess line's third part is "Found it", "Shares a border …" or "1,110 km from …"; the hint line is "The hidden country lies
// <point> of <country>", taken after the guesses before it; an Answer line means the play was lost.
const whRead = (s) => {
  const g = []; let hint = null; let answer = null;
  (s.lines || []).forEach((l) => {
    if (/^Guess/.test(l[0])) { const km = /^Found/.test(l[2]) ? null : /^Shares/.test(l[2]) ? 0 : Number(l[2].split(' ')[0].replace(/,/g, ''));
      g.push({ n: g.length + 1, c: l[1], km, band: whBand(km), dist: whDist(km) }); }
    else if (l[0] === 'Hint') { const m = /lies (\S+) of (.+)$/.exec(l[1]); if (m) hint = { dir: m[1], from: m[2], after: g.length }; }
    else if (l[0] === 'Answer') answer = l[1];
  });
  const live = !!s.live; const lost = !live && answer !== null;
  const r = live ? { tone: 'live', word: 'In progress' } : lost ? { tone: 'bad', word: 'Failed' } : { tone: 'ok', word: 'Solved' };
  return { g, hint, answer: lost ? answer : g.length ? g[g.length - 1].c : null, live, lost, r };
};
const whSay = (p) => (p.hint ? p.hint.dir[0].toUpperCase() + p.hint.dir.slice(1) + ' of ' + p.hint.from : p.live ? 'Not used yet' : 'No hint');

// The board: a ruled line per guess made (Guess, Country, Distance), the guess number ruled off in the margin.
export const WhereLog = ({ p }) => (
  <div className="wh-log">
    <div className="wh-line is-head"><span>Guess</span><span>Country</span><span>Distance</span></div>
    {p.g.map((g) => <div key={g.n} className={'wh-line is-' + g.band}><span className="wh-n">{g.n}</span><b>{g.c}</b><span className="wh-km">{g.dist}</span></div>)}
  </div>);

// The globe: six gores between meridians at -90, -60 … 90 degrees, each drawn as two half-ellipses from pole to pole. Each gore
// is its guess, shaded by how close it came, green for the find; a loss stays grey, as the result says Failed (Joe, 2026-10-30).
// with no guess made the globe takes is-none, so its "0 of 6" caption reads grey, not the text colour.
export const WhereGlobe = ({ p }) => {
  const c = 60; const R = 52; const lon = [-90, -60, -30, 0, 30, 60, 90].map((d) => d * Math.PI / 180);
  const down = (l) => 'A ' + Math.abs(R * Math.sin(l)) + ' ' + R + ' 0 0 ' + (l < 0 ? 0 : 1) + ' ' + c + ' ' + (c + R);
  const up = (l) => 'A ' + Math.abs(R * Math.sin(l)) + ' ' + R + ' 0 0 ' + (l > 0 ? 0 : 1) + ' ' + c + ' ' + (c - R);
  return (
    <div className={'wh-globe' + (p.g.length ? '' : ' is-none')} role="img" aria-label={p.g.length + ' of six guesses'}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} className={i < p.g.length ? 'is-' + p.g[i].band : 'is-spare'} d={'M ' + c + ' ' + (c - R) + ' ' + down(lon[i]) + ' ' + up(lon[i + 1]) + ' Z'} />)}
        <line x1={c - R} y1={c} x2={c + R} y2={c} className="wh-g-eq" /><circle cx={c} cy={c} r={R} className="wh-g-rim" />
      </svg>
      <span className="wh-say">{p.g.length} of 6</span>
    </div>);
};

// The chart: a ruled box with a faint grid, N at the top, the bearing dashed out from the guessed country to an open ring. The box
// is unfilled, so it takes the card's colour.
export const WhereChart = ({ p }) => {
  // the same 120 box and 104 span as the globe (WhereGlobe), so the square is exactly as wide as the globe (Joe, 2026-10-31).
  const h = p.hint; const a = h ? (WH_POINTS.indexOf(h.dir) * 45 - 90) * Math.PI / 180 : 0; const c = 60; const L = 44;
  return (
    <div className={'wh-chart' + (h ? '' : ' is-none')} role="img" aria-label={h ? 'Hint: the country lies ' + h.dir + ' of ' + h.from : whSay(p)}>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <rect x="8" y="8" width="104" height="104" className="wh-ch-box" />
        {[34, 60, 86].map((v) => <g key={v}><line x1={v} y1="8" x2={v} y2="112" className="wh-ch-grid" /><line x1="8" y1={v} x2="112" y2={v} className="wh-ch-grid" /></g>)}
        <text x="60" y="22" className="wh-ch-n">N</text>
        {h && <line x1={c} y1={c} x2={c + Math.cos(a) * L} y2={c + Math.sin(a) * L} className="wh-ch-bear" />}
        {h && <circle cx={c + Math.cos(a) * L} cy={c + Math.sin(a) * L} r="4" className="wh-ch-end" />}
        <circle cx={c} cy={c} r="5" className="wh-ch-from" />
      </svg>
      <span className="wh-say">{whSay(p)}</span>
    </div>);
};

// ---- The session card, on the shared SessionCard. Desktop: Guesses and Hint side by side in the panel, the panel centred between
// its rule and the card's edge, the board centred in the space left of the rule. The country shows as the panel's last row on a loss. ----
export const WhereSession = ({ s }) => { const p = whRead(s); return <>
  <SessionCard r={p.r} className="wh-card" board={<WhereLog p={p} />} rows={[['Guesses', <WhereGlobe p={p} />], ['Hint', <WhereChart p={p} />]]}
    last={p.lost && <div className="wh-a"><span className="gs-sc-cap">The country</span><b>{p.answer}</b></div>} />
  <SessionMoves s={s} />
</>; };
WhereSession.read = whRead;
// One play, copied once from canon's seeded play that the library-where state opens (where-today): No. 21, found in three guesses
// with the hint. For the design system's own pages and the socials design page. Canon keeps its own seed data.
WhereSession.sample = {
  kind: 'puzzle', gid: 'where', game: 'Where', art: 'where', number: 21, hints: 1, result: 'Found in 3 of 6', date: 'Tuesday 6 October',
  figures: ['3 of 6 guesses', '1 hint'], share: 'Found in 3 of 6', shareLines: ['Where No. 21 · found in 3 of 6 · 1 hint', '○ ● ◉'],
  lines: [
    ['Guess 1', 'Spain', '1,110 km from the hidden country, border to border'],
    ['Guess 2', 'Poland', '80 km from the hidden country, border to border'],
    ['Hint', 'The hidden country lies south of Poland'],
    ['Guess 3', 'Hungary', 'Found it'],
  ],
};
