// The bed of pins: it composes a world each frame, lets a hand move it, and draws it (WebGL2, or a still drawing without it).
window.APEngine = (canvas, L, opts) => {
const { NX, NZ, N, hx, hz, S, M, rnd, hex, mix, clamp, smooth } = L;
const portrait = NX < NZ;
const PAGE = [27/255, 25/255, 23/255];
let still = !!opts.still;            // reduced motion: nothing moves by itself, changes are cuts
let paused = false;                  // the pause button: ambient life stops, your hand is still answered
let gl = opts.flat ? null : canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
const ctx = gl ? null : canvas.getContext('2d');

// ---------- state ----------
const height = new Float32Array(N), data = new Float32Array(N * 4), cdata = new Uint8ClampedArray(N * 4);
let wa = new Float32Array(N), wb = new Float32Array(N);
const off = new Float32Array(N), vel = new Float32Array(N), flash = new Float32Array(N), wet = new Uint8Array(N), matNow = new Uint8Array(N);
const FMAX = 2600, fdata = new Float32Array(FMAX * 7); let fn = 0;
const push = (x, y, z, size, r, g, b) => { if (fn >= FMAX) return; const j = fn++ * 7; fdata[j] = x; fdata[j+1] = y; fdata[j+2] = z; fdata[j+3] = size; fdata[j+4] = r; fdata[j+5] = g; fdata[j+6] = b; };

let stops = [], pos = 0, trans = null;
let act = null, taken = false, bottle = false, rouse = 0, flapT = 0, spin = 0, spinV = 0, tideMoves = 0;
let dirty = 3, awake = true, T = 0, age = 0;
const listeners = {};
const emit = (k, v) => listeners[k] && listeners[k](v);
const poke = (n = 2) => { dirty = Math.max(dirty, n); };
let hand = null;                     // the cell your hand is on, for the things that wake under it
const reach = (c, hold) => { if (c) { hand = { x: c.x, z: c.z, until: age + hold }; poke(); } };

// ---------- how each world is framed ----------
const frames = new Map();
function frameOf(W) { return frames.get(W) || (portrait ? { pitch: .60, yaw: -.1, wide: NX * .76, tall: 114, ty: 26, tz: -6 } : { pitch: .56, yaw: -.1, wide: NX * .76, tall: 92, ty: 12, tz: -2 }); }
function setFrame(W, f) { frames.set(W, f); poke(); }

// ---------- camera ----------
const cam = { yaw: -.12, pitch: .72, dist: 420, tx: 0, ty: 8, tz: 0, sx: 0, sy: 0 };
const view = new Float32Array(16); let eye = [0,0,0], basis, tanF = Math.tan(15 * Math.PI / 180), W0 = 1, H0 = 1, dpr = 1;
let free = { l: 0, t: 0, r: 1, b: 1 };
let hover = { x: 0, y: 0 };
function resize() {
  W0 = canvas.clientWidth; H0 = canvas.clientHeight; if (!W0 || !H0) return;
  dpr = Math.min(devicePixelRatio || 1, portrait ? 2 : 1.75);
  canvas.width = Math.round(W0 * dpr); canvas.height = Math.round(H0 * dpr); poke(3);
}
function place() {
  const { f, r } = (() => { const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw); return { f: [-sy * cp, -sp, -cy * cp], r: [cy, 0, -sy] }; })();
  const u = [r[1]*f[2]-r[2]*f[1], r[2]*f[0]-r[0]*f[2], r[0]*f[1]-r[1]*f[0]];
  eye = [cam.tx - f[0]*cam.dist, cam.ty - f[1]*cam.dist, cam.tz - f[2]*cam.dist];
  const aspect = W0 / H0, near = 10, far = 2400, a = 1 / (tanF * aspect), b = 1 / tanF, c = (far + near) / (near - far), e = 2 * far * near / (near - far);
  const dot = v => v[0]*eye[0] + v[1]*eye[1] + v[2]*eye[2];
  const V = [[r[0], r[1], r[2], -dot(r)], [u[0], u[1], u[2], -dot(u)], [-f[0], -f[1], -f[2], dot(f)], [0,0,0,1]];
  const P = [[a,0,-cam.sx,0], [0,b,-cam.sy,0], [0,0,c,e], [0,0,-1,0]];
  for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) { let s = 0; for (let k = 0; k < 4; k++) s += P[row][k] * V[k][col]; view[col*4+row] = s; }
  basis = { f, r, u, aspect };
}
function project(x, y, z) {
  if (!gl) return flatProject(x, y, z);
  const w = view[3]*x + view[7]*y + view[11]*z + view[15];
  return { x: ((view[0]*x + view[4]*y + view[8]*z + view[12]) / w + 1) / 2 * W0, y: (1 - (view[1]*x + view[5]*y + view[9]*z + view[13]) / w) / 2 * H0, k: H0 / (2 * tanF * w) };
}
// the cell under a point of the screen
function pick(px, py) {
  if (!gl) return flatPick(px, py);
  if (!basis) return null;
  const nx = px / W0 * 2 - 1, ny = 1 - py / H0 * 2, { f, r, u, aspect } = basis;
  const sx = (nx - cam.sx) * tanF * aspect, sy = (ny - cam.sy) * tanF;
  const d = [f[0] + r[0]*sx + u[0]*sy, f[1] + r[1]*sx + u[1]*sy, f[2] + r[2]*sx + u[2]*sy];
  if (d[1] >= -.01) return null;
  let t = (56 - eye[1]) / d[1];
  for (let k = 0; k < 700; k++, t += .7) {
    const x = eye[0] + d[0]*t, y = eye[1] + d[1]*t, z = eye[2] + d[2]*t, cx = Math.floor(x + hx), cz = Math.floor(z + hz);
    if (cx >= 0 && cz >= 0 && cx < NX && cz < NZ && y <= height[cz*NX+cx]) return { x: cx, z: cz };
    if (y < -4) break;
  }
  return null;
}

// ---------- the hand: every material answers as itself ----------
function area(cx, cz, rad, fn_) {
  for (let z = Math.max(1, Math.floor(cz - rad)); z <= Math.min(NZ - 2, cz + rad); z++)
    for (let x = Math.max(1, Math.floor(cx - rad)); x <= Math.min(NX - 2, cx + rad); x++) {
      const d = Math.hypot(x - cx, z - cz); if (d < rad) fn_(z * NX + x, .5 + .5 * Math.cos(d / rad * Math.PI), x, z);
    }
}
function kindAt(c) { const i = c.z * NX + c.x; if (wet[i]) return 'water'; return Object.keys(M).find(k => M[k] === matNow[i]) || 'ground'; }
// strength: 1 a tap, ~.25 a passing hand
function stir(c, strength) {
  const tap = strength >= .8;
  const rad = tap ? 9 : 5.5;
  // water takes a passing hand as a narrow wake that spreads in rings, a tap as a deep splash
  if (still) area(c.x, c.z, tap ? 6 : 3, (i, f) => { flash[i] = Math.max(flash[i], f * (tap ? .8 : .65)); });
  area(c.x, c.z, tap ? 8 : 2.6, (i, f) => { if (wet[i]) wa[i] = Math.max(-3.2, wa[i] - f * strength * (tap ? 3.2 : 1.7)); });
  area(c.x, c.z, rad, (i, f, x, z) => {
    if (wet[i]) return;
    const m = matNow[i], r = rnd(x, z);
    if (m === M.shingle) {                       // loose stones: they scatter and stay where they land
      off[i] = clamp(off[i] + f * strength * (r * 7 - 4.2), -3.6, 4); vel[i] = 0;
    } else if (m === M.snow) {                   // snow keeps the print
      off[i] = Math.max(-4.5, Math.min(off[i], -f * strength * 6)); vel[i] = 0;
    } else if (m === M.sand) {                   // sand slumps, with a little ridge
      off[i] = clamp(Math.min(off[i], -f * strength * 4.5) + (f < .4 ? strength * 1.6 * r : 0), -4, 2); vel[i] = 0;
    } else if (m === M.scrub || m === M.weed) {  // leaves give and spring back
      if (m === M.scrub && f > .8 && strength > .2 && r > .8) flush(x - hx, height[i], z - hz);
      off[i] = Math.min(off[i], -f * strength * (2.5 + r * 3.5)); vel[i] = 0; flash[i] = Math.max(flash[i], f * strength * .35 * r);
    } else if (m === M.stone) {                  // old stone does not give: it knocks
      if (tap) { vel[i] = Math.max(vel[i], f * .9); flash[i] = Math.max(flash[i], f * .45); }
    } else if (m === M.wood) {
      vel[i] -= f * strength * 1.4;
    } else {
      off[i] = Math.max(-9, Math.min(off[i], -f * strength * 7)); vel[i] = 0;
    }
  });
  poke(still ? 1 : 2);
}
function splash(c) {
  const k = kindAt(c);
  stir(c, 1.3); reach(c, .25);
  if (k === 'water' && !still) { rings.push({ x: c.x, z: c.z, t: 0, water: true }); if (fish.length < 4) fish.push({ x: c.x, z: c.z, t: 0, dir: c.x > hx ? -1 : 1 }); }
  if (k === 'scrub') { flushed = -1; flush(c.x - hx, height[c.z * NX + c.x], c.z - hz); }
  if (k === 'tile' && !still) rings.push({ x: c.x, z: c.z, t: 0 });
  emit('touch', k);
}
const rings = [];
function shock(x, z) { if (!still) rings.push({ x, z, t: 0 }); }
// ---------- the griffin takes wing ----------
// It goes where your hand is, as far as its chain lets it: the wind of its wings bends the scrub and rings the sea.
const fly = { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, tx: 0, ty: 0, tz: 0, until: 0, air: 0, face: 1, beat: 0, idle: 0 };
const G = S * (portrait ? 1.04 : .94);
const roostStop = () => { const W = stops[Math.round(pos)]; return W && W.perch && !trans ? W : null; };
function aimPoint(px, py) {
  px = clamp(px, free.l + W0 * .06, free.r - W0 * .06); py = clamp(py, free.t + 46, free.b - 34);
  if (!gl) { const y = 40; return { x: (px - F.ox) / F.s, y, z: clamp((py - F.oy + y * F.s * F.kh) / (F.s * F.ky), -hz * .7, hz * .7) }; }
  const nx = px / W0 * 2 - 1, ny = 1 - py / H0 * 2, { f, r, u, aspect } = basis;
  const sx = (nx - cam.sx) * tanF * aspect, sy = (ny - cam.sy) * tanF;
  const d = [f[0] + r[0]*sx + u[0]*sy, f[1] + r[1]*sx + u[1]*sy, f[2] + r[2]*sx + u[2]*sy];
  let t = d[1] < -.01 ? (36 - eye[1]) / d[1] : 1e4;
  if (d[2] < 0) t = Math.min(t, (-hz * .42 - eye[2]) / d[2]);
  if (d[2] > 0) t = Math.min(t, (hz * .62 - eye[2]) / d[2]);
  return { x: eye[0] + d[0]*t, y: clamp(eye[1] + d[1]*t, 24, 74), z: eye[2] + d[2]*t };
}
function summon(px, py, hold) {
  const W = roostStop(); if (!W || !basis) return false;
  const P = W.perch, a = aimPoint(px, py);
  fly.tx = clamp(a.x - P.x, -NX * (W.free ? .5 : .62), NX * (W.free ? .5 : .34)); fly.ty = a.y - P.y - 7 * G; fly.tz = a.z - P.z;
  fly.until = still ? Infinity : age + hold;
  if (still) { fly.x = fly.tx; fly.y = fly.ty; fly.z = fly.tz; fly.air = 1; fly.face = fly.tx < 0 ? -1 : 1; }
  poke(3); return true;
}
function home() { fly.until = 0; if (still) { fly.x = fly.y = fly.z = fly.air = 0; fly.face = 1; } poke(3); }
function flyStep(dt) {
  const out = age < fly.until, tx = out ? fly.tx : 0, ty = out ? fly.ty : 0, tz = out ? fly.tz : 0;
  if (still) return;
  const far = Math.hypot(fly.x, fly.y, fly.z);
  fly.air += (((out || far > 4) ? 1 : 0) - fly.air) * Math.min(1, dt * 4);
  fly.vx += ((tx - fly.x) * 11 - fly.vx * 5) * dt; fly.vy += ((ty - fly.y) * 11 - fly.vy * 5) * dt; fly.vz += ((tz - fly.z) * 11 - fly.vz * 5) * dt;
  fly.x += fly.vx * dt; fly.y += fly.vy * dt; fly.z += fly.vz * dt;
  if (Math.abs(fly.vx) > 7) fly.face = fly.vx > 0 ? 1 : -1; else if (!out && far < 8) fly.face = 1;
  if (fly.air > .02) poke(); else { fly.air = 0; }
  // one downstroke, one gust on whatever is underneath
  const beat = Math.floor((flapT + 1.6) / (Math.PI * 2));
  if (beat !== fly.beat) {
    fly.beat = beat;
    const W = roostStop();
    if (W && fly.air > .5) [-11, 0, 11].forEach(dx => {
      const c = { x: Math.round(W.perch.x + fly.x + dx * G + hx), z: Math.round(W.perch.z + fly.z + 3 + hz) };
      if (c.x > 3 && c.z > 3 && c.x < NX - 4 && c.z < NZ - 4) { stir(c, .42); area(c.x, c.z, 5, (i, f) => { if (wet[i]) wa[i] -= f * 1.5; }); }
    });
  }
  // left alone it holds still, and now and then stretches
  if (!out && far < 2 && !paused) { fly.idle += dt; if (fly.idle > 11) { fly.idle = 0; rouse = .75; } } else fly.idle = 0;
}

// ---------- what was hiding in it ----------
const birds = [], fish = [];
let flushed = 0;
function flush(x, y, z) {
  if (still || age - flushed < .22 || birds.length > 40) return; flushed = age;
  for (let k = 0; k < 3; k++) birds.push({ x: x + Math.random() * 4 - 2, y: y + 2, z: z + Math.random() * 4 - 2, vx: (Math.random() - .5) * 26, vy: 12 + Math.random() * 12, vz: (Math.random() - .6) * 16, t: 0, p: Math.random() * 6 });
}
function wildlife(dt) {
  for (let k = birds.length - 1; k >= 0; k--) {
    const b = birds[k]; b.t += dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.vy *= Math.pow(.6, dt);
    const s = 1.25 * clamp((2.2 - b.t) * 2), w = Math.sin(b.t * 17 + b.p) * 1.3;
    if (s <= 0) { birds.splice(k, 1); continue; }
    push(b.x, b.y, b.z, s, .93, .88, .80); push(b.x - 1.3, b.y + w, b.z, s * .8, .90, .62, .50); push(b.x + 1.3, b.y + w, b.z, s * .8, .90, .62, .50);
  }
  for (let k = fish.length - 1; k >= 0; k--) {
    const f = fish[k]; f.t += dt; const q = f.t / .9;
    if (q >= 1) { const c = { x: f.x + f.dir * 9, z: f.z }; if (c.x > 2 && c.x < NX - 3) stir(c, .9); fish.splice(k, 1); continue; }
    for (let n = 0; n < 4; n++) { const qq = q - n * .045; if (qq < 0) continue; push(f.x - hx + f.dir * qq * 9, 1 + Math.sin(qq * Math.PI) * 13, f.z - hz, 2 - n * .3, .80, .88, .94); }
  }
  if (birds.length || fish.length) poke();
}
const special = () => { // things with a name that answer: the griffin and the moon
  const W = stops[Math.round(pos)]; if (!W || !W.perch) return [];
  const g = project(W.perch.x + fly.x, W.perch.y + 9 + fly.y, W.perch.z + fly.z), m = W.moon ? project(W.moon.x, W.moon.y + 4, W.moon.z) : { x: -999, y: -999, k: 0 };
  return [{ k: 'griffin', x: g.x, y: g.y, r: Math.max(34, 12 * S * g.k) }, { k: 'moon', x: m.x, y: m.y, r: Math.max(34, 20 * S * m.k) }];
};
function callOn(k) {
  if (k === 'griffin') {
    if (Math.hypot(fly.x, fly.y, fly.z) > 6) home();
    else { const g = special()[0]; if (g) summon(g.x - W0 * .12, g.y + H0 * .12, 3); rouse = 1; }
  } else { spinV = 1.6; spin += still ? .12 : 0; poke(); }
  emit('touch', k);
}
function touchAt(px, py) {
  for (const s of special()) if (Math.hypot(px - s.x, py - s.y) < s.r) { callOn(s.k); return true; }
  const c = pick(px, py);
  summon(px, py, 2.6);
  if (!c) return false; splash(c); return true;
}

// ---------- pointer ----------
let down = null, last = null;
const at = e => { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
canvas.addEventListener('pointerdown', e => { if (e.button) return; const p = at(e); down = { ...p, t: performance.now(), moved: 0, touch: e.pointerType !== 'mouse', dir: null }; last = p; });
canvas.addEventListener('pointermove', e => {
  const p = at(e);
  if (e.pointerType === 'mouse') hover = { x: p.x / W0 - .5, y: p.y / H0 - .5 };
  if (down) { down.moved = Math.max(down.moved, Math.hypot(p.x - down.x, p.y - down.y)); if (down.touch && !down.dir && down.moved > 8) down.dir = Math.abs(p.x - down.x) >= Math.abs(p.y - down.y) ? 'stir' : 'scroll'; }
  if (e.pointerType !== 'mouse' && (!down || down.dir !== 'stir')) { return; }   // an upward swipe belongs to the page
  const from = last || p, dx = p.x - from.x, dy = p.y - from.y, sp = Math.hypot(dx, dy);
  if (sp > 0) {
    const steps = Math.min(6, Math.ceil(sp / 9)), force = down ? .8 : Math.min(.6, .24 + sp * .012);
    for (let s = 1; s <= steps; s++) { const c = pick(from.x + dx * s / steps, from.y + dy * s / steps); if (c) { stir(c, force); reach(c, e.pointerType === 'mouse' ? Infinity : .25); } }
    summon(p.x, p.y, e.pointerType === 'mouse' ? 1.8 : 2.4);
  }
  last = p; if (still || paused) poke();
});
const up = (e, cancelled) => {
  if (down && !cancelled && down.moved < 9 && performance.now() - down.t < 350) { const p = at(e); touchAt(p.x, p.y); }
  else if (down && !cancelled && down.dir === 'stir') emit('stirred');
  down = null; if (e.pointerType !== 'mouse') last = null;
  if (cancelled) fly.until = Math.min(fly.until, age + .2);
};
canvas.addEventListener('pointerup', e => up(e));
canvas.addEventListener('pointercancel', e => up(e, true));
canvas.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') hand = null; last = null; hover = { x: 0, y: 0 }; poke(); });

// ---------- the same hand, from a keyboard ----------
let key = null;
canvas.addEventListener('keydown', e => {
  const step = e.shiftKey ? 2 : 6;
  const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
  if (d) { e.preventDefault(); key = key || { x: hx | 0, z: (hz * 1.25) | 0 }; key.x = clamp(key.x + d[0], 4, NX - 5) | 0; key.z = clamp(key.z + d[1], 4, NZ - 5) | 0; emit('cursor', kindAt(key)); reach(key, Infinity); const s = project(key.x - hx, height[key.z*NX+key.x] + 4, key.z - hz); summon(s.x, s.y - 40, 2.4); }
  else if ((e.key === 'Enter' || e.key === ' ') && key) { e.preventDefault(); splash(key); poke(3); }
  else if (e.key.toLowerCase() === 'g') callOn('griffin');
});
canvas.addEventListener('focus', () => { if (canvas.matches(':focus-visible')) { key = key || { x: hx | 0, z: (hz * 1.25) | 0 }; poke(3); } });
canvas.addEventListener('blur', () => { key = null; hand = null; poke(3); });

// ---------- the griffin ----------
const C = { cream: [.93,.90,.84], orange: [.82,.42,.28], wine: [.60,.27,.23], amber: [.90,.65,.23], dark: [.10,.07,.12] };
const BODY = [   // side view, facing right
  '...............CC.....',
  '..............CCCCC...',
  '.............CCCKCCAA.',
  '.............CCCCCCAAA',
  '.............CCCCC..A.',
  'R...........OCCCC.....',
  'RR.........OOOCCC.....',
  '.R....OOOOOOOOOCC.....',
  '.R..OOOOOOOOOOOO......',
  '..ROOOOOOOOOOOOO......',
  '....OOORRROOOOOO......',
  '....OORR....RROO......',
  '....RR.......R.R......',
  '....R........R.R......',
  '....AA.......AAAA.....'];
const KEY = { C: C.cream, O: C.orange, R: C.wine, A: C.amber, K: C.dark };
function griffin(W, t, amount) {
  if (amount <= .01) return;
  const P = W.perch, air = fly.air, g = G * (1 + air * .22), lift = rouse * 5 + (still ? 0 : Math.sin(t * 1.1) * .25) + air * Math.sin(flapT + 2) * 1.6;
  const px = P.x + fly.x, pz = P.z + fly.z, f = fly.face, oy = P.y + fly.y + lift;
  const X = rx => px + (rx - 11) * g * f;
  BODY.forEach((row, ry) => { for (let rx = 0; rx < row.length; rx++) { const ch = row[rx]; if (ch === '.') continue;
    const head = rx > 11 && ry < 6, bob = head ? rouse * 1.2 : 0;
    for (const dz of head ? [-.45, .45] : [-.8, .8]) push(X(rx), oy + (BODY.length - 1 - ry) * g + bob, pz + dz * g, g * 1.02 * amount, ...KEY[ch]);
  } });
  // two wings on a hinge at the shoulder, one toward you and one away
  const beat = still ? (air ? -.45 : rouse) : Math.sin(flapT) * (.10 + rouse * .5 + air * .75), a = 1.02 - air * .55 + beat;
  for (let side = -1; side <= 1; side += 2) for (let s = 0; s < 13 + Math.round(air * 3); s++) {
    const chord = Math.max(2, Math.round(6.5 - Math.abs(s - 4) * .42));
    const ang = a + (s / 13) * (still ? .1 : Math.sin(flapT - 1.1) * (.09 + .5 * air));
    for (let c = 0; c < chord + (s > 6 && s % 2 ? 1 : 0); c++) {
      const col = c === 0 ? C.cream : c < 3 ? C.orange : C.wine, sh = side < 0 ? .8 : 1;
      push(X(11.5 - c - s * .28), oy + (7 + Math.sin(ang) * s * .98 - c * .25) * g, pz + side * (1.2 + Math.cos(ang) * s * .85) * g, g * .98 * amount, col[0] * sh, col[1] * sh, col[2] * sh);
    }
  }
  // the chain it pulls against: slack at rest, a straight line when it strains
  const taut = clamp(Math.hypot(fly.x, fly.z) / 30 + rouse), links = 14 + Math.round(Math.hypot(fly.x, fly.y, fly.z) / 2.2);
  for (let k = 0; !W.free && k <= links; k++) { const q = k / links, sag = Math.sin(q * Math.PI) * 4 * (1 - taut);
    const ax = P.x - 13 * g, ay = P.y - 12, az = P.z + 5 * g, bx = X(5), by = oy, bz = pz + g;
    push(ax + (bx - ax) * q, ay + (by - ay) * q - sag, az + (bz - az) * q, .85 * amount, .62, .64, .72); }
}
// its shadow on whatever is under it, so you can tell how high it is
function shadow(W) {
  if (fly.air < .03) return;
  const cx = W.perch.x + fly.x + hx - 5, cz = W.perch.z + fly.z + hz + 7, rx = 15 * G, rz = 9 * G;
  for (let z = Math.max(0, cz - rz | 0); z < Math.min(NZ, cz + rz); z++) for (let x = Math.max(0, cx - rx | 0); x < Math.min(NX, cx + rx); x++) {
    const q = 1 - ((x - cx) / rx) ** 2 - ((z - cz) / rz) ** 2; if (q <= 0) continue;
    const i = (z * NX + x) * 4, k = 1 - Math.min(.68, q * 1.3) * fly.air;
    cdata[i] *= k; cdata[i+1] *= k; cdata[i+2] *= k; cdata[i+3] *= k;
  }
}

// ---------- what a move brings ----------
const DIGITS = ['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001001001001','111101111101111','111101111001111'].map(d => d.match(/.../g));
const HOOK = [];
for (let k = -9; k <= 5; k++) HOOK.push([k, k * .34, [.68,.44,.30]]);
[[6,2.1],[7,2.4],[8,2.7],[9,3.0],[8,3.7],[7,4.2],[6,4.1],[5,3.3]].forEach(([x, y]) => HOOK.push([x, y, [.82,.86,.93]]));
const BOTTLE = [];
['..ll..','..GG..','..GG..','.GGGG.','GlGGGG','GlGGGG','GlG.GG','G.G..G'].forEach((row, y) => [...row].forEach((c, x) => { if (c !== '.') BOTTLE.push([x - 2.5, 7 - y, c === 'l' ? [.72,.9,.8] : [.24,.55,.42]]); }));
const TIER = { miss: [.95,.44,.38], partial: [.92,.68,.24], success: [.32,.78,.56] };
function answers(W, t) {
  if (!W.wrack) return;
  const bx = W.wrack.x - hx, bz = W.wrack.z - hz;
  if (act && act.kind === 'wrack') {
    const a = act.t, rolling = a < 1.0;
    const text = String(rolling ? 1 + (Math.floor(Math.abs(Math.sin(Math.floor(a * 16) * 91.7)) * 997) % 20) : act.total);
    const rise = smooth(0, .3, a), col = rolling ? [.93,.91,.87] : TIER[act.tier];
    const fade = 1 - smooth(3.4, 4.0, a);
    if (fade > 0) [...text].forEach((d, di) => DIGITS[+d].forEach((row, ry) => [...row].forEach((ch, rx) => {
      if (ch === '1') push(bx + (di * 4 + rx - (text.length * 4 - 2) / 2) * 2.1, 22 + (4 - ry) * 2.1 + rise * 6, bz + 4, 1.9 * rise * fade, ...col);
    })));
    const lift = smooth(1.15, 2.0, a);
    if (lift > 0) thing(act.tier === 'miss' ? 'bottle' : 'hook', lift, still ? .3 : a * 1.1);
  } else if (taken) thing('hook', 1, -.35 + (still ? 0 : Math.sin(t * .5) * .25));
  else if (bottle) thing('bottle', 1, 0);
  function thing(what, lift, turn) {
    const ct = Math.cos(turn), st = Math.sin(turn);
    if (what === 'hook') HOOK.forEach(([x, y, c]) => push(bx + ct * x * 1.25, 6 + lift * 9 + y * 1.1, bz + 7 + st * x * 1.25, 1.2 * clamp(lift * 3), ...c));
    else BOTTLE.forEach(([x, y, c]) => push(bx + ct * x * 1.25, 4 + lift * 5 + y * 1.25, bz + 8 + st * x * 1.25, 1.2 * clamp(lift * 3), ...c));
  }
}

// ---------- the galley the tide brings ----------
function galley(t, tide) {
  const gx = Math.round(NX * (1.06 - tide * (portrait ? .32 : .28))), gz = Math.round(hz * 1.56), bob = still ? 0 : Math.sin(t * 1.3) * .8;
  const set = (x, z, h, c, w = 0) => { if (x < 0 || x >= NX || z < 0 || z >= NZ) return; const i = z*NX+x; height[i] = h + off[i] * .3; cdata[i*4] = c[0]; cdata[i*4+1] = c[1]; cdata[i*4+2] = c[2]; cdata[i*4+3] = w; wet[i] = 0; matNow[i] = M.wood; };
  const len = Math.round(14 * S);
  for (let dx = -len; dx <= len; dx++) for (let dz = -4; dz <= 4; dz++) { const q = (dx/len)**2 + (dz/4)**2; if (q > 1) continue; set(gx+dx, gz+dz, 6 + bob + Math.abs(dx/len)**3 * 4 + (q > .55 ? 1 : 0), q > .55 ? [140,80,66] : [52,32,50]); }
  for (let dx = -Math.round(9*S); dx <= Math.round(9*S); dx++) { const belly = Math.round((1 - (dx/(9*S))**2) * 2), stripe = ((dx + 40) / 4 | 0) % 2; set(gx+dx, gz-belly, 24 - Math.abs(dx) * .55 + bob, stripe ? [186,92,66] : [214,206,194], 30); }
  set(gx, gz - 1, 29 + bob, [229,166,59], 200);
}

// ---------- compose one frame of the bed ----------
let acc = 0, edge = 0;                // how far out the bed stays lit before it fades into the page
function waterStep() {
  for (let z = 1; z < NZ - 1; z++) for (let x = 1, i = z * NX + 1; x < NX - 1; x++, i++) wb[i] = ((wa[i-1] + wa[i+1] + wa[i-NX] + wa[i+NX]) * .5 - wb[i]) * .981;
  const s = wa; wa = wb; wb = s;
}
function current() {
  let i = clamp(Math.floor(pos), 0, stops.length - 1), m = pos - i;
  let A = stops[i], B = stops[Math.min(stops.length - 1, i + 1)];
  if (trans && Math.abs(pos - trans.stop) < .5) { A = trans.from; B = trans.to; m = clamp(trans.t / trans.dur); return { A, B, m, ox: trans.ox, oz: trans.oz }; }
  if (still) m = m > .5 ? 1 : 0;
  return { A, B, m, ox: hx, oz: hz * .9 };
}
function compose(t, dt) {
  const { A, B, m, ox, oz } = current();
  const moving = !still && !paused;
  const nightRoost = A.wrack && m < .5 ? A : B.wrack && m >= .5 ? B : null;
  const tide = nightRoost ? clamp(tideMoves) : 0;
  const level = Math.max(-9, A.level + (B.level - A.level) * m) + tide * 2.6;
  acc += dt; let n = 0; while (acc > 1/60 && n < 3) { if (!still) waterStep(); acc -= 1/60; n++; }
  if (still) { for (let i = 0; i < N; i++) wa[i] *= .6; }
  if (moving && Math.random() < dt * 2) { const x = 4 + Math.random() * (NX - 8) | 0, z = hz + Math.random() * hz * .8 | 0; wa[z*NX+x] -= .55; }
  for (let k = rings.length - 1; k >= 0; k--) {
    const ring = rings[k]; ring.t += dt; const R = ring.t * 62;
    for (let a = 0, na = Math.max(24, R * 5 | 0); a < na; a++) { const x = ring.x + Math.cos(a / na * 6.2832) * R | 0, z = ring.z + Math.sin(a / na * 6.2832) * R | 0; if (x > 0 && z > 0 && x < NX-1 && z < NZ-1) { const i = z*NX+x; if (!wet[i]) vel[i] = Math.max(vel[i], (ring.water ? .6 : 1.7) * Math.exp(-ring.t * 2.6)); } }
    if (ring.t > 1.3) rings.splice(k, 1);
  }
  edge = (A.edge || 0) + ((B.edge || 0) - (A.edge || 0)) * clamp(m);
  const mdiag = Math.hypot(NX, NZ) * .62, wt = moving ? t : 1.7;
  const mm = m >= .999 ? 1 : m;
  const deep = B.level < -5 ? A.deep : A.level < -5 ? B.deep : mix(A.deep, B.deep, mm), lit = B.level < -5 ? A.lit : A.level < -5 ? B.lit : mix(A.lit, B.lit, mm);
  const foamC = m > .5 && B.level > -5 ? B.foam : A.foam;
  let busy = rings.length > 0;
  for (let z = 0, i = 0; z < NZ; z++) for (let x = 0; x < NX; x++, i++) {
    let h, cr, cg, cb, e, wn, mat;
    if (mm <= 0 || mm >= 1) {
      const W = mm >= 1 ? B : A; h = W.h[i]; cr = W.c[i*3]; cg = W.c[i*3+1]; cb = W.c[i*3+2]; e = W.e[i]; wn = W.w[i]; mat = W.m[i];
    } else {                                   // the world turns: a wave runs out and every pin leaps to its new place
      const d = Math.hypot(x - ox, z - oz) / mdiag, q = clamp((mm * 1.5 - d * .9 - rnd(x, z) * .05) / .46), s = q * q * (3 - 2 * q), W = q > .5 ? B : A;
      h = A.h[i] + (B.h[i] - A.h[i]) * s + Math.sin(q * Math.PI) * 7.5;
      const fl = Math.max(0, 1 - Math.abs(q - .5) * 5);
      cr = W.c[i*3] + fl * 62; cg = W.c[i*3+1] + fl * 56; cb = W.c[i*3+2] + fl * 50; e = W.e[i] + fl * 70; wn = W.w[i]; mat = W.m[i];
    }
    matNow[i] = mat;
    // springs, and the prints that loose things keep for a while
    let o = off[i], v = vel[i];
    if (o !== 0 || v !== 0) {
      if (mat === M.shingle || mat === M.snow || mat === M.sand) { if (v !== 0) { o += v * dt * 3; v *= .9; if (Math.abs(v) < .01) v = 0; } if (!still) o *= Math.exp(-dt * (mat === M.snow ? .06 : .14)); if (Math.abs(o) < .03) o = 0; }
      else if (still) { v = 0; }
      else { const k = mat === M.scrub || mat === M.weed ? 46 : 24; v += (-o * k - v * 2.8) * dt; o += v * dt * 3.2; if (Math.abs(o) < .02 && Math.abs(v) < .02) { o = 0; v = 0; } else busy = true; }
      off[i] = o; vel[i] = v;
    }
    const depth = level - h; wet[i] = depth > 0 ? 1 : 0;
    let wflag = wn;
    if (depth > 0) {
      const sw = Math.sin(x * .13 + z * .27 - wt * 1.3) * .34 + Math.sin(x * -.21 + z * .15 - wt * .9) * .28 + Math.sin(z * .5 - wt * 2) * .12;
      const wave = wa[i] * 1.15, surf = level + (sw + wave) * clamp(depth * .8 + .2);
      const sl = (x > 0 && x < NX-1) ? (wa[i-1] - wa[i+1]) + (z > 0 && z < NZ-1 ? (wa[i+NX] - wa[i-NX]) * .6 : 0) : 0;
      if (Math.abs(wave) > .03) busy = true;
      const k = clamp(.26 + sw * .62 + sl * .95 + wave * .08);
      let rr = deep[0] + (lit[0] - deep[0]) * k, gg = deep[1] + (lit[1] - deep[1]) * k, bb = deep[2] + (lit[2] - deep[2]) * k, glow = 0;
      const foam = clamp((1.25 - depth) * .7) * (.5 + .5 * Math.sin(wt * 1.6 + x * .45 + z * .8)) + clamp((Math.abs(wave) - 1.7) * .4);
      if (foam > 0) { const a_ = clamp(foam) * .7; rr += (foamC[0]-rr)*a_; gg += (foamC[1]-gg)*a_; bb += (foamC[2]-bb)*a_; }
      // the moon's broken road across the water
      const path = 1 - Math.abs((x - hx) - (hz - z) * .5 - NX * .17) / (NX * .13);
      if (path > 0) { const gl_ = clamp((Math.sin(z * 1.9 - wt * 1.6 + Math.sin(x * .31 + wt * .7) * 2.2) + Math.sin(x * .83 - z * .4 + wt * 1.1) * .7 + sl * 1.6 - .6) * 1.3) * path; if (gl_ > 0) { rr += (226 - rr) * gl_ * .8; gg += (158 - gg) * gl_ * .8; bb += (92 - bb) * gl_ * .8; glow = gl_ * 90; } }
      const tint = clamp(depth * 1.1);
      cr += (rr - cr) * tint; cg += (gg - cg) * tint; cb += (bb - cb) * tint; e = glow * tint + e * (1 - tint);
      h = surf; wflag = -1;
    }
    const fl = flash[i]; if (fl > 0) { e = Math.max(e, fl * 255); cr += fl * 90; cg += fl * 74; cb += fl * 50; if (!still) { flash[i] = fl < .01 ? 0 : fl * Math.exp(-dt * 2.4); busy = true; } }
    h += off[i];
    height[i] = h; const j = i * 4;
    cdata[j] = cr; cdata[j+1] = cg; cdata[j+2] = cb; cdata[j+3] = e > 255 ? 255 : e; data[j+3] = wflag;
  }

  if (hand && age > hand.until) hand = null;
  const here = mm <= 0 ? A : mm >= 1 ? B : null;
  if (here && here.step) { const r = here.step(dt, hand, still); if (r.news) emit('news', r.news); here.paint(height, cdata); busy = busy || r.busy; }

  fn = 0;
  const roostNow = A.wrack ? (1 - smooth(.05, .35, mm)) : B.wrack ? smooth(.72, .98, mm) : 0;
  const RW = A.wrack ? A : B.wrack ? B : null;
  const PW = A.perch ? A : B.perch ? B : null;       // whichever end of the turn the griffin belongs to
  const percher = A.perch ? (1 - smooth(.05, .35, mm)) : B.perch ? smooth(.72, .98, mm) : 0;
  if (RW && roostNow > .9) {
    if (!act || act.kind !== 'wrack') { if (!taken && !bottle) { const gk = moving ? Math.floor((t * 7) % 40) : 5; RW.glint.forEach((i, k) => { if (Math.abs(k - gk) < 2) { cdata[i*4] = 255; cdata[i*4+1] = 250; cdata[i*4+2] = 235; cdata[i*4+3] = 230; height[i] += .6; } }); } }
    if (tide > .08) galley(t, smooth(.08, .9, tide));
  }
  if (PW && percher > .9) shadow(PW);

  // one sweep from the moon's side gives every pin its shadow and its crowding
  for (let z = 0; z < NZ; z++) for (let x = NX - 1; x >= 0; x--) {
    const i = z * NX + x; let s = -9;
    if (z > 0 && x < NX - 1) { const k = i - NX + 1; s = Math.max(height[k], data[k*4+1]) - 1.05; }
    const l = x > 0 ? height[i-1] : height[i], r = x < NX-1 ? height[i+1] : height[i], u = z > 0 ? height[i-NX] : height[i], d = z < NZ-1 ? height[i+NX] : height[i];
    const j = i * 4; data[j] = height[i]; data[j+1] = s; data[j+2] = (l + r + u + d) * .25;
  }

  // things that hang in the air: each world's own, sliding into the next
  const ft = moving ? t : 1.7;
  if (mm <= 0) A.floaters(push, ft, !moving, spin);
  else if (mm >= 1) B.floaters(push, ft, !moving, spin);
  else {
    const start = fn; A.floaters(push, ft, !moving, spin); const na = fn - start;
    const a = fdata.slice(start * 7, fn * 7); fn = start; B.floaters(push, ft, !moving, spin); const nb = fn - start, b = fdata.slice(start * 7, fn * 7); fn = start;
    for (let k = 0; k < Math.max(na, nb); k++) {
      const q = smooth(0, 1, clamp(mm * 1.6 - rnd(k, 9) * .6)), from = k < na ? k * 7 : -1, to = k < nb ? k * 7 : -1;
      const g = (arr, o, j, other, oo) => o >= 0 ? arr[o + j] : j === 3 ? 0 : other[oo + j];
      const v = [0,1,2,3,4,5,6].map(j => g(a, from, j, b, to) + (g(b, to, j, a, from) - g(a, from, j, b, to)) * q);
      v[1] += Math.sin(q * Math.PI) * 10; push(...v);
    }
  }
  if (PW) griffin(PW, t, percher);
  if (RW && roostNow > .9) answers(RW, t);
  wildlife(dt);
  if (key) { const y = height[key.z*NX+key.x] + 5; [[-3,0],[3,0],[0,-3],[0,3]].forEach(([x, z]) => push(key.x - hx + x + .5, y, key.z - hz + z + .5, 1.5, .96, .95, .91)); push(key.x - hx + .5, y + 3, key.z - hz + .5, 2, .96, .95, .91); }
  return busy;
}

// ---------- WebGL ----------
let draw;
if (gl) {
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const prog = (vs, fs) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p; };
  const CUBE = `
  const vec3 P[30]=vec3[30](
   vec3(0,1,0),vec3(0,1,1),vec3(1,1,1), vec3(0,1,0),vec3(1,1,1),vec3(1,1,0),
   vec3(0,0,1),vec3(1,0,1),vec3(1,1,1), vec3(0,0,1),vec3(1,1,1),vec3(0,1,1),
   vec3(1,0,1),vec3(1,0,0),vec3(1,1,0), vec3(1,0,1),vec3(1,1,0),vec3(1,1,1),
   vec3(0,0,0),vec3(0,0,1),vec3(0,1,1), vec3(0,0,0),vec3(0,1,1),vec3(0,1,0),
   vec3(1,0,0),vec3(0,0,0),vec3(0,1,0), vec3(1,0,0),vec3(0,1,0),vec3(1,1,0));
  const vec3 Nn[5]=vec3[5](vec3(0,1,0),vec3(0,0,1),vec3(1,0,0),vec3(-1,0,0),vec3(0,0,-1));`;
  const pins = prog(`#version 300 es
  precision highp float; precision highp sampler2D; precision highp int;
  uniform mat4 M; uniform sampler2D D, C; uniform ivec2 G; uniform float E;
  out vec3 vN; out vec3 vP; out vec3 vCol; out vec4 vD; out vec2 vUv; out float vE; out float vEdge;
  ${CUBE}
  void main(){
    int id=gl_InstanceID; ivec2 c=ivec2(id%G.x, id/G.x);
    vec4 d=texelFetch(D,c,0); vec4 k=texelFetch(C,c,0);
    vec3 p=P[gl_VertexID]; vec3 n=Nn[gl_VertexID/6];
    float top=max(d.x,-3.), gap=d.w<0.?0.:.055;
    vec3 w=vec3(float(c.x)-float(G.x)*.5 + gap + p.x*(1.-2.*gap), p.y>.5? top : -5., float(c.y)-float(G.y)*.5 + gap + p.z*(1.-2.*gap));
    vec2 q=abs((vec2(c)+.5)/vec2(G)-.5)*2.;
    vEdge=max(smoothstep(.70+E,1.+E,q.x), max(smoothstep(.82+E,1.+E,q.y), smoothstep(.45+E,1.+E,length(q*q*q))));
    vN=n; vP=w; vCol=k.rgb; vE=k.a; vD=d;
    vUv = gl_VertexID<6 ? p.xz : vec2(n.x!=0.? p.z : p.x, top-w.y);
    gl_Position=M*vec4(w,1);
  }`, `#version 300 es
  precision highp float;
  in vec3 vN; in vec3 vP; in vec3 vCol; in vec4 vD; in vec2 vUv; in float vE; in float vEdge;
  uniform vec3 PAGE; uniform float T;
  out vec4 o;
  void main(){
    vec3 L=normalize(vec3(.62,.58,-.52));
    float top = vN.y>.5?1.:0., water = vD.w<0.?1.:0.;
    float lit = smoothstep(vD.y-.9, vD.y+.5, vP.y);
    float ao = 1.-clamp((vD.z - vP.y)*.085, 0., .52);
    float sky = .62 + .38*vN.y;
    float front = vN.z>.5 ? 1. : 0.;
    vec3 c = vCol * (vec3(.66,.64,.86)*sky*.92 + vec3(1.22,.92,.68)*max(dot(vN,L),0.)*lit*.84 + front*.10);
    c *= ao;
    float fine = 1.-smoothstep(.16,.42,fwidth(vUv.x));      // edges fade out before they can shimmer
    if(top<.5) c *= (1.-clamp(vUv.y*.05,0.,.45)) * (1. - .14*step(fract(vP.y/3.4),.2)*fine*(1.-water));
    if(top>.5){ float lip = min(1.,step(.86,vUv.x)+step(vUv.y,.14)); c += vCol*lip*mix(.17,.05,water)*(.4+lit)*fine; c*=1.-.10*step(.87,vUv.y)*fine*(1.-water); }
    else c += vCol*.2*step(vUv.y,.2)*lit*fine;
    if(vD.w>0. && vN.z>.5){ float wy=vD.w; float m=step(wy-2.2,vP.y)*step(vP.y,wy+1.2)*step(.14,vUv.x)*step(vUv.x,.9); c=mix(c, vec3(1.,.72,.3)*(1.+.08*sin(T*6.+vP.x)), m); }
    c = mix(c, vCol*(1.02+.22*top), vE);
    c *= 1. - .22*smoothstep(10.,-90.,vP.z)*(1.-vE);        // the far side settles back into the night
    c = mix(c, PAGE, vEdge);
    o=vec4(c,1);
  }`);
  const flo = prog(`#version 300 es
  precision highp float; uniform mat4 M; layout(location=0) in vec4 a; layout(location=1) in vec3 col; out vec3 vc; out vec3 vN;
  ${CUBE}
  void main(){ vec3 p=P[gl_VertexID]; vN=Nn[gl_VertexID/6]; vc=col; gl_Position=M*vec4(a.xyz+(p-.5)*a.w,1); }`, `#version 300 es
  precision highp float; in vec3 vc; in vec3 vN; out vec4 o; void main(){ o=vec4(vc*(vN.y>.5?1.:vN.z>.5?.84:.62),1); }`);
  const uE = gl.getUniformLocation(pins, 'E'), uM = gl.getUniformLocation(pins, 'M'), uT = gl.getUniformLocation(pins, 'T'), fM = gl.getUniformLocation(flo, 'M');
  gl.useProgram(pins);
  gl.uniform1i(gl.getUniformLocation(pins, 'D'), 0); gl.uniform1i(gl.getUniformLocation(pins, 'C'), 1);
  gl.uniform2i(gl.getUniformLocation(pins, 'G'), NX, NZ); gl.uniform3fv(gl.getUniformLocation(pins, 'PAGE'), PAGE);
  const tex = (unit, internal, format, type) => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, internal, NX, NZ); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); };
  tex(0, gl.RGBA32F, gl.RGBA, gl.FLOAT); tex(1, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
  const emptyVao = gl.createVertexArray(), fvao = gl.createVertexArray(), fbuf = gl.createBuffer();
  gl.bindVertexArray(fvao); gl.bindBuffer(gl.ARRAY_BUFFER, fbuf); gl.bufferData(gl.ARRAY_BUFFER, fdata.byteLength, gl.DYNAMIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 28, 0); gl.vertexAttribDivisor(0, 1);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 16); gl.vertexAttribDivisor(1, 1);
  const bytes = new Uint8Array(cdata.buffer);
  draw = t => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(...PAGE, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.useProgram(pins);
    gl.activeTexture(gl.TEXTURE0); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NX, NZ, gl.RGBA, gl.FLOAT, data);
    gl.activeTexture(gl.TEXTURE1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NX, NZ, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
    gl.uniformMatrix4fv(uM, false, view); gl.uniform1f(uT, t); gl.uniform1f(uE, edge);
    gl.bindVertexArray(emptyVao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 30, N);
    gl.useProgram(flo); gl.uniformMatrix4fv(fM, false, view);
    gl.bindVertexArray(fvao); gl.bindBuffer(gl.ARRAY_BUFFER, fbuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, fdata, 0, fn * 7);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, 30, fn);
  };
}

// ---------- without WebGL: the same bed, drawn once, front faces and tops ----------
let F = { s: 1, ox: 0, oy: 0, ky: .62, kh: .8 };
function flatProject(x, y, z) { return { x: F.ox + x * F.s, y: F.oy + z * F.s * F.ky - y * F.s * F.kh, k: F.s }; }
function flatPick(px, py) {
  const cx = Math.floor((px - F.ox) / F.s + hx); if (cx < 0 || cx >= NX) return null;
  for (let z = NZ - 1; z >= 0; z--) { const y = F.oy + (z - hz) * F.s * F.ky - height[z*NX+cx] * F.s * F.kh; if (py >= y && py <= y + F.s * F.ky + 4) return { x: cx, z }; }
  return null;
}
function fitFlat() {
  const { A, B, m } = current(), W = m > .5 ? B : A, fr = frameOf(W);
  F.ky = Math.sin(fr.pitch + .06); F.kh = Math.cos(fr.pitch);
  const fw = free.r - free.l, fh = free.b - free.t;
  F.s = Math.min(fw / fr.wide, fh / fr.tall) * 1.04;
  F.ox = (free.l + free.r) / 2; F.oy = (free.t + free.b) / 2 - ((fr.tz || 0) * F.s * F.ky - (fr.ty || 0) * F.s * F.kh);
}
if (!gl) draw = () => {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = '#1b1917'; ctx.fillRect(0, 0, W0, H0);
  const byRow = new Map();
  for (let k = 0; k < fn; k++) { const j = k * 7, row = Math.max(-1, Math.min(NZ, Math.round(fdata[j+2] + hz))); (byRow.get(row) || byRow.set(row, []).get(row)).push(j); }
  const cubes = row => (byRow.get(row) || []).forEach(j => { const p = flatProject(fdata[j], fdata[j+1], fdata[j+2]), d = fdata[j+3] * F.s; if (d <= 0) return; ctx.fillStyle = `rgb(${fdata[j+4]*255|0},${fdata[j+5]*255|0},${fdata[j+6]*255|0})`; ctx.fillRect(p.x - d/2, p.y - d/2, d, d); });
  cubes(-1);
  const w = F.s * .92, dz = F.s * F.ky;
  for (let z = 0; z < NZ; z++) {
    for (let x = 0; x < NX; x++) {
      const i = z*NX+x, j = i*4, h = height[i];
      const q = Math.max(Math.abs(x/NX - .5) * 2, Math.abs(z/NZ - .5) * 2), fade = smooth(.72, 1, q);
      const sx = F.ox + (x - hx) * F.s, sy = F.oy + (z - hz) * dz - h * F.s * F.kh;
      const lit = h > data[j+1] - .5 ? 1.05 : .72, ao = 1 - clamp((data[j+2] - h) * .08, 0, .45), e = cdata[j+3] / 255;
      const k = lit * ao * (1 - e) + 1.05 * e;
      const c = (v, p, f) => (v * f * (1 - fade) + p * fade) | 0;
      ctx.fillStyle = `rgb(${c(cdata[j],27,k*.6)},${c(cdata[j+1],25,k*.6)},${c(cdata[j+2],23,k*.66)})`;
      ctx.fillRect(sx, sy + dz - 1, w, Math.max(1, (h + 3) * F.s * F.kh * .55));
      ctx.fillStyle = `rgb(${c(cdata[j],27,k)},${c(cdata[j+1],25,k)},${c(cdata[j+2],23,k)})`;
      ctx.fillRect(sx, sy, w, dz * .94);
    }
    cubes(z);
  }
  cubes(NZ);
};

// ---------- the loop ----------
let prev = 0, raf = 0, frames_ = 0, busy = true;
function tick(now) {
  raf = requestAnimationFrame(tick);
  if (!awake || !stops.length) return;
  const t = now / 1000, dt = Math.min(.05, prev ? t - prev : .016); prev = t;
  if (canvas.clientWidth !== W0 || canvas.clientHeight !== H0) resize();
  const moving = !still && !paused;
  if (moving) T += dt;
  age += dt;
  if (trans) { trans.t += dt; poke(); if (trans.t >= trans.dur) { stops[trans.stop] = trans.to; trans = null; } }
  if (act) { const was = act.t; act.t += dt; if (still && was < 9) act.t = Math.max(act.t, 2.2); if (act.t < 5) poke(); if (!act.landed && act.t >= (still ? 0 : 1.0)) land(); }
  if (rouse > .002) { if (!still) { rouse *= Math.pow(.45, dt); poke(); } else if (age > 0) { rouse *= .995; } }
  spin += spinV * dt * (still ? 0 : 1) + (moving ? dt * .06 : 0); spinV *= Math.pow(.3, dt);
  flapT += dt * (moving || rouse > .05 || fly.air > .05 ? 1.5 + rouse * 6 + fly.air * 8.5 : 0);
  if (!roostStop() && (fly.air > 0 || fly.until)) { fly.x = fly.y = fly.z = fly.air = fly.vx = fly.vy = fly.vz = 0; fly.until = 0; }
  flyStep(dt);
  if (down && !still && down.moved < 9 && performance.now() - down.t > 220) { const c = pick(down.x, down.y); if (c) stir(c, .5); }

  // the camera leans a little with your hand, and goes to what you asked about
  const { A, B, m } = current();
  const fa = frameOf(A), fb = frameOf(B), e = smooth(0, 1, m), lerp = k => (fa[k] || 0) + ((fb[k] || 0) - (fa[k] || 0)) * e;
  const fw = Math.max(80, free.r - free.l), fh = Math.max(80, free.b - free.t);
  let wide = lerp('wide'), tall = lerp('tall'), tx = 0, ty = lerp('ty'), tz = lerp('tz'), pitch = lerp('pitch'), yaw = lerp('yaw');
  const W = m > .5 ? B : A;
  if (act && act.t < 3.6 && W.wrack && !still) {
    const c = W.wrack, q = portrait ? .4 : .55; tx = (c.x - hx) * q; tz = (c.z - hz) * q * .5; ty = portrait ? 20 : 14; wide *= .88; tall *= .9;
  }
  const dist = Math.max(wide / (2 * tanF * (W0 / H0) * (fw / W0)), tall / (2 * tanF * (fh / H0)));
  const sx = (free.l + free.r) / W0 - 1, sy = 1 - (free.t + free.b) / H0;
  const sway = moving ? Math.sin(T * .15) * .03 : 0, lean = still || paused ? 0 : 1;
  const want = { yaw: yaw + (hover.x * (W.wrack ? .26 : .09)) * lean + sway * (W.wrack ? 1 : .2), pitch: pitch + hover.y * .06 * lean, dist, tx, ty, tz, sx, sy };
  let camMoving = false;
  for (const k in want) {
    const d = want[k] - cam[k];
    if (still) { cam[k] = want[k]; continue; }
    cam[k] += d * Math.min(1, dt * (k === 'dist' || k[0] === 't' ? 3.2 : 5));
    if (Math.abs(d) > (k === 'dist' ? .3 : .002)) camMoving = true;
  }
  if (!gl) fitFlat();
  if (!moving && !busy && !camMoving && dirty <= 0) return;
  if (!gl && !dirty && !trans && !(act && act.t < 4.2)) { if (moving) return; }
  dirty--;
  place();
  busy = compose(T, dt);
  draw(T);
  api.frames = ++frames_;
  emit('frame', pos);
}
function land() {
  act.landed = true;
  if (act.kind === 'wrack') {
    const W = stops[0], c = W.wrack; if (!c) return;
    if (act.tier === 'success') { shock(c.x, c.z); taken = true; bottle = false; }
    else if (act.tier === 'partial') { shock(c.x, c.z); for (let k = 0; k < 6; k++) stir({ x: c.x - 12 + k * 5, z: c.z + 6 + (k % 2) * 3 }, .9); taken = true; }
    else { stir({ x: c.x, z: c.z + 8 }, 1.4); shock(c.x, c.z + 8); bottle = true; }
    if (act.tier !== 'success') tideMoves = Math.min(.55, tideMoves + .22);
    emit('landed', act);
  }
  poke(3);
}

const api = {
  frames: 0, portrait, gl: !!gl,
  on: (k, f) => { listeners[k] = f; },
  setStops: list => { stops = list; poke(3); },
  get stops() { return stops; },
  setPos: p => { if (Math.abs(p - pos) > .0005) { pos = p; poke(); } },
  setFree: f => { free = f; poke(); },
  setFrame,
  turn(stop, to, dur = 1.5, ox, oz) {   // the stop becomes a new world, pin by pin
    const from = stops[stop];
    if (still || Math.abs(pos - stop) > .5) { stops[stop] = to; trans = null; poke(3); return; }
    if (trans) stops[trans.stop] = trans.to;
    trans = { stop, from, to, t: 0, dur, ox: ox ?? hx, oz: oz ?? hz * .9 };
    stops[stop] = to; poke(3);
  },
  search(die) {
    const total = die + 2, tier = total >= 10 ? 'success' : total >= 5 ? 'partial' : 'miss';
    taken = false; bottle = false; act = { kind: 'wrack', t: 0, die, total, tier };
    shock(stops[0].wrack.x, stops[0].wrack.z); poke(3); return act;
  },
  reset() { act = null; taken = false; bottle = false; tideMoves = 0; off.fill(0); vel.fill(0); poke(3); },
  get taken() { return taken; },
  touchAt, callOn, project, summon, home,
  get flight() { return fly; },
  setStill: v => { still = v; if (v) rings.length = 0; poke(3); },
  setPaused: v => { paused = v; poke(3); },
  wake: v => { awake = v; if (v) { prev = 0; poke(3); } },
  start() { resize(); if (!raf) raf = requestAnimationFrame(tick); },
  lost: null,
};
if (gl) canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); api.lost && api.lost(); });
return api;
};
