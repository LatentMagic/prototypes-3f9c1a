/* Say a bit more. One number, T from 0 to 4, is how much the page says. The handle sets it and every line is worked
   out from it, so the text is always exactly where the hand has put it, in either direction. */
import { passage, NAMES } from './words.js';

const $ = (s, r = document) => r.querySelector(s), LAST = 4, REST = 1;
const host = $('.p-text'), stage = $('.p-stage'), knob = $('.p-knob'), track = $('.p-track'), all = $('.p-all'), dock = $('.p-dock');
const still = matchMedia('(prefers-reduced-motion:reduce)'), wideQ = matchMedia('(min-width:840px)'), midQ = matchMedia('(min-width:600px)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, soft = (t) => t * t * (3 - 2 * t);
const LH = 1.3, COLS = ['top', 'left', 'right'];
// Where you were is kept in the address, so coming back from a game's own page finds the same passage at the same length.
const [, was_in, was_at] = location.hash.match(/^#(\w+)-([0-4])$/) || [];
const keep = () => { try { history.replaceState(history.state, '', `#${game}-${Math.round(T)}`); } catch {} };
let T = was_at ? +was_at : REST, game = NAMES[was_in] ? was_in : 'delve', secs = [], fits = [], big = 1, side = 0, base = 21, anchor = null, rest = 0, run = 0;

/* ---- From the written passage to lines, pieces and words ---- */
const parse = (src, wide) => {
  const rows = [[]];
  let trim = false;
  const brk = (c) => c === '/' || c === (wide ? '\\' : '|');
  for (const m of src.matchAll(/\[(!?)(\d)(?:-(\d))? ([^\]]*)\]|([|\\/])/g)) {
    if (m[5]) { if (brk(m[5])) { rows.push([]); trim = true; } continue; }
    const from = +m[2], to = m[3] ? +m[3] : LAST;
    m[4].split(/([|\\/])/).forEach((part, i) => {
      if (i % 2) { if (brk(part)) { rows.push([]); trim = true; } return; }
      if (trim) part = part.replace(/^ +/, '');
      if (!part) return;
      trim = false;
      rows.at(-1).push({ from, to, now: !!m[1], text: part });
    });
  }
  return rows.filter((r) => r.length);
};
const GRIP = $('svg', knob).outerHTML;
const words = (p) => {
  const el = document.createElement('span');
  el.className = 'p-piece';
  let tint = false;
  for (const bit of p.text.split(/(\*|@\w+@|\{[^}]+\}|~[^~]+~|<>)/)) {
    if (!bit) continue;
    if (bit === '*') { tint = !tint; continue; }
    if (bit[0] === '@') {
      const id = bit.slice(1, -1), b = document.createElement('button');
      b.type = 'button'; b.className = 'p-w p-game'; b.dataset.game = id; b.textContent = NAMES[id];
      b.setAttribute('aria-pressed', id === game);
      el.append(b); continue;
    }
    if (bit[0] === '~') { const a = document.createElement('a'); a.className = 'p-w p-pass'; a.href = '../../homes-4/2/pass.html'; a.textContent = bit.slice(1, -1); el.append(a); continue; }
    if (bit === '<>') { const s = document.createElement('span'); s.className = 'p-w p-grip'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = GRIP; el.append(s); p.grip = true; continue; }
    if (bit[0] === '{') {
      const s = document.createElement('span');
      s.className = 'p-w';
      s.innerHTML = `<button type="button" class="mcp-say is-copy" aria-label="Copy: ${bit.slice(1, -1)}"><span class="mcp-say-in"><span class="a">${bit.slice(1, -1)}</span></span></button><button type="button" class="p-copy" tabindex="-1" aria-hidden="true">Copy</button><span class="mcp-say-live" role="status"></span>`;
      el.append(s); p.tall = true; continue;
    }
    for (const w of bit.match(/\s*\S+\s*|\s+/g)) { const s = document.createElement('span'); s.className = 'p-w' + (tint ? ' is-back' : ''); s.textContent = w; el.append(s); }
  }
  p.el = el; p.w = [...el.children];
  return el;
};
const build = (id, into) => {
  const cols = Object.fromEntries(COLS.map((c) => { const el = document.createElement('div'); el.className = 'p-col is-' + c; into.append(el); return [c, el]; }));
  return passage(id).map((def) => {
    const sec = { ...def, el: document.createElement('div') }, wide = def.col === 'top' ? wideQ.matches : def.col === 'left' && midQ.matches;
    sec.el.className = 'p-sec p-' + def.c;
    if (def.note) {
      sec.rows = [{ note: true, pieces: [], el: document.createElement('div') }];
      sec.rows[0].el.className = 'p-row';
      sec.rows[0].el.innerHTML = `<span class="p-cut">${def.note[0]}</span><span class="p-real" hidden>${def.note[1]}</span> <a href="../../homes-4/2/${id}.html">About ${NAMES[id]}</a>`;
      sec.el.append(sec.rows[0].el);
    } else {
      sec.rows = parse(def.s, wide).map((pieces) => {
        const row = { pieces, el: document.createElement('div') };
        row.el.className = 'p-row';
        pieces.forEach((p) => row.el.append(words(p)));
        row.tall = pieces.some((p) => p.tall);
        // A piece going into a line that is already there pushes the rest along word by word; a new line opens first and is then filled.
        for (const p of pieces) p.mid = !p.now && !p.grip && p.from > 0 && pieces.some((q) => q.from < p.from && q.to >= p.from);
        sec.el.append(row.el);
        return row;
      });
      // Where each piece falls in its length: they come one after another, in reading order, as the hand moves.
      for (let n = 1; n <= LAST; n++) {
        const ps = sec.rows.flatMap((r) => r.pieces).filter((p) => p.from === n && !p.now), sum = ps.reduce((a, p) => a + p.w.length, 0);
        let k = 0;
        for (const p of ps) { p.a = k / sum; k += p.w.length; p.b = k / sum; }
      }
    }
    cols[def.col].append(sec.el);
    return sec;
  });
};
const measure = (ss) => { for (const s of ss) for (const r of s.rows) for (const p of r.pieces) { p.width = p.el.getBoundingClientRect().width; } };

/* ---- How open each thing is when the page says T ---- */
const step = (t, n) => clamp((t - (n - 1) - .06) / .88);   // a little stillness at each good length
const openOf = (p, t, late = 0) => {                       // gap: 0 to 1. The words follow it in.
  if (p.to < LAST && step(t, p.to + 1) > 0) return 0;
  if (!p.from) return 1;
  let u = step(t, p.from);
  if (p.now) return u > 0 ? 1 : 0;
  if (late) u = clamp((u - late) / (1 - late));
  return p.mid ? clamp((u - p.a * .78) / ((p.b - p.a) * .72 + .16)) : soft(clamp((u - p.a * .78) / .2));
};
const wordOf = (p, i, t, late = 0) => {
  if (!p.from || p.now) return 1;
  if (p.mid) return 1;                                     // uncovered from its left edge by the clip in draw()
  let u = step(t, p.from);
  if (late) u = clamp((u - late) / (1 - late));
  return clamp((u - .17 - mix(p.a, p.b, i / p.w.length) * .72) / .1);
};
const size = (r) => (r.note ? .92 : r.tall ? 1.75 : 1) * LH;
const layout = (ss, t) => {                                // heights in em; nothing is written to the page here
  const two = wideQ.matches, y = { top: 0, left: 0, right: 0 }, w = { top: 0, left: 0, right: 0 }, at = {};
  for (const s of ss) {
    let most = 0, h = 0;
    const k = s.col === 'top' ? big : 1, c = two ? s.col : 'top';
    for (const r of s.rows) {
      r.open = r.note ? 1 : 0; let rw = 0;
      for (const p of r.pieces) { p.open = openOf(p, t, s.late); if (p.open > r.open && !p.grip) r.open = p.open; if (!p.grip) rw += p.width * p.open; }
      r.y = h; h += size(r) * r.open * k;
      most = Math.max(most, r.open); w[s.col] = Math.max(w[s.col], rw);
    }
    const from = c === 'top' ? 0 : y.top;                  // the two columns both begin under the first line
    const g = two && s.col !== 'top' && !y[c] ? 1.1 : s.g;   // a little more air under the first line on a wide screen
    s.gap = g * most * (y[c] || from ? clamp((y[c] + from) / LH) : 0); s.y = from + y[c] + s.gap; y[c] += s.gap + h;
    if (s.c === 'move') at.move = s.y;
    if (s.c === 'reply') at.end = s.y + h;
  }
  return { h: y.top + Math.max(y.left, y.right), w, one: Math.max(w.top, w.left, w.right), move: at.move, end: at.end };
};

/* ---- Putting it on the page ---- */
const scaleAt = (t) => { const i = Math.min(LAST - 1, Math.floor(t)); return mix(fits[i], fits[i + 1], soft(step(t, i + 1))); };
const place = (t) => {
  const L = layout(secs, t), two = wideQ.matches, col = stage.clientWidth, S = Math.min(scaleAt(t), two ? Math.min(col / L.w.top, (col - side) / (L.w.right || 1)) : col / L.one), px = base * S;
  if (two) return { L, S, top: mix(rest0, rest, soft(step(t, 1))) };   // the first line keeps its place while the rest opens
  return { L, S, top: Math.max(0, rest - L.move * px) };
};
const room = () => innerHeight - 64 - dock.offsetHeight - 6;
const draw = (t) => {
  const P = place(t);
  for (const s of secs) {
    const k = s.col === 'top' ? big : 1;
    s.el.style.marginTop = s.gap + 'em';
    for (const r of s.rows) {
      if (r.note) continue;
      r.el.style.height = size(r) * r.open * k + 'em';
      const seen = r.open > 0;
      if (r.seen !== seen) { r.seen = seen; r.el.style.display = seen ? '' : 'none'; }
      if (!seen) continue;
      for (const p of r.pieces) {
        const key = p.open + '|' + (p.open ? step(t, p.from || 1) : 0);
        if (p.key === key) continue;
        p.key = key;
        const hid = p.open < 1 ? (1 - p.open) * p.width / base / k : 0;
        p.el.style.marginRight = hid ? -hid + 'em' : '';
        p.el.style.clipPath = hid && p.mid ? `inset(-1em ${hid + Math.min(hid, .22)}em -1em 0)` : '';
        p.el.style.visibility = p.open ? '' : 'hidden';
        p.w.forEach((w, i) => { const o = p.open ? wordOf(p, i, t, s.late) : 0; w.style.opacity = o < 1 ? o : ''; w.style.visibility = o ? '' : 'hidden'; });
      }
    }
  }
  host.style.transform = `translateY(${P.top}px) scale(${P.S})`;
  host.style.setProperty('--side', side / (base * P.S) + 'em');
  host.style.setProperty('--n', Math.min(1, fits[REST] / P.S));
  const tall = Math.max(room(), P.top + P.L.h * base * P.S + 14);
  stage.style.height = tall + 'px';
  if (anchor) {                                            // the move stays where it was, unless its answer needs the room
    let y = anchor.y - anchor.scroll;
    if (anchor.move) y = Math.min(y, Math.max(8, innerHeight - 64 - dock.offsetHeight - 14 - (P.L.end - P.L.move) * base * P.S));
    scrollTo(0, clamp(lineTop(anchor.row, P) - y, 0, Math.max(0, tall - room()) * clamp((t - REST) * 4)));
  }
  return P;
};
const lineTop = (r, P) => P.top + (r.sec.y + r.y) * base * P.S;

/* What the hand is really changing: how much you say, and how much comes back. */
const count = (n) => { layout(secs, n); const c = { move: 0, reply: 0 }; for (const s of secs) if (s.c in c) for (const r of s.rows) { let line = ''; for (const p of r.pieces) if (p.open) line += p.el.textContent; c[s.c] += (line.match(/[\p{L}\p{N}£]+(’\p{L}+)?/gu) || []).length; } return c; };
const words_of = (n) => n + (n === 1 ? ' word' : ' words');
let counts = [];
const say = ['Almost nothing', 'The short version', 'A bit more', 'More still', 'Everything'];
const more = ['Say a bit more', 'Say a bit more', 'And a bit more', 'All of it', ''], less = ['', 'Less', 'Say less', 'Say less', 'Say less'];
let named = -1;
const label = () => {
  const n = Math.round(T), full = T > 3.93;
  if (named === n + full) return;
  named = n + full;
  knob.setAttribute('aria-valuenow', n);
  knob.setAttribute('aria-valuetext', `${say[n]}. You say ${words_of(counts[n].move)}, the game says ${counts[n].reply}.`);
  $('.p-more').textContent = more[n]; $('.p-less').textContent = less[n];
  $('.p-count').innerHTML = `<span>You say ${words_of(counts[n].move)}.</span> <span>It says ${counts[n].reply}.</span>`;
  all.textContent = n === LAST ? 'Fold it back' : 'Read it all';
  for (const e of host.querySelectorAll('.p-cut')) e.hidden = full;
  for (const e of host.querySelectorAll('.p-real')) e.hidden = !full;
};
const set = (t) => { T = clamp(t, 0, LAST); dock.style.setProperty('--x', T / LAST); dock.classList.toggle('is-far', T > 2); draw(still.matches ? Math.round(T) : T); label(); };

/* The line that stays put under the reader's eye: the move, if it can be seen, or else the first line on the screen. */
const hold = () => {
  if (wideQ.matches && scrollY < 2) { anchor = null; return; }
  const P = place(T), top = stage.getBoundingClientRect().top;
  let pick = null;
  for (const s of secs) for (const r of s.rows) {
    if (r.open < 1) continue;
    r.sec = s;
    const y = top + lineTop(r, P);
    if (y < 70 || y > innerHeight * .7) continue;
    if (s.c === 'move') { pick = r; break; }
    pick ||= r;
  }
  if (pick?.sec.c === "move") pick = { y: 0, sec: pick.sec };
  anchor = pick ? { row: pick, move: pick.sec.c === 'move', y: lineTop(pick, P), scroll: scrollY } : null;
};
let quiet = 0;
const moving = (on) => { clearTimeout(quiet); if (on) dock.classList.add('is-held'); else quiet = setTimeout(() => dock.classList.remove('is-held'), 900); };
const go = (to, ms, free) => {
  cancelAnimationFrame(run); moving(true); to = clamp(to, 0, LAST); if (free) { scrollTo(0, 0); anchor = null; } else hold();
  const from = T, t0 = performance.now(), len = ms || 260 + 420 * Math.min(2, Math.abs(to - from));
  const done = () => { set(to); anchor = null; moving(false); keep(); };
  if (still.matches) { done(); return; }
  const tick = () => { const k = clamp((performance.now() - t0) / len); set(from + (to - from) * (1 - (1 - k) ** 2.2)); if (k < 1) run = requestAnimationFrame(tick); else done(); };
  run = requestAnimationFrame(tick);
};

/* ---- The hand ---- */
const reach = () => track.clientWidth - knob.offsetWidth;
let drag = null;
const begin = (e) => { cancelAnimationFrame(run); hold(); drag = { x: e.clientX, t: T, id: e.pointerId, px: e.clientX, far: 0 }; };
const pull = (e) => {
  drag.far = Math.max(drag.far, Math.abs(e.clientX - drag.x));
  if (drag.far < 4) return;                                // a tap, so far
  moving(true); set(drag.t + (e.clientX - drag.x) / reach() * LAST); drag.way = e.clientX - drag.px || drag.way; drag.px = e.clientX;
};
const onward = () => go(Math.round(T) === LAST ? REST : Math.round(T) + 1);   // a tap on the handle says a bit more; at the end it folds back
const let_go = (e) => {                                    // rests at the nearest length that reads well
  if (!drag) return;
  if (drag.far < 4) { const by = e?.type; drag = null; if (by === 'pointerup') onward(); return; }
  const near = drag.way > 0 ? Math.floor(T + .7) : Math.ceil(T - .7);
  drag = null;
  go(near, 60 + 380 * Math.abs(near - T));
};
knob.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); knob.classList.add('by-hand'); knob.focus({ preventScroll: true }); knob.setPointerCapture(e.pointerId); begin(e); });
knob.addEventListener('pointermove', (e) => { if (drag?.id === e.pointerId) pull(e); });
for (const k of ['pointerup', 'pointercancel']) knob.addEventListener(k, let_go);
track.addEventListener('click', (e) => { if (knob.contains(e.target)) return; go(Math.round(T) + (e.clientX > knob.getBoundingClientRect().left ? 1 : -1)); });
knob.addEventListener('keydown', (e) => {
  const n = Math.round(T), to = { ArrowRight: n + 1, ArrowUp: n + 1, PageUp: n + 1, ArrowLeft: n - 1, ArrowDown: n - 1, PageDown: n - 1, Home: 0, End: LAST }[e.key];
  if (to === undefined) return;
  e.preventDefault(); knob.classList.remove('by-hand'); go(to);
});
all.addEventListener('click', () => go(Math.round(T) === LAST ? REST : LAST, 0, true));   // read from the top

/* A finger moving sideways anywhere on the words pulls them too. Up and down is left to the phone. */
let touch = null, ate = false;
stage.addEventListener('pointerdown', (e) => { ate = false;
  if (e.target.closest('.p-grip') && !e.button) { e.preventDefault(); touch = { x: e.clientX, y: e.clientY, id: e.pointerId }; stage.setPointerCapture(e.pointerId); begin(e); return; }
  if (e.pointerType === 'touch' && e.isPrimary) touch = { x: e.clientX, y: e.clientY, id: e.pointerId }; });
stage.addEventListener('pointermove', (e) => {
  if (touch?.id !== e.pointerId) return;
  if (!drag) { if (Math.abs(e.clientX - touch.x) < 9 || Math.abs(e.clientX - touch.x) < Math.abs(e.clientY - touch.y)) return; try { stage.setPointerCapture(e.pointerId); } catch {} begin(e); ate = true; }
  pull(e);
});
for (const k of ['pointerup', 'pointercancel']) stage.addEventListener(k, (e) => { touch = null; let_go(e); });
stage.addEventListener('click', (e) => { if (ate) { e.preventDefault(); e.stopPropagation(); ate = false; } }, true);

const copy = async (text) => {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.append(t); t.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch {} t.remove(); return ok;
};

/* ---- Another game in the passage ---- */
const fill = () => { host.replaceChildren(); secs = build(game, host); host.style.transform = 'none'; measure(secs); counts = [0, 1, 2, 3, 4].map(count); named = -1; };
host.addEventListener('click', async (e) => {
  const say = e.target.closest('.p-start .p-w')?.querySelector('.mcp-say');
  if (say) {
    if (!await copy(say.querySelector('.a').textContent)) { say.nextElementSibling.textContent = 'Type it in'; say.parentNode.lastElementChild.textContent = 'Couldn’t copy. Type it into your chat.'; return; }
    if (say.classList.contains('is-done')) return;
    say.classList.add('is-done'); say.querySelector('.a').insertAdjacentHTML('afterend', '<span class="b" aria-hidden="true">Copied</span>'); say.parentNode.lastElementChild.textContent = 'Copied';
    setTimeout(() => { say.classList.remove('is-done'); say.querySelector('.b')?.remove(); if (say.parentNode) say.parentNode.lastElementChild.textContent = ''; }, 2400);
    return;
  }
  const b = e.target.closest('.p-game');
  if (!b || b.dataset.game === game) return;
  const focus = b.matches(':focus-visible');
  game = b.dataset.game;
  await host.animate({ opacity: [1, 0] }, { duration: still.matches ? 0 : 90, fill: 'forwards' }).finished;
  document.body.dataset.game = game; fill(); set(T); keep();
  host.getAnimations().forEach((a) => a.cancel());
  if (!still.matches) host.animate({ opacity: [0, 1] }, { duration: 220, easing: 'ease-out' });
  const s = host.querySelector('.p-set'), y = s.getBoundingClientRect().top;
  if (y < 64) scrollTo({ top: Math.max(0, scrollY + y - 84), behavior: still.matches ? 'auto' : 'smooth' });
  if (focus) host.querySelector(`.p-set .p-game`).focus({ preventScroll: true });
  $('.p-live').textContent = `${NAMES[game]} is in the passage now.`;
});

/* ---- Size. No line ever wraps, so the type is set to fit the longest one. ---- */
let rest0 = 0;
const fit = () => {
  const two = wideQ.matches, col = stage.clientWidth, now = game, all5 = [0, 1, 2, 3, 4];
  base = 21; big = 1; host.style.setProperty('--big', 1); host.style.fontSize = base + 'px'; host.style.transform = 'none';
  const need = all5.map(() => ({ top: 0, left: 0, right: 0 }));
  for (const id of Object.keys(NAMES)) { game = id; fill(); for (const n of all5) { const L = layout(secs, n); for (const c of COLS) need[n][c] = Math.max(need[n][c], L.w[c]); } }
  game = now;
  const most = (c) => Math.max(...need.map((w) => w[c]));
  if (two) {                                               // one size of type from the opening to everything: asking for more never makes it smaller
    const gap = 2.6 * base, one = Math.min(col / (most('left') + gap + most('right')), 36 / base);
    big = clamp(col / one / most('top'), 1, 1.3);
    side = col - most('right') * one;
    fits = [Math.min(one * 1.5, col / (need[0].top * big)), one, one, one, one];
    host.style.setProperty('--big', big);
  } else {
    const one = Math.min(col / Math.max(...COLS.map(most)), midQ.matches ? 30 / base : 1);
    fits = [one * 1.25, one, one, one, one];
  }
  fill();
  if (two) { const at = (n) => (room() - layout(secs, n).h * base * fits[n]) / 2; rest = clamp(at(REST), 8, 72); rest0 = Math.max(rest, at(0) * .8); }
  else rest = layout(secs, REST).move * base * fits[REST];
  set(T);
};
let was = 0;
addEventListener('resize', () => { if (innerWidth === was && !wideQ.matches) return; was = innerWidth; anchor = null; fit(); });
was = innerWidth;
document.body.dataset.game = game;
fit();
document.documentElement.classList.add('is-on');
document.fonts.ready.then(fit);
