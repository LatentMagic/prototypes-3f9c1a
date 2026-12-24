import { VERT, FRAG } from './shader.js';

const $ = (s) => document.querySelector(s);
const track = $('#walk'), stage = $('.stage'), canvas = $('#world'), live = $('#live');
const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');
let reduce = reduceQ.matches;
const forceStill = new URLSearchParams(location.search).has('still');
if (forceStill) reduce = true;
let paused = false;
const still = () => reduce || paused;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

const KEY = 'ap-home3';
const kept = (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })();
const keep = (patch) => { Object.assign(kept, patch); try { localStorage.setItem(KEY, JSON.stringify(kept)); } catch {} };

/* ---------- WebGL ---------- */
const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
const U = {};
function build() {
  const sh = (type, src) => {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  for (const n of ['uRes', 'uPP', 'uF', 'uTime', 'uOpen', 'uWorld', 'uHook', 'uTake', 'uWrack', 'uMoon', 'uLit', 'uRear', 'uFound', 'uSpin', 'uCam', 'uLook', 'uRip[0]', 'uBird[0]'])
    U[n.replace('[0]', '')] = gl.getUniformLocation(prog, n);
}
let ok = !!gl;
if (ok) { try { build(); } catch (e) { console.warn('The world could not be drawn:', e.message); ok = false; } }
if (!ok) document.documentElement.classList.add('no-gl');

/* ---------- state ---------- */
const S = {
  said: false, inside: false,            // what has been asked for by name
  open: 0, openV: 0, walk: 0, walkV: 0,  // where the door and your feet are
  world: 0, swapping: false,
  time: 7, spin: 0, spinV: .12,
  lit: 0, litT: 0, rear: 0, rearT: 0,
  hook: 0, hookT: 0, hookV: 0, take: 0, takeAt: 0, found: kept.hook ? 1 : 0,
  mx: 0, my: 0, px: 0, py: 0,            // lean
  yaw: 0, yawT: 0, yawHeld: 0,
  focus: 0, focusT: 0,                   // 1 = looking down at the wrack
  sweep: -1,
  push: 0,                               // the door giving under a hand
  ajar: !!kept.open,
};
let W = 0, H = 0, scale = matchMedia('(pointer: coarse)').matches ? .8 : 1, dirty = true, visible = true;
const rips = new Float32Array(40); let ripI = 0;
const birds = Array.from({ length: 9 }, (_, i) => ({
  x: -3 + (i % 5) * 1.2, y: 4.5 + ((i * 7) % 5) * .5, z: 27 + (i % 3) * 1.5,
  vx: .6 - (i % 2) * .2, vy: 0, ph: i * 1.7,
}));
const birdData = new Float32Array(36);
let threat = null; // where a hand is, for the birds

/* ---------- camera ---------- */
const view = { F: .66, ppx: .5, ppy: .448, cam: [0, 1.7, 0], look: [0, 0], wrack: [-.55, 13.15], moon: [-.16, .29] };
function frame() {
  const wide = clamp((W / H - .7) / .6);
  const w = S.walk;
  view.F = mix(.66, .55, wide);
  view.ppx = mix(.5, mix(.68, .5, w), wide);
  const side = H < 500 && W > H;                       // a phone on its side
  const short = clamp((720 - H) / 200) * (1 - wide);
  view.ppy = mix(mix(.448, .5, wide) - .045 * short, mix(.462, .52, wide) - .02 * short, w);
  if (short) view.F = mix(view.F, .8, short * (1 - w));
  if (side) { view.F = mix(.56, .55, w); view.ppx = mix(.72, .58, w); view.ppy = mix(.4, .5, w); }
  const sweep = S.sweep >= 0 ? Math.sin(S.sweep * Math.PI * 2) * (S.sweep < .5 ? 1 : .7) : 0;
  const out = 1 - clamp(w);
  const leanX = S.px * mix(.4, .75, wide) * (1 + out * .2), leanY = S.py * (.24 + out * .12);
  view.cam[0] = leanX - S.focus * .35 + w * .36 * (1 - wide);
  view.cam[1] = 1.7 + w * .35 + leanY + S.focus * .35;
  view.cam[2] = w * mix(7.2, 8, wide) + S.focus * .35;
  // on a wide screen the wrack lies clear of the reply, and the moon clear of the headline
  view.wrack[0] = mix(-.55, .35, wide); view.wrack[1] = mix(13.15, 12.6, wide);
  view.moon[0] = mix(-.16, -.02, wide); view.moon[1] = mix(.29, .25, wide);
  // shear the lens with the lean, so what stands at the door's depth stays put while you peer round it
  const d = Math.max(6 - view.cam[2], 5);
  view.look[0] = S.yaw + sweep * .22 - leanX / d;
  view.look[1] = w * .015 - S.focus * mix(.28 + .17 * short, .11, wide) + (S.sweep >= 0 ? Math.sin(S.sweep * Math.PI) * .09 : 0) - leanY / d;
}
// page point (within the stage) to a ray, and a world point back to the page
function ray(x, y) {
  const ux = ((x - view.ppx * W) / H) * 2, uy = ((H - y - view.ppy * H) / H) * 2;
  return [ux * view.F + view.look[0], uy * view.F + view.look[1], 1];
}
function project(p) {
  const d = p[2] - view.cam[2];
  const ux = ((p[0] - view.cam[0]) / d - view.look[0]) / view.F;
  const uy = ((p[1] - view.cam[1]) / d - view.look[1]) / view.F;
  return [view.ppx * W + (ux * H) / 2, H - (view.ppy * H + (uy * H) / 2)];
}
// does the ray get past the wall?
function through(r) {
  if (view.cam[2] >= 5.95) return true;
  if (S.open < .1) return false;
  const t = 6 - view.cam[2], x = view.cam[0] + r[0] * t, y = view.cam[1] + r[1] * t;
  return y > 0 && (y < 2.5 ? Math.abs(x) < 1.05 : Math.hypot(x, y - 2.5) < 1.05);
}

function ripple(x, z, amp) {
  if (still()) return;
  rips.set([x, z, S.time, amp], ripI * 4);
  ripI = (ripI + 1) % 10;
}

/* ---------- words ---------- */
const answer = $('#answer'), typed = $('#answer-text'), rollSlot = $('#roll'), you = $('#you');
let typer = 0;
function say(asked, text, roll) {
  clearInterval(typer);
  you.textContent = asked; dirty = true;
  answer.hidden = false; stage.classList.add('is-talking');
  live.textContent = (roll ? `${roll.label}: ${roll.total}, ${roll.outcome}. ` : '') + text;
  rollSlot.innerHTML = '';
  if (roll) rollSlot.append(rollLine(roll));
  if (still()) { typed.textContent = text; return; }
  let n = 0; typed.textContent = '';
  typer = setInterval(() => {
    n += 3; typed.textContent = text.slice(0, n);
    if (n >= text.length) clearInterval(typer);
  }, 24);
}
/* the boat-hook is held up while you hear about it, then goes into the pack */
function hold() { S.hookT = 1; S.hook = S.hookV = S.take = 0; S.takeAt = S.time + 4; }
function stow() { if (still()) S.hookT = S.hook = 0; else S.takeAt = Math.min(S.takeAt, S.time); }
const hush = () => { stow(); clearInterval(typer); answer.hidden = true; stage.classList.remove('is-talking'); };
function rollLine({ label, roll, mod, total, outcome }) {
  // the design system's roll line, drawn with its own classes
  const el = document.createElement('p');
  el.className = 'roll';
  el.innerHTML = `<span class="roll-label"></span><span class="roll-die" aria-hidden="true">${roll}</span><span>+${mod}</span><span class="roll-total">${total}</span><span class="roll-out"></span>`;
  el.querySelector('.roll-label').textContent = label;
  el.querySelector('.roll-out').textContent = outcome;
  return el;
}

const ROOM = 'The shingle below the cliff, wet and black under the stars. The galley’s empty mooring posts stand in the shallows, waiting. Far above the cliff, pale rings of light spin slowly against the stars.';
const FOUND = 'Wedged in the wrack, half buried, is a boat-hook from the galley’s last visit. You work it loose.';

/* the sheet further down hears what you picked up */
const tell = (found) => dispatchEvent(new CustomEvent('ap:found', { detail: found }));

/* a door opened by name takes you all the way through, so the next scroll moves on */
let carrying = 0;
const dropCarry = () => { cancelAnimationFrame(carrying); carrying = 0; };
['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((t) => addEventListener(t, dropCarry, { passive: true }));
function carry() {
  dropCarry();
  const from = scrollY, to = track.offsetTop + track.offsetHeight - stage.offsetHeight;
  if (to - from < 8) return;
  if (still()) return scrollTo({ top: to, behavior: 'instant' });   // held still: you are simply there
  let t0 = 0;
  const step = (now) => {
    t0 ||= now;
    const t = clamp((now - t0 - 350) / 1900), e = t * t * (3 - 2 * t);
    scrollTo({ top: from + (to - from) * e, behavior: 'instant' });
    carrying = t < 1 ? requestAnimationFrame(step) : 0;
  };
  carrying = requestAnimationFrame(step);
}

/* ---------- moves ---------- */
let handOn = false, refocus = false;
const moves = {
  open() {
    handOn = document.activeElement?.dataset.move === 'open';
    S.said = true; S.inside = true; S.ajar = false; keep({ open: 1 });
    live.textContent = 'The door swings open. Beyond it: night, a black shingle beach, the sea, and a keep on a cliff with pale rings turning above it. You step through.';
    dirty = true; S.push = 0; carry();
  },
  look() {
    S.focusT = 0; S.litT = 1; stow(); if (!still()) { S.sweep = 0; S.spinV = 2.2; }
    say('Look around', ROOM); dirty = true;
  },
  search() {
    S.focusT = 1; S.sweep = -1;
    const already = S.found;
    const asked = already ? 'What did I find?' : 'Search the wrack';
    const done = () => {
      S.found = 1; hold(); keep({ hook: 1 });
      ripple(view.wrack[0], 14.6, .9);
      say(asked, already ? 'The boat-hook you found is still with you.' : FOUND, already ? null : { label: 'Perception', roll: 15, mod: 2, total: 17, outcome: 'Success' });
      syncMoves(); tell(true); dirty = true;
    };
    if (already || still()) done(); else { say(asked, 'You wade into the wrack after a glint.'); setTimeout(done, 900); }
  },
  shut() {
    S.said = false; S.inside = false; S.ajar = false; S.found = 0; S.hookT = 0; S.hook = 0; S.take = 0; S.litT = 0; S.focusT = 0;
    keep({ open: 0, hook: 0 }); hush(); syncMoves(); tell(false); $('#kept').hidden = true; dropCarry();
    scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' });
    live.textContent = 'The door is shut.';
    dirty = true;
  },
};
function syncMoves() {
  const b = $('[data-move="search"]');
  if (b) b.textContent = S.found ? 'What did I find?' : 'Search the wrack';
}

const WEEKS = [
  'Griffin’s Roost, Delve’s first adventure: a cove at night, a keep on the cliff and a griffin chained to it.',
  'A sketch, not an adventure you can play: red dunes under two moons, and a stepped temple with a door at its foot.',
  'A sketch, not an adventure you can play: a still green lake, glass towers and a ringed planet.',
];
const UNDER = ['Griffin’s Roost is the first, and it’s free.', 'Just a sketch. There’s nothing here to play.'];
function goWeek(i) {
  if (i === S.world || S.swapping) return;
  const swap = () => {
    S.world = i; rips.fill(0); hush(); S.focusT = 0;
    stage.dataset.world = i;
    $('.week-head p').textContent = UNDER[i ? 1 : 0];
    document.querySelectorAll('[data-week]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.week === i)));
    live.textContent = WEEKS[i]; S.litT = i ? 1 : S.litT; if (i) S.lit = 0;
    dirty = true;
  };
  if (still()) return swap();
  // the door shuts on one world and opens on the next
  S.swapping = true;
  const openWas = S.open, walkWas = S.walk;
  setTimeout(() => { swap(); S.swapping = false; }, walkWas > .3 || openWas > .3 ? 1050 : 0);
}

stage.addEventListener('click', (e) => {
  const m = e.target.closest('[data-move]');
  if (m) { moves[m.dataset.move](); return; }
  const w = e.target.closest('[data-week]');
  if (w) goWeek(+w.dataset.week);
  // the door shuts on the sketch, so focus waits for Griffin’s Roost to be on screen again
  if (e.target.closest('[data-back]')) { refocus = !still(); goWeek(0); if (!refocus) $('[data-week="0"]').focus({ preventScroll: true }); }
});
const stillBtn = $('#still');
stillBtn.addEventListener('click', () => {
  paused = !paused;
  stillBtn.setAttribute('aria-pressed', String(paused));
  stillBtn.querySelector('span').textContent = paused ? 'Let it move' : 'Hold still';
  dirty = true;
});

/* ---------- hands ---------- */
let down = null, lastRip = [0, 0, 0];
const reach = () => clamp(W / H * .24, .11, .28); // how far round you can peer without losing the keep
const local = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };

function stir(x, y, amp) {
  const r = ray(x, y);
  if (!through(r) || r[1] >= -.01) return false;
  const t = -view.cam[1] / r[1], wx = view.cam[0] + r[0] * t, wz = view.cam[2] + t;
  if (wz > 60) return false;
  ripple(wx, wz, amp);
  return true;
}
function near(p, x, y, rad) { const s = project(p); return Math.hypot(s[0] - x, s[1] - y) < rad; }

// is this point on the shut door?
function onDoor(x, y) {
  if (S.inside || S.walk > .3) return false;
  const r = ray(x, y), t = 6 - view.cam[2], wx = view.cam[0] + r[0] * t, wy = view.cam[1] + r[1] * t;
  return Math.abs(wx) < 1.35 && wy > 0 && wy < 3.9;
}
function tap(x, y) {
  if (!answer.hidden) { hush(); S.focusT = 0; dirty = true; }
  const r = ray(x, y);
  if (!through(r)) {
    // the door itself is the other way of saying it
    const t = 6 - view.cam[2], wx = view.cam[0] + r[0] * t, wy = view.cam[1] + r[1] * t;
    if (Math.abs(wx) < 1.4 && wy > 0 && wy < 3.9) moves.open();
    return;
  }
  const unit = H / (2 * view.F * (25 - view.cam[2]));
  // a fingertip is wider than a far-off griffin
  if (S.world === 0 && near([3, 7.9, 25], x, y, Math.max(30, unit))) { S.rearT = 1; S.litT = 1; setTimeout(() => (S.rearT = 0), 1400); live.textContent = 'The griffin rears on its chain.'; return; }
  if (near([2.8, 4.6, 24.5], x, y, unit * 2.4)) { S.litT = S.litT > .5 ? 0 : 1; live.textContent = S.litT ? 'Lights come on in the keep.' : 'The keep goes dark.'; dirty = true; return; }
  if (stir(x, y, 1.5)) return;
  S.spinV += 2.6; threat = { r, t: S.time + .6 };
}

canvas.addEventListener('pointerdown', (e) => {
  const [x, y] = local(e);
  down = { x, y, lx: x, ly: y, t: performance.now(), moved: 0 };
  if (!still() && onDoor(x, y)) S.push = .2;
  stir(x, y, .7);
});
canvas.addEventListener('pointermove', (e) => {
  const [x, y] = local(e);
  if (e.pointerType === 'mouse' && !still()) { S.mx = clamp(x / W * 2 - 1, -1, 1); S.my = clamp(1 - y / H * 2, -1, 1); }
  if (!still() && !S.inside) S.push = onDoor(x, y) ? (down ? .2 : .085) : 0;
  const r = ray(x, y);
  threat = through(r) ? { r, t: S.time + .25 } : null;
  if (down) {
    const dx = x - down.lx;
    down.moved += Math.abs(dx) + Math.abs(y - down.ly);
    // at the door a drag moves your head, so the steps and what is behind shift against the frame; inside, it turns you
    if (S.walk < .5) { if (!still()) S.mx = clamp((x - down.x) / W * 3, -1, 1); }
    else if (!reduce) { S.yawT = clamp(S.yawT - (dx / H) * .8, -reach(), reach()); S.yawHeld = S.time + 1.4; }
    down.lx = x; down.ly = y;
  }
  const now = performance.now();
  if (Math.hypot(x - lastRip[0], y - lastRip[1]) > 34 && now - lastRip[2] > 110) {
    if (stir(x, y, down ? .9 : .45)) lastRip = [x, y, now];
  }
});
const up = (e) => {
  if (down && e.type === 'pointerup' && down.moved < 10 && performance.now() - down.t < 600) tap(...local(e));
  down = null;
  if (e.pointerType !== 'mouse') { threat = null; S.push = 0; S.mx = 0; S.my = 0; }
};
canvas.addEventListener('pointerup', up);
canvas.addEventListener('pointercancel', up);
canvas.addEventListener('pointerleave', () => { S.mx = 0; S.my = 0; S.push = 0; threat = null; });
canvas.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    S.yawT = clamp(S.yawT + (e.key === 'ArrowLeft' ? -.05 : .05), -reach(), reach()); S.yawHeld = S.time + 8; e.preventDefault(); dirty = true;
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault(); if (!S.inside) moves.open(); else moves.look();
  }
});

/* ---------- scroll is your feet ---------- */
let p = 0;
function onScroll() {
  const r = track.getBoundingClientRect();
  const span = r.height - stage.offsetHeight;
  p = span > 4 ? clamp(-r.top / span) : 0;
  if (p > .6 && !kept.open) keep({ open: 1 });
  $('.bar').classList.toggle('is-bare', scrollY < track.offsetTop + Math.max(0, span) + 8);
  dirty = true;
}
addEventListener('scroll', onScroll, { passive: true });

function resize() {
  W = canvas.clientWidth; H = canvas.clientHeight;
  const d = Math.min(devicePixelRatio || 1, 2) * scale;
  canvas.width = Math.max(2, Math.round(W * d)); canvas.height = Math.max(2, Math.round(H * d));
  dirty = true;
}
new ResizeObserver(() => { resize(); onScroll(); }).observe(canvas);
new IntersectionObserver(([e]) => { visible = e.isIntersecting; dirty = true; }).observe(stage);

/* ---------- time ---------- */
function stepBirds(dt) {
  const cx = -.6, cy = 5.6;
  for (const b of birds) {
    const dx = b.x - cx, dy = b.y - cy, d = Math.hypot(dx, dy * 1.8) || 1;
    // wheel round the keep
    let ax = (-dy * 1.4) / d * .8 - dx * (d > 3.4 ? .5 : .04), ay = (dx * .5) / d * .8 - dy * .5;
    for (const o of birds) {
      if (o === b) continue;
      const ex = b.x - o.x, ey = b.y - o.y, q = ex * ex + ey * ey;
      if (q < .6) { ax += ex / (q + .1) * .25; ay += ey / (q + .1) * .25; }
      else if (q < 5) { ax += (o.vx - b.vx) * .05; ay += (o.vy - b.vy) * .05; }
    }
    if (threat && threat.t > S.time) {
      const t = b.z - view.cam[2], hx = view.cam[0] + threat.r[0] * t, hy = view.cam[1] + threat.r[1] * t;
      const ex = b.x - hx, ey = b.y - hy, q = Math.hypot(ex, ey);
      if (q < 2.4) { ax += (ex / (q + .2)) * 7; ay += (ey / (q + .2)) * 7; }
    }
    b.vx += ax * dt; b.vy += ay * dt;
    const v = Math.hypot(b.vx, b.vy), want = clamp(v, .5, 2.8);
    b.vx *= want / (v || 1); b.vy *= want / (v || 1);
    b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.y < 3.2) b.vy += 3 * dt;
    b.ph += dt * (4 + v * 3);
  }
}

let last = performance.now(), slow = 16, frames = 0, nextFish = 9;
function tick(now) {
  requestAnimationFrame(tick);
  const raw = now - last; last = now;
  if (!visible || document.hidden) return;
  const dt = Math.min(raw, 50) / 1000;
  const calm = still();

  // the door and your feet
  const goOpen = S.swapping ? 0 : Math.max(S.said ? 1 : 0, reduce ? 0 : smooth(p, .0, .34), S.ajar ? .34 : 0, reduce && S.inside ? 1 : 0, S.inside ? 0 : S.push);
  const goWalk = S.swapping ? 0 : Math.max(S.inside && S.open > .55 ? 1 : 0, reduce ? (S.inside ? 1 : 0) : smooth(p, .2, .82));
  const before = `${S.open.toFixed(3)}${S.walk.toFixed(3)}${S.focus.toFixed(3)}${S.yaw.toFixed(3)}`;
  if (calm) {
    S.open = goOpen; S.walk = goWalk; S.openV = S.walkV = 0;
    S.focus = S.focusT; S.yaw = S.yawT; S.hook = S.hookT; S.lit = S.litT; S.rear = 0; S.sweep = -1; S.px = 0; S.py = 0;
  } else {
    // a heavy door: it gathers speed, and settles with one small swing
    S.openV += ((goOpen - S.open) * 22 - S.openV * 7.4) * dt; S.open += S.openV * dt;
    S.walkV += ((goWalk - S.walk) * 11 - S.walkV * 6.6) * dt; S.walk += S.walkV * dt;
    const k = 1 - Math.exp(-dt * 4);
    S.focus += (S.focusT - S.focus) * k * .7;
    if (!down && S.time > S.yawHeld) S.yawT *= 1 - k * .6;
    S.yaw += (S.yawT - S.yaw) * k * 2;
    S.px += (S.mx - S.px) * k * .8; S.py += (S.my - S.py) * k * .8;
    S.hookV += ((S.hookT - S.hook) * 30 - S.hookV * 6) * dt; S.hook += S.hookV * dt;
    S.lit += (S.litT - S.lit) * k * .5;
    S.rear += (S.rearT - S.rear) * k * 1.6;
    if (S.sweep >= 0) { S.sweep += dt / 6; if (S.sweep >= 1) S.sweep = -1; }
    S.time += dt;
    if (S.hookT && S.time > S.takeAt) { S.take += dt * 1.6; if (S.take >= 1) S.hookT = S.hook = S.hookV = S.take = 0; }
    S.spinV += (.12 - S.spinV) * k * .25; S.spin += S.spinV * dt;
    stepBirds(dt);
    if (S.time > nextFish && S.walk > .5) { ripple(-4 + Math.random() * 5, 16 + Math.random() * 7, .6); nextFish = S.time + 4 + Math.random() * 5; }
  }
  // inside: the keep lights itself once you have arrived
  if (S.walk > .8 && !S.lit && !S.litT) S.litT = 1;

  const inWorld = S.walk > .72;
  if (stage.classList.contains('is-in') !== inWorld) {
    const had = document.activeElement?.closest('.moves') || handOn;
    stage.classList.toggle('is-in', inWorld);
    if (!inWorld) { hush(); S.focusT = 0; }
    else if (had) $('[data-move="look"]').focus({ preventScroll: true });
    handOn = false;
  }
  if (refocus && inWorld && !S.world && !S.swapping) { refocus = false; setTimeout(() => $('[data-week="0"]').focus({ preventScroll: true }), 120); }
  stage.classList.toggle('is-leaving', (S.walk > .08 || S.open > .6) && !inWorld);
  stage.classList.toggle('is-end', p > .9);

  const changed = before !== `${S.open.toFixed(3)}${S.walk.toFixed(3)}${S.focus.toFixed(3)}${S.yaw.toFixed(3)}`;
  if (calm && !dirty && !changed) return;
  dirty = false;
  draw();

  // keep it fluid: trade sharpness for pace on a slower machine
  if (!calm && raw < 200) {
    slow += (raw - slow) * .05; frames++;
    if (frames > 45) {
      if (slow > 21 && scale > .42) { scale = Math.max(.42, scale * .82); resize(); frames = 0; }
      else if (slow < 17.5 && scale < 1 && frames > 240) { scale = Math.min(1, scale * 1.1); resize(); frames = 0; }
    }
  }
}

function draw() {
  if (!ok) return;
  frame();
  birds.forEach((b, i) => birdData.set([b.x, b.y, b.z, b.ph], i * 4));
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.uniform2f(U.uRes, canvas.width, canvas.height);
  gl.uniform2f(U.uPP, view.ppx, view.ppy);
  gl.uniform1f(U.uF, view.F);
  gl.uniform1f(U.uTime, S.time);
  gl.uniform1f(U.uOpen, clamp(S.open, 0, 1.06));
  gl.uniform1f(U.uWorld, S.world);
  gl.uniform1f(U.uHook, clamp(S.hook, 0, 1.15));
  gl.uniform1f(U.uTake, clamp(S.take));
  gl.uniform2fv(U.uWrack, view.wrack);
  gl.uniform2fv(U.uMoon, view.moon);
  gl.uniform1f(U.uFound, S.found);
  gl.uniform1f(U.uLit, S.lit);
  gl.uniform1f(U.uRear, S.rear);
  gl.uniform1f(U.uSpin, S.spin);
  gl.uniform3fv(U.uCam, view.cam);
  gl.uniform2fv(U.uLook, view.look);
  gl.uniform4fv(U.uRip, rips);
  gl.uniform4fv(U.uBird, birdData);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ok = false; });
canvas.addEventListener('webglcontextrestored', () => { build(); ok = true; dirty = true; });
reduceQ.addEventListener('change', () => { reduce = reduceQ.matches || forceStill; document.documentElement.classList.toggle('is-still', reduce); dirty = true; });
document.documentElement.classList.toggle('is-still', reduce);
document.addEventListener('visibilitychange', () => { dirty = true; });

if (kept.hook) addEventListener('DOMContentLoaded', () => tell(true));
if (kept.open) {
  stage.classList.add('is-kept');
  $('#kept').hidden = false;
  $('#kept-text').textContent = kept.hook ? 'You left the door open. Your boat-hook is still through there.' : 'You left the door open.';
}
syncMoves();
resize(); onScroll();
if (ok) requestAnimationFrame(tick);
window.__stage = { S, moves, goWeek, get fps() { return Math.round(1000 / slow); }, get scale() { return scale; } };
