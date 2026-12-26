// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 6 (?pg=friends&concept=6): "The score is the picture". The flow is concept 1's; what is new is the leaderboard itself,
// one object on every surface: your answer in words, then the results as figures standing on a line on the ground of the game's own cover, their people under them. The more people
// on a result the taller its figure, and yours is the lit one. The figures are Bricolage Grotesque Bold's own, and one person is the figure as the typeface draws it.
//   S6Figure     one result, drawn.                S6Head: your answer.             S6Board: the figures and their people.
//   S6Fates      Delve, which ranks nobody: its endings are the words.              S6Days: your own seven days.
//   S6Card       the leaderboard on a finished play and on a game's Library page.   S6BoardPage: one edition's whole leaderboard.   S6Today: a group's day.
// Styles: social-6.css. The store: social-data.jsx. What each part is given: social-wire.jsx. Friends, groups, inviting and the panels are the shared parts (social-people.jsx).
// ============================================================================
import React from 'react';
import { useGs, DS, GS_GAMES } from './gs-data.jsx';
import { LbBack } from './gs-library.jsx';
import { edList } from './gs-history.jsx';
import { useSoc, SOC_GAMES } from './social-data.jsx';
import { SpStepper, SpSeen, SpName, SpPassLine, SpFriends, SpGroup, SpJoin, spNav, spOpen, spSetName, spStanding, spDays, spN, spPeople } from './social-people.jsx';
import { Soc1Finish, soc1Left, soc1Sets, useSoc1Wide } from './social-1.jsx';

// ---- The figures ------------------------------------------------------------------------
// Bricolage Grotesque Bold's outlines, 1000 units to the em, y up from the baseline: [advance, left edge, right edge, outline]. Each point is x, y and how much of the figure's growth
// it moves by, in hundredths. A tall figure is drawn, never stretched: strokes, bars and joints keep their weight, uprights lengthen, and the slopes of 2, 3, 4 and 7 run longer and
// steeper. I is the typeface's own 1 with a foot, as wide as the other figures, for a 1 standing alone.
const S6_TYPE = {
  '0': [665, 49, 616, 'M331 -14 0Q268 -14 0 216 9 0Q163 32 0 126 76 0Q89 119 0 69 182 0Q49 246 0 49 327 0L49 327 100Q49 441 100 86 518 100Q123 595 100 188 634 100Q253 673 100 335 673 100Q420 673 100 484 633 100Q547 593 100 582 516 100Q616 440 100 616 330 100L616 330 0Q616 247 0 596 182 0Q575 118 0 537 74 0Q499 31 0 447 8 0Q395 -14 0 331 -14 0ZM334 100 0Q360 100 0 384 112 0Q409 124 0 429 150 0Q449 177 0 461 220 0Q473 262 0 473 325 0L473 325 100Q473 400 100 455 452 100Q437 505 100 406 532 100Q375 560 100 333 560 100Q300 560 100 268 538 100Q236 517 100 214 467 100Q193 417 100 193 330 100L193 330 0Q193 269 0 204 226 0Q216 182 0 236 154 0Q255 127 0 280 114 0Q306 100 0 334 100 0Z'],
  '1': [346, 31, 273, 'M128 0 0L128 0 100L128 452 100L31 452 100L31 578 100Q78 578 100 108 594 100Q139 611 100 148 660 100L273 660 100L273 660 0L273 0 0Z'],
  '2': [603, 43, 558, 'M43 0 0L43 0 0L43 147 7L299 316 49Q317 327 52 336 342 55Q354 357 59 370 376 64Q385 395 69 395 418 74Q405 440 80 405 467 87L405 467 87Q405 494 93 392 514 98Q380 534 100 356 544 100Q333 555 100 299 555 100Q265 555 100 242 544 100Q220 534 100 206 514 98Q193 495 94 188 468 87Q182 441 80 182 409 72L44 437 79Q42 511 98 72 564 100Q103 618 100 161 647 100Q219 676 100 302 676 100Q374 676 100 430 654 100Q485 631 100 516 586 100Q547 542 100 547 477 89L547 477 89Q547 427 77 530 387 67Q514 347 57 488 316 49Q461 284 41 430 260 35Q398 236 29 368 218 24L210 121 0L210 121 0L210 112 0L558 117 0L558 0 0Z'],
  '3': [606, 23, 565, 'M289 -14 0Q224 -14 0 176 -1 0Q127 12 0 95 37 0Q63 62 0 45 98 0Q27 134 0 23 178 0L153 219 0Q155 188 0 166 165 0Q177 142 0 195 127 0Q213 112 0 238 105 0Q263 98 0 292 98 0Q330 98 0 360 109 0Q389 120 0 406 143 0Q422 166 0 422 201 0L422 201 60Q422 245 60 392 273 60Q362 301 60 303 312 60Q244 322 60 155 314 60L155 396 60L377 538 100L377 538 100L377 547 100L56 544 100L56 661 100L522 661 100L522 661 100L522 526 100L314 386 60L314 377 60Q409 382 60 464 358 60Q518 334 60 542 290 60Q565 247 60 565 196 60L565 196 0Q565 132 0 535 85 0Q505 38 0 444 12 0Q383 -14 0 289 -14 0Z'],
  '4': [624, 24, 601, 'M24 130 20L24 130 20L24 269 20Q73 326 34 111 378 44Q149 430 55 178 478 64Q206 525 73 226 571 82Q246 617 91 261 661 100L510 661 100L510 661 100L510 0 0L368 0 0L368 0 0L368 565 81L358 565 81Q333 503 69 302 448 58Q272 394 48 238 346 38Q203 298 29 165 254 20L165 254 20L165 244 20L601 244 20L601 130 20Z'],
  '5': [610, 47, 563, 'M300 -14 0Q225 -14 0 168 8 0Q111 30 0 80 70 0Q48 111 0 47 168 0L183 195 0Q189 148 0 221 124 0Q253 101 0 300 101 0Q355 101 0 385 132 0Q415 162 0 415 224 0L415 224 55Q415 252 55 409 275 55Q403 298 55 390 314 55Q378 331 55 358 340 55Q338 349 55 310 349 55Q291 349 55 276 344 55Q260 339 55 247 330 55Q234 322 55 223 309 55Q212 296 55 203 278 55L59 278 55L83 660 100L534 660 100L534 540 100L203 540 100L188 352 55L200 352 55Q221 403 55 266 428 55Q312 453 55 367 453 55Q432 453 55 476 425 55Q519 397 55 541 346 55Q563 296 55 563 227 55L563 227 0Q563 143 0 530 90 0Q497 36 0 438 11 0Q378 -14 0 300 -14 0Z'],
  '6': [657, 49, 610, 'M352 -16 0Q204 -16 0 126 72 0Q49 159 0 49 324 0L49 324 100Q49 439 100 85 518 100Q121 596 100 188 636 100Q255 676 100 347 676 100Q395 676 100 436 665 100Q477 654 100 508 631 100Q540 608 100 561 572 100Q582 537 100 590 490 100L455 455 100Q450 494 100 431 516 100Q412 537 100 388 546 100Q363 556 100 338 556 100Q300 556 100 272 538 100Q244 519 100 226 486 100Q208 454 100 200 412 100Q191 371 100 191 324 100L191 324 42Q191 302 42 194 274 42Q196 245 42 201 219 42L211 219 42Q210 273 42 228 310 42Q245 347 42 274 369 42Q303 391 42 338 400 42Q372 410 42 405 410 42Q460 410 42 506 388 42Q553 365 42 582 320 42Q610 275 42 610 209 42L610 209 0Q610 168 0 597 128 0Q584 89 0 554 56 0Q523 23 0 474 4 0Q425 -16 0 352 -16 0ZM346 100 0Q374 100 0 396 108 0Q418 116 0 434 130 0Q449 144 0 457 164 0Q465 183 0 465 206 0L465 206 42Q465 238 42 450 262 42Q435 285 42 410 298 42Q386 310 42 355 310 42Q321 310 42 294 296 42Q267 281 42 250 255 42Q234 229 42 234 195 42L234 195 0Q234 168 0 244 150 0Q254 132 0 270 120 0Q286 109 0 306 104 0Q326 100 0 346 100 0Z'],
  '7': [509, 22, 489, 'M120 0 0L120 0 0Q120 67 13 134 138 28Q149 208 42 178 278 56Q207 349 70 252 415 83Q298 481 96 361 538 100L361 538 100L361 547 100L22 543 100L22 661 100L489 661 100L489 661 100L489 541 100Q446 499 100 408 440 88Q369 380 76 340 310 62Q312 239 48 296 160 32Q279 82 16 279 0 0L279 0 0Z'],
  '8': [656, 47, 608, 'M328 -16 0Q243 -16 0 180 4 0Q117 24 0 82 66 0Q47 107 0 47 168 0L47 168 52Q47 215 52 66 248 52Q86 282 52 120 303 52Q155 324 52 200 329 52L200 337 52L328 360 52L456 338 52L456 329 52Q501 324 52 536 304 52Q570 284 52 589 250 52Q608 216 52 608 168 52L608 168 0Q608 107 0 574 66 0Q539 24 0 476 4 0Q413 -16 0 328 -16 0ZM329 104 0Q351 104 0 374 108 0Q398 113 0 418 123 0Q438 133 0 450 150 0Q463 167 0 463 192 0L463 192 52Q463 222 52 445 241 52Q427 260 52 396 269 52Q365 278 52 328 278 52Q290 278 52 260 269 52Q230 260 52 212 242 52Q194 223 52 194 193 52L194 193 0Q194 169 0 206 152 0Q219 134 0 239 124 0Q259 113 0 282 108 0Q306 104 0 329 104 0ZM328 385 52Q357 385 52 382 394 52Q406 402 52 422 421 52Q437 440 52 437 470 52L437 470 100Q437 495 100 426 512 100Q416 528 100 400 538 100Q383 548 100 364 552 100Q345 557 100 327 557 100Q301 557 100 276 549 100Q252 541 100 236 522 100Q219 503 100 219 471 100L219 471 52Q219 441 52 234 422 52Q248 402 52 273 394 52Q298 385 52 328 385 52ZM328 297 52L200 327 52L200 341 52Q157 348 52 128 367 52Q99 386 52 84 417 52Q70 448 52 70 488 52L70 488 100Q70 552 100 103 594 100Q136 635 100 194 656 100Q252 676 100 328 676 100Q406 676 100 464 654 100Q521 633 100 552 592 100Q584 550 100 584 488 100L584 488 52Q584 430 52 554 392 52Q523 354 52 456 341 52L456 328 52Z'],
  '9': [652, 47, 603, 'M303 -16 0Q251 -16 0 208 -5 0Q166 6 0 134 28 0Q102 51 0 81 84 0Q60 117 0 52 161 0L186 196 0Q193 168 0 206 150 0Q219 133 0 235 123 0Q251 113 0 269 109 0Q287 105 0 305 105 0Q346 105 0 376 122 0Q407 140 0 425 170 0Q443 201 0 452 242 0Q461 284 0 461 330 0L461 330 58Q461 347 58 460 366 58Q458 384 58 456 404 58Q453 424 58 450 442 58L439 442 58Q441 388 58 424 352 58Q407 315 58 378 292 58Q349 270 58 314 260 58Q280 251 58 248 251 58Q196 251 58 150 274 58Q104 297 58 76 342 58Q47 388 58 47 453 58L47 453 100Q47 493 100 60 532 100Q73 572 100 102 605 100Q132 638 100 180 657 100Q228 676 100 297 676 100Q397 676 100 464 635 100Q532 594 100 568 515 100Q603 436 100 603 325 100L603 325 0Q603 212 0 567 136 0Q531 60 0 464 22 0Q397 -16 0 303 -16 0ZM298 351 58Q330 351 58 356 366 58Q383 380 58 398 406 58Q414 431 58 414 466 58L414 466 100Q414 502 100 398 522 100Q381 543 100 356 552 100Q331 561 100 306 561 100Q280 561 100 258 553 100Q237 545 100 222 531 100Q208 517 100 200 498 100Q192 478 100 192 455 100L192 455 58Q192 424 58 206 400 58Q220 376 58 244 364 58Q268 351 58 298 351 58Z'],
  I: [622, 41, 581, 'M248 0 0L248 0 100L248 452 100L108 452 100L108 578 100Q162 578 100 195 585 100Q228 592 100 245 610 100Q262 628 100 268 660 100L394 660 100L394 660 0L394 0 0ZM41 0 0L41 120 0L581 120 0L581 0 0Z'],
  '?': [421, 21, 403, 'M104 212 0L104 212 35Q99 258 35 109 288 35Q119 318 35 137 338 35Q155 358 35 176 372 35Q198 387 35 218 401 35Q237 415 35 250 434 35Q262 452 35 262 480 35L262 480 100Q262 518 100 238 536 100Q215 554 100 177 554 100Q154 554 100 128 548 100Q103 542 100 78 531 100Q53 520 100 29 505 100L21 628 100Q48 644 100 77 654 100Q106 664 100 136 670 100Q166 675 100 194 675 100Q236 675 100 274 664 100Q312 653 100 340 630 100Q369 608 100 386 575 100Q403 542 100 403 496 100L403 496 35Q403 454 35 389 426 35Q375 398 35 354 378 35Q332 358 35 308 342 35Q284 326 35 263 309 35Q242 292 35 230 269 35Q217 246 35 219 212 35L219 212 0ZM168 -13 0Q121 -13 0 98 7 0Q74 27 0 74 69 0Q74 112 0 98 132 0Q121 152 0 168 152 0Q216 152 0 240 132 0Q263 112 0 263 69 0Q263 -13 0 168 -13 0Z'],
};
const S6_CAP = 660;
const s6Glyphs = (text) => {
  let at = 0; const list = (text === '1' ? ['I'] : [...text]).map((c) => { const g = { c, at }; at += S6_TYPE[c][0]; return g; });
  const last = list[list.length - 1]; return { list, from: S6_TYPE[list[0].c][1], to: last.at + S6_TYPE[last.c][2] };
};
const s6Ink = (text) => { const g = s6Glyphs(text); return g.to - g.from; };
const s6Path = (g, grow, z = 1) => g.list.map(({ c, at }) => S6_TYPE[c][3].replace(/(-?\d+) (-?\d+) (\d+)/g, (_, x, y, part) => (g.from + (+x + at - g.from) * z).toFixed(1) + ' ' + (-(+y + grow * part / 100) * z).toFixed(1))).join('');
const S6_MS = 700; const s6Ease = (t) => 1 - Math.pow(1 - t, 4);
// k: pixels to a unit. rise: how much taller than the typeface draws it, .4 for two fifths. It arrives at its natural height and grows; given another height or size, it goes there from where it is.
const S6Figure = ({ text, k, rise = 0, lit }) => {
  const svg = React.useRef(null); const path = React.useRef(null); const now = React.useRef(null); const g = React.useMemo(() => s6Glyphs(text), [text]);
  React.useLayoutEffect(() => {
    // Its box is the finished one from the first frame, so nothing round it moves; only the outline does.
    const w = g.to - g.from; const h = S6_CAP * (1 + rise); const s = svg.current; s.setAttribute('width', (w * k).toFixed(2)); s.setAttribute('height', (h * k).toFixed(2)); s.setAttribute('viewBox', [g.from, -h, w, h].join(' '));
    const draw = (size, up) => { now.current = [size, up]; path.current.setAttribute('d', s6Path(g, S6_CAP * up, size / k)); };
    // Below the foot of the screen nobody would see it move, so there it simply stands.
    const [k0, up0] = now.current || [k, 0]; if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || s.getBoundingClientRect().bottom > window.innerHeight || (k0 === k && up0 === rise)) { draw(k, rise); return undefined; }
    let frame = 0; let from; const tick = (t) => { from = from === undefined ? t : from; const p = Math.min(1, (t - from) / S6_MS); const e = s6Ease(p); draw(k0 + (k - k0) * e, up0 + (rise - up0) * e); if (p < 1) frame = requestAnimationFrame(tick); };
    draw(k0, up0); frame = requestAnimationFrame(tick); return () => cancelAnimationFrame(frame);
  }, [g, k, rise]);
  return <svg ref={svg} className={'s6-fig' + (lit ? ' is-lit' : '')} aria-hidden="true"><path ref={path} /></svg>;
};
// The one rule of height, on a board and on its card alike: each person after the first makes a figure a fifth taller, or less where a crowd would take it past the tallest it is good to
// look at, two fifths over natural among people you know. Among everyone the crowd is the picture: the commonest result stands twice as tall as the typeface draws it.
const s6Rise = (figs, all) => { const most = Math.max(...figs.map((f) => f.n)); const step = most > 1 ? Math.min(all ? .25 : .2, (all ? 1 : .4) / (most - 1)) : 0; return (f) => step * (f.n - 1); };

// The width a picture has to be drawn in, and how wide a line of type is in it. Nothing is drawn until both are known, so the arrival is seen once and at the right size.
// keep: the card's width is remembered, so that coming back to a finished play finds it as tall as it was left, and the page stands where it stood.
let S6_PEN = null; let S6_FACE = null; const S6_KEPT = {};
const useS6Width = (keep) => {
  const el = React.useRef(null); const [w, set] = React.useState((S6_FACE && S6_KEPT[keep]) || 0); const [, turn] = React.useState(0);
  React.useLayoutEffect(() => { const f = () => { const x = el.current && el.current.clientWidth; if (!x) return; S6_FACE = getComputedStyle(el.current).fontFamily; if (keep) S6_KEPT[keep] = x; set(x); }; f(); const ro = new ResizeObserver(f); ro.observe(el.current); let on = true; if (document.fonts.status !== 'loaded') document.fonts.ready.then(() => on && turn(1)); return () => { on = false; ro.disconnect(); }; }, []);
  const type = (text, size, weight = 600) => { S6_PEN = S6_PEN || document.createElement('canvas').getContext('2d'); S6_PEN.font = weight + ' ' + size + 'px ' + S6_FACE; return S6_PEN.measureText(text).width; };
  return [el, w, type];
};

// ---- What it says ------------------------------------------------------------------------
// The game's own cover: its ground, and the colour yours is lit in (social-6.css).
const S6_TONE = { word: 'is-forest is-green', where: 'is-forest is-amber', mystery: 'is-wine is-orange', chain: 'is-wine is-cream', delve: 'is-wine is-amber', salvage: 'is-indigo is-orange', common: 'is-indigo is-lilac' };
const s6Tone = (gid) => 's6 ' + S6_TONE[gid];
// A result in words, its unit with it. A miss that came near says how near.
const s6Score = (gid, r) => (!r.ok ? (/^\d of \d$/.test(r.short) ? r.short + ' found' : '') : gid === 'word' || gid === 'where' ? r.mark + (r.mark === '1' ? ' guess' : ' guesses')
  : gid === 'mystery' ? (r.mark === '0' ? 'No hints' : r.detail) : gid === 'chain' ? (r.mark === '0' ? 'No wrong guesses' : r.mark + ' wrong') : r.short);
// What parts two people on the same figure. No hint and no wrong guess go unsaid in a sentence of your own.
const s6Extra = (gid, r) => (gid === 'mystery' && r.ok ? '' : /^No |^$/.test(r.detail) ? '' : r.detail.replace(/ wrong guess(es)?$/, ' wrong'));
const s6Both = (gid, r) => [s6Score(gid, r), s6Extra(gid, r)].filter(Boolean).join(', ');
const s6MissWord = { where: 'Not found', salvage: 'Not all found' };
const s6Missed = (gid) => s6MissWord[gid] || 'Not solved';
// The answer, on every surface: your place, or what stands where there is none. of: the rest of the sentence. note: your own result, only where no figure of yours says it.
// Delve ranks nobody, and its ending is the picture itself, so there is nothing to say over it.
const s6Answer = (soc, gid, who, back) => {
  const b = soc.board(gid, who, back); const say = spStanding(soc, gid, who, back); if (b.hidden) return { say };
  if (b.late) return { say: 'Finished late', note: s6Both(gid, b.late.result) };
  if (!b.mine || !b.ranked) return { say }; const r = b.mine.result; const both = s6Both(gid, r); const played = who === 'all' && b.total > 1 ? spN(b.total) + ' played' : '';
  if (!r.ok) return { say: s6Missed(gid), note: [both, played].filter(Boolean).join('. ') };
  const place = say.match(/^((?:Joint )?\d\S*)( of .+)$/); if (place) return { say: place[1], of: place[2] };
  if (/%$/.test(say)) return { say: say.replace(' of ', ' of\u00a0'), of: ' of ' + spPeople(b.total), big: true };
  // Among strangers a low place is never told, so your own result stands there. Alone, your figure says it all.
  if (say === played) return { say: s6Score(gid, r), note: [s6Extra(gid, r), played].filter(Boolean).join('. '), own: true };
  return say === 'Only you' ? null : { say };
};
// The figures of a board, best first: the places that share a result. The misses are apart, under one name.
const s6Figures = (b) => {
  const figs = []; const missed = []; b.places.forEach((p) => { if (!p.result.ok) { missed.push(p); return; } const last = figs[figs.length - 1]; const f = last && last.text === p.result.mark ? last : { text: p.result.mark, n: 0, places: [] }; if (f !== last) figs.push(f); f.n += p.count; f.places.push(p); });
  const mark = b.mine && b.mine.result.ok ? b.mine.result.mark : null; figs.forEach((f) => { f.lit = f.text === mark; });
  return { figs, missed };
};
const s6Group = (who) => (who === 'friends' || who === 'all' ? undefined : who);
const s6Open = (title, names, more, who) => () => spOpen.people({ title, names, more, group: s6Group(who) });

// ---- People -------------------------------------------------------------------------------
// Names are words. What opens a person is the whole of what they stand under, their figure included: one person at once, a tie as its list.
const S6Press = ({ open, label, className = '', style, children }) => (open ? <button type="button" className={'s6-press ' + className} style={style} aria-label={label} onClick={open}>{children}</button> : <div className={className} style={style} role={label ? 'group' : undefined} aria-label={label}>{children}</div>);
// Names in a sentence: the first few, then how many more. count: all of them, named or not.
const s6Few = (names, count, most) => { const show = names.length > most ? names.slice(0, most - 1) : names; const more = count - show.length; return [...show, ...(more > 0 ? [show.length ? spN(more) + '\u00a0more' : spPeople(more)] : [])]; };
const S6Names = ({ names, count = names.length, most = 3 }) => s6Few(names, count, most).map((x, i, l) => <React.Fragment key={x}>{i > 0 && (i === l.length - 1 ? ' and ' : ', ')}{x === 'You' ? <strong>You</strong> : <b>{names.includes(x) ? <SpName name={x} /> : x}</b>}</React.Fragment>);
// Who beat you, by name, in one sentence; with nobody ahead, who you are level with, or who you beat. Not solved, it is who did, and never who else did not.
const S6Versus = ({ b }) => {
  if (!b.ranked || !b.mine || b.total < 2) return null; const me = b.mine.name; const i = b.places.findIndex((p) => p.place === b.mine.place && p.result.ok === b.mine.result.ok);
  const pick = (l) => ({ names: l.flatMap((p) => p.names).filter((n) => n !== me), count: l.reduce((n, p) => n + p.count, 0) });
  if (!b.mine.result.ok) { const did = pick(b.places.filter((p) => p.result.ok)); return did.count ? <p className="s6-versus">{(b.gid === 'where' || b.gid === 'salvage' ? 'Found by ' : 'Solved by ')}<S6Names {...did} />.</p> : null; }
  const ahead = pick(b.places.slice(0, i)); const level = pick([b.places[i]]); level.count -= 1; const after = pick(b.places.slice(i + 1).filter((p) => p.result.ok));
  if (!ahead.count && !level.count && !after.count) return null;
  return <p className="s6-versus">{ahead.count ? <>Behind <S6Names {...ahead} />{level.count > 0 && <>, level with <S6Names {...level} /></>}</> : level.count ? <>Level with <S6Names {...level} /></> : <>Ahead of <S6Names {...after} /></>}.</p>;
};

// ---- Which people ---------------------------------------------------------------------------
// Friends, everyone, and one group: the one chosen, or the way to the rest of them.
const S6Sets = ({ gid, who, back, onPick }) => {
  const soc = useSoc(); const sets = soc1Sets(soc); const groups = sets.filter((w) => w !== 'friends' && w !== 'all'); const mine = groups.includes(who) ? who : null;
  if (sets.length === 1) return <div className="s6-sets"><span className="s6-set is-on">{spSetName(soc, who)}</span></div>;
  const one = (w) => <button key={w} type="button" className={'s6-set' + (w === who ? ' is-on' : '')} aria-current={w === who || undefined} onClick={() => w !== who && onPick(w)}>{spSetName(soc, w)}</button>;
  return <div className="s6-sets" role="group" aria-label="Whose results">{sets.includes('friends') && one('friends')}{one('all')}
    {groups.length === 1 ? one(groups[0]) : groups.length > 1 && <button type="button" className={'s6-set' + (mine ? ' is-on' : '')} aria-current={!!mine || undefined} aria-haspopup="dialog" onClick={() => spOpen.who({ gid, back, who, onPick })}><span>{mine ? spSetName(soc, mine) : 'Groups'}</span><DS.Icon name="down" size={20} /></button>}</div>;
};

// ---- Your answer, in words: the same lines on the board and the card --------------------------------
const S6Head = ({ gid, who, back, go }) => {
  const soc = useSoc(); const b = soc.board(gid, who, back); const a = s6Answer(soc, gid, who, back); if ((!b.hidden && !b.ranked) || !a) return null;
  return <div className="s6-head" aria-live="polite"><p className={'s6-say' + (a.big ? ' is-big' : '')}><b>{a.say}</b>{a.of && <span>{a.of}</span>}</p>
    {b.locked ? <SpPassLine gid={gid} /> : b.hidden ? <p className="s6-note"><Soc1Finish gid={gid} e={b.edition} go={go} /></p> : a.note && <p className="s6-note">{a.note}</p>}</div>;
};

// ---- Whoever has no figure, in a line or two ----------------------------------------------------------
const s6Quiet = (soc, gid, who, back) => {
  const b = soc.board(gid, who, back); if (b.hidden) return []; const { missed } = s6Figures(b); const me = soc.me.name; const names = missed.flatMap((p) => p.names).filter((n) => n !== me);
  const count = missed.reduce((n, p) => n + p.count, 0); const you = b.ranked && b.mine && !b.mine.result.ok ? ['You'] : [];
  return [...(b.ranked && count > you.length ? [{ title: s6Missed(gid), names: [...you, ...(who === 'all' && count > 3 ? [] : names)], all: names, count, others: count - you.length }] : []), ...(soc1Left(b) ? [{ title: 'Still to play', names: b.unplayed, all: b.unplayed, count: b.unplayed.length, others: b.unplayed.length }] : [])];
};
const S6Quiet = ({ list, who }) => list.map((q) => <S6Press key={q.title} className="s6-quiet" open={q.others > 0 ? s6Open(q.title, q.all, q.others - q.all.length, who) : undefined}><span>{q.title}</span> <span><S6Names names={q.names} count={q.count} most={5} /></span></S6Press>);

// ---- The board: figures standing on a line, their people under them -------------------------------------
// Every row runs from margin to margin: the first figure stands on one and the last ends on the other. On a phone two people's figures to a row, three among everyone; three stand on one row where
// their names have room, and otherwise a figure left over has its names beside it. Names are never broken: a row holds as many figures as its longest name allows. Past a dozen people a phone sets the names beside every figure, running on.
const s6Lay = (figs, w, { all, crowd, closed, type }) => {
  const n = figs.length; const ink = Math.max(...figs.map((f) => s6Ink(f.text))); const wide = w >= 560; const sizes = wide ? (crowd ? [16, 15] : [19, 17, 16, 15]) : [16, 15, 14];
  if (closed || (crowd && !wide)) { const k = Math.min(closed ? (wide ? .3 : .225) : .175, w * .34 / ink); return { beside: true, k, ink, size: closed && wide ? 19 : 16, each: true, lefts: [0, ink * k + (wide ? 32 : 20)] }; }
  const pad = wide ? (ink > 700 ? 48 : 28) : all ? 14 : 20; const most = wide ? (ink > 700 ? 5 : 6) : all && (n === 3 || n > 4) ? (n === 5 && w > 340 ? 5 : 3) : 2;
  const need = (f, size, each) => (all ? 0 : Math.max(0, ...f.blocks.flatMap((x) => x.names.map((nm) => type(nm, size) + (x.say && !each ? 8 + type(x.say, wide ? 15 : 14, 400) : 0)))));
  // A row alone: the same space between every two figures, or between their names where those are wider.
  const row = (size, each) => {
    const inks = figs.map((f) => s6Ink(f.text)); const wants = figs.map((f) => need(f, size, each)); const sum = (l) => l.reduce((x, y) => x + y, 0); const k = Math.min(wide ? .36 : all ? .3 : .285, (w - pad * (n - 1)) / sum(inks)); const last = Math.max(inks[n - 1] * k, wants[n - 1]);
    const set = (widths) => { const gap = (w - last - sum(widths.slice(0, -1))) / (n - 1); let x = 0; return widths.map((y) => { const at = x; x += y + gap; return at; }); };
    const fits = (lefts) => figs.every((_, i) => i === n - 1 || (wants[i] <= lefts[i + 1] - lefts[i] - 12 && inks[i] * k <= lefts[i + 1] - lefts[i] - pad * .8)); const lefts = [set(inks.map((x) => x * k)), set(inks.map((x, i) => Math.max(x * k, wants[i])))].find(fits);
    return lefts && { per: n, k, ink, size, each, lefts };
  };
  const fit = (per, size, each) => {
    if (per === n && n > 2) return row(size, each);
    const cols = Array.from({ length: per }, (_, c) => figs.filter((f, i) => i % per === c && !(n % per === 1 && i === n - 1))); const inks = cols.map((c) => Math.max(0, ...c.map((f) => s6Ink(f.text)))); const wants = cols.map((c) => Math.max(0, ...c.map((f) => need(f, size, each))));
    const rows = Math.ceil(n / per); const k = Math.min(wide ? .36 : all ? .3 : rows < 3 ? .285 : rows < 4 ? .25 : .21, (w - pad * (per - 1)) / per / Math.max(...inks), per === 2 ? (w - pad) / (inks[0] + inks[1]) : 9);
    // Two stand at most half the width apart, so a pair on a wide page still reads as one picture.
    const last = Math.max(inks[per - 1] * k, wants[per - 1]); const step = Math.min((w - last) / (per - 1), per === 2 && !all ? w * (wide ? .5 : .57) : w); const ok = wants.every((x, i) => x <= (i < per - 1 ? step - 12 : w - step * i + 1)) && inks.every((x, i) => i === per - 1 || x * k <= step - pad * .6);
    const left = n % per === 1 ? figs[n - 1] : null; const beside = !left || need(left, size, true) <= w - Math.max(step, s6Ink(left.text) * k + 16);
    return ok && beside && { per, k, ink, size, each, lefts: cols.map((_, i) => step * i) };
  };
  if (n === 3 && !wide) for (const each of [false, true]) for (const size of [16, 15]) { const x = fit(3, size, each); if (x) return x; }
  if (n > 1) for (let per = Math.ceil(n / Math.ceil(n / most)); per > 1; per -= 1) for (const each of [false, true]) for (const size of sizes) { const x = fit(per, size, each); if (x) return x; }
  const k = Math.min(wide ? .36 : n > 1 ? .2 : .285, w * .42 / ink); return { beside: true, k, ink, size: wide ? 19 : n > 1 ? 14 : 16, each: true, lefts: [0, ink * k + (wide ? 28 : 20)] };
};
// You, and your own result: wherever a figure is yours, this stands by it.
const S6You = ({ say }) => <span className="s6-you"><strong>You</strong>{say && <small>{say}</small>}</span>;
const s6Each = (x) => x.say + (x.names.length + (x.you ? 1 : 0) > 1 ? ' each' : '');
const S6People = ({ blocks, each, mine }) => <span className="s6-who">{blocks.map((x, j) => <span key={j} className="s6-block">{x.you && <S6You say={mine} />}{x.names.map((n) => <span key={n}><span className="s6-name"><SpName name={n} /></span>{x.say && !each && <small>{x.say}</small>}</span>)}{x.say && each && x.names.length > 0 && <small>{s6Each(x)}</small>}</span>)}</span>;
const S6Board = ({ gid, who, back }) => {
  const soc = useSoc(); const [el, w, type] = useS6Width(); const wide = useSoc1Wide(); const b = soc.board(gid, who, back); const all = who === 'all'; const me = soc.me.name; const crowd = !all && b.total > 12; const few = b.total < 20;
  // What parts two people on one figure. A hint is always said; Common's wrong guesses, which nearly everybody has, only where they do part them.
  const say = (p, l) => (gid === 'common' && l.length < 2 ? '' : s6Extra(gid, p.result)); const own = b.mine && b.ranked && b.mine.result.ok ? s6Both(gid, b.mine.result) : ''; const told = all && (s6Answer(soc, gid, who, back) || {}).own;
  const share = (f) => { const pc = Math.round(f.n / b.total * 100); return few ? spPeople(f.n) : pc ? pc + '%' : '<1%'; };
  let figs; if (b.hidden) { const names = b.locked ? [] : b.rows.filter((r) => !all || r.friend).map((r) => r.name); figs = [{ text: '?', n: 1, blocks: names.length ? [{ names }] : [], open: names.length && s6Open('Finished', names, 0, who), label: 'Finished: ' + names.join(', ') }]; }
  else figs = s6Figures(b).figs.map((f, i, l) => { const names = f.places.flatMap((p) => p.names).filter((n) => n !== me); const title = s6Score(gid, f.places[0].result); const others = f.n - (f.lit ? 1 : 0); const blocks = all && b.total > 1 ? [] : f.places.map((p, j, ps) => ({ say: say(p, ps), you: p.names.includes(me), names: p.names.filter((n) => n !== me) }));
    return { ...f, blocks, unit: i === 0 && !l.some((x) => x.lit) && title, count: all && b.total > 1 && share(f), open: others > 0 && s6Open(title, names, others - names.length, who),
      label: title + ': ' + (all ? spPeople(f.n) + (f.lit ? ', you among them' : '') : blocks.map((x) => [x.you && 'you', ...x.names].filter(Boolean).join(', ') + (x.say ? ' (' + s6Each(x) + ')' : '')).join('; ')) }; });
  const quiet = wide ? [] : s6Quiet(soc, gid, who, back); const tight = all && (figs.length > 6 || (figs.length === 5 && w < 560 && figs.some((f) => f.text.length > 1))); const lay = w > 0 && figs.length && !tight ? s6Lay(figs, w, { all, crowd, closed: b.hidden, type }) : null; const rise = figs.length ? s6Rise(figs, all) : null;
  const n = figs.length; const lone = (i) => lay.beside || (n % lay.per === 1 && i === n - 1); const tall = (i) => { const l = Math.floor(i / lay.per) * lay.per; return Math.ceil(S6_CAP * lay.k * (1 + Math.max(...figs.slice(l, l + lay.per).map(rise)))); };
  const under = (f) => <>{f.unit && <span className="s6-count">{f.unit}</span>}{f.count && <span className="s6-count">{f.count}</span>}{f.count && f.lit && <span className="s6-block"><S6You say={told ? '' : own} /></span>}</>;
  return <div className={'s6-pic' + (b.hidden ? ' is-closed' : '')} ref={el}>{tight ? <S6Line figs={figs} all board under={(f, top) => (f.lit || top) && <><span className="s6-count">{f.count}</span>{f.lit && <strong>You</strong>}</>} />
    : lay && <ul className={'s6-figs' + (lay.beside ? ' is-beside' : '') + (crowd ? ' is-many' : '')} style={{ '--s6-size': lay.size + 'px', ...(lay.beside ? {} : { gridTemplateColumns: lay.lefts.map((x, i) => (i < lay.per - 1 ? lay.lefts[i + 1] - x : w - x) + 'px').join(' ') }) }}>
    {figs.map((f, i) => { const by = lone(i); return <li key={f.text} className={(f.lit ? 'is-mine' : '') + (by ? ' is-by' : i % lay.per < lay.per - 1 ? ' is-in' : '') || undefined}><S6Press open={f.open || undefined} label={f.label} className="s6-one" style={by ? { gridTemplateColumns: Math.max(lay.lefts[1], s6Ink(f.text) * lay.k + 16) + 'px minmax(0, 1fr)' } : undefined}><span className="s6-stand" style={by ? undefined : { height: tall(i) }}><S6Figure text={f.text} k={lay.k} rise={rise(f)} lit={f.lit} /></span>
      <span className="s6-with">{under(f)}{f.blocks.length > 0 && <S6People blocks={f.blocks} each={lay.each || by} mine={own} />}</span></S6Press></li>; })}</ul>}
    {quiet.length > 0 && <div className="s6-quiets" style={lay && !lay.beside && lay.per === 2 && quiet.length === 2 ? { gridTemplateColumns: lay.lefts[1] + 'px minmax(0, 1fr)', columnGap: 0 } : undefined}><S6Quiet list={quiet} who={who} /></div>}</div>;
};

// ---- A line of type: every result, from margin to margin ------------------------------------------------
// One line, or as few as let the figures stand up. The figures are shared out so the lines are as near as can be to one length, and all of them end on both margins.
const s6Share = (figs, m, gap) => {
  const wide = (i, j) => figs.slice(i, j).reduce((s, f) => s + s6Ink(f.text), 0); const memo = {};
  const best = (i, left) => { const key = i + ' ' + left; if (memo[key]) return memo[key]; let r = [Infinity, []]; if (left === 1) r = [wide(i, figs.length) + gap * (figs.length - i - 1), [figs.slice(i)]]; else for (let j = i + 1; j <= figs.length - left + 1; j += 1) { const [far, rest] = best(j, left - 1); const here = Math.max(far, wide(i, j) + gap * (j - i - 1)); if (here < r[0]) r = [here, [figs.slice(i, j), ...rest]]; } memo[key] = r; return r; };
  return best(0, m)[1];
};
const S6Line = ({ figs, all, board, under, caption }) => {
  const [el, w, type] = useS6Width(board ? undefined : 'card'); const wide = w >= 480; const rise = s6Rise(figs, all); const two = figs.some((f) => f.text.length > 1); const gap = wide ? (two ? 36 : 26) : two ? 17 : 13; const least = board ? (wide ? .13 : .068) : wide ? .1 : .064;
  const size = (ls) => Math.min(...ls.map((l) => (w - gap * (l.length - 1)) / l.reduce((s, f) => s + s6Ink(f.text), 0))); let lines = [figs]; if (w > 0) for (let m = 2; size(lines) < least && m <= Math.ceil(figs.length / 2); m += 1) lines = s6Share(figs, m, gap / least);
  const k = Math.min(wide ? (lines.length > 1 ? .17 : .32) : lines.length > 1 ? .125 : .2, size(lines)); const most = Math.max(...figs.map((f) => f.n)); const ends = Math.max(...lines.map((l) => s6Ink(l[l.length - 1].text))) * k; const same = lines.length > 1 && lines.every((l) => l.length === lines[0].length && l.every((f, i) => i === l.length - 1 || s6Ink(f.text) * k + gap * .8 <= (w - ends) / (l.length - 1)));
  const place = (l) => { const inks = l.map((f) => s6Ink(f.text) * k); const spare = (w - inks.reduce((s, x) => s + x, 0)) / Math.max(1, l.length - 1); if (same) return inks.map((_, i) => i * (w - ends) / Math.max(1, l.length - 1)); const g = lines.length > 1 && spare < gap * 4 ? spare : lines.length === 1 && spare < gap * 1.6 ? spare : gap; let x = wide && !board && lines.length === 1 ? w - inks.reduce((s, y) => s + y, 0) - g * (l.length - 1) : 0; return inks.map((y) => { const at = x; x += y + g; return at; }); };
  return <div className={'s6-line' + (board ? ' is-board' : '')} ref={el}>{w > 0 && lines.map((l, i) => { const at = place(l); const lit = l.findIndex((f) => f.lit); const told = !board && (lit >= 0 ? <S6You say={caption} /> : i === 0 && caption && !figs.some((f) => f.lit) && <small>{caption}</small>); const room = told ? (lit >= 0 ? type('You', 22, 700) + 8 : 0) + type(caption || '', 16, 400) + 1 : 0;
    const span = (j) => { const cw = l[j].count ? type(l[j].count, 17) : 0; const a = j === l.length - 1 && cw > s6Ink(l[j].text) * k ? w - cw : at[j]; return [a, a + cw]; }; const clear = (j) => lit < 0 || j === lit || span(j)[0] > span(lit)[1] + 6 || span(j)[1] < span(lit)[0] - 6;
    const has = under && l.some((f) => f.lit) ? ' has-you' : under && l.some((f) => f.n === most) ? ' has-most' : '';
    return <div key={i} className={'s6-row' + has}><div className="s6-run">{l.map((f, j) => { const style = { marginLeft: j ? at[j] - at[j - 1] - s6Ink(l[j - 1].text) * k : at[0] }; const fig = <S6Figure text={f.text} k={k} rise={rise(f)} lit={f.lit} />;
      return board ? <S6Press key={f.text} className={'s6-char' + (f.lit ? ' is-mine' : '')} open={f.open || undefined} label={f.label} style={{ ...style, '--s6-air': gap / 2 - 1 + 'px' }}>{fig}<span className={'s6-under' + (f.count && j === l.length - 1 && type(f.count, 17) > s6Ink(f.text) * k ? ' is-end' : '')}>{under(f, f.n === most && clear(j))}</span></S6Press> : <span key={f.text} style={style}>{fig}</span>; })}</div>
      {told && <p className="s6-caption" style={{ paddingLeft: Math.max(0, Math.min(at[Math.max(0, lit)], w - room)) }}>{told}</p>}</div>; })}</div>;
};

// ---- Delve: nobody is ranked, so its endings are the words -----------------------------------------------
// Set as the typeface draws them. The ending you had is the headline and the others are half its size; none grows with its people, so none claims to.
// Rescued is the one that lights up: any other of yours is said in the page's own white, as a puzzle not solved is.
const S6_FATES = ['Rescued', 'Too late', 'Fell']; const S6_BIN = { won: 'Rescued', ritual: 'Too late', fell: 'Fell' };
// A capital starts a little inside its own space: set back by that much, its stem stands on the margin.
const S6Word = ({ children: x, plain }) => <span className={'s6-word' + (plain ? ' is-plain' : '')} style={{ marginLeft: x[0] === 'T' ? '-.018em' : '-.073em' }}>{x}</span>;
const S6Fates = ({ gid, who, back, card }) => {
  const soc = useSoc(); const [el, w, type] = useS6Width(); const b = soc.board(gid, who, back); const all = who === 'all'; const bins = soc.spread(gid, back); const mine = b.mine ? b.mine.result.mark : b.late ? b.late.result.mark : 'Rescued'; const me = soc.me.name; const pc = (n) => (b.total < 20 ? spPeople(n) : Math.round(n / b.total * 100) + '%');
  const ends = S6_FATES.map((word) => { const x = bins.find((y) => S6_BIN[y.bin] === word); const names = b.rows.filter((r) => r.result.mark === word).map((r) => r.name); return { word, names, n: all ? (x ? x.count : 0) : names.length }; }).filter((x) => x.n || x.word === mine).sort((x, y) => (y.word === mine) - (x.word === mine));
  // On a phone two endings share a row, and the longest name under them has to fit in half of it.
  const wants = w > 0 && w < 560 && !all ? Math.max(1, ...ends.filter((x) => x.word !== mine).flatMap((x) => x.names.map((n) => type(n, 17)))) : 1; const size = Math.max(13, Math.min(17, Math.floor(17 * (w - 16) / 2 / wants * 2) / 2));
  return <ul ref={el} style={wants > 1 ? { '--s6-size': size + 'px' } : undefined} className={'s6-fates' + (card ? ' is-card' : '') + (mine === 'Rescued' ? '' : ' is-other')}>{ends.map((x) => { const you = b.mine && x.word === mine; const others = x.names.filter((n) => n !== me); const more = x.n - others.length - (you ? 1 : 0); const short = card ? s6Few(others, others.length, you ? 4 : 3) : others;
    return <li key={x.word} className={x.word === mine ? 'is-mine' : undefined}><S6Press className="s6-one" label={x.word + ': ' + (all ? spPeople(x.n) + (you ? ', you among them' : '') : [you && 'you', ...others].filter(Boolean).join(', '))} open={!card && others.length + more > 0 ? s6Open(x.word, others, more, who) : undefined}><S6Word>{x.word}</S6Word>
      {all ? <span className="s6-count">{x.word === mine && b.total >= 20 ? pc(x.n) + ' of ' + spPeople(b.total) : pc(x.n)}</span> : <span className="s6-block">{you && <strong>You</strong>}{short.map((n) => <span key={n}>{others.includes(n) ? <span className="s6-name"><SpName name={n} /></span> : 'and ' + n}</span>)}</span>}</S6Press></li>; })}</ul>;
};

// ---- Your seven days ---------------------------------------------------------------------------------------------
// Oldest first. The day on the page is the lit one, which on today's board is today. A day not played has only its name.
const s6Late = (soc, gid, d) => { const l = soc.board(gid, 'all', d.back).late; return l && { state: 'done', mark: l.result.mark, long: l.result.long + ', finished late' }; };
const S6Days = (p) => { const soc = useSoc(); if (p.gid === 'delve') return null; const days = spDays(soc, p.gid, 'all').map((d) => ({ ...d, cell: s6Late(soc, p.gid, d) || d.cells[soc.me.name] || {} })); return days.some((d) => d.cell.state === 'done') ? <S6Week {...p} days={days} /> : null; };
const S6Week = ({ gid, who, back, onPick, days }) => {
  const soc = useSoc(); const [el, w, type] = useS6Width(); const ok = (c) => c.state === 'done' && c.mark !== 'X'; const marks = days.map((d) => d.cell).filter(ok).map((c) => c.mark); const ink = Math.max(...marks.map(s6Ink), s6Ink('4')); const k = Math.min(.072, w / 7 * .8 / ink);
  // The seven stand evenly, from the same two margins as the figures above.
  const end = days[6]; const last = w > 0 ? Math.max(ok(end.cell) ? s6Ink(end.cell.mark) * k : 0, type(end.name, 14), end.cell.mark === 'X' ? type('solved', 13) : 0) : 0; const step = (w - last) / 6;
  return <section className="s6-days"><h2>Last seven days</h2><ol ref={el} style={{ gridTemplateColumns: 'repeat(6, ' + step + 'px) minmax(0, 1fr)' }}>{w > 0 && days.map((d) => { const c = d.cell; const on = d.back === back; const played = c.state === 'done'; const a = (played && s6Answer(soc, gid, who, d.back)) || {};
    return <li key={d.back}><button type="button" className={on ? 'is-on' : undefined} aria-current={on ? 'date' : undefined} aria-label={soc.editions(gid)[d.back].day + ', ' + (!played ? 'not played' : c.mark === 'X' ? s6Missed(gid) : c.long + (a.of ? ', ' + a.say + a.of : ''))} onClick={(x) => !on && onPick(d.back, x.currentTarget)}>
      <span className="s6-stand" style={{ height: Math.max(36, Math.ceil(S6_CAP * k)) }}>{ok(c) ? <S6Figure text={c.mark} k={k} lit={on} /> : played && <span className="s6-not">{s6Missed(gid).replace(/ (\S+)$/, '\n$1')}</span>}</span><span className="s6-day">{d.name}</span></button></li>; })}</ol></section>;
};

// ---- The card: the same object, whole at a glance ------------------------------------------------------------------------
// The set you last opened, on whichever game, is the one the next card opens on.
let S6_PICK = null;
const S6Card = ({ gid, back = 0, sid }) => {
  const gs = useGs(); const soc = useSoc(); const [pick, setPick] = React.useState(S6_PICK); const sets = soc1Sets(soc); const total = (w) => soc.board(gid, w, back).total;
  // It opens on your friends, or on the first set where somebody else has finished too.
  const who = sets.includes(pick) ? pick : sets.find((w) => total(w) > 1) || sets[0]; const b = soc.board(gid, who, back); const all = who === 'all'; const e = b.edition; const g = GS_GAMES[gid]; const figs = b.hidden ? [{ text: '?', n: 1 }] : s6Figures(b).figs;
  const choose = (w) => { S6_PICK = w; setPick(w); }; const from = sid ? g.name + (gid === 'delve' ? '' : ' No. ' + e.no) : undefined; const own = b.mine && b.ranked && b.mine.result.ok; const told = own ? (all && (s6Answer(soc, gid, who, back) || {}).own ? '' : s6Both(gid, b.mine.result)) : !b.hidden && b.ranked && figs[0] ? s6Score(gid, figs[0].places[0].result) : ''; const names = b.hidden && !b.locked ? b.rows.filter((r) => !all || r.friend).map((r) => r.name) : [];
  const link = !b.hidden && (b.total > 1 || soc1Left(b)); const before = b.hidden && !b.locked && back === 0 && soc.editions(gid)[1] && !soc.board(gid, who, 1).hidden; const invite = () => spOpen.invite(sid ? { sid } : {});
  return <section className={'s6-card ' + s6Tone(gid) + (b.ranked || b.hidden ? '' : ' is-fated')} aria-label={b.ranked ? 'Leaderboard' : 'How others fared'}>
    <S6Sets gid={gid} who={who} back={back} onPick={choose} />
    <S6Head gid={gid} who={who} back={back} />
    {!b.hidden && !b.ranked ? <S6Fates gid={gid} who={who} back={back} card /> : figs.length > 0 && <S6Line figs={figs} all={all} caption={told} />}
    {!all && !b.hidden && <S6Versus b={b} />}{names.length > 0 && <p className="s6-versus"><S6Names names={names} />{names.length === 1 ? ' has' : ' have'} finished.</p>}
    <div className="s6-foot">{link ? <DS.TextLink onClick={() => gs.go('board', { gid, who, back, from })}>{b.ranked ? 'Full leaderboard' : 'Full results'}</DS.TextLink> : before && <DS.TextLink onClick={() => gs.go('board', { gid, who, back: 1 })}>Yesterday’s leaderboard</DS.TextLink>}
      {!b.locked && (soc.friends.length ? <DS.TextLink onClick={invite}>Invite a friend</DS.TextLink> : <DS.Button variant="secondary" onClick={invite}>Invite a friend</DS.Button>)}</div>
  </section>;
};

// ---- One edition's whole leaderboard ----------------------------------------------------------------------------------------
const s6Pane = () => document.querySelector('.kit-phone-screen') || document.scrollingElement;
const S6BoardPage = ({ gid, who, back }) => {
  const gs = useGs(); const soc = useSoc(); const wide = useSoc1Wide(); const g = GS_GAMES[gid]; const e = soc.editions(gid)[back]; const b = soc.board(gid, who, back); const all = who === 'all'; const fated = !b.hidden && !b.ranked;
  const { prev, from } = gs.route; const library = () => gs.go(g.route, { page: 'record' });
  // Back to where you came from: the play or the group that sent you here (from), else the game's Library page.
  const came = prev && from && (prev.name === 'session' ? from : prev.name === 'group' && spSetName(soc, from)); const fromLib = prev && prev.name === g.route && prev.page === 'record'; const label = came || g.name; const named = gid !== 'delve' && (!came || prev.name === 'session');
  // Another set or day is the same page turned: what was pressed stays where it is on the screen, though the app would start a page at its top.
  const days = React.useRef(null); const to = (x, held) => { const pane = s6Pane(); const y = pane.scrollTop; const at = held && days.current.getBoundingClientRect().top; gs.go('board', { gid, who, back, from, ...x, replace: true }); setTimeout(() => { pane.scrollTop = y; if (held) pane.scrollTop += days.current.getBoundingClientRect().top - at; }, 0); };
  // Where this edition is played: today's from the Library page, an earlier one from its own panel in the game's list.
  const play = () => { const x = back && edList(gs, gid).find((y) => y.n === e.no); if (x) gs.go(g.route, { page: 'record', list: true, pgeOpen: x.key }); else library(); };
  const quiet = wide || fated ? s6Quiet(soc, gid, who, back) : [];
  return (<div className={'s6-page ' + s6Tone(gid) + (fated ? ' is-delve' : '')}>
    <div className="gs-wrap s6-bar"><LbBack label={label} onClick={came || fromLib ? gs.back : library} /><SpStepper gid={gid} back={back} onChange={(n) => to({ back: n })} /></div>
    <main className="gs-wrap s6-main">
      <div className="s6-top"><h1 className={named ? 'gs-vh' : 's6-title'}>{gid === 'delve' ? e.label : g.name}</h1><S6Sets gid={gid} who={who} back={back} onPick={(w) => to({ who: w })} /></div>
      <div className={'s6-sheet' + (fated ? ' is-fated' : '')}>
        <S6Head gid={gid} who={who} back={back} go={play} />
        {fated ? <S6Fates gid={gid} who={who} back={back} /> : <S6Board gid={gid} who={who} back={back} />}
        {(quiet.length > 0 || (wide && !fated)) && <div className="s6-side">{wide && !all && !b.hidden && <S6Versus b={b} />}{quiet.length > 0 && <div className="s6-quiets"><S6Quiet list={quiet} who={who} /></div>}</div>}
      </div>
      {!soc.friends.length && !b.locked && <div className="s6-invite"><p>Play with people you know</p><DS.Button variant="secondary" onClick={() => spOpen.invite()}>Invite a friend</DS.Button></div>}
      {!b.locked && <div ref={days}><S6Days gid={gid} who={who} back={back} onPick={(n, el) => to({ back: n }, el)} /></div>}
      {all && !b.hidden && <SpSeen gid={gid} back={back} />}
    </main>
  </div>);
};

// ---- A group's day: your own figure in each game, on that game's ground ---------------------------------------------------------
const S6Tile = ({ gid, id }) => {
  const gs = useGs(); const soc = useSoc(); const [el, w] = useS6Width(); const b = soc.board(gid, id); const a = s6Answer(soc, gid, id, 0) || { say: spStanding(soc, gid, id) }; const missed = b.ranked && b.mine && !b.mine.result.ok; const r = b.mine && b.mine.result; const text = b.ranked ? (r ? (r.ok ? r.mark : null) : '?') : r ? null : '?'; const k = text && Math.min(.13, (w - 32) / s6Ink(text));
  return <li className={gid === 'delve' ? 'is-broad' : undefined}><button type="button" ref={el} className={'s6-tile ' + s6Tone(gid)} aria-label={[GS_GAMES[gid].name, !b.ranked && r && r.mark, a.say + (a.of || ''), a.note].filter(Boolean).join(', ')} onClick={() => gs.go('board', { gid, who: id, back: 0, from: id })}>
    <span className="s6-tilename">{GS_GAMES[gid].name}</span><span className="s6-stand">{w > 0 && text ? <S6Figure text={text} k={k} lit={!!r} /> : !text && (missed ? <span className="s6-tilenot">{a.say}</span> : <S6Word plain={r.mark !== 'Rescued'}>{r.mark}</S6Word>)}</span><span className="s6-tilesay">{missed ? null : b.ranked ? <><b>{a.say}</b>{a.of && <span>{a.of}</span>}</> : spStanding(soc, gid, id) + ' this week'}</span></button></li>;
};
const S6Today = ({ id }) => { const soc = useSoc(); const list = SOC_GAMES.filter((g) => g === 'word' || g === 'mystery' || soc.board(g, id).total);
  return <section className="s6-today"><h2 className="mcp-t-card">Today</h2><ul>{list.map((g) => <S6Tile key={g} gid={g} id={id} />)}</ul></section>; };

export const Soc6 = {
  title: '6. The score is the picture',
  Library: ({ gid, pos }) => (pos === 'after-now' ? <S6Card key={gid} gid={gid} /> : null),
  Session: ({ gid, back, sid, pos }) => (pos === 'mid' ? <S6Card key={sid} gid={gid} back={back} sid={sid} /> : null),
  screens: { friends: () => <SpFriends />, group: ({ id }) => <SpGroup id={id} today={<S6Today id={id} />} />, board: S6BoardPage, join: SpJoin },
  nav: spNav,
};
