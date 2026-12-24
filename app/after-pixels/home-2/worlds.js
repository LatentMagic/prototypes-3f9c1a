// The worlds, all made of the same square pins. Each is a height, a colour and a material per cell.
window.APWorlds = (portrait) => {
const NX = portrait ? 112 : 200, NZ = portrait ? 148 : 140, N = NX * NZ, hx = NX / 2, hz = NZ / 2;
const S = portrait ? .86 : 1.22;
// materials: how a pin answers a hand
const M = { ground: 0, shingle: 1, scrub: 2, stone: 3, wood: 4, snow: 5, sand: 6, tile: 7, weed: 8 };
const rnd = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, z) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi;
  const u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = rnd(xi, zi), b = rnd(xi + 1, zi), c = rnd(xi, zi + 1), d = rnd(xi + 1, zi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const fbm = (x, z) => noise(x, z) * .6 + noise(x * 2.3 + 9, z * 2.3 + 4) * .28 + noise(x * 5.1 + 2, z * 5.1 + 8) * .12;
const hex = s => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

function blank(level, deep, lit, foam) {
  return { h: new Float32Array(N), c: new Float32Array(N * 3), e: new Float32Array(N), w: new Float32Array(N), m: new Uint8Array(N),
    level, deep: hex(deep), lit: hex(lit), foam: hex(foam), floaters: () => 0 };
}
function put(W, i, h, col, e = 0, win = 0, m = 0) { W.h[i] = h; W.c[i*3] = col[0]; W.c[i*3+1] = col[1]; W.c[i*3+2] = col[2]; W.e[i] = e; W.w[i] = win; W.m[i] = m; }
const cell = (x, z) => ({ u: (x - hx + .5) / hx, v: (z - hz + .5) / hz });
function box(cx, cz, wx, wz, fn) {
  for (let z = Math.round(cz - wz/2); z < cz + wz/2; z++) for (let x = Math.round(cx - wx/2); x < cx + wx/2; x++)
    if (x >= 0 && z >= 0 && x < NX && z < NZ) fn(x, z, z * NX + x, x - Math.round(cx - wx/2), z - Math.round(cz - wz/2));
}
const s = v => Math.round(v * S);
// a small soft star field, shared by the night worlds
function stars(push, t, still) {
  for (let k = 0; k < 90; k++) push((rnd(k, 1) - .5) * NX * 1.2, 26 + rnd(k, 2) * 54, -hz - 14 - rnd(k, 3) * 30,
    .28 + rnd(k, 4) * .34 * (still ? 1 : .7 + .3 * Math.sin(t * (.6 + rnd(k, 5)) + k)), .62, .60, .66);
}

// ---------- things that wake under a hand ----------
// `up` eases to 1 while a hand is on a thing, and for `keep` seconds after; with reduced motion it cuts, and stays.
const thing = (keep, over, said) => ({ up: 0, left: 0, keep, over, said });
function waker(things) {
  return (dt, hand, still) => {
    let busy = false, news = '';
    for (const th of things) {
      if (hand && th.over(hand.x, hand.z)) { if (th.left <= 0) news = th.said; th.left = still ? Infinity : th.keep; }
      const to = th.left > 0 ? 1 : 0; th.left -= dt;
      th.up = still || Math.abs(to - th.up) < .004 ? to : th.up + (to - th.up) * Math.min(1, dt * (to ? 6 : 2.5));
      if (th.up !== to || (th.left > 0 && th.left < 1e6)) busy = true;
    }
    return { busy, news };
  };
}
const inBox = (x0, z0, w, d) => (x, z) => x >= x0 && x < x0 + w && z >= z0 && z < z0 + d;
function tint(cdata, i, col, a, e) { const j = i * 4; for (let k = 0; k < 3; k++) cdata[j+k] += (col[k] - cdata[j+k]) * a; if (e !== undefined) cdata[j+3] += (e - cdata[j+3]) * a; }

// ---------- Griffin's Roost ----------
function roost() {
  const W = blank(1.6, '#17153a', '#45396f', '#e9e0d8');
  const K = { x: hx - (portrait ? -2 : 16), z: hz * .46 };
  for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) {
    const i = z * NX + x, { u, v } = cell(x, z), n = fbm(x * .09, z * .09), r = rnd(x, z);
    const shore = .16 + .09 * Math.sin(u * 3.1 + 1) + (n - .5) * .16;
    const foot = -.14 + (fbm(x * .06 + 3, 7) - .5) * .22 + .42 * smooth(-.45, -.95, u) + .18 * smooth(.6, .95, u);
    if (v > shore) put(W, i, -1 + r * .5, hex('#14122a'));
    else if (v > foot) {
      const wet = smooth(shore - .12, shore, v);
      put(W, i, 2 + r * 1.1 + (1 - wet) * 1.4 + (rnd(x >> 2, z >> 2) > .86 ? 1.6 : 0),
        mix(mix(hex('#47394a'), hex('#66546a'), r), hex('#262140'), wet), 0, 0, M.shingle);
    } else {
      const d = foot - v, step = Math.floor(fbm(x * .11, z * .05) * 5);
      let h = 7 + 10 * smooth(0, .09, d) + step * 1.5 + r * .7 + 3 * smooth(.2, .6, d);
      const top = d > .07;
      let col = top ? mix(hex('#3f2034'), hex('#693448'), smooth(.3, .7, fbm(x*.14, z*.14)) * .8 + r * .2) : mix(hex('#351a2b'), hex('#4f2739'), r);
      let m = M.ground;
      if (top && fbm(x * .2 + 40, z * .2) > .6) { h += r * 2.2; col = mix(hex('#152f27'), hex('#2b5444'), r); m = M.scrub; }
      if (top && Math.abs(u + .06 - Math.sin(v * 9) * .05) < .022) { h -= .8; col = mix(hex('#7c5964'), hex('#946c74'), r); m = M.shingle; }
      put(W, i, h, col, 0, 0, m);
    }
  }
  const stone = (x, z) => mix(hex('#7f6d95'), hex('#a593b8'), rnd(x >> 1, z * 3));
  const court = 21;
  box(K.x - s(8), K.z - s(2), s(50), s(30), (x, z, i) => put(W, i, court - 2 + rnd(x,z)*.5, mix(hex('#47253c'), hex('#55304a'), rnd(x,z)), 0, 0, M.stone));
  const wall = (cx, cz, wx, wz, h) => box(cx, cz, wx, wz, (x, z, i) => {
    const broke = Math.max(0, fbm(x * .23, z * .23) - .45) * 26;
    put(W, i, court + h + (((x + z) >> 1) % 2 ? 1.8 : 0) - broke, stone(x, z), 0, 0, M.stone);
  });
  wall(K.x - s(10), K.z + s(10), s(34), s(3), 6);
  wall(K.x - s(10), K.z - s(14), s(34), s(3), 8);
  wall(K.x - s(27), K.z - s(2), s(3), s(26), 6);
  const tower = (cx, cz, w, h, win) => box(cx, cz, w, w, (x, z, i, a, b) => {
    const edge = a === 0 || b === 0 || a === w - 1 || b === w - 1;
    const isWin = b === w - 1 && win && Math.abs(a - (w - 1) / 2) < 1.2;
    put(W, i, court + h + (edge && ((a + b) >> 1) % 2 === 0 ? 2.4 : 0) - (edge ? 0 : 1), stone(x, z), 0, isWin ? court + h - 5 : 0, M.stone);
  });
  tower(K.x - s(25), K.z - s(13), s(12), 17, true);
  tower(K.x + s(8), K.z + s(2), s(10), 22, true);
  tower(K.x - s(8), K.z - s(13), s(8), 11, false);
  box(K.x - s(10), K.z + s(10), s(5), s(3), (x, z, i) => put(W, i, court - 1, hex('#1d1430'), 0, 0, M.stone));
  box(K.x - s(10), K.z + s(9), s(3), s(1), (x, z, i) => put(W, i, court + 2.5, hex('#e5a63b'), 210, 0, M.stone));
  // the sea cave: a black mouth at the cliff's foot
  W.cave = { x: hx + s(portrait ? 20 : 12), z: 0 };
  const cx = Math.round(W.cave.x);
  for (let z = Math.round(hz * .62); z < hz * 1.1; z++) {
    const half = Math.round((4 + (z / hz - .6) * 7) * S);
    for (let x = cx - half; x <= cx + half; x++) {
      const i = z * NX + x, edge = Math.abs(x - cx) / half;
      if (edge * edge + rnd(x, z) * .25 < 1.02 && W.h[i] > 5) { put(W, i, -.6 + rnd(x,z), hex('#0c0a16')); if (!W.cave.z) W.cave.z = z; }
    }
  }
  box(cx, W.cave.z + 1, s(4), 2, (x, z, i) => put(W, i, 2.2, hex('#4cc38a'), 90));
  [[.34,.34],[.43,.38],[.52,.34],[.40,.47],[.50,.48]].forEach(([u, v]) => {
    const x = Math.round(hx + u * hx), z = Math.round(hz + v * hz);
    box(x, z, 2, 2, (a, b, i) => put(W, i, 7.5 + rnd(x, z) * 2, mix(hex('#7c5042'), hex('#9a6450'), rnd(a,b)), 0, 0, M.wood));
  });
  W.wrack = { x: Math.round(hx - .34 * hx), z: Math.round(hz + .07 * hz) };
  box(W.wrack.x, W.wrack.z, s(20), s(9), (x, z, i) => {
    const d = Math.hypot((x - W.wrack.x) / (10*S), (z - W.wrack.z) / (4.5*S));
    if (d + rnd(x, z) * .7 < 1.2) put(W, i, W.h[i] + 1 + rnd(x*3, z) * 2.4, mix(hex('#163c33'), hex('#2e7a78'), rnd(x, z*7)), 0, 0, M.weed);
  });
  W.glint = [];
  for (let k = -5; k <= 5; k++) { const x = W.wrack.x + k, z = W.wrack.z + Math.round(k * .35), i = z * NX + x; put(W, i, W.h[i] + 1.2, hex('#aeb7c4'), 30, 0, M.weed); W.glint.push(i); }
  const kx = K.x - hx + 2 * S, kz = K.z - hz;
  W.moon = { x: kx + 8 * S, y: 40, z: kz - 24 };
  W.perch = { x: K.x - hx + Math.round(8 * S), y: court + 22 + 1.6, z: K.z - hz + Math.round(2 * S) };
  W.floaters = (push, t, still, spin) => {
    for (let row = 0; row < 19; row++) for (let c = 0; c < 20; c++) {       // the amber moon, as on the cover
      const x = (c - 9.5) * 2.05 * S, y = row * 2.05 * S, q = Math.hypot(x, y) / (19.5 * S);
      if (q >= 1) continue;
      const sh = .93 + (still ? 0 : .07 * Math.sin(t * .7 - row * .5));
      push(W.moon.x + x, 22 + y, W.moon.z, 1.74 * S * (q > .9 ? .6 : 1), .86 * sh, (.54 + row * .008) * sh, .20 * sh);
    }
    for (let j = 0; j < 210; j++) {                                        // the pale rings of light
      const ring = j % 3, a = Math.floor(j / 3) / 70 * Math.PI * 2 + spin * (ring === 1 ? -1.4 : 1 + ring * .2);
      if (j % 30 >= 23) continue;
      const R = (21 + ring * 5.5) * S, tip = Math.sin(t * .11 + ring * 2) * .22;
      push(W.moon.x + Math.cos(a) * R, 34 + Math.sin(a) * R * .86, kz - 20 + Math.cos(a) * R * tip, .42, .52, .48, .62);
    }
    stars(push, t, still);
  };
  return W;
}

// ---------- inside the sea cave: the swell, the rock, and a stair that climbs to the keep ----------
function cave() {
  const W = blank(2, '#08121c', '#1f6257', '#bfe8d8');
  const top = { x: hx + 6 * S, z: hz * .46 };
  for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) {
    const i = z * NX + x, { u, v } = cell(x, z), r = rnd(x, z), n = fbm(x * .11, z * .11);
    const channel = Math.abs(u + .16 * Math.sin(v * 3.4) - .04) - (.16 + .3 * smooth(-.1, .9, v)) + (n - .5) * .16;
    if (channel < 0 && v > -.12) { put(W, i, -1.4 + r * .4, hex('#0a1418')); continue; }
    const wall = smooth(0, .5, channel) * 13 + smooth(-.1, -.8, v) * 20 + smooth(.55, 1, Math.abs(u)) * 14;
    const h = 2.6 + wall * (.55 + fbm(x * .16, z * .16) * .9) + r * 1.2 - smooth(.5, .95, v) * wall * .6;
    let col = mix(mix(hex('#241a31'), hex('#55405e'), smooth(.25, .75, n)), hex('#7a5670'), smooth(16, 32, h) + r * .1), m = M.stone;
    if (channel < .07 && v > -.12) { col = mix(hex('#17352f'), hex('#2d6a58'), r); m = M.weed; }
    put(W, i, h, col, 0, 0, m);
  }
  // the stair, rising from the water's end to a lit door
  const n = 16;
  for (let k = 0; k < n; k++) {
    const q = k / (n - 1), x = hx + (-18 + 24 * q + Math.sin(q * 5) * 7) * S, z = hz * (1.04 - .62 * q);
    box(x, z, Math.round(13 * S), Math.round(6 * S), (a, b, i) => put(W, i, 3.5 + k * 1.55, mix(hex('#8d7a78'), hex('#d8c4a4'), q), q * 60, 0, M.stone));
    if (k % 3 === 1) box(x - 8 * S, z, 2, 2, (a, b, i) => put(W, i, 8 + k * 1.55, hex('#ffc25c'), 230, 0, M.stone));
  }
  box(top.x, top.z - 6 * S, Math.round(18 * S), 4, (x, z, i, a) => put(W, i, a < 3 || a > 18 * S - 4 ? 44 : 38, hex('#8c7896'), 0, 0, M.stone));
  box(top.x, top.z - 4 * S, Math.round(10 * S), Math.round(4 * S), (x, z, i) => put(W, i, 29 + rnd(x, z), hex('#ffb445'), 235, 0, M.stone));
  W.floaters = (push, t, still) => {
    for (let k = 0; k < 90; k++) {                       // glow worms under the roof
      const a = rnd(k, 21), b = rnd(k, 22), tw = still ? 1 : .6 + .4 * Math.sin(t * (.5 + rnd(k, 23)) + k);
      push((a - .5) * NX * .8, 24 + rnd(k, 24) * 26, -hz * .75 + b * hz * .5, .7 * tw, .38, .86, .66);
    }
  };
  return W;
}

// ---------- week two: Cold Sleep, a colony ship losing power ----------
function sleep() {
  const W = blank(-9, '#000000', '#000000', '#000000');
  const L2 = portrait ? hz * .8 : hx * .66, B = portrait ? hx * .56 : hz * .38;
  W.pod = { x: 0, z: 0 };
  const at = (p, q) => portrait ? [hx + q, hz - p] : [hx + p, hz + q];
  for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) {
    const i = z * NX + x, p = (portrait ? hz - z : x - hx) / L2, q = portrait ? x - hx : z - hz, r = rnd(x, z);
    const half = B * (p > .45 ? Math.max(0, 1 - ((p - .45) / .55) ** 2) : p < -.8 ? .7 : 1);
    if (Math.abs(p) > 1 || Math.abs(q) > half) { put(W, i, r * .6 - 2, hex('#1d1b1d')); continue; }
    const edge = half - Math.abs(q), seam = ((x % 9) === 0 || (z % 9) === 0);
    let col = mix(hex('#2a3048'), hex('#39425e'), r * .5 + (seam ? -.4 : .2)), h = 6, e = 0, w = 0, m = M.tile;
    if (edge < 4) { h = 12 + (edge < 2 ? 0 : 2); col = mix(hex('#66728f'), hex('#a9b8d0'), smooth(.3, .8, fbm(x * .12, z * .12))); m = M.snow; if (((x + z) % 11) < 2) w = 10; }
    else if (Math.abs(q) < 1.5) { h = 5; const lamp = (Math.round(p * L2) % 8 + 8) % 8 < 2; col = lamp ? hex('#d9503f') : hex('#1b1f30'); e = lamp ? 150 : 0; }
    if (p < -.86 && edge >= 2) { h = 14; col = hex('#4a5272'); m = M.stone; }
    put(W, i, h, col, e, w, m);
  }
  const pl = L2 * .15, pw = B * .3, pods = [], lamps = [];
  [-1, 1].forEach(side => [-.56, -.3, -.04, .22].forEach((p, k) => {
    const [cx, cz] = at(p * L2, side * B * .48), open = side === 1 && k === 2;
    const wx = portrait ? pw : pl, wz = portrait ? pl : pw, pod = thing(8, inBox(cx - wx/2 - 2, cz - wz/2 - 2, wx + 4, wz + 4), 'A pod opens, and someone sits up in the frost.');
    Object.assign(pod, { x: cx - hx, z: cz - hz, wx, wz, side, open, cells: [] }); pods.push(pod);
    box(cx, cz, portrait ? pw : pl, portrait ? pl : pw, (x, z, i, a, b) => {
      const u = (x + .5 - cx) / ((portrait ? pw : pl) / 2), v = (z + .5 - cz) / ((portrait ? pl : pw) / 2), d = u * u * u * u + v * v * v * v;
      if (d > 1.2) return;
      if (d > .45) put(W, i, 10, hex('#8d9ab8'), 0, 0, M.stone);
      else pod.cells.push(i), put(W, i, open ? 6.5 : 11 - d * 3, open ? hex('#fff1cf') : mix(hex('#2f8f9a'), hex('#7fd6d0'), 1 - d * 2), open ? 240 : 120, 0, M.stone);
    });
    if (open) W.pod = { x: cx - hx, z: cz - hz };
  }));
  for (let i = 0; i < N; i++) if (W.c[i*3] === 0xd9 && W.c[i*3+1] === 0x50) lamps.push(i);
  const [dx, dz] = at(L2 * .6, 0);
  // the drive and the bridge: touch either and the ship surges
  const [sx, sz] = at(-L2 * .93, 0), drive = thing(2.4, (x, z) => Math.hypot(x - sx, z - sz) < B * .55 || Math.hypot(x - dx, z - dz) < B * .42, 'The drive catches, and the ship surges.');
  const wake = waker([...pods, drive]);
  let power = 0;
  W.tags = [['Touch a pod', pods[1].x, 22, pods[1].z]];
  W.step = (dt, hand, still) => { const r = wake(dt, hand, still); power = pods.reduce((n, p) => n + (p.open ? 0 : p.up), 0) / 7; if (power > 0) W.tags = []; return r; };
  W.paint = (height, cdata) => {
    for (const p of pods) if (!p.open && p.up > 0) for (const i of p.cells) { height[i] += (6.5 - height[i]) * p.up; tint(cdata, i, [255, 241, 207], p.up, 240); }
    // power comes back up the spine, lamp by lamp, from the drive to the bridge
    const lit = Math.max(Math.min(1, power * 2.2), drive.up);
    for (const i of lamps) { const x = i % NX, z = i / NX | 0, p = (portrait ? hz - z : x - hx) / L2; const a = clamp((lit * 2.3 - 1.15 - p) * 3); if (a > 0) { tint(cdata, i, [120, 232, 176], a, 245); height[i] += a * 2.2; } }
  };
  box(dx, dz, B * .8, B * .8, (x, z, i) => { const d = Math.hypot(x + .5 - dx, z + .5 - dz) / (B * .4); if (d < 1) put(W, i, 12 + Math.sqrt(1 - d * d) * 12, d < .35 ? hex('#e8a94a') : hex('#54618a'), d < .35 ? 200 : 0, 0, M.stone); });
  // a lid on a hinge, and whoever was under it sitting up
  const crew = (push, p, a, t) => {
    const long = portrait ? p.wz : p.wx, short = portrait ? p.wx : p.wz, ang = a * 1.75;
    const put_ = (along, across, y, size, r, g, b) => push(p.x + (portrait ? across : along), y, p.z + (portrait ? along : across), size, r, g, b);
    const hinge = (portrait ? p.side : -1) * short * .42;
    if (!p.open) for (let c = 0; c < 4; c++) for (let l = 0; l < 4; l++) {
      const reach = (c + .5) / 4 * short * .84, q = 1 - c / 5;
      put_((l - 1.5) * long * .2, hinge - Math.sign(hinge) * reach * Math.cos(ang), 11.4 + reach * Math.sin(ang), 2.1 * clamp(a * 6), .30 + q * .2, .62 + q * .22, .66 + q * .18);
    }
    const sit = clamp(a * 1.5 - .35) * 1.4;
    if (a > .1) {
      const hip = long * .04, s = clamp((a - .1) * 4) * (portrait ? 1.15 : 1);
      for (let k = 0; k < 4; k++) put_(hip + 1.4 + k * 1.5, 0, 8.4, 2 * s, .36, .40, .66);          // legs
      for (let k = 0; k < 4; k++) for (const o of [-1, 1]) put_(hip - Math.cos(sit) * k * 1.9, o, 8.6 + Math.sin(sit) * k * 1.9, 2.3 * s, .86, .42, .30);
      for (let k = 0; k < 2; k++) for (const o of [-1, 1]) put_(hip - Math.cos(sit) * (8.4 + k * 1.9), o, 8.8 + Math.sin(sit) * (8.4 + k * 1.9), 2.3 * s, k ? .34 : .96, k ? .20 : .78, k ? .16 : .62);
      if (p.open) return;
      for (let k = 0; k < 12; k++) { const q = (k / 12 + t * .25) % 1; put_((rnd(k, 41) - .5) * 10 * q, (rnd(k, 42) - .5) * 9 * q, 12 + q * 16, .9 * (1 - q) * a, .84, .92, .97); }
    }
  };
  W.floaters = (push, t, still) => {
    for (const p of pods) if (p.open || p.up > 0) crew(push, p, p.open ? Math.max(.82, p.up) : p.up, still ? 0 : t);
    for (let k = 0; k < 70; k++) {                       // breath of frost from the pod that opened
      const q = (rnd(k, 31) + (still ? 0 : t * .12)) % 1;
      push(W.pod.x + (rnd(k, 32) - .5) * 18 * q, 9 + q * 20, W.pod.z + (rnd(k, 33) - .5) * 14 * q, .9 * (1 - q), .84, .92, .97);
    }
    for (const o of [-.5, 0, .5]) {                      // the engines, burning low
      const [ex, ez] = at(-L2 * 1.04, o * B);
      const hot = power * .8 + drive.up, len = 14 + hot * 2;
      for (let k = 0; k < 14 + Math.round(hot * 14); k++) { const n_ = 14 + Math.round(hot * 14), q = (k / n_ + (still ? 0 : t * .7)) % 1; push(ex - hx - (portrait ? 0 : q * len), 9, ez - hz + (portrait ? q * len : 0), (2.2 + hot * 1.8) * (1 - q), .42 + drive.up * .5 * (1 - q), .66 + drive.up * .25, .98); }
    }
    stars(push, t, still);
  };
  return W;
}

// ---------- the mark: three squares and a circle, raised out of the bed ----------
function flat(base = '#2a2624') {
  const W = blank(-9, '#000000', '#000000', '#000000');
  for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) put(W, z*NX+x, rnd(x, z) * .7, hex(base));
  return W;
}
function mark() {
  const W = flat('#24211f'), u = portrait ? 16 : 20, g = u / 2, ox = hx - u - g / 2, oz = hz - u - g / 2;
  const sq = (x0, z0, col) => box(x0 + u/2, z0 + u/2, u, u, (x, z, i) => put(W, i, 9 + rnd(x, z) * .5, hex(col), 40, 0, M.tile));
  sq(ox, oz, '#4cc38a'); sq(ox, oz + u + g, '#4cc38a'); sq(ox + u + g, oz + u + g, '#4cc38a');
  const cx = ox + u + g + u * .62, cz = oz + u * .38;
  box(cx, cz, u + 2, u + 2, (x, z, i) => { if (Math.hypot(x + .5 - cx, z + .5 - cz) < u / 2) put(W, i, 12 + rnd(x, z) * .5, hex('#d66847'), 40, 0, M.tile); });
  W.centre = { x: hx, z: hz };
  // each of the four shapes stands up under your hand
  const shapes = [[ox, oz, 'green'], [ox, oz + u + g, 'green'], [ox + u + g, oz + u + g, 'green'], [cx - u/2, cz - u/2, 'orange', true]].map(([x0, z0, name, round]) => {
    const has = round ? (x, z) => Math.hypot(x + .5 - cx, z + .5 - cz) < u / 2 : inBox(x0, z0, u, u);
    const th = thing(3, has, `The ${name} ${round ? 'circle' : 'square'} stands up.`); th.cells = [];
    for (let i = 0; i < N; i++) { const x = i % NX, z = i / NX | 0; if (W.h[i] > 5 && has(x, z)) th.cells.push([i, Math.hypot(x + .5 - x0 - u/2, z + .5 - z0 - u/2) / u]); }
    return th;
  });
  W.step = waker(shapes);
  W.paint = (height, cdata) => { for (const s_ of shapes) if (s_.up > 0) for (const [i, d] of s_.cells) { height[i] += s_.up * (20 - d * 15); tint(cdata, i, [255, 244, 224], s_.up * Math.max(0, .42 - d * .6), 150); } };
  // and the griffin, off its chain, waits behind the mark
  W.perch = { x: 2, y: 3, z: oz - 9 - hz }; W.free = true;
  return W;
}

// ---------- today's puzzle ----------
const GLYPH = 'A01110100011000111111100011000110001B11110100011111010001100011000111110C01111100001000010000100001000001111D11110100011000110001100011000111110E11111100001000011110100001000011111F11111100001000011110100001000010000G01110100011000010111100011000101111H10001100011000111111100011000110001I11111001000010000100001000010011111J00111000100001000010000101001001100K10001100101010011000101001001010001L10000100001000010000100001000011111M10001110111010110101100011000110001N10001110011010110011100011000110001O01110100011000110001100011000101110P11110100011000111110100001000010000Q01110100011000110001101011001001101R11110100011000111110101001001010001S01111100001000001110000010000111110T11111001000010000100001000010000100U10001100011000110001100011000101110V10001100011000110001100010101000100W10001100011000110101101011101110001X10001100010101000100010101000110001Y10001100010101000100001000010000100Z11111000010001000100010001000011111';
const FONT = {};
for (let k = 0; k < GLYPH.length; k += 36) FONT[GLYPH[k]] = GLYPH.slice(k + 1, k + 36);
function slab(W, x0, z0, w, d, h, col, e = 0, m = M.tile) {
  for (let z = Math.round(z0); z < z0 + d; z++) for (let x = Math.round(x0); x < x0 + w; x++)
    if (x >= 0 && z >= 0 && x < NX && z < NZ) { const k = rnd(x, z) * .12; put(W, z * NX + x, h + k, [col[0]*(.94+k*.6), col[1]*(.94+k*.6), col[2]*(.94+k*.6)], e, 0, m); }
}
// rows: [{word, marks}] ; marks: h here, n elsewhere, x not in it. Height says it as well as colour.
function daily(rows) {
  const W = flat('#22201e');
  const t = 17, g = 3, x0 = Math.round(hx - (5*t + 4*g) / 2), z0 = Math.round(hz - (6*t + 5*g) / 2);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) {
    const x = x0 + c * (t + g), z = z0 + r * (t + g), row = rows[r];
    if (!row) { slab(W, x, z, t, t, 2.8, hex('#514b45')); slab(W, x+1, z+1, t-2, t-2, 1.1, hex('#24211f')); continue; }
    const mk = row.marks[c], fill = mk === 'h' ? hex('#2f9a6a') : mk === 'n' ? hex('#bd8426') : hex('#47423d');
    const h = mk === 'h' ? 9 : mk === 'n' ? 6 : 3;
    slab(W, x, z, t, t, h, fill, mk === 'x' ? 0 : 60);
    if (mk === 'n') slab(W, x + t - 4, z, 4, 4, 1, hex('#22201e'));            // a bitten corner: right letter, wrong place
    const f = FONT[row.word[c]];
    if (f) for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) if (f[j*5+i] === '1') slab(W, x + (t - 10) / 2 + i*2, z + (t - 14) / 2 + j*2, 2, 2, h + 1.6, hex('#f2ebe0'), 120);
  }
  W.rowZ = r => z0 + r * (t + g) + t / 2; W.x0 = x0;
  return W;
}

// ---------- what you keep: the worlds you've walked, small, and the days you came back ----------
function yours(sources) {
  const W = flat('#22201e');
  W.edge = .22;                                             // the shelf is read to its ends
  const cols = portrait ? 2 : 3, tw = portrait ? 48 : 52, td = portrait ? 58 : 58, gx = portrait ? 8 : 12, gz = 10;
  const spots = portrait ? [[0, 0], [1, 0], [0, 1]] : [[0, 0], [1, 0], [2, 0]];
  const gridW = cols * tw + (cols - 1) * gx, x0 = Math.round(hx - gridW / 2);
  const z0 = portrait ? Math.round(hz - td - gz / 2) : Math.round(hz - td / 2 - 14);
  W.tiles = [];
  sources.forEach((src, k) => {
    const [c, r] = spots[k], tx = x0 + c * (tw + gx), tz = z0 + r * (td + gz);
    slab(W, tx - 2, tz - 2, tw + 4, td + 4, 2, hex('#4a433e'));
    if (!src) return board(tx, tz);
    for (let j = 0; j < td; j++) for (let i = 0; i < tw; i++) {
      const sx = Math.round(NX * .1 + i / tw * NX * .8), sz = Math.round(NZ * .1 + j / td * NZ * .82), si = sz * NX + sx;
      const wet = src.h[si] < src.level;
      const col = wet ? mix(src.deep, src.lit, .5 + rnd(i, j) * .4) : [src.c[si*3], src.c[si*3+1], src.c[si*3+2]];
      put(W, (tz + j) * NX + tx + i, 3 + Math.max(wet ? src.level : src.h[si], 0) * .42, [col[0] * (k ? 1.1 : 1.3), col[1] * (k ? 1.1 : 1.3), col[2] * (k ? 1.1 : 1.3)], src.e[si], src.w[si] ? 3 + src.w[si] * .42 : 0, M.tile);
    }
    W.tiles.push({ x: tx + tw / 2, z: tz + td / 2, w: tw, d: td });
  });
  // the solved puzzle, drawn for its own size: two tries as colour, and the word that got it
  function board(tx, tz) {
    const t = 9, g = 1, x0 = Math.round(tx + (tw - 5 * t - 4 * g) / 2), green = hex('#2f9a6a'), amber = hex('#bd8426'), grey = hex('#56504a');
    ['xnnxx', 'hxnxn'].forEach((mk, r) => [...mk].forEach((m, c) => slab(W, x0 + c * (t + g), tz + 6 + r * 11, t, t, m === 'h' ? 7 : m === 'n' ? 6 : 4, m === 'h' ? green : m === 'n' ? amber : grey, 70)));
    [...'PEARL'].forEach((ch, c) => {
      const x = x0 + c * (t + g), z = tz + 30;
      slab(W, x, z, t, 15, 8, hex('#247a54'), 190);
      for (let j = 0; j < 7; j++) for (let i = 0; i < 5; i++) if (FONT[ch][j*5+i] === '1') slab(W, x + 2 + i, z + j * 2, 1, 2, 9.2, hex('#fff8ea'), 250);
    });
    W.tiles.push({ x: tx + tw / 2, z: tz + td / 2, w: tw, d: td });
  }
  // the days: a week of them, one missed, today lit
  const days = [];
  if (portrait) {
    const tx = x0 + tw + gx, tz = z0 + td + gz, u = 13, g = 4;
    for (let d = 0; d < 9; d++) {
      const x = tx + (d % 3) * (u + g), z = tz + 4 + Math.floor(d / 3) * (u + g);
      day(W, x, z, u, d, 8);
    }
  } else {
    const u = 15, g = 5, w = 9 * u + 8 * g, sx = Math.round(hx - w / 2), z = z0 + td + 12;
    for (let d = 0; d < 9; d++) day(W, sx + d * (u + g), z, u, d, 8);
  }
  // each thing you kept comes up off the shelf when you reach for it
  const keeps = W.tiles.map((t_, k) => Object.assign(thing(2.2, inBox(t_.x - tw/2 - 2, t_.z - td/2 - 2, tw + 4, td + 4),
    ['Griffin\'s Roost stands up off the shelf, and its griffin circles.', 'Cold Sleep stands up off the shelf.', 'Your solved puzzle stands up off the shelf.'][k]), { x0: t_.x - tw/2, z0: t_.z - td/2 }));
  const wake = waker([...keeps, ...days]);
  W.step = (dt, hand, still) => wake(dt, hand, still);
  W.keeps = keeps;
  W.paint = (height, cdata) => {
    const raise = (x0, z0, w, d, a, grow) => { for (let z = z0; z < z0 + d; z++) for (let x = x0; x < x0 + w; x++) { const i = z * NX + x; height[i] += a * (9 + Math.max(0, height[i] - 3) * grow); const j = i * 4; for (let n = 0; n < 3; n++) cdata[j+n] *= 1 + a * .28; } };
    for (const k of keeps) if (k.up > 0) raise(k.x0, k.z0, tw, td, k.up, .9);
    for (const d_ of days) if (d_.up > 0) raise(d_.x0, d_.z0, d_.u, d_.u, d_.up * 1.5, 0);
  };
  function day(W, x, z, u, d, last) {
    const missed = d === 2, today = d === last;
    days.push(Object.assign(thing(1.4, inBox(x, z, u, u), missed ? 'A day you missed.' : today ? 'Today.' : 'A day you came back.'), { x0: x, z0: z, u }));
    slab(W, x, z, u, u, missed ? 1.6 : 4 + d * .8, missed ? hex('#47413c') : today ? hex('#f2ebe0') : mix(hex('#256a4c'), hex('#43ad7c'), d / 8), today ? 170 : 0);
  }
  return W;
}

return { NX, NZ, N, hx, hz, S, M, rnd, fbm, hex, mix, clamp, smooth, FONT, portrait, roost: roost(), cave: cave(), sleep: sleep(), mark: mark(), daily, yours };
};
