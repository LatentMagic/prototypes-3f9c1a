// The pin world. One bed of square pins: it is the cliff, the sea and the keep, and it re-forms into the next world.
(() => {
const canvas = document.getElementById('c');
const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
const PAGE = [27/255, 25/255, 23/255];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- grid ----------
const phone = innerWidth < 700;
const NX = phone ? 112 : 200, NZ = phone ? 148 : 140, N = NX * NZ;
const hx = NX / 2, hz = NZ / 2;

// ---------- noise ----------
const rnd = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = rnd(xi, zi), b = rnd(xi + 1, zi), c = rnd(xi, zi + 1), d = rnd(xi + 1, zi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, z) => noise(x, z) * .6 + noise(x * 2.3 + 9, z * 2.3 + 4) * .28 + noise(x * 5.1 + 2, z * 5.1 + 8) * .12;
const hex = s => [parseInt(s.slice(1,3),16), parseInt(s.slice(3,5),16), parseInt(s.slice(5,7),16)];
const mix = (a, b, t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];
const clamp = (v, a=0, b=1) => v < a ? a : v > b ? b : v;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

// ---------- worlds ----------
// Each world: base height, colour, glow (0..255), window height; a water level and water colours.
function blank() { return { h: new Float32Array(N), c: new Float32Array(N * 3), e: new Float32Array(N), w: new Float32Array(N) }; }
function put(W, i, h, col, e = 0, win = 0) { W.h[i] = h; W.c[i*3] = col[0]; W.c[i*3+1] = col[1]; W.c[i*3+2] = col[2]; W.e[i] = e; W.w[i] = win; }

// plan coordinates: u -1..1 left to right, v -1 (back) .. 1 (front). S keeps shapes true on either grid.
const S = phone ? .86 : 1.22;               // world unit in cells for buildings
const cell = (x, z) => ({ u: (x - hx + .5) / hx, v: (z - hz + .5) / hz });

function roost() {
  const W = blank(); W.level = 1.6; W.deep = hex('#1c1a3e'); W.lit = hex('#4a3f78'); W.foam = hex('#f2ebe0');
  const K = { x: hx - (phone ? -2 : 16), z: hz * .46 };  // keep centre
  for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) {
    const i = z * NX + x, { u, v } = cell(x, z), n = fbm(x * .09, z * .09), r = rnd(x, z);
    const shore = .16 + .09 * Math.sin(u * 3.1 + 1) + (n - .5) * .16;
    let foot = -.14 + (fbm(x * .06 + 3, 7) - .5) * .22 + .42 * smooth(-.45, -.95, u) + .18 * smooth(.6, .95, u);
    if (v > shore) { put(W, i, -1 + r * .5, hex('#14122a')); }
    else if (v > foot) {                                     // shingle
      const wet = smooth(shore - .12, shore, v);
      put(W, i, 2 + r * 1.1 + (1 - wet) * 1.4 + (rnd(x>>2, z>>2) > .86 ? 1.6 : 0),
        mix(mix(hex('#4b3c49'), hex('#665266'), r), hex('#28223a'), wet));
    } else {                                                  // cliff
      const d = foot - v;
      const step = Math.floor(fbm(x * .11, z * .05) * 5);
      let h = 7 + 10 * smooth(0, .09, d) + step * 1.5 + r * .7 + 3 * smooth(.2, .6, d);
      const top = d > .07;
      let col = top ? mix(hex('#4a2236'), hex('#7a3a4c'), smooth(.3, .7, fbm(x*.14, z*.14)) * .8 + r * .2) : mix(hex('#3a1c2c'), hex('#552a3b'), r);
      if (top && fbm(x * .2 + 40, z * .2) > .62) { h += r * 2.2; col = mix(hex('#173328'), hex('#2f5a48'), r); }
      if (top && Math.abs(u + .06 - Math.sin(v * 9) * .05) < .022) { h -= .8; col = mix(hex('#8a6470'), hex('#a27a80'), r); }
      put(W, i, h, col);
    }
  }
  // the keep: flat court, walls with crenels, towers with lit windows
  const stone = (x, z) => mix(hex('#8d7aa0'), hex('#b3a2c2'), rnd(x>>1, z*3));
  const box = (cx, cz, wx, wz, fn) => {
    for (let z = Math.round(cz - wz/2); z < cz + wz/2; z++) for (let x = Math.round(cx - wx/2); x < cx + wx/2; x++)
      if (x >= 0 && z >= 0 && x < NX && z < NZ) fn(x, z, z * NX + x, x - Math.round(cx - wx/2), z - Math.round(cz - wz/2));
  };
  const s = v => Math.round(v * S);
  const court = 21;
  box(K.x - s(8), K.z - s(2), s(50), s(30), (x, z, i) => put(W, i, court - 2 + rnd(x,z)*.5, mix(hex('#4f2a41'), hex('#5e3650'), rnd(x,z))));
  const wall = (cx, cz, wx, wz, h, ruin) => box(cx, cz, wx, wz, (x, z, i, a, b) => {
    const broke = ruin ? Math.max(0, fbm(x * .23, z * .23) - .45) * 26 : 0;
    put(W, i, court + h + (((x + z) >> 1) % 2 ? 1.8 : 0) - broke, stone(x, z));
  });
  wall(K.x - s(10), K.z + s(10), s(34), s(3), 6, true);
  wall(K.x - s(10), K.z - s(14), s(34), s(3), 8, true);
  wall(K.x - s(27), K.z - s(2), s(3), s(26), 6, true);
  const tower = (cx, cz, w, h, win) => box(cx, cz, w, w, (x, z, i, a, b) => {
    const edge = a === 0 || b === 0 || a === w - 1 || b === w - 1;
    const front = b === w - 1;
    const isWin = front && win && Math.abs(a - (w - 1) / 2) < 1.2;
    put(W, i, court + h + (edge && ((a + b) >> 1) % 2 === 0 ? 2.4 : 0) - (edge ? 0 : 1), stone(x, z), 0, isWin ? court + h - 5 : 0);
  });
  tower(K.x - s(25), K.z - s(13), s(12), 17, true);
  tower(K.x + s(8), K.z + s(2), s(10), 22, true);
  tower(K.x - s(8), K.z - s(13), s(8), 11, false);
  // gate
  box(K.x - s(10), K.z + s(10), s(5), s(3), (x, z, i) => put(W, i, court - 1, hex('#1d1430'), 0));
  box(K.x - s(10), K.z + s(9), s(3), s(1), (x, z, i) => put(W, i, court + 2.5, hex('#e5a63b'), 210));
  // the sea cave: a slot the swell runs into, lit from deep inside
  W.cave = { x: hx + s(phone ? 20 : 12), z: 0 };
  const cx = Math.round(W.cave.x);
  for (let z = Math.round(hz * .62); z < hz * 1.1; z++) {
    const { v } = cell(cx, z), half = Math.round((4 + (z / hz - .6) * 7) * S);
    for (let x = cx - half; x <= cx + half; x++) {
      const i = z * NX + x, edge = Math.abs(x - cx) / half;
      if (edge * edge + rnd(x, z) * .25 < 1.02 && W.h[i] > 5) { put(W, i, -.6 + rnd(x,z), hex('#0c0a16')); if (!W.cave.z) W.cave.z = z; }
    }
  }
  box(cx, W.cave.z + 1, s(4), 2, (x, z, i) => put(W, i, 2.2, hex('#4cc38a'), 120));
  // stair climbing from the cave
  for (let k = 0; k < 11; k++) box(cx + s(7) + k, W.cave.z + s(6) - k, 2, 2, (x, z, i) => put(W, i, 8 + k * 1.25, hex('#c9b9a8')));
  // mooring posts in the shallows
  W.posts = [];
  [[.34,.34],[.43,.38],[.52,.34],[.40,.47],[.50,.48]].forEach(([u, v]) => {
    const x = Math.round(hx + u * hx), z = Math.round(hz + v * hz);
    box(x, z, 2, 2, (a, b, i) => put(W, i, 7.5 + rnd(x, z) * 2, mix(hex('#8a5a48'), hex('#a8705a'), rnd(a,b))));
  });
  // the wrack, and the iron glinting in it
  W.wrack = { x: Math.round(hx - .34 * hx), z: Math.round(hz + .07 * hz) };
  box(W.wrack.x, W.wrack.z, s(20), s(9), (x, z, i, a, b) => {
    const d = Math.hypot((x - W.wrack.x) / (10*S), (z - W.wrack.z) / (4.5*S));
    if (d + rnd(x, z) * .7 < 1.2) put(W, i, W.h[i] + 1 + rnd(x*3, z) * 2.4, mix(hex('#173f35'), hex('#328a88'), rnd(x, z*7)));
  });
  W.glint = [];
  for (let k = -5; k <= 5; k++) { const x = W.wrack.x + k, z = W.wrack.z + Math.round(k * .35); const i = z * NX + x; put(W, i, W.h[i] + 1.2, hex('#cfd8e3'), 40); W.glint.push(i); }
  const kx = K.x - hx + 2 * S, kz = K.z - hz;
  W.floaters = (t, k, n, out) => {
    if (k < 300) {                               // the amber moon behind the keep, as on the cover
      const row = Math.floor(Math.sqrt(k + .25) - .5), i = k - row * (row + 1);      // unused rows fall away
      const c = k % 20, r = Math.floor(k / 20);
      const x = (c - 9.5) * 2.05 * S, y = r * 2.05 * S, q = Math.hypot(x, y) / (19.5 * S);
      out[0] = kx + 8 * S + x; out[1] = 22 + y; out[2] = kz - 24;
      out[3] = q < 1 ? 1.72 * S * (q > .9 ? .6 : 1) : 0;
      const sh_ = .9 + .1 * Math.sin(t * .9 - r * .5); out[4] = .93 * sh_; out[5] = (.60 + r * .008) * sh_; out[6] = .20 * sh_;
    } else if (k < 560) {                        // pale rings of light, spinning slowly
      const j = k - 300, ring = j % 3, a = Math.floor(j / 3) / 87 * Math.PI * 2 + t * (ring === 1 ? -.13 : .09 + ring * .02);
      const R = (21 + ring * 5.5) * S, tip = Math.sin(t * .11 + ring * 2) * .22;
      out[0] = kx + 8 * S + Math.cos(a) * R; out[1] = 34 + Math.sin(a) * R * .86; out[2] = kz - 20 + Math.cos(a) * R * tip;
      out[3] = (j % 30 < 24) ? .62 : 0; out[4] = .86; out[5] = .80; out[6] = .92;
    } else {                                     // stars
      out[0] = (rnd(k, 1) - .5) * NX * 1.3; out[1] = 20 + rnd(k, 2) * 60; out[2] = -hz - 12 - rnd(k, 3) * 30;
      out[3] = .35 + rnd(k, 4) * .55 * (.5 + .5 * Math.sin(t * (1 + rnd(k,5)) + k)); out[4] = .9; out[5] = .87; out[6] = .8;
    }
  };
  // the griffin, chained on the seaward tower
  W.perch = { x: K.x - hx + Math.round(8 * S), y: 21 + 22 + 2.6, z: K.z - hz + Math.round(2 * S) };
  return W;
}

function observatory() {
  const W = blank(); W.level = 2.4; W.deep = hex('#14333f'); W.lit = hex('#2f6e72'); W.foam = hex('#e9f4ef');
  const c = { x: hx - 8 * S, z: hz * .66 };
  for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) {
    const i = z * NX + x, { u, v } = cell(x, z), r = rnd(x, z), n = fbm(x * .05, z * .05);
    const lake = Math.hypot(u * .9 - .12, (v - .46) * 1.5) + (fbm(x*.12, z*.12) - .5) * .35;
    let h = 4 + n * 9 + smooth(.1, -.8, v) * 9 * fbm(x * .09 + 4, z * .09);
    let col = mix(hex('#8f99b8'), hex('#dfe4ee'), smooth(3, 14, h) + r * .12);
    if (lake < .5) { h = -.5 + r * .3; col = hex('#10242e'); }
    put(W, i, h, col);
    // pines
    const gx = Math.floor(x / 7), gz = Math.floor(z / 7);
    if (rnd(gx, gz) > .62 && lake > .62 && Math.hypot(x - c.x, z - c.z) > 30 * S) {
      const d = Math.hypot(x - (gx * 7 + 3), z - (gz * 7 + 3));
      if (d < 3) put(W, i, h + (3 - d) * (2.4 + rnd(gz, gx) * 1.6), mix(hex('#0f2e2b'), hex('#2a6b5c'), r));
    }
  }
  const R = 17 * S;
  for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) {
    const i = z * NX + x, d = Math.hypot(x - c.x, z - c.z);
    if (d < R + 6 * S) put(W, i, 11 + (d > R + 3*S && ((x>>1)+(z>>1))%2 ? 2 : 0), mix(hex('#4a4668'), hex('#5a5578'), rnd(x,z)));
    if (d < R) {
      const slit = Math.abs(x - c.x - (z - c.z) * .35) < 2.2 * S && z > c.z - 4;
      const h = 15 + Math.sqrt(R * R - d * d) * 1.15;
      put(W, i, slit ? h - 7 : h, slit ? hex('#ffbe52') : mix(hex('#9a7fae'), hex('#c6b0d4'), ((x >> 2) + (z >> 2)) % 2), slit ? 230 : 0);
    } else if (d < R + 3 * S) put(W, i, 17, hex('#6d5f88'), 0, (x % 5 === 0) ? 14 : 0);
  }
  W.floaters = (t, k, n, out) => {      // slow snow
    const a = rnd(k, 1), b = rnd(k, 2), y = 70 - ((t * (2 + rnd(k,4)*2) + rnd(k, 3) * 70) % 70);
    out[0] = (a - .5) * NX * .85 + Math.sin(t * .6 + k) * 2; out[1] = y; out[2] = (b - .5) * NZ * .8;
    out[3] = .5; out[4] = .92; out[5] = .95; out[6] = 1;
  };
  return W;
}

function desert() {
  const W = blank(); W.level = 2.2; W.deep = hex('#0f3d44'); W.lit = hex('#328a88'); W.foam = hex('#f2ebe0');
  const p = { x: hx + 6 * S, z: hz * .62 }, o = { x: hx - .42 * hx, z: hz * 1.4 };
  for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) {
    const i = z * NX + x, r = rnd(x, z);
    const dune = Math.pow(1 - Math.abs(Math.sin((x * .055 + z * .11) + fbm(x*.04, z*.04) * 5)), 1.6);
    let h = 3 + dune * 7 * (.4 + fbm(x*.03+9, z*.03)), col = mix(hex('#8a3b2c'), hex('#e29a45'), dune * .9 + r * .1);
    const od = Math.hypot((x - o.x) / (24 * S), (z - o.z) / (16 * S)) + (fbm(x*.14, z*.14) - .5) * .5;
    if (od < 1) { h = -.5; col = hex('#0c2a30'); }
    else if (od < 1.35) { h = 3 + r; col = mix(hex('#2f6b45'), hex('#4cc38a'), r * .6); }
    const m = Math.max(Math.abs(x - p.x), Math.abs(z - p.z));
    if (m < 33 * S) {
      const tier = Math.floor((33 * S - m) / (3.6 * S));
      h = 8 + tier * 3.4; col = mix(hex('#b9683f'), hex('#f0c27a'), tier / 9 + r * .12);
      if (Math.abs(x - p.x) < 3 * S && z > p.z) { h = Math.max(6, h - 2.6); col = hex('#f2ebe0'); }
      if (tier >= 8) { col = hex('#ffd23a'); }
    }
    put(W, i, h, col, (m < 33*S && Math.floor((33*S-m)/(3.6*S)) >= 8) ? 190 : 0);
    // palms
    if (od > 1.15 && od < 1.7 && rnd(x>>2, z>>2) > .83 && (x%4 === 1) && (z%4 === 1)) put(W, i, 15 + r * 4, hex('#2f7a55'));
  }
  W.floaters = (t, k, n, out) => {      // a low sun that turns
    const a = k * 2.399963, q = Math.sqrt((k + .5) / n) * 17 * S;
    out[0] = -.38 * NX + Math.cos(a + t * .05) * q; out[1] = 40 + Math.sin(a + t * .05) * q; out[2] = -.34 * NZ;
    out[3] = q > 16.5 * S ? 1.2 : .95; out[4] = .9; out[5] = .62 - q * .006; out[6] = .24;
  };
  return W;
}

// ---------- today's puzzle and your record, out of the same pins ----------
const FONT = { S:'01111100001000001110000010000111110', P:'11110100011000111110100001000010000', R:'11110100011000111110101001001010001', A:'01110100011000111111100011000110001', Y:'10001100010101000100001000010000100', G:'01110100011000010111100011000101111', U:'10001100011000110001100011000101110', D:'11110100011000110001100011000111110' };
function slab(W, x0, z0, w, d, h, col, e = 0) { for (let z = Math.round(z0); z < z0 + d; z++) for (let x = Math.round(x0); x < x0 + w; x++) if (x >= 0 && z >= 0 && x < NX && z < NZ) { const k = rnd(x, z) * .12; put(W, z * NX + x, h + k, [col[0]*(.94+k*.6), col[1]*(.94+k*.6), col[2]*(.94+k*.6)], e); } }
function flat() { const W = blank(); W.level = -9; W.deep = W.lit = W.foam = [0,0,0]; for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) put(W, z*NX+x, rnd(x, z) * .8, hex('#2b2725')); return W; }
function daily() {
  const W = flat(); W.pitch = 1.16; W.wide = 108;
  const t = 17, g = 3, x0 = hx - (5*t + 4*g) / 2 + (phone ? 0 : 14), z0 = hz - (6*t + 5*g) / 2;
  const rows = [['SPRAY', 'xxnnx'], ['GUARD', 'xxhnx'], null, null, null, null];
  rows.forEach((row, r) => { for (let c = 0; c < 5; c++) {
    const x = x0 + c * (t + g), z = z0 + r * (t + g);
    if (!row) { slab(W, x, z, t, t, 3.4, hex('#554f49')); slab(W, x+1, z+1, t-2, t-2, 1.2, hex('#262320')); continue; }
    const mark = row[1][c], fill = mark === 'h' ? hex('#4cc38a') : mark === 'n' ? hex('#e5a63b') : hex('#4a453f');
    slab(W, x, z, t, t, 6, fill, mark === 'x' ? 0 : 90);
    const f = FONT[row[0][c]];
    for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) if (f[j*5+i] === '1') slab(W, x + (t - 10) / 2 + i*2, z + (t - 14) / 2 + j*2, 2, 2, 7.6, hex('#f2ebe0'), 110);
  } });
  W.floaters = (tm, k, n, out) => { out[0] = (rnd(k,1)-.5)*NX*1.3; out[1] = 20 + rnd(k,2)*60; out[2] = -hz - 30; out[3] = k < 120 ? .5 : 0; out[4] = .9; out[5] = .87; out[6] = .8; };
  return W;
}
function record() {
  const W = flat(); W.pitch = .92; W.wide = 106;
  const t = phone ? 11 : 12, g = 3, x0 = hx - (7*t + 6*g) / 2 + (phone ? 0 : 14), z0 = hz - (phone ? 24 : 13);
  for (let d = 0; d < 35; d++) {
    const x = x0 + (d % 7) * (t + g), z = z0 + Math.floor(d / 7) * (t + g);
    const missed = d === 3 || d === 9 || d === 10, today = d === 32, later = d > 32;
    const h = later ? 1.6 : missed ? 2.4 : 5 + (d > 10 ? (d - 10) * .55 : 0);
    slab(W, x, z, t, t, h, later ? hex('#37332e') : missed ? hex('#5a524b') : today ? hex('#f2ebe0') : mix(hex('#24704e'), hex('#4cc38a'), clamp((d - 8) / 22)), today ? 200 : 0);
  }
  // the hero's sheet: hit points, threat, the torch
  [[21, 24, '#4cc38a'], [4, 12, '#d66847'], [1, 6, '#e5a63b']].forEach(([v, of, c], r) => {
    const w = 7*t + 6*g, z = z0 - 30 + r * 8, cellw = w / of;
    for (let k = 0; k < of; k++) slab(W, x0 + k * cellw, z, Math.max(1, Math.floor(cellw) - 1), 4, k < v ? 9 : 2, hex(k < v ? c : '#37332e'), k < v ? 80 : 0);
  });
  // achievements: medals struck into the board, one still to earn
  [[1, '#e5a63b'], [1, '#d66847'], [1, '#a390b2'], [0, '#37332e']].forEach(([got, c], m) => {
    const cx = x0 + 9 + m * ((7*t + 6*g - 18) / 3), cz = z0 - 44;
    for (let dz = -8; dz <= 8; dz++) for (let dx = -8; dx <= 8; dx++) { const q = Math.abs(dx) + Math.abs(dz); if (q <= 8) slab(W, cx + dx, cz + dz, 1, 1, got ? (q > 5 ? 4 : q > 2 ? 6 : 9) : (q > 5 ? 2.5 : 1), hex(c), got ? (q <= 2 ? 160 : 30) : 0); }
  });
  W.floaters = (tm, k, n, out) => { out[0] = (rnd(k,3)-.5)*NX*1.3; out[1] = 20 + rnd(k,4)*60; out[2] = -hz - 30; out[3] = k < 120 ? .5 : 0; out[4] = .9; out[5] = .87; out[6] = .8; };
  return W;
}

const worlds = [roost(), observatory(), desert(), daily(), record()];
const TURNS = [[.17, .29], [.35, .47], [.56, .68], [.78, .90]];
const NAMES = ['Delve · Griffin\'s Roost', 'Delve · a week later', 'Delve · the week after', 'Guess · today\'s word', 'Yours'];
const LINES = [
  'The shingle below the cliff, wet and black under the stars. The galley\'s empty mooring posts stand in the shallows, waiting.',
  'A new world every week. Snow on the pines, a lake that hasn\'t frozen, and one light still on under the dome.',
  'And another. Red dunes, green water, and steps that climb to something gold.',
  'A new puzzle every day. Five letters, six guesses, and you only have to say them.',
  'It\'s all still here. Your hero\'s sheet, your streak and everything you\'ve earned.'];
const YOURS_HOOK = 'It\'s all still here, down to the boat-hook. Your hero\'s sheet, your streak and everything you\'ve earned.';

// ---------- state ----------
const height = new Float32Array(N), base = new Float32Array(N), col = new Float32Array(N * 3), emit = new Float32Array(N), win = new Float32Array(N);
let wa = new Float32Array(N), wb = new Float32Array(N);
const off = new Float32Array(N), vel = new Float32Array(N), wet = new Uint8Array(N);
const data = new Float32Array(N * 4), cdata = new Uint8ClampedArray(N * 4);
const born = new Float32Array(N);       // arrival delay
for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) born[z*NX+x] = Math.hypot(x - worlds[0].cave.x, z - worlds[0].cave.z) / 110 + rnd(x, z) * .14;

// ---------- GL ----------
function sh(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
function prog(vs, fs) { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p)); return p; }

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
uniform mat4 M; uniform sampler2D D, C; uniform ivec2 G;
out vec3 vN; out vec3 vP; out vec3 vCol; out vec4 vD; out vec2 vUv; out float vE; out float vEdge;
${CUBE}
void main(){
  int id=gl_InstanceID; ivec2 c=ivec2(id%G.x, id/G.x);
  vec4 d=texelFetch(D,c,0); vec4 k=texelFetch(C,c,0);
  vec3 p=P[gl_VertexID]; vec3 n=Nn[gl_VertexID/6];
  float top=max(d.x,-3.);
  vec3 w=vec3(float(c.x)-float(G.x)*.5 + .06 + p.x*.88, p.y>.5? top : -6., float(c.y)-float(G.y)*.5 + .06 + p.z*.88);
  vec2 q=abs((vec2(c)+.5)/vec2(G)-.5)*2.;
  vEdge=max(smoothstep(.72,1.,q.x), max(smoothstep(.80,1.,q.y), smoothstep(.45,1.,length(q*q*q))));
  vN=n; vP=w; vCol=k.rgb; vE=k.a; vD=d;
  vUv = gl_VertexID<6 ? p.xz : vec2(n.x!=0.? p.z : p.x, top-w.y);
  gl_Position=M*vec4(w,1);
}`, `#version 300 es
precision highp float;
in vec3 vN; in vec3 vP; in vec3 vCol; in vec4 vD; in vec2 vUv; in float vE; in float vEdge;
uniform vec3 PAGE; uniform float T;
out vec4 o;
void main(){
  vec3 L=normalize(vec3(.62,.58,-.52));           // a low amber moon, behind and to the right
  float top = vN.y>.5?1.:0.;
  float lit = smoothstep(vD.y-.9, vD.y+.5, vP.y);   // shadow height swept on the CPU
  float below = vD.z - vP.y;                        // how far under its neighbours
  float ao = 1.-clamp(below*.09, 0., .55);
  float sky = .62 + .38*vN.y;
  float front = vN.z>.5 ? 1. : 0.;
  vec3 c = vCol * (vec3(.66,.64,.86)*sky*.92 + vec3(1.25,.92,.66)*max(dot(vN,L),0.)*lit*.85 + front*.10);
  c *= ao;
  if(top<.5) c *= (1.-clamp(vUv.y*.05,0.,.45)) * (1. - .16*step(fract(vP.y/3.4),.24));
  // square pin bevel: the far lip catches the moon
  if(top>.5){ float lip = step(.84,vUv.x)+step(vUv.y,.16); c += vCol*min(lip,1.)*.16*(.4+lit); c*=1.-.10*step(.86,vUv.y); }
  else c += vCol*.22*step(vUv.y,.22)*lit;
  if(vD.w>0. && vN.z>.5){ float wy=vD.w; float m=step(wy-2.2,vP.y)*step(vP.y,wy+1.2)*step(.14,vUv.x)*step(vUv.x,.9); c=mix(c, vec3(1.,.72,.28)*(1.+.12*sin(T*7.+vP.x)+.08*sin(T*13.)), m); }
  c = mix(c, vCol*(1.05+.25*top), vE);
  c = mix(c, PAGE, vEdge);
  o=vec4(c,1);
}`);

const flo = prog(`#version 300 es
precision highp float; uniform mat4 M; layout(location=0) in vec4 a; layout(location=1) in vec3 col; out vec3 vc; out vec3 vN;
${CUBE}
void main(){ vec3 p=P[gl_VertexID]; vN=Nn[gl_VertexID/6]; vc=col; gl_Position=M*vec4(a.xyz+(p-.5)*a.w,1); }`, `#version 300 es
precision highp float; in vec3 vc; in vec3 vN; out vec4 o; void main(){ o=vec4(vc*(vN.y>.5?1.:vN.z>.5?.82:.62),1); }`);

const uM = gl.getUniformLocation(pins, 'M'), uT = gl.getUniformLocation(pins, 'T'), fM = gl.getUniformLocation(flo, 'M');
gl.useProgram(pins);
gl.uniform1i(gl.getUniformLocation(pins, 'D'), 0); gl.uniform1i(gl.getUniformLocation(pins, 'C'), 1);
gl.uniform2i(gl.getUniformLocation(pins, 'G'), NX, NZ); gl.uniform3fv(gl.getUniformLocation(pins, 'PAGE'), PAGE);
function tex(unit, internal, format, type) { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, internal, NX, NZ); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST); return t; }
tex(0, gl.RGBA32F, gl.RGBA, gl.FLOAT); tex(1, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE);
const emptyVao = gl.createVertexArray();
const NF = 700, NT = NF + 420, fdata0 = 0, fdata = new Float32Array(NT * 7), fvao = gl.createVertexArray(), fbuf = gl.createBuffer();
gl.bindVertexArray(fvao); gl.bindBuffer(gl.ARRAY_BUFFER, fbuf); gl.bufferData(gl.ARRAY_BUFFER, fdata.byteLength, gl.DYNAMIC_DRAW);
gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 28, 0); gl.vertexAttribDivisor(0, 1);
gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 28, 16); gl.vertexAttribDivisor(1, 1);

// ---------- the griffin ----------
const GRIFF = [
  'W.................',
  'WWW...............',
  'OWWWW.............',
  '.OOWWWW...........',
  '..OOOWWWW...CCC...',
  '...OOOOWWW.CCKCC..',
  '....OOOOOW.CCCCYY.',
  '.....OOOOOOCCC..Y.',
  '......OOOORCCC....',
  'RR.....RRRRCCC....',
  'R....RRRRRRRCC....',
  'R...RRRRRRRRR.....',
  '.R..RRRRRRR.RR....',
  '..RRRRR..RR..RR...',
  '.....YY.....YY....'];
const GC = { W: [.95,.92,.88], O: [.84,.41,.28], C: [.95,.92,.88], Y: [.9,.65,.23], R: [.66,.31,.24], K: [.1,.07,.12] };
const griffin = [];
GRIFF.forEach((row, ry) => [...row].forEach((ch, rx) => { if (ch !== '.') griffin.push({ x: rx - 9, y: GRIFF.length - 1 - ry, c: GC[ch], wing: ry < 9 && rx < 11 && ch !== 'C' }); }));
let rouse = 0, flap = 0;

const DIGITS = ['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001001001001','111101111101111','111101111001111'].map(d => d.match(/.../g));
const HOOK = [];   // a long iron boat-hook on an ash shaft
for (let k = -9; k <= 5; k++) HOOK.push([k, k * .34, [.66,.42,.28]]);
[[6,2.1],[7,2.4],[8,2.7],[9,3.0],[8,3.7],[7,4.2],[6,4.1],[5,3.3]].forEach(([x, y]) => HOOK.push([x, y, [.83,.87,.93]]));

// ---------- camera ----------
const cam = { yaw: -.12, pitch: .60, dist: 300, tx: 0, ty: 8, tz: 0 };
const goal = { yaw: 0, pitch: 0, focus: null };
let yawDrag = 0, yawVel = 0, M = new Float32Array(16), eye = [0,0,0], basis, tanF, aspect, W0 = 0, H0 = 0, lift = 0;
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, phone ? 2 : 1.75);
  W0 = canvas.clientWidth; H0 = canvas.clientHeight;
  canvas.width = Math.round(W0 * dpr); canvas.height = Math.round(H0 * dpr);
  aspect = W0 / H0;
}
addEventListener('resize', resize); resize();
let frameW = 0, board = 0;
function camera() {
  const fov = 30 * Math.PI / 180; tanF = Math.tan(fov / 2);
  const wantW = aspect < 1 ? (frameW || NX * .74) : NX * .80;            // the sides fade into the page
  const fit = Math.max(wantW / (2 * tanF * aspect), (aspect < 1 ? 160 : 140) / (2 * tanF));
  const d = fit * (cam.dist / 300) * (aspect < 1 ? 1 : 1 + .2 * board);
  const cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw);
  const f = [-sy * cp, -sp, -cy * cp], r = [cy, 0, -sy];
  const u = [r[1]*f[2]-r[2]*f[1], r[2]*f[0]-r[0]*f[2], r[0]*f[1]-r[1]*f[0]];
  eye = [cam.tx - f[0]*d, cam.ty - f[1]*d, cam.tz - f[2]*d];
  // slide the picture up so the words have room underneath (a lens shift, not a tilt)
  const shiftY = aspect < 1 ? .10 : -.12 + .12 * board, shiftX = aspect < 1 ? 0 : .12;
  const near = 10, far = 1500, a = 1 / (tanF * aspect), b = 1 / tanF, c = (far + near) / (near - far), e = 2 * far * near / (near - far);
  const dot = (v) => v[0]*eye[0] + v[1]*eye[1] + v[2]*eye[2];
  const V = [ [r[0], r[1], r[2], -dot(r)], [u[0], u[1], u[2], -dot(u)], [-f[0], -f[1], -f[2], dot(f)], [0,0,0,1] ];
  const P = [ [a,0,-shiftX,0], [0,b,-shiftY,0], [0,0,c,e], [0,0,-1,0] ];
  for (let row = 0; row < 4; row++) for (let colI = 0; colI < 4; colI++) { let s = 0; for (let k = 0; k < 4; k++) s += P[row][k] * V[k][colI]; M[colI*4+row] = s; }
  basis = { f, r, u, shiftX, shiftY };
}
// the cell under a point of the screen
function pick(px, py) {
  const nx = px / W0 * 2 - 1, ny = 1 - py / H0 * 2;
  const { f, r, u, shiftX, shiftY } = basis;
  const sx = (nx - shiftX) * tanF * aspect, sy = (ny - shiftY) * tanF;
  const d = [f[0] + r[0]*sx + u[0]*sy, f[1] + r[1]*sx + u[1]*sy, f[2] + r[2]*sx + u[2]*sy];
  if (d[1] >= -.01) return null;
  let t = (50 - eye[1]) / d[1];
  for (let k = 0; k < 400; k++, t += .7) {
    const x = eye[0] + d[0]*t, y = eye[1] + d[1]*t, z = eye[2] + d[2]*t;
    const cx = Math.floor(x + hx), cz = Math.floor(z + hz);
    if (cx >= 0 && cz >= 0 && cx < NX && cz < NZ && y <= height[cz*NX+cx]) return { x: cx, z: cz };
    if (y < -4) break;
  }
  return null;
}

// ---------- the hand ----------
let ptr = null, down = null, last = null, lastMove = -9, hover = { x: 0, y: 0 };
function stir(cx, cz, rad, force) {
  const dry = rad + 3;                // the ground needs a broader palm than the water does
  for (let z = Math.max(1, cz - dry * 2); z <= Math.min(NZ - 2, cz + dry * 2); z++)
    for (let x = Math.max(1, cx - dry * 2); x <= Math.min(NX - 2, cx + dry * 2); x++) {
      const i = z * NX + x, d = Math.hypot(x - cx, z - cz);
      if (wet[i]) { if (d < rad) wa[i] = Math.max(-2.6, wa[i] - force * (.5 + .5 * Math.cos(d / rad * Math.PI))); continue; }
      const q = d / dry; if (q > 1.4) continue;
      const f = q < 1 ? .5 + .5 * Math.cos(q * Math.PI) : 0;
      // dry pins sink under the hand, and the ones round the edge stand up
      const want = q < 1 ? -Math.min(13, force * 24) * Math.sqrt(f) : Math.min(3.5, force * 6) * Math.sin((q - 1) / .4 * Math.PI);
      if (want < 0 ? want < off[i] : off[i] >= 0 && want > off[i]) { off[i] = want; vel[i] = 0; }
    }
}
const rings = [];    // taps send a shockwave across the land
function at(e) { const b = canvas.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }
canvas.addEventListener('pointerdown', e => {
  const p = at(e); down = { ...p, t: performance.now(), moved: 0, id: e.pointerId }; last = p; canvas.classList.add('drag'); yawVel = 0;
});
canvas.addEventListener('pointermove', e => {
  const p = at(e); hover = { x: p.x / W0 - .5, y: p.y / H0 - .5 };
  const dx = last ? p.x - last.x : 0, dy = last ? p.y - last.y : 0, sp = Math.hypot(dx, dy);
  if (down) { down.moved += sp; const k = dx / W0 * 1.6; yawDrag = clamp(yawDrag - k, -.75, .75); yawVel = -k; }
  if (last && sp > 0) {
    const steps = Math.min(8, Math.ceil(sp / 8));
    for (let s = 1; s <= steps; s++) {
      const c = pick(last.x + dx * s / steps, last.y + dy * s / steps);
      if (c && height[c.z*NX+c.x] > 17) rouse = Math.min(1, rouse + .12);
      if (c) stir(c.x, c.z, down ? 5 : 4, Math.min(.75, .2 + sp * .012) * (down ? 1.25 : 1));
    }
  }
  last = p; lastMove = performance.now() / 1000;
});
function release(e, cancelled) {
  if (down && !cancelled && down.moved < 9) {
    const p = at(e), c = pick(p.x, p.y);
    if (c) { stir(c.x, c.z, 6, 2.6); rings.push({ x: c.x, z: c.z, t: 0 }); }
  }
  down = null; canvas.classList.remove('drag'); if (e.pointerType !== 'mouse') last = null;
}
canvas.addEventListener('pointerup', e => release(e));
canvas.addEventListener('pointercancel', e => release(e, true));
canvas.addEventListener('pointerleave', () => { last = null; hover = { x: 0, y: 0 }; });

// ---------- moves: you say it, the world does it ----------
const lineEl = document.getElementById('line'), nameEl = document.getElementById('name'), packEl = document.getElementById('pack'), movesEl = document.getElementById('moves');
let act = null, shownWorld = 0, taken = false;
movesEl.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const W = worlds[0];
  if (b.dataset.m === 'wrack') {
    act = { kind: 'wrack', t: 0 }; rings.push({ x: W.wrack.x, z: W.wrack.z, t: 0 });
    lineEl.textContent = 'You wade into the wrack after a glint.'; packEl.textContent = '';
    setTimeout(() => { if (shownWorld) return; lineEl.textContent = 'Wedged in the wrack, half buried, is a boat-hook from the galley\'s last visit. You work it loose.'; packEl.textContent = 'Pack: a boat-hook'; taken = true; }, 1100);
  } else {
    act = { kind: 'cave', t: 0 }; rings.push({ x: W.cave.x, z: W.cave.z + 4, t: 0 });
    lineEl.textContent = 'A wide cave opens in the cliff\'s foot and swallows the swell, and somewhere inside it a stair climbs to the keep.';
  }
});

// ---------- scroll: the tide comes in, then the week turns ----------
let scrollP = 0;
function readScroll() { const tr = document.getElementById('track'); scrollP = clamp(scrollY / (tr.offsetHeight - innerHeight)); }
addEventListener('scroll', readScroll, { passive: true }); readScroll();

// ---------- frame ----------
let t0 = null, sP = 0, acc = 0, prev = 0;
function waterStep() {
  for (let z = 1; z < NZ - 1; z++) for (let x = 1, i = z * NX + 1; x < NX - 1; x++, i++) {
    let v = (wa[i-1] + wa[i+1] + wa[i-NX] + wa[i+NX]) * .5 - wb[i];
    wb[i] = v * .982;
  }
  const s = wa; wa = wb; wb = s;
}
function frame(now) {
  requestAnimationFrame(frame);
  const t = now / 1000; if (t0 === null) { t0 = t; prev = t; }
  const dt = Math.min(.05, t - prev); prev = t; const age = reduce ? 9 : t - t0;
  if (canvas.clientWidth !== W0 || canvas.clientHeight !== H0) resize();
  sP += (scrollP - sP) * Math.min(1, dt * 8);

  // the tide comes in, then the pins turn over: week, week, today, yours
  const tide = smooth(.01, .13, sP);
  let ti = 0; while (ti < TURNS.length - 1 && sP >= TURNS[ti + 1][0]) ti++;
  const m1 = smooth(TURNS[0][0], TURNS[0][1], sP);
  const A = worlds[ti], B = worlds[ti + 1], m = smooth(TURNS[ti][0], TURNS[ti][1], sP);
  const nowWorld = m > .5 ? ti + 1 : ti;
  if (nowWorld !== shownWorld) {
    shownWorld = nowWorld; nameEl.textContent = NAMES[nowWorld]; lineEl.textContent = nowWorld === 4 && taken ? YOURS_HOOK : LINES[nowWorld];
    movesEl.style.visibility = nowWorld ? 'hidden' : 'visible'; packEl.style.visibility = nowWorld ? 'hidden' : 'visible';
  }
  const level = Math.max(-9, A.level + (B.level - A.level) * m) + (ti === 0 ? tide * 3.0 * (1 - m1) : 0);

  acc += dt; let n = 0; while (acc > 1/60 && n < 3) { waterStep(); acc -= 1/60; n++; }
  if (!reduce && Math.random() < dt * 2.2) { const x = 4 + Math.random() * (NX - 8) | 0, z = hz + Math.random() * hz * .8 | 0; wa[z*NX+x] -= .5; }

  if (act) { act.t += dt; if (act.t > 6) act = null; }
  for (let k = rings.length - 1; k >= 0; k--) { rings[k].t += dt; const R = rings[k].t * 70, r = rings[k];
    for (let a = 0, na = Math.max(24, R * 5 | 0); a < na; a++) { const x = r.x + Math.cos(a / na * 6.2832) * R | 0, z = r.z + Math.sin(a / na * 6.2832) * R | 0; if (x > 0 && z > 0 && x < NX-1 && z < NZ-1) vel[z*NX+x] = Math.max(vel[z*NX+x], 2.6 * Math.exp(-r.t * 2.4)); }
    if (r.t > 1.6) rings.splice(k, 1); }

  const mdiag = Math.hypot(NX, NZ) * .62, ox = worlds[0].cave.x, oz = worlds[0].cave.z;
  for (let z = 0, i = 0; z < NZ; z++) for (let x = 0; x < NX; x++, i++) {
    let h, cr, cg, cb, e, wn;
    if (m <= 0 || m >= 1) {
      const S_ = m >= 1 ? B : A; h = S_.h[i]; cr = S_.c[i*3]; cg = S_.c[i*3+1]; cb = S_.c[i*3+2]; e = S_.e[i]; wn = S_.w[i];
    } else {                                              // the week turns: a wave runs out from the cave and every pin leaps to its new place
      const d = Math.hypot(x - ox, z - oz) / mdiag;
      let q = clamp((m * 1.45 - d * .9 - rnd(x, z) * .06) / .42);
      const s = q * q * (3 - 2 * q), S_ = q > .5 ? B : A;
      h = A.h[i] + (B.h[i] - A.h[i]) * s + Math.sin(q * Math.PI) * 9;
      const flash = Math.max(0, 1 - Math.abs(q - .5) * 6);
      cr = S_.c[i*3] + flash * 90; cg = S_.c[i*3+1] + flash * 80; cb = S_.c[i*3+2] + flash * 70; e = S_.e[i] + flash * 120; wn = q > .5 ? B.w[i] : A.w[i];
    }
    // pins on springs
    const o = off[i]; let v = vel[i];
    if (o !== 0 || v !== 0) { v += (-o * 24 - v * 2.6) * dt; let no = o + v * dt * 3.2; if (Math.abs(no) < .004 && Math.abs(v) < .004) { no = 0; v = 0; } off[i] = no; vel[i] = v; }
    // water covers whatever lies below the level
    const depth = level - h; wet[i] = depth > 0 ? 1 : 0;
    if (depth > 0) {
      const sw = Math.sin(x * .16 + z * .31 - t * 1.5) * .34 + Math.sin(x * -.23 + z * .17 - t * 1.1) * .28 + Math.sin(z * .55 - t * 2.3) * .14;
      const wave = wa[i] * 1.15;
      const surf = level + (sw + wave) * clamp(depth * .8 + .2);
      const sl = (x > 0 && x < NX-1) ? (wa[i-1] - wa[i+1]) + (z > 0 && z < NZ-1 ? (wa[i+NX] - wa[i-NX]) * .6 : 0) : 0;
      const k = clamp(.28 + sw * .7 + sl * .75 + wave * .2);
      const dcol = B.level < -5 ? A.deep : mix(A.deep, B.deep, m), lcol = B.level < -5 ? A.lit : mix(A.lit, B.lit, m);
      let rr = dcol[0] + (lcol[0] - dcol[0]) * k, gg = dcol[1] + (lcol[1] - dcol[1]) * k, bb = dcol[2] + (lcol[2] - dcol[2]) * k;
      let glow = 0;
      // foam where it is shallow or breaking, and the moon's broken path
      const foam = clamp((1.3 - depth) * .8) * (.5 + .5 * Math.sin(t * 2 + x * .5 + z * .9)) + clamp((Math.abs(wave) - 1.1) * .55);
      if (foam > 0) { const f = A.foam, a_ = clamp(foam) * .8; rr += (f[0]-rr)*a_; gg += (f[1]-gg)*a_; bb += (f[2]-bb)*a_; }
      const path = 1 - Math.abs((x - hx) - (hz - z) * .55 - NX * .2) / (NX * .16);
      if (path > 0) { const sp_ = Math.sin(x * 2.1 + t * 2.2 + rnd(x, z) * 9) * Math.sin(z * 1.3 - t * 1.7) + sl * 1.4; if (sp_ > 1.02 - path * .42) { rr = 232; gg = 170; bb = 84; glow = 170; } }
      const tint = clamp(depth * 1.1);
      cr += (rr - cr) * tint; cg += (gg - cg) * tint; cb += (bb - cb) * tint; e = glow * tint + e * (1 - tint);
      h = surf;
    }
    h += off[i];
    const b = clamp((age - born[i]) / .7);
    if (b < 1) { const ease = 1 - Math.pow(1 - b, 3); h = -3 + (h + 3) * (ease + Math.sin(b * Math.PI) * .22); const dim = .25 + .75 * ease; cr *= dim; cg *= dim; cb *= dim; e *= ease; }
    height[i] = h; const j = i * 4;
    cdata[j] = cr; cdata[j+1] = cg; cdata[j+2] = cb; cdata[j+3] = e > 255 ? 255 : e; win[i] = b < 1 ? 0 : wn;
  }

  const base0 = worlds[0];
  if (down && last) { const c = pick(last.x, last.y); if (c && !wet[c.z*NX+c.x]) stir(c.x, c.z, 5, .5); }
  if (nowWorld === 0 && m1 <= 0) {
    // the iron glints until you take it
    const gk = Math.floor((t * 9) % 26);
    if (!act || act.kind !== 'wrack') base0.glint.forEach((i, k) => { if (Math.abs(k - gk) < 2) { cdata[i*4] = 255; cdata[i*4+1] = 250; cdata[i*4+2] = 235; cdata[i*4+3] = 255; height[i] += .5; } });
    if (tide > 0.01) galley(t, tide);
    if (act && act.kind === 'cave') { const p = smooth(0, .8, act.t) * (1 - smooth(5, 6, act.t)); for (let z = base0.cave.z; z < base0.cave.z + 26 && z < NZ; z++) for (let x = base0.cave.x - 8; x <= base0.cave.x + 8; x++) { const i = z*NX+x, q = clamp(1 - Math.hypot((x - base0.cave.x) / 7, (z - base0.cave.z - 2) / 16)); const k = q * p * (.6 + .4 * Math.sin(z * .7 + t * 6)); cdata[i*4] += (76 - cdata[i*4]) * k; cdata[i*4+1] += (195 - cdata[i*4+1]) * k; cdata[i*4+2] += (138 - cdata[i*4+2]) * k; cdata[i*4+3] = Math.max(cdata[i*4+3], k * 230); } }
  }

  // one sweep from the moon's side gives every pin its shadow and its crowding
  for (let z = 0; z < NZ; z++) for (let x = NX - 1; x >= 0; x--) {
    const i = z * NX + x;
    let s = -9;
    if (z > 0 && x < NX - 1) { const k = i - NX + 1; s = Math.max(height[k], data[k*4+1]) - 1.05; }
    const l = x > 0 ? height[i-1] : height[i], r = x < NX-1 ? height[i+1] : height[i], u = z > 0 ? height[i-NX] : height[i], d = z < NZ-1 ? height[i+NX] : height[i];
    const j = i * 4; data[j] = height[i]; data[j+1] = s; data[j+2] = (l + r + u + d) * .25; data[j+3] = win[i];
  }

  // floaters: rings, then snow, then sun, each sliding into the next
  const tmpA = [0,0,0,0,0,0,0], tmpB = [0,0,0,0,0,0,0];
  for (let k = 0; k < NF; k++) {
    A.floaters(t, k, NF, tmpA);
    if (m > 0) { B.floaters(t, k, NF, tmpB); const q = smooth(0, 1, clamp(m * 1.6 - rnd(k, 9) * .6)); for (let j = 0; j < 7; j++) tmpA[j] += (tmpB[j] - tmpA[j]) * q; tmpA[1] += Math.sin(q * Math.PI) * 14; }
    tmpA[3] *= clamp((age - 1.2 - rnd(k, 5)) * 1.5);
    fdata.set(tmpA, k * 7);
  }
  // the griffin lifts its wings when you come near, or call on it
  rouse *= Math.pow(.35, dt); flap += dt * (1.6 + rouse * 9);
  const P0 = worlds[0].perch, gs = S * 1.02, gone = 1 - smooth(0, .25, m1);
  const come = clamp((age - 1.5) * 1.2);
  for (let k = 0; k < 170; k++) {
    const g = griffin[k], j = (NF + k) * 7;
    if (!g) { fdata[j+3] = 0; continue; }
    const beat = g.wing ? Math.sin(flap - Math.abs(g.x) * .12) * (.35 + rouse * 2.6) * Math.max(0, (3 - g.x) / 8) : 0;
    fdata[j] = P0.x + g.x * gs; fdata[j+1] = P0.y + (g.y + beat * g.y * .2) * gs + beat + (1 - come) * 20 + rouse * 2.5; fdata[j+2] = P0.z + (g.wing ? -beat * .7 : 0);
    fdata[j+3] = gs * gone * come; fdata[j+4] = g.c[0]; fdata[j+5] = g.c[1]; fdata[j+6] = g.c[2];
  }

  // what you asked for, answered in the same pins: the roll, then the thing itself
  {
    const on = act && act.kind === 'wrack' && nowWorld === 0;
    const w0 = worlds[0].wrack, bx = w0.x - hx, bz = w0.z - hz;
    let k = NF + 170;
    const cube = (x, y, z, size, c) => { if (k >= NT) return; fdata.set([x, y, z, size, c[0], c[1], c[2]], k * 7); k++; };
    if (on) {
      const a = act.t;
      const rolling = a < .9, n = rolling ? 1 + Math.floor(Math.abs(Math.sin(Math.floor(a * 18) * 91.7)) * 20) % 20 : 17;
      const text = String(n), gone = 1 - smooth(4.6, 5.4, a), rise = smooth(0, .35, a);
      const colr = rolling ? [.93,.91,.87] : [.30,.76,.54];
      [...text].forEach((d, di) => DIGITS[+d].forEach((row, ry) => [...row].forEach((ch, rx) => {
        if (ch === '1') cube(bx + (di * 4 + rx - (text.length * 4 - 1) / 2) * 1.5, 12 + (4 - ry) * 1.5 + rise * 8 + (rolling ? Math.sin(a * 30 + rx + ry) * .4 : 0), bz - 3, 1.36 * rise * gone, colr);
      })));
      const lift = smooth(.95, 1.9, a), turn = a * 1.5;
      if (lift > 0) HOOK.forEach(([hx_, hy_, c]) => cube(bx + Math.cos(turn) * hx_ * 1.15, 4 + lift * 9 + hy_ * 1.15 * .9 + Math.sin(a * 2) * .5, bz + 9 + Math.sin(turn) * hx_ * 1.15, 1.08 * gone * clamp(lift * 3), c));
    }
    if (taken && sP > TURNS[3][0]) {        // the hook you took a minute ago, kept with the rest
      const q = smooth(TURNS[3][0] + .06, TURNS[3][1] + .04, sP);
      HOOK.forEach(([hx_, hy_, c]) => cube((phone ? 0 : 14) + hx_ * 2.4, 16 + hy_ * 1.2 + (1 - q) * 40 + Math.sin(t * 1.6) * .8, 22 - hy_ * 1.4, 2.1 * q, c));
    }
    for (; k < NT; k++) fdata[k * 7 + 3] = 0;
  }

  // camera: leans with your hand, keeps your turn, goes to what you asked about
  if (!down) { yawDrag += yawVel; yawVel *= .92; yawDrag *= Math.pow(.55, dt); }
  let focus = { x: 0, y: 8, z: 0, d: 300, p: (A.pitch || .60) + ((B.pitch || .60) - (A.pitch || .60)) * m - tide * .05 * (1 - m1) };
  if (act && act.t < 4.8 && nowWorld === 0) { const c = act.kind === 'wrack' ? base0.wrack : base0.cave; focus = { x: (c.x - hx) * .7, y: 6, z: (c.z - hz) * .7, d: 176, p: .50 }; }
  const k = 1 - Math.pow(.04, dt);
  cam.tx += (focus.x - cam.tx) * k; cam.tz += (focus.z - cam.tz) * k; cam.ty += (focus.y - cam.ty) * k; cam.dist += (focus.d - cam.dist) * k;
  const wantYaw = (nowWorld > 2 ? 0 : -.10) + yawDrag * (nowWorld > 2 ? .4 : 1) + hover.x * (nowWorld > 2 ? .14 : .26) + (reduce ? 0 : Math.sin(t * .17) * .025);
  const wantPitch = focus.p + hover.y * .07 + (1 - smooth(0, 2.2, age)) * .25;
  cam.yaw += (wantYaw - cam.yaw) * Math.min(1, dt * 5); cam.pitch += (wantPitch - cam.pitch) * Math.min(1, dt * 4);
  frameW = (A.wide || NX * .74) + ((B.wide || NX * .74) - (A.wide || NX * .74)) * m;
  board = (ti + 1 >= 3 ? m : 0) + (ti >= 3 ? 1 - m : 0);
  camera();

  // draw
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.clearColor(...PAGE, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
  gl.disable(gl.CULL_FACE);
  gl.useProgram(pins);
  gl.activeTexture(gl.TEXTURE0); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NX, NZ, gl.RGBA, gl.FLOAT, data);
  gl.activeTexture(gl.TEXTURE1); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, NX, NZ, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(cdata.buffer));
  gl.uniformMatrix4fv(uM, false, M); gl.uniform1f(uT, t);
  gl.bindVertexArray(emptyVao); gl.drawArraysInstanced(gl.TRIANGLES, 0, 30, N);
  gl.useProgram(flo); gl.uniformMatrix4fv(fM, false, M);
  gl.bindVertexArray(fvao); gl.bindBuffer(gl.ARRAY_BUFFER, fbuf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, fdata);
  gl.drawArraysInstanced(gl.TRIANGLES, 0, 30, NT);
  window.__frames = (window.__frames || 0) + 1;
}

// the galley the brief's tide brings in: hull, mast, a striped sail
function galley(t, tide) {
  const gx = Math.round(NX * (1.04 - tide * .30)), gz = Math.round(hz * 1.60);
  const bob = Math.sin(t * 1.3) * .8;
  const set = (x, z, h, c, win_ = 0) => { if (x < 0 || x >= NX || z < 0 || z >= NZ) return; const i = z*NX+x; height[i] = h; cdata[i*4] = c[0]; cdata[i*4+1] = c[1]; cdata[i*4+2] = c[2]; cdata[i*4+3] = win_; };
  const L = Math.round(14 * S);
  for (let dx = -L; dx <= L; dx++) for (let dz = -4; dz <= 4; dz++) {
    const q = (dx / L) ** 2 + (dz / 4) ** 2; if (q > 1) continue;
    set(gx + dx, gz + dz, 6 + bob + Math.abs(dx / L) ** 3 * 4 + (q > .55 ? 1 : 0), q > .55 ? hex('#a8624a') : hex('#3a2436'));
  }
  for (let dx = -Math.round(9*S); dx <= Math.round(9*S); dx++) {
    const belly = Math.round((1 - (dx / (9*S)) ** 2) * 2);
    const stripe = ((dx + 40) / 4 | 0) % 2;
    set(gx + dx, gz - belly, 24 - Math.abs(dx) * .55 + bob, stripe ? hex('#d66847') : hex('#f2ebe0'), 40);
  }
  set(gx, gz - 1, 29 + bob, hex('#e5a63b'), 200);
}

requestAnimationFrame(frame);
window.__world = { worlds, get scroll() { return sP; } };
})();
