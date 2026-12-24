/* The moment: the words leave the page and stand as what they name. One set of letters, five formations,
   drawn in one canvas behind the page. With reduced motion, or without WebGL2, each formation is a still print instead. */
(function () {
  'use strict';
  const S = window.AP_SCENE, SEA = S.SEA;
  const doc = document.documentElement;
  const $ = (q, el) => (el || document).querySelector(q);
  const $$ = (q, el) => [...(el || document).querySelectorAll(q)];
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const rnd = Math.random;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]still\b/.test(location.search);
  const noGL = /[?&]nogl\b/.test(location.search);

  /* ---------- the sentences ---------- */
  const words = $('#words');
  const sentences = $$('.s', words);
  const texts = sentences.map((s) => s.textContent.toLowerCase().replace(/[^a-z]/g, ''));
  const chars = sentences.map((el) => {
    const t = el.textContent;
    el.setAttribute('aria-label', t.trim());
    el.textContent = '';
    const list = [];
    t.split(/( )/).forEach((word) => {
      if (word === ' ') { el.append(' '); return; }
      const w = document.createElement('span');
      w.className = 'w';
      w.setAttribute('aria-hidden', 'true');
      for (const ch of word) {
        const c = document.createElement('span');
        c.textContent = ch;
        w.append(c);
        if (/[a-z]/i.test(ch)) list.push(c); else c.className = 'p';
      }
      el.append(w);
    });
    return list;
  });

  /* ---------- letters ---------- */
  const fine = innerWidth >= 900;
  const density = fine ? 1.18 : 0.84;
  const base = S.shore(texts, density);
  const N = base.length;
  const P = base.map((t, i) => ({ i, d: t.d, m: 1, ox: 0, oy: 0, vx: 0, vy: 0, px: 0, py: 0, r: 1, g: 1, b: 1, a: 0, z: 0, fx: 0, fy: 0, fr: 1, fg: 1, fb: 1, fa: 0, fz: 12, placed: false, hy: 0, hv: 0 }));

  /* match letters to targets left to right, so they pour across and do not cross */
  function assign(targets) {
    const order = base.map((p, i) => [(p.kind === 4 ? 0.72 : p.x) + (p.d - 0.5) * 0.9, i]).sort((a, b) => a[0] - b[0]);
    const to = targets.map((t) => [t.x + (rnd() - 0.5) * 0.9, t]).sort((a, b) => a[0] - b[0]);
    const out = new Array(N).fill(null);
    const step = to.length / N;
    for (let k = 0; k < N; k++) out[order[k][1]] = step >= 1 ? to[Math.floor(k * step)][1] : null;
    if (step < 1) to.forEach((t, j) => { out[order[Math.floor(j / step)][1]] = t[1]; });
    return out;
  }

  /* ---------- formations ---------- */
  const F = {};
  const mk = (key, el, extra) => (F[key] = Object.assign({ key, el, yaw: 0, pitch: 0, tyaw: 0, tpitch: 0, byaw: 0, bpitch: 0, solidA: 0, canvas: null }, extra));
  mk('shore', $('#stage-shore'), { t: base, solids: S.shoreSolids(), byaw: -0.16, bpitch: 0.21 });
  mk('hill', $('#stage-hill'), { t: assign(S.hill(Math.round(N * 0.98))), solids: S.hillSolids(), byaw: 0.14, bpitch: 0.1 });
  mk('kept', $('#stage-kept'), { t: base, solids: F.shore.solids, byaw: 0.12, bpitch: 0.24 });
  const list = Object.values(F);
  const inner = S.inside(base), innerSolids = S.insideSolids();
  /* where the eye is on the shore: down at the wrack, or in through the cave */
  const eye = { wrack: 0, wrackTo: 0, cave: 0, caveTo: 0 };
  const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  list.forEach((f) => { f.home = f.byaw; f.yaw = f.tyaw = f.byaw; f.pitch = f.tpitch = f.bpitch; f.up = reduced || f.key === 'shore' ? 1 : 0; });

  /* where a formation sits inside its stage */
  function view(f, r) {
    const w = r.width, h = r.height, wide = innerWidth >= 900;
    if (f.key === 'shore') {
      const s = Math.min(w * (wide ? 0.4 : 0.54), h / (wide ? 2.46 : 2.42));
      let v = { x: r.left + w * (wide ? 0.5 : 0.43), y: r.top + h - s * (wide ? 1.14 : 1.08), s };
      v = zoomed(f, v, r, [-0.3, SEA + 0.17, 0.82], wide ? 2.5 : 2.3, smooth(eye.wrack));
      return zoomed(f, v, r, [0.36, SEA + 0.15, 0], 3.4, smooth(eye.cave / 0.5));
    }
    if (f.key === 'kept') { const s = Math.min(w / (wide ? 2.3 : 2.2), h / 2.36); return { x: r.left + w * 0.47, y: r.top + h - s * 1.02, s }; }
    const s = Math.min(w / (wide ? 2.5 : 2.2), h / 1.85);
    return { x: r.left + w * 0.5, y: r.top + h * 0.54, s };
  }

  /* move in on one place: it comes to the middle of the stage and grows */
  function zoomed(f, v, r, at, by, k) {
    if (k <= 0) return v;
    const keep = [cY, sY, cP, sP, V];
    camera(f, v); proj(at[0], at[1], at[2]);
    const s = v.s * (1 + (by - 1) * k), ox = (o.x - v.x) / v.s, oy = (o.y - v.y) / v.s;
    const x = o.x + (r.left + r.width * 0.5 - o.x) * k, y = o.y + (r.top + r.height * 0.56 - o.y) * k;
    [cY, sY, cP, sP, V] = keep;
    return { x: x - ox * s, y: y - oy * s, s };
  }
  /* the camera once you are inside */
  const innerView = (r) => ({ x: r.left + r.width * 0.5, y: r.top + r.height * 0.55, s: Math.min(r.width / 2.1, r.height / 2.2) });
  const innerCamera = (f, r) => camera({ yaw: (f.yaw - f.home) * 1.25, pitch: (f.pitch - f.bpitch) * 0.8 + 0.04 }, innerView(r));

  /* ---------- projection ---------- */
  const D = 3.4;
  let cY = 1, sY = 0, cP = 1, sP = 0, V = { x: 0, y: 0, s: 1 };
  function camera(f, v) { cY = Math.cos(f.yaw); sY = Math.sin(f.yaw); cP = Math.cos(f.pitch); sP = Math.sin(f.pitch); V = v; }
  const o = { x: 0, y: 0, k: 1, z: 0 };
  function proj(x, y, z) {
    const X = x * cY - z * sY, Z = x * sY + z * cY, Y = y * cP - Z * sP, Z2 = y * sP + Z * cP, k = D / (D - Z2);
    o.x = V.x + X * k * V.s; o.y = V.y - Y * k * V.s; o.k = k; o.z = Z2; return o;
  }
  /* screen point to the water */
  function unproj(mx, my) {
    const u = (mx - V.x) / V.s, v = -(my - V.y) / V.s, y = SEA;
    const Z = (v * D - y * cP * D - v * y * sP) / (v * cP - sP * D);
    const k = D / (D - (y * sP + Z * cP)), X = u / k;
    return { x: X * cY + Z * sY, z: -X * sY + Z * cY };
  }

  /* ---------- water ---------- */
  const GW = 80, GH = 40;
  let h0 = new Float32Array(GW * GH), h1 = new Float32Array(GW * GH);
  const cell = (x, z) => { const i = Math.round((x + 1.45) / 2.9 * (GW - 1)), j = Math.round((z + 0.2) / 1.3 * (GH - 1)); return i > 0 && j > 0 && i < GW - 1 && j < GH - 1 ? j * GW + i : -1; };
  function splash(x, z, f) { const c = cell(x, z); if (c < 0) return; h1[c] -= f; h1[c - 1] -= f * 0.5; h1[c + 1] -= f * 0.5; h1[c - GW] -= f * 0.5; h1[c + GW] -= f * 0.5; }
  function water() {
    for (let j = 1; j < GH - 1; j++) for (let i = 1; i < GW - 1; i++) { const c = j * GW + i; h0[c] = ((h1[c - 1] + h1[c + 1] + h1[c - GW] + h1[c + GW]) * 0.5 - h0[c]) * 0.975; }
    const t = h0; h0 = h1; h1 = t;
  }
  const swell = (x, z, T) => 0.014 * Math.sin(x * 7 + z * 5 - T * 1.5) + 0.008 * Math.sin(x * 3 - z * 13 - T * 2.1);
  const waveAt = (x, z, T) => { const c = cell(x, z); return swell(x, z, T) + (c < 0 ? 0 : clamp(h1[c] * 1.3, -0.07, 0.07)); };
  const slopeAt = (x, z) => { const c = cell(x, z); return c < 0 ? 0 : (h1[c + 1] - h1[c - 1]) + (h1[c + GW] - h1[c - GW]); };

  /* ---------- the things and what each does when touched ---------- */
  const act = { echo: -9, stair: -9, keep: -9, ring: 0, ringV: 0, posts: S.POSTS.map(() => ({ a: 0, v: 0 })), lamps: S.LAMPS.map(() => 1), lampT: S.LAMPS.map(() => 1), ladders: [0, 1, 2].map(() => ({ a: 0, v: 0 })), drum: -9 };
  let T = 0, clock = 0;

  /* a letter's home in the world for this instant: returns colour, size and alpha into q, position into o */
  const q = { r: 1, g: 1, b: 1, a: 1, sz: 1, wx: 0, wy: 0, wz: 0 };
  function world(t, p) {
    let x = t.x, y = t.y, z = t.z, a = 1, sz = t.size, r = t.c[0], g = t.c[1], b = t.c[2], lift = 0;
    switch (t.kind) {
      case 1: {
        const w = waveAt(x, z, T), sl = slopeAt(x, z); y += w;
        let gl = Math.max(0, w * 24 - 0.14 + Math.abs(sl) * 14);
        const dm = (x + 0.22 + z * 0.1); gl += Math.max(0, 1 - dm * dm * 24) * (0.22 + 0.3 * Math.sin(T * 2.6 + t.ph * 3));
        gl = clamp(gl, 0, 1); r += (0.86 - r) * gl; g += (0.96 - g) * gl; b += (0.94 - b) * gl; a = 0.74 + 0.26 * gl; sz *= 1 + gl * 0.3; break;
      }
      case 2: a = 0.5 + 0.35 * Math.sin(T * 0.6 + t.ph * 3); break;
      case 3: {
        const since = (T - act.stair) * 26 - t.n;
        const run = since > -3 && since < 9 ? Math.exp(-since * since / 8) : 0;
        const glow = Math.max(0, Math.sin(t.n * 0.35 - T * 1.8)) * 0.3 + run;
        sz *= 1 + glow * 0.55; r += (1 - r) * glow; g += (0.96 - g) * glow; b += (0.82 - b) * glow; break;
      }
      case 4: {
        const k = t.ring, aa = t.a + act.ring * (k === 1 ? -1.3 : 1), tilt = 0.44 + k * 0.12 + Math.sin(T * 0.23 + k) * 0.08, rot = (k ? -0.2 : 0.16) + Math.sin(T * 0.11 + k * 2) * 0.1;
        const X = Math.cos(aa) * t.rad, Y = Math.sin(aa) * t.rad * Math.cos(tilt), Z = Math.sin(aa) * t.rad * Math.sin(tilt);
        x = 0.72 + X * Math.cos(rot) - Z * Math.sin(rot); z = -0.3 + X * Math.sin(rot) + Z * Math.cos(rot); y = 0.98 + Y * 0.6 + X * 0.12 * (k - 1);
        a = Math.sin(aa) > 0 ? 1 : 0.28; break;
      }
      case 5: x += 0.008 * Math.sin(T * 1.3 + t.ph); y += 0.012 * Math.sin(T * 1.7 + t.ph); break;
      case 7: { const f = Math.max(0, 1 - (T - act.keep) / 2.4); sz *= 1 + 0.08 * Math.sin(T * 5 + t.ph) + f * 1.3; g += (0.92 - g) * f; b += (0.7 - b) * f; break; }
      case 8: y += p.hy; break;
      case 9: { const pa = act.posts[t.post]; const up = y - SEA; x += pa.a * up; z += pa.a * up * 0.5; break; }
      case 14: { const aa = t.a + act.ring * 0.8, d = S.DOOR; x = d[0] + Math.cos(aa) * d[3] * 1.3; y = d[1] + Math.sin(aa) * d[3] * 0.45 + Math.cos(aa) * 0.05; z = d[2] + 0.08 + Math.sin(aa) * 0.08; a = Math.sin(aa) < 0 ? 1 : 0.35; break; }
      case 10: x += 0.006 * Math.sin(T * 1.2 + t.x * 5) * (t.size > 0.02 ? 1 : 0); break;
      case 11: {
        const on = act.lamps[t.lamp]; const f = 0.9 + 0.1 * Math.sin(T * 7 + t.lamp * 2) * Math.sin(T * 3.1 + t.ph);
        sz *= 0.55 + 0.45 * on * f; r *= 0.3 + 0.7 * on; g *= 0.24 + 0.76 * on; b *= 0.3 + 0.7 * on; break;
      }
      case 12: x += act.ladders[t.lad].a * t.u; break;
      case 13: { const f = Math.max(0, 1 - (T - act.drum) * 2.2); y -= f * 0.018; sz *= 1 + f * 0.3; break; }
    }
    /* light that answers: the cave's echo, and the lamps on the earth around them */
    if (t.kind === 0 || t.kind === 6) {
      const since = T - act.echo;
      if (since < 2.4 && t.kind !== undefined && t.lamp === undefined && x !== undefined) {
        const d = Math.hypot(x - 0.36, y - SEA) - since * 0.75, k = Math.exp(-d * d * 260) * (1 - since / 2.4);
        if (k > 0.02) { r += (1 - r) * k; g += (0.97 - g) * k; b += (0.9 - b) * k; sz *= 1 + k * 0.6; }
      }
    }
    q.r = r; q.g = g; q.b = b; q.a = a; q.sz = sz; q.wx = x; q.wy = y; q.wz = z;
    proj(x, y, z);
    return lift;
  }
  /* the hill is an island of earth in the dark, not a slab cut off by the screen */
  const island = (x, y) => clamp((1.14 - Math.hypot(x / 1.24, (y + 0.08) / 0.98)) / 0.3, 0, 1);
  /* earth near a burning lamp is warm; worked out once a frame per letter of the hill */
  function lamplight(t) {
    let k = 0;
    for (let i = 0; i < S.LAMPS.length; i++) { const l = S.LAMPS[i], dx = t.x - l[0], dy = t.y - l[1], d = dx * dx + dy * dy; if (d < 0.09) k += act.lamps[i] * (1 - d / 0.09) * (1 - d / 0.09); }
    let dim = 0;
    for (let i = 0; i < S.LAMPS.length; i++) { if (act.lamps[i] > 0.98) continue; const l = S.LAMPS[i], d = (t.x - l[0]) ** 2 + (t.y - l[1]) ** 2; if (d < 0.24) dim = Math.max(dim, (1 - act.lamps[i]) * Math.min(1, (1 - d / 0.24) * 1.4)); }
    if (dim) { const m = 1 - dim * 0.82; q.r *= m; q.g *= m; q.b *= m; }
    if (k > 0.01) { k = Math.min(1, k); q.r += (1 - q.r) * k * 0.75; q.g += (0.78 - q.g) * k * 0.7; q.b += (0.42 - q.b) * k * 0.55; }
    const since = T - act.drum;
    if (since < 1.6) { const d = Math.hypot(t.x - S.HALL.x, t.y - (S.HALL.y - 0.05)) - since * 1.1, w = Math.exp(-d * d * 220) * (1 - since / 1.6); if (w > 0.02) { q.r += (1 - q.r) * w; q.g += (0.9 - q.g) * w; q.b += (0.75 - q.b) * w; q.sz *= 1 + w * 0.5; } }
  }

  /* ---------- draw lists ---------- */
  const CHARS = " abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ.,'-:!0123456789*·";
  const gi = base.map((p) => CHARS.indexOf(p.ch));
  const DOT = CHARS.indexOf('·');
  const STR = 9; /* x y depth size glyph r g b a */
  const pbuf = new Float32Array((N * 3 + 2000) * STR);
  let pn = 0;
  function pt(x, y, z, size, g, r, gg, b, a) {
    if (a <= 0.01) return;
    const i = pn * STR; if (i >= pbuf.length) return;
    pbuf[i] = x; pbuf[i + 1] = y; pbuf[i + 2] = z; pbuf[i + 3] = size; pbuf[i + 4] = g; pbuf[i + 5] = r; pbuf[i + 6] = gg; pbuf[i + 7] = b; pbuf[i + 8] = a; pn++;
  }
  const TSTR = 7; /* x y depth r g b a */
  const tbuf = new Float32Array(40000 * TSTR);
  let tn = 0;
  function vert(x, y, z, c, a) { const i = tn * TSTR; if (i >= tbuf.length) return; tbuf[i] = x; tbuf[i + 1] = y; tbuf[i + 2] = z; tbuf[i + 3] = c[0]; tbuf[i + 4] = c[1]; tbuf[i + 5] = c[2]; tbuf[i + 6] = a; tn++; }
  const depth = (z) => clamp(-z / 3, -0.9, 0.9);

  function solids(f, alpha, rise) {
    if (!f.solids || alpha <= 0.01) return;
    for (const face of f.solids) {
      const v = face.v, k = rise ? rise[face.s] : 1;
      if (k <= 0) continue;
      for (let i = 0; i < 9; i += 3) {
        const y = k < 1 ? SEA + (v[i + 1] - SEA) * k : v[i + 1];
        proj(v[i], y, v[i + 2]); vert(o.x, o.y, depth(o.z), face.c, alpha * Math.min(1, k * 2) * (rise && face.s === 0 ? shoreIsle(v[i], v[i + 2]) : 1) * (f.key === 'hill' ? island(v[i], v[i + 1]) : 1));
      }
    }
  }
  const shoreIsle = (x, z) => clamp((1.14 - Math.hypot((x + 0.02) / 1.34, (z - 0.12) / 1.08)) / 0.36, 0, 1);
  const SEA_LO = S.hex('#10292c'), SEA_HI = S.hex('#2f7470');
  function seaSurface(alpha) {
    if (alpha <= 0.01) return;
    const nx = 40, nz = 16;
    const col = [0, 0, 0];
    const at = (i, j) => { const x = -1.45 + 2.85 * i / nx, z = -0.3 + (S.shoreEdge(x) + 0.3) * j / nz, w = waveAt(x, z, T); return [x, SEA + w - 0.014, z, w + Math.abs(slopeAt(x, z)) * 0.5]; };
    let prev = [];
    for (let j = 0; j <= nz; j++) {
      const row = [];
      for (let i = 0; i <= nx; i++) { const v = at(i, j); proj(v[0], v[1], v[2]); const k = clamp(v[3] * 22 + 0.18 + (j / nz) * 0.12, 0, 1); row.push([o.x, o.y, depth(o.z), k, shoreIsle(v[0], v[2])]); }
      if (j) for (let i = 0; i < nx; i++) for (const c of [prev[i], prev[i + 1], row[i + 1], prev[i], row[i + 1], row[i]]) {
        col[0] = SEA_LO[0] + (SEA_HI[0] - SEA_LO[0]) * c[3]; col[1] = SEA_LO[1] + (SEA_HI[1] - SEA_LO[1]) * c[3]; col[2] = SEA_LO[2] + (SEA_HI[2] - SEA_LO[2]) * c[3];
        vert(c[0], c[1], c[2], col, alpha * c[4]);
      }
      prev = row;
    }
  }

  /* ---------- bodies: posts, stones and weed, so each reads before its letters do ---------- */
  const tri = (a, b, c, col, al) => { [a, b, c].forEach((p) => vert(p[0], p[1], p[2], col, al)); };
  const at3 = (x, y, z) => { proj(x, y, z); return [o.x, o.y, depth(o.z)]; };
  const stones = base.map((p, i) => [p, i]).filter(([p, i]) => p.kind === 8 && i % 2 === 0);
  const STONE = ['#5b554f', '#47423d', '#6d6862', '#4d5a62'].map(S.hex), POSTC = ['#8a6440', '#4f3a27'].map(S.hex), WEED = ['#2f7d55', '#3f9a68', '#8a6036'].map(S.hex), IRON = S.hex('#e9f3ff');
  function bodies(alpha, rise) {
    const a0 = rise[0] * alpha, a1 = rise[1] * alpha;
    if (a0 > 0.01) {
      for (const [p, i] of stones) {
        const w = p.size * 0.62, y = p.y + P[i].hy, al = a0 * shoreIsle(p.x, p.z), c = STONE[i % 8 >> 1];
        const c0 = at3(p.x, y + w * 0.15, p.z);
        const rim = [[-1, 0], [-0.55, 0.55], [0.3, 0.68], [0.95, 0.15], [0.55, -0.42], [-0.5, -0.45]].map(([u, v]) => at3(p.x + u * w, y + v * w, p.z));
        for (let e = 0; e < 6; e++) tri(c0, rim[e], rim[(e + 1) % 6], c, al);
      }
      for (let n = 0; n < 90; n++) {
        const u = (n * 0.618) % 1, x = -0.3 + Math.cos(n * 2.4) * 0.22 * Math.sqrt(u), z = 0.82 + Math.sin(n * 2.4) * 0.09 * Math.sqrt(u);
        const h = 0.04 + 0.085 * ((n * 0.37) % 1), sway = 0.016 * Math.sin(T * 1.2 + n), lean = Math.sin(n * 5) * 0.11, wd = 0.006 + 0.003 * ((n * 0.71) % 1);
        /* a ribbon: up, over and down again, narrowing */
        let was = null;
        for (let j = 0; j <= 4; j++) {
          const f = j / 4, px = x + lean * f * f * 1.4 + sway * f + Math.sin(f * 7 + n) * 0.008, py = SEA + 0.015 + h * Math.sin(f * 2.3), w = wd * (1 - f * 0.85);
          const now = [at3(px - w, py, z), at3(px + w, py, z)];
          if (was) { tri(was[0], was[1], now[1], WEED[n % 3], a0); tri(was[0], now[1], now[0], WEED[n % 3], a0); }
          was = now;
        }
      }
    }
    if (a1 > 0.01) S.POSTS.forEach(([x, z, h], k) => {
      const sway = act.posts[k].a, lean = k % 2 ? 0.05 : -0.04, top = h * rise[1];
      [[-0.028, 0, 0], [0, 0.028, 1]].forEach(([from, to, c]) => {
        const a = at3(x + from, SEA - 0.02, z), b = at3(x + to, SEA - 0.02, z), d = at3(x + to + (lean + sway) * top, SEA + top, z + sway * top * 0.5), e = at3(x + from + (lean + sway) * top, SEA + top, z + sway * top * 0.5);
        tri(a, b, d, POSTC[c], a1); tri(a, d, e, POSTC[c], a1);
      });
    });
    /* something long and iron glints in the wrack */
    if (hook === null && a0 > 0.5) {
      const g = Math.pow(Math.max(0, Math.sin(T * 1.25)), 6), c = at3(-0.25, SEA + 0.12, 0.84), R = V.s * (0.02 + 0.045 * g);
      const al = a0 * (0.35 + 0.65 * g), z = -0.96;
      tri([c[0] - R, c[1], z], [c[0], c[1] - R * 0.18, z], [c[0] + R, c[1], z], IRON, al); tri([c[0] - R, c[1], z], [c[0] + R, c[1], z], [c[0], c[1] + R * 0.18, z], IRON, al);
      tri([c[0], c[1] - R, z], [c[0] + R * 0.18, c[1], z], [c[0], c[1] + R, z], IRON, al); tri([c[0], c[1] - R, z], [c[0], c[1] + R, z], [c[0] - R * 0.18, c[1], z], IRON, al);
    }
  }

  /* ---------- the boat-hook, once you have it ---------- */
  let hook = null; /* time it rose */
  const HOOKTXT = 'aboathookfromthegalleyslastvisit';
  function drawHook() {
    if (hook === null) return;
    const age = clock - hook; if (age < 0) return;
    const rise = reduced ? 1 : ease(clamp(age / 1.3, 0, 1));
    proj(-0.3, SEA + 0.1, 0.82);
    const u = V.s * 0.0105, bx = o.x - u * 16, by = o.y - rise * V.s * 0.23 + (reduced ? 0 : Math.sin(T * 1.4) * 2) + u * 8;
    /* the shaft and its crook, in iron, then the letters along it */
    const path = [];
    for (let i = 0; i <= 20; i++) path.push([bx + i * u * 1.56, by - i * u * 1.32]);
    for (let i = 1; i <= 14; i++) { const g = i / 14 * 4.3; path.push([bx + 31.2 * u + Math.sin(g) * u * 6, by - 26.8 * u + (1 - Math.cos(g)) * u * 6]); }
    const upto = Math.floor(clamp(age / 0.8, 0, 1) * (path.length - 1)), show = reduced ? path.length - 1 : upto;
    const stroke = (wd, col, z) => { for (let i = 0; i < show; i++) { const [ax, ay] = path[i], [cx, cy] = path[i + 1], l = Math.hypot(cx - ax, cy - ay) || 1, nx = -(cy - ay) / l * wd, ny = (cx - ax) / l * wd; const a = [ax + nx, ay + ny, z], b = [cx + nx, cy + ny, z], c = [cx - nx, cy - ny, z], d = [ax - nx, ay - ny, z]; tri(a, b, c, col, 1); tri(a, c, d, col, 1); } };
    stroke(u * 1.9, HOOKEDGE, -0.965); stroke(u * 1.15, HOOKIRON, -0.97);
    for (let i = 0; i < show; i += 2) pt(path[i][0], path[i][1], -0.98, u * 2.6 + 3, CHARS.indexOf(HOOKTXT[(i / 2) % HOOKTXT.length]), 0.12, 0.08, 0.03, 1);
  }
  const HOOKEDGE = S.hex('#4a3210'), HOOKIRON = S.hex('#ffd66b');

  /* ---------- lifting the words ---------- */
  const lift = [0, 0, 0, 0, 0], want = [0, 0, 0, 0, 0];
  const listeners = [];
  const emit = (name, data) => listeners.forEach((fn) => fn(name, data));
  const firstAt = chars.map(() => []);
  let homes = null, glyph = 20;
  {
    const hi = [0, 0, 0, 0, 0];
    base.forEach((t) => {
      const n = chars[t.s].length, j = hi[t.s]++ % n;
      t.home = j;
      /* a sentence peels off in reading order, so the eye can follow it from line to world */
      const d = j / n * 0.5 + t.d * 0.08;
      t.delay = d;
      const fa = firstAt[t.s];
      if (fa[j] === undefined || d < fa[j]) fa[j] = d;
    });
  }
  const gone = chars.map((c) => new Uint8Array(c.length));
  function ghost() {
    if (reduced) return;
    for (let s = 0; s < 5; s++) { const L = lift[s]; for (let j = 0; j < chars[s].length; j++) { const out = L > firstAt[s][j] ? 1 : 0; if (gone[s][j] !== out) { gone[s][j] = out; chars[s][j].className = out ? 'gone' : ''; } } }
  }
  function say(s) {
    if (want[s]) return false;
    want[s] = 1; sentences[s].setAttribute('aria-pressed', 'true');
    if (reduced) { lift[s] = 1; stills(); }
    emit('rose', s);
    return true;
  }
  const sayAll = () => [0, 1, 2, 3, 4].forEach(say);
  /* the world folds back into the words it was made of */
  const fold = () => { if (eye.wrackTo || eye.caveTo) look(null); light(-1); for (let s = 0; s < 5; s++) { want[s] = 0; sentences[s].setAttribute('aria-pressed', 'false'); } };
  let hotTimer = 0, hot = -1;
  function light(s, ms, quiet) {
    hot = s;
    sentences.forEach((el, j) => el.classList.toggle('hot', j === s));
    if (s >= 0 && !quiet) emit('light', s);
    clearTimeout(hotTimer);
    if (ms) hotTimer = setTimeout(() => light(-1), ms);
    if (reduced && F.shore.canvas) still(F.shore);
  }
  const DID = {
    post: 'A mooring post knocks and rocks in the shallows.', stair: 'Light climbs the stair from the cave to the keep.', keep: 'The keep’s windows blaze.',
    ring: 'The pale rings spin faster.', shingle: 'The stones of the shingle jump.', cave: 'An echo of light rolls out of the cave.',
    sea: 'Rings run out across the black water.', sky: 'A star falls.', within: 'Rings cross the dark water, and light runs up the stair.',
  };
  /* each thing has its own answer to a touch */
  function wake(kind, p, t, x, y) {
    if (reduced) return;
    if (kind === 'stair') { act.stair = T; }
    else if (kind === 'cave') { act.echo = T; }
    else if (kind === 'keep') { act.keep = T; }
    else if (kind === 'ring') { act.ringV = 3.2; }
    else if (kind === 'post') { const k = t && t.post !== undefined ? t.post : Math.floor(rnd() * 5); act.posts[k].v += 3.4; const pz = S.POSTS[k]; splash(pz[0], pz[1], 0.2); }
    else if (kind === 'sea') { const w = unprojFor(F.shore, x, y); splash(w.x, w.z, 0.22); }
    else if (kind === 'shingle') {
      camera(F.shore, view(F.shore, F.shore.el.getBoundingClientRect()));
      for (let i = 0; i < N; i++) { const b = base[i]; if (b.kind !== 8) continue; const pp = P[i], d = Math.hypot(pp.px - x, pp.py - y); if (d < 90) pp.hv = (1 - d / 90) * (0.7 + b.d * 0.8); }
    }
  }
  function unprojFor(f, x, y) { camera(f, view(f, f.el.getBoundingClientRect())); return unproj(x, y); }

  /* ---------- which formation is in front of you ---------- */
  let active = 'shore';
  function seen(f) {
    const r = f.el.getBoundingClientRect();
    return Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0)) / Math.min(r.height || 1, innerHeight);
  }
  function choose() {
    let best = active, score = seen(F[active]);
    for (const f of list) { const s = seen(f); if (s > score + 0.08 && s > 0.14) { best = f.key; score = s; } }
    if (best !== active) { for (const p of P) p.ox = p.oy = p.vx = p.vy = 0; active = best; }
  }

  /* ---------- pointer ---------- */
  const ptr = { x: -999, y: -999, vx: 0, vy: 0, type: 'mouse', inside: false };
  let drag = null;

  /* ---------- one frame of letters ---------- */
  function letters(f, live) {
    const r = f.el.getBoundingClientRect(), v = view(f, r);
    camera(f, v);
    const isShore = f.key === 'shore', isHill = f.key === 'hill';
    const wide = innerWidth >= 900;
    const H = innerHeight;
    if (isShore) homes = chars.map((c, s) => (lift[s] < 1 ? c.map((el) => { const b = el.getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2, parseFloat(glyph)]; }) : null));
    const push = live && ptr.inside && !reduced && (ptr.type === 'mouse' || drag);
    const speed = Math.min(Math.hypot(ptr.vx, ptr.vy), 40);
    const rad = ptr.type === 'mouse' ? (wide ? 128 : 80) : 60;
    const going = isShore ? eye.cave : 0;
    const shoreCam = [cY, sY, cP, sP, V];
    for (let i = 0; i < N; i++) {
      const p = P[i], t = f.t[i];
      if (!t) continue;
      if (going) [cY, sY, cP, sP, V] = shoreCam;
      world(t, p);
      if (isHill && t.kind === 0) lamplight(t);
      let tx = o.x, ty = o.y, tz = depth(o.z) - 0.012, cr = q.r, cg = q.g, cb = q.b, ca = q.a;
      let size = q.sz * v.s * o.k * 0.94 + 2.6;
      if (t.kind === 2 && ty < r.top) ca = 0;
      if (isShore && (t.kind === 1 || t.kind === 8)) ca *= shoreIsle(q.wx, q.wz);
      if (isHill && t.kind !== 2) ca *= island(t.x, t.y);
      const fog = t.kind === 2 || t.kind === 4 ? 1 : clamp(0.93 + o.z * 0.34, 0.55, 1.05);
      cr *= fog; cg *= fog; cb *= fog;
      let glyphNow = gi[i];
      if (isShore && lift[t.s] >= 1) {
        if (t.kind === 2) { glyphNow = DOT; size *= 0.9; }
        else if (t.kind === 8) ca *= 0.6;
        else if (t.kind === 0) ca *= 0.78;
      }
      if (hot >= 0 && isShore && !going) { if (t.s === hot && t.kind !== 2) { cr += (1 - cr) * 0.42; cg += (1 - cg) * 0.42; cb += (1 - cb) * 0.42; size *= 1.1; } else { cr *= 0.55; cg *= 0.55; cb *= 0.55; } }

      /* the rise: from its own place in the sentence, which is already where the world will stand */
      if (isShore) {
        const L = lift[t.s];
        if (L < 1) {
          const u = clamp((L - t.delay) / 0.42, 0, 1);
          if (u <= 0) { if (live) p.placed = false; continue; }
          const e = ease(u), h = homes[t.s] ? homes[t.s][t.home] : null;
          if (h) {
            /* many small letters come out of each large one: spread over its face so they never pile into white, and coloured almost at once */
            const arc = Math.sin(e * Math.PI), warm = Math.min(1, e * 5), away = 1 - e;
            const hx = h[0] + (t.d - 0.5) * h[2] * 0.6, hy = h[1] + (((t.d * 7.3) % 1) - 0.5) * h[2] * 0.8;
            tx = hx + (tx - hx) * e + arc * (t.home % 3 - 1) * 8;
            ty = hy + (ty - hy) * e - arc * 34;
            cr = 0.94 + (cr - 0.94) * warm; cg = 0.93 + (cg - 0.93) * warm; cb = 0.91 + (cb - 0.91) * warm;
            size = size + (h[2] * 0.45 - size) * away * away; ca *= Math.min(1, u * 2.5) * (0.5 + 0.5 * Math.max(e, t.d < 0.12 ? 1 : 0));
            if (e < 0.97) tz = -0.93;
          }
        }
      } else if (f.up < 1) {
        /* a later world stands up from its own ground as you reach it */
        const e = ease(clamp((f.up - p.d * 0.55) / 0.45, 0, 1));
        ty += (1 - e) * (30 + p.d * 60); ca *= e;
      }
      const m = going ? ease(clamp((going - 0.3 - p.d * 0.3) / 0.4, 0, 1)) : 0;
      if (m > 0) {
        const n = inner[i], was = [o.x, o.y];
        const spread = Math.sin(m * Math.PI) * 26;
        innerCamera(f, r); world(n, p);
        if (n.kind === 2 || n.kind === 14) glyphNow = n.kind === 2 ? DOT : gi[i];
        const nx = o.x, ny = o.y, nz = depth(o.z) - 0.012, nsize = q.sz * V.s * o.k * 0.94 + 2.4;
        tx += (nx - tx) * m + spread * Math.cos(p.i); ty += (ny - ty) * m + spread * Math.sin(p.i);
        tz = m > 0.5 ? nz : tz; size += (nsize - size) * m; cr += (q.r - cr) * m; cg += (q.g - cg) * m; cb += (q.b - cb) * m; ca += (q.a * (n.kind === 0 ? 0.8 : 1) - ca) * m;
        o.x = was[0]; o.y = was[1];
      }
      if (!live) { if (ty > -40 && ty < H + 40) pt(tx, ty, tz, size, glyphNow, cr, cg, cb, ca); continue; }
      /* the hand */
      if (push) {
        const dx = tx + p.ox - ptr.x, dy = ty + p.oy - ptr.y, d2 = dx * dx + dy * dy;
        if (d2 < rad * rad && d2 > 0.1) { const d = Math.sqrt(d2), k = (1 - d / rad) * (0.75 + speed * 0.14) * (0.5 + p.d); p.vx += dx / d * k + ptr.vx * k * 0.05; p.vy += dy / d * k + ptr.vy * k * 0.05; }
      }
      if (p.ox || p.oy || p.vx || p.vy) {
        p.vx = (p.vx - p.ox * 0.055) * 0.87; p.vy = (p.vy - p.oy * 0.055) * 0.87; p.ox += p.vx; p.oy += p.vy;
        if (Math.abs(p.ox) + Math.abs(p.oy) + Math.abs(p.vx) + Math.abs(p.vy) < 0.05) p.ox = p.oy = p.vx = p.vy = 0;
      }
      p.px = tx + p.ox; p.py = ty + p.oy; p.a = ca; p.placed = true;
      if (p.py < -40 || p.py > H + 40) continue;
      pt(p.px, p.py, tz, size, glyphNow, cr, cg, cb, ca);
      /* what stands over the sea shows in it, and breaks when the sea is stirred */
      if (isShore && !going && lift[t.s] >= 1 && lift[2] >= 1 && (t.s === 4 && t.kind === 4 || t.kind === 3 || t.kind === 9) && t.d < 0.75) {
        const y = q.wy, ry = SEA - (y - SEA) * 0.55, rz = q.wz + (y - SEA) * 0.55;
        if (rz < 0.7 && rz > -0.1 && Math.abs(q.wx) < 1.35) {
          proj(q.wx + slopeAt(q.wx, rz) * 1.6 + 0.012 * Math.sin(ry * 46 + T * 2), SEA + waveAt(q.wx, rz, T) + 0.004, rz);
          pt(o.x, o.y, depth(o.z) - 0.02, size * 0.9, gi[i], cr, cg, cb, 0.3);
        }
      }
    }
    if (going) [cY, sY, cP, sP, V] = shoreCam;
    if ((isShore && lift[0] >= 1 && going < 0.3) || f.key === 'kept') drawHook();
  }

  /* what you say, on its way into the world */
  let said = [];
  function flyFrom(el, text, to, done, dur) {
    if (reduced) { done(); return; }
    const b = el.getBoundingClientRect(), now = T, sc = scrollY;
    const chs = [...text.replace(/ /g, '')];
    const perLine = Math.max(8, Math.floor(b.width / 9));
    chs.forEach((ch, i) => said.push({ x: b.left + b.width / 2 + ((i % perLine) - Math.min(chs.length, perLine) / 2) * 8.4, y: b.top + sc + b.height / 2 + Math.floor(i / perLine) * 12 - 6, ch: CHARS.indexOf(ch), at: now + i * 0.012, to, dur: dur || 0.75, k: i }));
    setTimeout(done, ((dur || 0.75) + chs.length * 0.012 * 0.6) * 1000);
  }
  function drawSaid() {
    if (!said.length) return;
    const sc = scrollY;
    said = said.filter((s) => T - s.at < s.dur);
    for (const s of said) {
      const u = clamp((T - s.at) / s.dur, 0, 1), k = ease(u), aim = s.to(s.k), y0 = s.y - sc;
      pt(s.x + (aim[0] - s.x) * k + Math.sin(u * Math.PI) * ((s.ch % 5) - 2) * 10, y0 + (aim[1] - y0) * k - Math.sin(u * Math.PI) * 60, -0.98, 19 - 7 * k, s.ch, 1, 0.95, 0.8, u > 0.86 ? (1 - u) / 0.14 : 1);
    }
  }
  /* a shooting star, when you touch the sky */
  let shoots = [];
  function drawShoots() {
    shoots = shoots.filter((s) => T - s.at < 0.9);
    for (const s of shoots) {
      const u = (T - s.at) / 0.9;
      for (let i = 0; i < 16; i++) { const k = ease(clamp(u * 1.2 - i * 0.018, 0, 1)); pt(s.x + s.dx * k, s.y + k * 46, -0.95, 12 - i * 0.55, CHARS.indexOf(HOOKTXT[i]), 1, 0.98, 0.92, (1 - u) * (1 - i / 17)); }
    }
  }

  function strike(x, y, force, radius) {
    if (reduced) return;
    const R = radius || 76;
    for (const p of P) {
      if (!p.placed) continue;
      const dx = p.px - x, dy = p.py - y, d2 = dx * dx + dy * dy;
      if (d2 < R * R && d2 > 0.1) { const d = Math.sqrt(d2), k = (1 - d / R) * force * (0.5 + p.d); p.vx += dx / d * k; p.vy += dy / d * k - k * 0.3; }
    }
  }

  /* ---------- moves ---------- */
  function look(where) {
    eye.wrackTo = where === 'wrack' ? 1 : 0; eye.caveTo = where === 'cave' ? 1 : 0;
    F.shore.byaw = F.shore.home; F.shore.fling = 0;
    for (const p of P) p.ox = p.oy = p.vx = p.vy = 0;
    if (reduced) { eye.wrack = eye.wrackTo; eye.cave = eye.caveTo; stills(); }
    emit('eye', where);
  }
  /* asked for a place already in view: the eye does not wait */
  function move(which, el, text, done) {
    sayAll(); light(-1); if (eye.wrackTo || eye.caveTo) look(null);
    if (!reduced) for (let s = 0; s < 5; s++) if (lift[s] < 1) lift[s] = Math.max(lift[s], 0.72);
    const f = F.shore;
    const at = (x, y, z) => () => { camera(f, view(f, f.el.getBoundingClientRect())); proj(x, y, z); return [o.x, o.y]; };
    if (which === 'search') {
      const aim = at(-0.3, SEA + 0.08, 0.82);
      flyFrom(el, text, aim, () => { const [x, y] = aim(); strike(x, y, 9, 90); splash(-0.3, 0.55, 0.26); if (hook === null) hook = reduced ? -9 : T + 0.7; look('wrack'); setTimeout(done, reduced ? 0 : 1200); });
    } else {
      const aim = at(0.36, SEA + 0.14, S.faceZ(0.36, SEA + 0.1));
      flyFrom(el, text, aim, () => { act.echo = T; splash(0.2, 0.15, 0.2); look('cave'); act.stair = T + 2.3; setTimeout(done, reduced ? 0 : 1900); });
    }
  }
  /* ---------- still prints: reduced motion, and phones without WebGL2 ---------- */
  function still(f) {
    const cv = f.canvas; if (!cv) return;
    const b = f.el.getBoundingClientRect(); if (!b.width) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = b.width * dpr; cv.height = b.height * dpr;
    const x = cv.getContext('2d');
    x.setTransform(dpr, 0, 0, dpr, -b.left * dpr, -b.top * dpr);
    const keepT = T; T = 40.3;
    pn = 0; tn = 0;
    ground(f, false);
    stillLetters(f, b);
    const tris = [];
    for (let i = 0; i < tn; i += 3) tris.push(i);
    tris.sort((a, c) => tbuf[c * TSTR + 2] - tbuf[a * TSTR + 2]);
    for (const i of tris) {
      const a = i * TSTR, c = a + TSTR, d = c + TSTR;
      x.beginPath(); x.moveTo(tbuf[a], tbuf[a + 1]); x.lineTo(tbuf[c], tbuf[c + 1]); x.lineTo(tbuf[d], tbuf[d + 1]); x.closePath();
      x.globalAlpha = tbuf[a + 6]; if (!x.globalAlpha) continue;
      x.fillStyle = x.strokeStyle = rgb(tbuf[a + 3], tbuf[a + 4], tbuf[a + 5]); x.lineWidth = 0.7; x.fill(); x.stroke();
    }
    const order = [];
    for (let i = 0; i < pn; i++) order.push(i * STR);
    order.sort((a, c) => pbuf[c + 2] - pbuf[a + 2]);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    let font = 0;
    for (const i of order) {
      const size = Math.round(pbuf[i + 3] * 0.82);
      if (size !== font) { font = size; x.font = '600 ' + size + 'px "Hanken Grotesk", system-ui, sans-serif'; }
      x.globalAlpha = Math.min(1, pbuf[i + 8]); x.fillStyle = rgb(pbuf[i + 5], pbuf[i + 6], pbuf[i + 7]);
      x.fillText(CHARS[pbuf[i + 4]], pbuf[i], pbuf[i + 1]);
    }
    x.globalAlpha = 1;
    T = keepT;
  }
  const rgb = (r, g, b) => 'rgb(' + (r * 255 | 0) + ',' + (g * 255 | 0) + ',' + (b * 255 | 0) + ')';
  function stillLetters(f, r) {
    const within = f.key === 'shore' && eye.cave > 0.5;
    const v = within ? innerView(r) : view(f, r);
    if (within) innerCamera(f, r); else camera(f, v);
    for (let i = 0; i < N; i++) {
      const t = within ? inner[i] : f.t[i]; if (!t) continue;
      if (f.key === 'shore' && !want[t.s]) continue;
      world(t, P[i]); if (f.key === 'hill' && t.kind === 0) lamplight(t);
      let { r: cr, g: cg, b: cb } = q, size = q.sz * v.s * o.k * 0.94 + 2.6;
      if (f.key === 'shore' && hot >= 0 && !within) { if (t.s === hot) { cr += (1 - cr) * 0.5; cg += (1 - cg) * 0.5; cb += (1 - cb) * 0.5; } else { cr *= 0.4; cg *= 0.4; cb *= 0.4; } }
      pt(o.x, o.y, depth(o.z) - 0.012, size, t.kind === 2 ? DOT : gi[i], cr, cg, cb, q.a * (f.key === 'shore' && !within && (t.kind === 1 || t.kind === 8) ? shoreIsle(q.wx, q.wz) : 1) * (f.key === 'hill' && t.kind !== 2 ? island(t.x, t.y) : 1));
    }
    if ((f.key === 'shore' && !within) || f.key === 'kept') drawHook();
  }
  let stillQueued = false;
  function stills() {
    if (!list[0].canvas || stillQueued) return;
    stillQueued = true;
    requestAnimationFrame(() => { stillQueued = false; list.forEach(still); });
  }

  /* ---------- WebGL ---------- */
  const canvas = $('#sky');
  const gl = !reduced && !noGL ? canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }) : null;
  const isStill = !gl;
  let uClip, pointProg, triProg, pvao, tvao, pb, tb, uP, uT, uDpr, dpr = 1, W = 0, H = 0;
  function prog(vs, fs) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([type, src]) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); });
    gl.linkProgram(p); return p;
  }
  function vao(p, buf, stride, attrs) {
    const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    attrs.forEach(([name, size, off]) => { const l = gl.getAttribLocation(p, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride * 4, off * 4); });
    return v;
  }
  function atlas() {
    const cell = 64, cols = 10, a = document.createElement('canvas');
    a.width = a.height = 1024;
    const x = a.getContext('2d');
    x.scale(1024 / (cell * cols), 1024 / (cell * cols));
    x.fillStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '600 52px "Hanken Grotesk", system-ui, sans-serif';
    [...CHARS].forEach((ch, i) => x.fillText(ch, (i % cols) * cell + 32, Math.floor(i / cols) * cell + 33));
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, a);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  }
  function setupGL() {
    pointProg = prog(`#version 300 es
      in vec3 p; in float s, g; in vec4 col; uniform vec2 r; uniform float d; out vec4 v; flat out vec2 o;
      void main(){ gl_Position = vec4(p.x / r.x * 2. - 1., 1. - p.y / r.y * 2., p.z, 1.); gl_PointSize = s * d; o = vec2(mod(g, 10.), floor(g / 10.)); v = col; }`,
      `#version 300 es
      precision highp float; uniform sampler2D t; in vec4 v; flat in vec2 o; out vec4 c;
      uniform vec4 k; uniform vec2 h; float inStage(){ float x = gl_FragCoord.x / h.y, y = h.x - gl_FragCoord.y / h.y; return smoothstep(k.x, k.x + 30., y) * (1. - smoothstep(k.y - 36., k.y, y)) * smoothstep(k.z, k.z + 120., x); }
      void main(){ vec2 uv = (o + gl_PointCoord) / 10.; float a = texture(t, uv, -.45).a; a = smoothstep(.08, .82, a) * v.a; if (a < .12) discard; a *= inStage(); if (a < .01) discard; c = vec4(v.rgb * a, a); }`);
    triProg = prog(`#version 300 es
      in vec3 p; in vec4 col; uniform vec2 r; out vec4 v;
      void main(){ gl_Position = vec4(p.x / r.x * 2. - 1., 1. - p.y / r.y * 2., p.z, 1.); v = col; }`,
      `#version 300 es
      precision highp float; in vec4 v; out vec4 c;
      uniform vec4 k; uniform vec2 h; float inStage(){ float x = gl_FragCoord.x / h.y, y = h.x - gl_FragCoord.y / h.y; return smoothstep(k.x, k.x + 30., y) * (1. - smoothstep(k.y - 36., k.y, y)) * smoothstep(k.z, k.z + 120., x); }
      void main(){ float a = v.a * inStage(); if (a < .004) discard; c = vec4(v.rgb * a, a); }`);
    pb = gl.createBuffer(); tb = gl.createBuffer();
    pvao = vao(pointProg, pb, STR, [['p', 3, 0], ['s', 1, 3], ['g', 1, 4], ['col', 4, 5]]);
    tvao = vao(triProg, tb, TSTR, [['p', 3, 0], ['col', 4, 3]]);
    uP = gl.getUniformLocation(pointProg, 'r'); uDpr = gl.getUniformLocation(pointProg, 'd'); uT = gl.getUniformLocation(triProg, 'r');
    uClip = [pointProg, triProg].map((p) => [gl.getUniformLocation(p, 'k'), gl.getUniformLocation(p, 'h')]);
    atlas();
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL);
  }
  let maxDpr = 2;
  function size() {
    dpr = Math.min(devicePixelRatio || 1, maxDpr);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  /* ---------- the loop ---------- */
  let paused = false, last = performance.now(), acc = 0, blank = false, slow = 0, frames = 0;
  const cost = [];
  function ground(g, alive) {
    const r = g.el.getBoundingClientRect(); camera(g, view(g, r));
    const isShore = g.key === 'shore';
    const rise = isShore ? (alive ? lift.map((L) => ease(clamp((L - 0.3) / 0.7, 0, 1))) : want) : null;
    const out = isShore ? 1 - smooth((eye.cave - 0.35) / 0.4) : 1;
    if (out > 0) {
      const up = alive ? ease(g.up) : 1;
      solids(g, up * out, rise);
      if (isShore || g.key === 'kept') { seaSurface(out * (isShore ? rise[2] : up)); bodies(out * (isShore ? 1 : up), isShore ? rise : [1, 1]); }
    }
    if (isShore && out < 1) {
      innerCamera(g, r);
      const a = smooth((eye.cave - 0.5) / 0.45);
      for (const face of innerSolids) { const v = face.v; for (let i = 0; i < 9; i += 3) { proj(v[i], v[i + 1], v[i + 2]); vert(o.x, o.y, depth(o.z), face.c, a * (face.fade ? face.fade[i / 3] : 1)); } }
      camera(g, view(g, r));
    }
    return r;
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (document.hidden) { last = now; return; }
    const raw = now - last, dt = Math.min(raw / 1000, 0.05); last = now;
    const k = dt * 60;
    T += dt;
    clock = T; /* what you do keeps its own time, even while the idle motion is held */
    choose();
    /* the eye travels; leaving the cave comes before going anywhere else */
    const toward = (v, to, sec) => (to > v ? Math.min(to, v + dt / sec) : Math.max(to, v - dt / sec));
    eye.cave = toward(eye.cave, eye.caveTo, eye.caveTo ? 2.6 : 1.5);
    eye.wrack = toward(eye.wrack, eye.cave > 0 ? Math.min(eye.wrack, eye.wrackTo) : eye.wrackTo, 1.1);
    const f = F[active];
    const inView = list.some((g) => { const r = g.el.getBoundingClientRect(); return r.bottom > -60 && r.top < innerHeight + 60; });
    if (!inView && !said.length) { if (!blank) { clear(); blank = true; } return; }
    blank = false;
    glyph = getComputedStyle(words).fontSize;
    const t0 = performance.now();
    /* idle time stops when paused: the sea, the rings and the lamps hold */
    const realT = T;
    if (paused) T = held; else held = T;
    for (let s = 0; s < 5; s++) lift[s] = paused ? want[s] : clamp(lift[s] + (want[s] ? dt / 1.8 : -dt / 1.1), 0, 1);
    for (const g of list) if (g.up < 1 && seen(g) > 0.3) g.up = paused ? 1 : Math.min(1, g.up + dt / 1.5);
    if (!paused && T - act.drum > 3.4 && seen(F.hill) > 0.4) act.drum = T;
    ghost();
    if (!paused) {
      acc += dt; let n = 0;
      while (acc > 1 / 60 && n < 3) { water(); acc -= 1 / 60; n++; if (active === 'shore' && lift[2] > 0.6 && rnd() < 0.035) splash(-1.2 + rnd() * 1.4, rnd() * 0.6, 0.01); }
      act.ring += (0.11 + act.ringV) * dt; act.ringV *= Math.pow(0.975, k);
    }
    for (const po of act.posts) { po.v += -po.a * 90 * dt - po.v * 2.4 * dt; po.a += po.v * dt; po.a = clamp(po.a, -0.45, 0.45); }
    for (const la of act.ladders) { la.v += -la.a * 40 * dt - la.v * 1.6 * dt; la.a += la.v * dt; }
    for (let i = 0; i < act.lamps.length; i++) act.lamps[i] += (act.lampT[i] - act.lamps[i]) * Math.min(1, dt * 7);
    for (let i = 0; i < N; i++) { const p = P[i]; if (p.hv || p.hy) { p.hv -= 4.6 * dt; p.hy += p.hv * dt; if (p.hy <= 0) { p.hy = 0; p.hv = p.hv < -0.5 ? -p.hv * 0.36 : 0; } } }
    for (const g of list) {
      if (!drag || drag.f !== g) {
        if (paused) continue;
        const lean = ptr.type === 'mouse' && ptr.seen ? [(ptr.x / innerWidth - 0.5) * 0.75, (ptr.y / innerHeight - 0.5) * 0.2] : [0, 0];
        g.tyaw += (g.byaw + lean[0] - g.tyaw) * (g.fling && Math.abs(g.fling) > 0.001 ? 0.006 : 0.07) * k;
        g.tpitch += (g.bpitch + lean[1] - g.tpitch) * 0.05 * k;
        if (g.fling) { g.byaw = clamp(g.byaw + g.fling, -0.85, 0.7); g.fling *= Math.pow(0.9, k); }
      }
    }
    for (const g of list) {
      g.yaw += (g.tyaw - g.yaw) * Math.min(1, 0.12 * k); g.pitch += (g.tpitch - g.pitch) * Math.min(1, 0.08 * k);
    }
    pn = 0; tn = 0;
    /* whatever is on screen is drawn; the one in front of you also answers the hand. Ground first, then letters. */
    const shown = list.filter((g) => g !== f && seen(g) > 0).concat(f);
    let cut = null;
    for (const g of shown) {
      const r = g.el.getBoundingClientRect(), from = [tn, pn];
      ground(g, true);
      letters(g, g === f);
      if (g.key === 'shore') cut = { r, t: [from[0], tn], p: [from[1], pn] };
    }
    T = realT;
    drawSaid();
    drawShoots();
    clear();
    /* the shore stays inside its stage, however close the eye comes; everything else is left whole */
    const draw = (which, total, mode) => {
      const [k, h] = uClip[which], own = cut && (which ? cut.t : cut.p);
      gl.uniform2f(h, H, dpr);
      const run = (from, to, inside) => {
        if (to <= from) return;
        if (inside) gl.uniform4f(k, cut.r.top - 14, cut.r.bottom + 2, cut.r.left > 100 ? cut.r.left - 100 : -200, 0);
        else gl.uniform4f(k, -1000, 1e5, -1000, 0);
        gl.drawArrays(mode, from, to - from);
      };
      if (!own) { run(0, total, false); return; }
      run(0, own[0], false); run(own[0], own[1], true); run(own[1], total, false);
    };
    if (tn) {
      gl.useProgram(triProg); gl.uniform2f(uT, W, H); gl.bindVertexArray(tvao); gl.bindBuffer(gl.ARRAY_BUFFER, tb);
      gl.bufferData(gl.ARRAY_BUFFER, tbuf.subarray(0, tn * TSTR), gl.DYNAMIC_DRAW); draw(1, tn, gl.TRIANGLES);
    }
    if (pn) {
      gl.useProgram(pointProg); gl.uniform2f(uP, W, H); gl.uniform1f(uDpr, dpr); gl.bindVertexArray(pvao); gl.bindBuffer(gl.ARRAY_BUFFER, pb);
      gl.bufferData(gl.ARRAY_BUFFER, pbuf.subarray(0, pn * STR), gl.DYNAMIC_DRAW); draw(0, pn, gl.POINTS);
    }
    ptr.vx *= 0.5; ptr.vy *= 0.5;
    const spent = performance.now() - t0;
    cost.push(spent); if (cost.length > 240) cost.shift();
    /* an old phone: fewer pixels before fewer frames */
    if (raw > 26 && raw < 200) slow++;
    if (++frames === 120) { if (slow > 60 && maxDpr > 1) { maxDpr = maxDpr > 1.5 ? 1.5 : 1; size(); } frames = 0; slow = 0; }
  }
  let held = 0;
  function clear() { gl.clearColor(27 / 255, 25 / 255, 23 / 255, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); }

  /* ---------- touching the worlds ---------- */
  function nearest(x, y, max) {
    let best = -1, bd = max * max;
    for (let i = 0; i < N; i += 2) { const p = P[i]; if (!p.placed || p.a < 0.3) continue; const t = F[active].t && F[active].t[i]; if (!t || t.kind === 2) continue; const d = (p.px - x) ** 2 + (p.py - y) ** 2; if (d < bd) { bd = d; best = i; } }
    return best;
  }
  const NAMES = { 0: 'shingle', 1: 'sea', 3: 'stair', 4: 'ring', 5: 'shingle', 6: 'cave', 7: 'keep', 8: 'shingle', 9: 'post' };
  function touch(key, x, y) {
    const f = F[key];
    if (key === 'shore') {
      if (isStill) { const t = stillPick(f, x, y); if (t) light(t.s, 2600); return; }
      if (eye.cave > 0.5) { act.stair = T; const c = innerView(f.el.getBoundingClientRect()); splash((x - c.x) / c.s, 0.3, 0.3); strike(x, y, 6, 90); emit('did', DID.within); return; }
      const i = nearest(x, y, 30);
      if (i < 0) {
        const r = f.el.getBoundingClientRect(); const v = view(f, r);
        if (y < v.y - v.s * 0.2) { shoots.push({ x, y, dx: (x > innerWidth / 2 ? -1 : 1) * 150, at: T }); emit('did', DID.sky); }
        else { wake('sea', null, null, x, y); strike(x, y, 4, 70); emit('did', DID.sea); }
        return;
      }
      const t = base[i];
      let kind = NAMES[t.kind] || (t.s === 3 ? 'keep' : t.s === 2 ? 'cave' : 'shingle');
      if (t.s === 3 && t.kind === 0) kind = 'keep';
      wake(kind, P[i], t, x, y);
      strike(x, y, kind === 'sea' || kind === 'stair' ? 2.2 : kind === 'shingle' || kind === 'ring' || kind === 'post' ? 0.9 : 6.5, 66);
      light(t.s, 1400, true);
      emit('did', DID[kind]);
    } else if (key === 'hill') {
      camera(f, view(f, f.el.getBoundingClientRect()));
      let lamp = -1; S.LAMPS.forEach(([lx, ly], n) => { proj(lx, ly, -0.1); if (Math.hypot(o.x - x, o.y - y) < 36) lamp = n; });
      proj(S.HALL.x, S.HALL.y - 0.05, 0.03);
      if (lamp >= 0) { act.lampT[lamp] = act.lampT[lamp] > 0.5 ? 0.02 : 1; strike(x, y, 2, 40); if (reduced) { act.lamps[lamp] = act.lampT[lamp]; still(f); } emit('touched', 'lamp'); }
      else if (Math.hypot(o.x - x, o.y - y) < 44) { act.drum = T; strike(x, y, 3.2, 150); emit('touched', 'drum'); }
      else {
        const i = isStill ? -1 : nearest(x, y, 24);
        if (i >= 0 && f.t[i].kind === 12) { act.ladders[f.t[i].lad].v += 0.35 * (x < P[i].px ? 1 : -1); emit('touched', 'ladder'); }
        else strike(x, y, 7, 70);
      }
    } else if (key === 'kept') { const w = unprojFor(f, x, y); splash(w.x, w.z, 0.2); strike(x, y, 5, 60); }
    else strike(x, y, 5, 60);
  }
  function stillPick(f, x, y) {
    camera(f, view(f, f.el.getBoundingClientRect()));
    let best = null, bd = 900;
    for (let i = 0; i < N; i += 2) { const t = f.t[i]; if (!t || t.kind === 2 || !want[t.s]) continue; world(t, P[i]); const d = (o.x - x) ** 2 + (o.y - y) ** 2; if (d < bd) { bd = d; best = t; } }
    return best;
  }
  list.forEach((f) => {
    const el = f.el;
    let down = null;
    el.addEventListener('pointerdown', (e) => {
      down = [e.clientX, e.clientY, performance.now()];
      ptr.x = e.clientX; ptr.y = e.clientY; ptr.vx = ptr.vy = 0; ptr.type = e.pointerType; ptr.inside = true;
      if (e.button > 0) return;
      /* a drag on the water stirs it; a drag above turns the world */
      const r = el.getBoundingClientRect(), v = view(f, r);
      const onSea = f.key === 'shore' && e.clientY > v.y + v.s * 0.3;
      drag = { f, x: e.clientX, y: e.clientY, yaw: f.tyaw, stir: onSea, last: null, lx: e.clientX };
      f.byaw = f.tyaw;
      f.fling = 0;
    });
    el.addEventListener('pointermove', (e) => {
      ptr.vx = clamp(e.clientX - ptr.x, -40, 40); ptr.vy = clamp(e.clientY - ptr.y, -40, 40);
      ptr.x = e.clientX; ptr.y = e.clientY; ptr.type = e.pointerType; ptr.inside = true; ptr.seen = true;
      if (isStill) return;
      if (f.key === 'shore' && lift[2] > 0.5) {
        const w = unprojFor(f, ptr.x, ptr.y), speed = Math.min(Math.hypot(ptr.vx, ptr.vy), 30);
        if (speed > 0.5 && ptr.last && Math.hypot(w.x - ptr.last.x, w.z - ptr.last.z) < 0.5) for (let i = 1; i <= 4; i++) splash(ptr.last.x + (w.x - ptr.last.x) * i / 4, ptr.last.z + (w.z - ptr.last.z) * i / 4, 0.003 + speed * 0.0008);
        ptr.last = w;
      }
      if (f.key === 'shore' && act.ringV < 4) { const v = view(f, el.getBoundingClientRect()); camera(f, v); proj(0.72, 0.98, -0.3); if (Math.hypot(o.x - ptr.x, o.y - ptr.y) < v.s * 0.6) act.ringV += Math.min(0.16, Math.hypot(ptr.vx, ptr.vy) * 0.004); }
      if (drag && drag.f === f && Math.abs(e.clientX - drag.x) > 6 && Math.abs(e.clientX - drag.x) > Math.abs(e.clientY - drag.y) * 0.6) {
        const next = clamp(drag.yaw + (e.clientX - drag.x) / el.clientWidth * 2.6, -0.85, 0.7);
        f.fling = (e.clientX - drag.lx) / el.clientWidth * 0.6; drag.lx = e.clientX; f.tyaw = f.byaw = next;
      }
    });
    el.addEventListener('pointerup', (e) => {
      if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 10 && performance.now() - down[2] < 600) { ptr.x = e.clientX; ptr.y = e.clientY; touch(f.key, e.clientX, e.clientY); }
      down = null;
    });
    el.addEventListener('pointerleave', () => { ptr.inside = false; ptr.last = null; ptr.seen = false; });
    el.addEventListener('pointercancel', () => { ptr.inside = false; down = null; });
  });
  addEventListener('pointerup', () => { if (drag) { if (ptr.type !== 'mouse') ptr.inside = false; drag = null; } });
  addEventListener('pointercancel', () => { drag = null; ptr.inside = false; });

  /* keys: the arrows turn a world; Enter wakes the next thing in it, and says what happened */
  const WAKES = {
    shore: [['post', 'A mooring post knocks and rocks in the shallows.', -0.4, -0.2, 0.0], ['stair', 'Light climbs the stair from the cave to the keep.', 0.45, -0.2, 0.2], ['keep', 'The keep’s windows blaze.', 0.72, 0.5, -0.15], ['ring', 'The pale rings spin faster.', 0.72, 0.98, -0.3], ['shingle', 'The stones of the shingle jump.', -0.1, SEA, 0.75], ['cave', 'An echo of light rolls out of the cave.', 0.36, SEA + 0.1, 0]],
    hill: [['drum', 'The drum beats, and light runs through the hill.'], ['lamp', 'A lamp goes out, or comes back.'], ['ladder', 'A ladder swings.']],
  };
  const next = {};
  list.forEach((f) => f.el.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); f.byaw = clamp(f.byaw + (e.key === 'ArrowLeft' ? -0.18 : 0.18), -0.8, 0.6); if (reduced) { f.yaw = f.byaw; still(f); } emit('announce', 'The view turns ' + (e.key === 'ArrowLeft' ? 'left.' : 'right.')); return; }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    const r = f.el.getBoundingClientRect(); camera(f, view(f, r));
    if (f.key === 'shore' || f.key === 'hill') {
      if (f.key === 'shore') sayAll();
      if (f.key === 'shore' && eye.cave > 0.5) { act.stair = T; splash(0, 0.3, 0.3); emit('did', DID.within); return; }
      const n = (next[f.key] = ((next[f.key] ?? -1) + 1) % WAKES[f.key].length), w = WAKES[f.key][n];
      if (f.key === 'shore') {
        if (reduced) { const s = { post: 1, stair: 3, keep: 3, ring: 4, shingle: 0, cave: 2 }[w[0]]; light(s); return; }
        proj(w[2], w[3], w[4]); const x = o.x, y = o.y; wake(w[0], null, null, x, y); if (w[0] !== 'shingle' && w[0] !== 'post') strike(x, y, 3, 60);
      } else if (w[0] === 'drum') act.drum = T;
      else if (w[0] === 'lamp') { const l = n % act.lamps.length; act.lampT[l] = act.lampT[l] > 0.5 ? 0.05 : 1; if (reduced) { act.lamps[l] = act.lampT[l]; still(f); } }
      else act.ladders.forEach((l) => (l.v += 0.3));
      emit(f.key === 'shore' ? 'did' : 'announce', w[1]);
    } else touch(f.key, r.left + r.width / 2, r.top + r.height / 2);
  }));

  /* ---------- start ---------- */
  function start() {
    if (isStill) {
      doc.classList.add('still');
      list.forEach((f) => { const c = document.createElement('canvas'); c.className = 'print'; c.setAttribute('aria-hidden', 'true'); f.el.prepend(c); f.canvas = c; });
      for (let s = 0; s < 5; s++) { want[s] = 1; lift[s] = 1; sentences[s].setAttribute('aria-pressed', 'true'); }
      stills();
      let w = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - w) > 1) { w = innerWidth; stills(); } });
      emit('still');
      return;
    }
    setupGL(); size();
    addEventListener('resize', () => { if (canvas.clientWidth !== W || canvas.clientHeight !== H) size(); });
    canvas.addEventListener('webglcontextlost', (e) => e.preventDefault());
    canvas.addEventListener('webglcontextrestored', () => { setupGL(); size(); });
    requestAnimationFrame(frame);
  }

  window.AP = {
    start, say, sayAll, fold, light, move, back: () => look(null), sentences, fly: flyFrom,
    on: (fn) => listeners.push(fn),
    still: () => isStill,
    reduced,
    pause(v) { paused = v; },
    lifted: () => want.filter(Boolean).length,
    built: () => lift.every((L) => L >= 1),
    hop(s) { if (isStill) return; act.stair = s === 3 ? T : act.stair; for (let i = 0; i < N; i++) if (base[i].s === s && P[i].placed) { P[i].vy -= 2 + P[i].d * 5; P[i].vx += (P[i].d - 0.5) * 3; } if (s === 4) act.ringV = 3; if (s === 1) act.posts.forEach((p) => (p.v += 2.2)); },
    stats: () => ({ n: N, frames: cost.length, avg: cost.reduce((a, b) => a + b, 0) / (cost.length || 1), max: Math.max(0, ...cost), points: pn, tris: tn / 3, dpr, active }),
  };
})();
