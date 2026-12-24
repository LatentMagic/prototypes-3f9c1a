/* The worlds, as data. A formation is a list of targets (where each letter goes) plus the solid shapes it stands on.
   Units: x right, y up, z towards you. Nothing here draws. */
(function () {
  'use strict';
  let seed = 7;
  const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const rr = (a, b) => a + R() * (b - a);
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const SEA = -0.46;
  const N = (x, y) => Math.sin(x * 7.1 + y * 3.3) * 0.5 + Math.sin(x * 13.7 - y * 11.9) * 0.3 + Math.sin(x * 29 + y * 23) * 0.2;

  /* ---------- world one: the shore, from the five sentences ---------- */
  const ridge = (x) => (x < 0.02 ? SEA : 0.3 + 0.09 * Math.sin(x * 9) + 0.05 * Math.sin(x * 23) - (x < 0.22 ? (0.22 - x) * 2.6 : 0));
  const inCave = (x, y) => { const dx = (x - 0.36) / 0.2, dy = (y - SEA) / 0.34; return dx * dx + dy * dy < 1; };
  const faceZ = (x, y) => -0.12 + 0.13 * N(x, y * 1.7) + (x - 0.4) * 0.12 - (y - SEA) * 0.18;
  const shoreEdge = (x) => 0.62 + 0.14 * Math.sin(x * 2.4) - x * 0.18;
  const POSTS = [[-0.62, 0.22, 0.3], [-0.4, -0.02, 0.22], [-0.52, 0.42, 0.36], [-0.16, 0.3, 0.26], [-0.24, -0.18, 0.18]];
  const RING = 'pale rings of light spin slowly against the stars   ';

  function shore(texts, density) {
    seed = 7;
    const pts = [], ci = [0, 0, 0, 0, 0];
    const k = density; /* >1 means finer and more letters */
    function add(s, x, y, z, col, size, kind, extra) {
      const t = texts[s];
      const p = { s, x, y, z, c: hex(col), size, kind: kind || 0, ch: t[ci[s]++ % t.length], d: R(), ph: R() * 6.28 };
      if (extra) Object.assign(p, extra);
      pts.push(p);
      return p;
    }
    const lsz = (v) => v / Math.pow(k, 0.7);
    /* cliff: strata in rows, lit from upper left by the rings */
    const rowH = 0.025 / k, colW = 0.025 / k;
    for (let row = 0; row * rowH < 0.92; row++) {
      const y = SEA + row * rowH;
      for (let x = 0.02; x < 1.3; x += colW) {
        const xx = x + rr(-0.006, 0.006), yy = y + rr(-0.004, 0.004) + 0.02 * N(x * 1.3, row * rowH * 6);
        if (yy > ridge(xx) || inCave(xx, yy)) continue;
        const edge = ridge(xx) - yy < 0.035;
        const lit = 0.5 + 0.5 * N(xx * 2.2, yy * 3.1) + (yy - 0) * 0.35;
        add(2, xx, yy, faceZ(xx, yy), edge ? '#f4eefc' : lit > 0.74 ? '#d3c2e3' : lit > 0.45 ? '#a390b2' : lit > 0.2 ? '#7c6e93' : '#5d5274', lsz(edge ? 0.042 : 0.036), 0);
      }
    }
    for (let i = 0; i < 70 * k; i++) { const a = Math.PI * (i / (70 * k - 1)), x = 0.36 + Math.cos(a) * 0.207, y = SEA + Math.sin(a) * 0.348; add(2, x, y, faceZ(x, y) + 0.05, '#efe9f8', lsz(0.036), 6); }
    for (let i = 0; i < 100 * k; i++) { const a = Math.PI * R(), q = R(), x = 0.36 + Math.cos(a) * 0.19 * (1 - q * 0.6), y = SEA + Math.sin(a) * 0.32 * (1 - q * 0.55); add(2, x, y, -0.3 - q * 0.2, '#2f5a70', lsz(0.03), 6); }
    /* stair: climbs from inside the cave, out and up the face */
    const legs = [[0.36, SEA + 0.05, 0.55, -0.2], [0.55, -0.2, 0.31, 0.02], [0.31, 0.02, 0.62, 0.3]];
    legs.forEach(([x0, y0, x1, y1], n) => {
      const steps = 12;
      for (let i = 0; i < steps; i++) {
        const u = i / steps, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, z = faceZ(x, y) + 0.12 - (n === 0 && u < 0.4 ? 0.22 * (1 - u / 0.4) : 0);
        const tread = Math.round(6 * k);
        for (let j = 0; j < tread; j++) add(3, x + (x1 - x0) / steps * (j / tread), y + rr(-0.003, 0.003), z + 0.02 + rr(-0.006, 0.006), '#ffd27a', lsz(0.034), 3, { n: n * steps + i });
        for (let j = 0; j < tread * 0.6; j++) add(3, x + (x1 - x0) / steps, y + (y1 - y0) / steps * (j / (tread * 0.6)), z + 0.02, '#c58a34', lsz(0.03), 3, { n: n * steps + i });
      }
    });
    /* keep: a broken tower, a lesser one, and the wall between */
    const tower = (cx, cz, rad, y0, h, broken, front) => {
      const step = 0.027 / k;
      for (let row = 0; row < h / step; row++) {
        const y = y0 + row * step;
        for (let a = 0.02; a < Math.PI * 2; a += step / rad) {
          const aa = a + (row % 2) * step / rad / 2;
          if (Math.sin(aa) < -0.35) continue; /* the far side is never seen */
          const br = broken ? 0.07 * Math.max(0, Math.sin(aa * 2 + 1)) + 0.02 * Math.sin(aa * 9) : 0;
          if (y > y0 + h - br) continue;
          const win = front && Math.abs(y - (y0 + h * 0.55)) < 0.032 && Math.abs(aa - 1.75) < 0.2;
          const l = Math.cos(aa - 2.4);
          add(3, cx + Math.cos(aa) * rad, y, cz + Math.sin(aa) * rad, win ? '#ffd23a' : l > 0.5 ? '#f2ebe0' : l > -0.2 ? '#bdb4a8' : '#7b736a', win ? lsz(0.05) : lsz(0.031), win ? 7 : 0);
        }
      }
      for (let a = 0.2; a < Math.PI * 2; a += 0.6) {
        if (Math.sin(a) < -0.35 || (broken && Math.sin(a * 2 + 1) > 0)) continue;
        for (let j = 0; j < 6; j++) add(3, cx + Math.cos(a + (j % 3) * 0.1) * rad, y0 + h + 0.012 + (j > 2 ? 1 : 0) * 0.026, cz + Math.sin(a + (j % 3) * 0.1) * rad, '#f2ebe0', lsz(0.03), 0);
      }
    };
    tower(0.72, -0.3, 0.15, 0.24, 0.5, true, true);
    tower(1.02, -0.22, 0.095, 0.2, 0.32, false, true);
    for (let row = 0; row < 6 * k; row++) for (let x = 0.47; x < 0.58; x += 0.027 / k) add(3, x, 0.26 + row * 0.027 / k, -0.2, '#8d857b', lsz(0.03), 0);
    /* shingle: a curved beach in front */
    for (let i = 0; i < 620 * k * k; i++) {
      const x = rr(-1.3, 1.25), e = shoreEdge(x), z = e + R() * R() * 0.5, wet = z - e < 0.1;
      add(0, x, SEA + 0.012 + R() * 0.022, z, wet ? '#9db6c6' : R() < 0.5 ? '#9a9388' : '#6a645c', rr(0.024, 0.046) / Math.pow(k, 0.7), 8);
    }
    /* wrack along the tideline */
    for (let i = 0; i < 110 * k; i++) { const a = R() * 6.28, q = Math.sqrt(R()); add(0, -0.3 + Math.cos(a) * q * 0.22, SEA + 0.04 + R() * 0.05 * (1 - q), 0.82 + Math.sin(a) * q * 0.09, R() < 0.55 ? '#4fa97a' : '#a8794a', lsz(0.038), 5); }
    /* stars */
    for (let i = 0; i < 150 * k; i++) add(4, rr(-2.3, 2.3), rr(0.0, 1.75), rr(-1.9, -1.1), R() < 0.15 ? '#ffffff' : '#aeabc9', rr(0.022, 0.05) / Math.sqrt(k), 2);
    /* mooring posts */
    POSTS.forEach(([x, z, h], post) => {
      const sp = 0.023 / k;
      for (let y = SEA; y < SEA + h; y += sp) for (let j = 0; j < 4; j++) { const a = j * 1.57 + y * 4; add(1, x + Math.cos(a) * 0.022 + (y - SEA) * (post % 2 ? 0.05 : -0.04), y, z + Math.sin(a) * 0.022, y > SEA + h - 0.045 ? '#ffd9a6' : j < 2 ? '#c8955f' : '#86623e', lsz(0.035), 9, { post }); }
    });
    /* sea, swallowing toward the cave */
    const nx = Math.round(60 * k), nz = Math.round(26 * k);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const x = -1.4 + i * 2.8 / (nx - 1) + (j % 2) * 1.4 / (nx - 1), z = -0.15 + j * 0.98 / (nz - 1);
      if (z > shoreEdge(x) - 0.02) continue;
      if (x > 0.02 && z < faceZ(x, SEA) + 0.03 && !inCave(x, SEA + 0.01)) continue;
      add(2, x + rr(-0.006, 0.006), SEA, z + rr(-0.008, 0.008), '#3fa8a4', lsz(0.034), 1);
    }
    /* the pale rings above the keep, with their own sentence written round them */
    [[0.3, 0, '#ffffff'], [0.55, 1, '#d8ccfa']].forEach(([rad, ring, col]) => {
      const step = 0.048 / rad / k * (1 + ring * 0.08);
      let i = ring * 17;
      for (let a = 0; a < 6.283 - step / 2; a += step, i++) add(4, 0, 0, 0, col, lsz(0.056 - ring * 0.003), 4, { a: -a, rad, ring }).ch = RING[i % RING.length];
    });
    return pts;
  }

  /* solid shapes under the letters, so the world reads as a place. Each face: s (its sentence), v (x,y,z triples), c (colour). */
  function shoreSolids() {
    const F = [];
    const face = (s, c, ...v) => F.push({ s, c: hex(c), v });
    const step = 0.05;
    for (let x = 0.02; x < 1.34; x += step) for (let y = SEA; y < 0.46; y += step) {
      const x1 = x + step, y1a = Math.min(y + step, ridge(x)), y1b = Math.min(y + step, ridge(x1));
      if (y >= ridge(x) && y >= ridge(x1)) continue;
      if (inCave(x + step / 2, y + step / 2)) continue;
      const l = 0.5 + 0.5 * N((x + step / 2) * 2.2, (y + step / 2) * 3.1) + (y) * 0.35;
      const c = l > 0.74 ? '#685782' : l > 0.45 ? '#51446a' : l > 0.2 ? '#3d3354' : '#2f2842';
      const yb = Math.min(y, ridge(x)), yc = Math.min(y, ridge(x1));
      const Z = (a, b) => faceZ(a, b) - 0.05;
      face(2, c, x, yb, Z(x, yb), x1, yc, Z(x1, yc), x1, y1b, Z(x1, y1b));
      face(2, c, x, yb, Z(x, yb), x1, y1b, Z(x1, y1b), x, y1a, Z(x, y1a));
    }
    /* the dark of the cave */
    for (let i = 0; i < 20; i++) {
      const a = Math.PI * i / 20, b = Math.PI * (i + 1) / 20;
      face(2, '#0c1216', 0.36, SEA, -0.45, 0.36 + Math.cos(a) * 0.215, SEA + Math.sin(a) * 0.35, -0.42, 0.36 + Math.cos(b) * 0.215, SEA + Math.sin(b) * 0.35, -0.42);
    }
    const cyl = (cx, cz, rad, y0, h, broken) => {
      for (let i = 0; i < 14; i++) {
        const a = -0.4 + 4 * i / 14, b = -0.4 + 4 * (i + 1) / 14;
        const top = (t) => y0 + h - (broken ? 0.07 * Math.max(0, Math.sin(t * 2 + 1)) + 0.02 * Math.sin(t * 9) : 0);
        const l = Math.cos((a + b) / 2 - 2.4);
        const c = l > 0.5 ? '#a89d8f' : l > -0.2 ? '#776d64' : '#453e39';
        const r = rad - 0.012;
        const p = (t, y) => [cx + Math.cos(t) * r, y, cz + Math.sin(t) * r];
        face(3, c, ...p(a, y0 - 0.1), ...p(b, y0 - 0.1), ...p(b, top(b)));
        face(3, c, ...p(a, y0 - 0.1), ...p(b, top(b)), ...p(a, top(a)));
      }
    };
    cyl(0.72, -0.3, 0.15, 0.24, 0.5, true);
    cyl(1.02, -0.22, 0.095, 0.2, 0.32, false);
    /* battlements, a door and lit windows, so the tower reads as a tower */
    const box = (c, x, y, z, w, h) => { face(3, c, x - w, y, z, x + w, y, z, x + w, y + h, z); face(3, c, x - w, y, z, x + w, y + h, z, x - w, y + h, z); };
    [[0.72, -0.3, 0.15, 0.74, true], [1.02, -0.22, 0.095, 0.52, false]].forEach(([cx, cz, rad, top, broken]) => {
      for (let a = 0.35; a < 2.9; a += 0.62) if (!broken || Math.sin(a * 2 + 1) <= 0.2) box(Math.cos(a - 2.4) > 0.2 ? '#b9ae9f' : '#6d645c', cx + Math.cos(a) * rad, top - 0.01, cz + Math.sin(a) * rad, 0.022, 0.055);
    });
    box('#ffc53a', 0.695, 0.49, -0.144, 0.022, 0.07); box('#ffc53a', 1.0, 0.38, -0.122, 0.014, 0.045); box('#1c1715', 0.73, 0.24, -0.143, 0.032, 0.1);
    face(3, '#665d55', 0.46, 0.24, -0.23, 0.6, 0.24, -0.23, 0.6, 0.41, -0.23);
    face(3, '#665d55', 0.46, 0.24, -0.23, 0.6, 0.41, -0.23, 0.46, 0.41, -0.23);
    /* beach */
    for (let x = -1.45; x < 1.3; x += 0.11) {
      const x1 = x + 0.11;
      face(0, '#2b2825', x, SEA, shoreEdge(x) - 0.03, x1, SEA, shoreEdge(x1) - 0.03, x1, SEA - 0.02, shoreEdge(x1) + 0.3);
      face(0, '#2b2825', x, SEA, shoreEdge(x) - 0.03, x1, SEA - 0.02, shoreEdge(x1) + 0.3, x, SEA - 0.02, shoreEdge(x) + 0.3);
    }
    return F;
  }

  /* ---------- inside the sea cave: the same letters, one for one. Arches recede to a stair and a way up. ---------- */
  const FLOOR = -0.62, LAYERS = 6;
  const archAt = (l, a, out) => {
    const hw = 1.1 - l * 0.085 + out, ht = 1.72 - l * 0.085 + out, n = 1 + 0.07 * Math.sin(a * 7 + l * 2.3) + 0.04 * Math.sin(a * 17 + l);
    return [0.07 * Math.sin(l * 1.9) + Math.cos(a) * hw * n, FLOOR - 0.06 + Math.pow(Math.max(0, Math.sin(a)), 0.7) * ht * n, 0.5 - l * 0.4];
  };
  const STAIR = [[-0.42, FLOOR, -1.0], [0.22, -0.34, -1.25], [-0.2, -0.08, -1.45], [0.24, 0.17, -1.6], [0.02, 0.36, -1.75]];
  const DOOR = [0.04, 0.55, -1.85, 0.27];
  const ROCK = [['#efe3d6', '#7d6b90'], ['#e9c9a4', '#73608a'], ['#e3bd93', '#8a6f8c'], ['#eec08a', '#94728a'], ['#f4c686', '#a07a84'], ['#ffd08a', '#ad8580']];
  function inside(base) {
    seed = 53;
    let stair = 0, ring = 0;
    const rings = base.filter((p) => p.kind === 4).length;
    return base.map((p) => {
      const t = { ch: p.ch, ph: p.ph, s: p.s };
      const set = (x, y, z, c, size, kind) => Object.assign(t, { x, y, z, c: hex(c), size, kind: kind || 0 });
      if (p.kind === 2) { const a = R() * 6.28, q = Math.sqrt(R()) * DOOR[3] * 0.92; return set(DOOR[0] + Math.cos(a) * q, DOOR[1] + Math.sin(a) * q, DOOR[2] + 0.02, R() < 0.3 ? '#ffffff' : '#b9c2ea', rr(0.016, 0.03), 2); }
      if (p.kind === 4) { t.a = (ring++ / rings) * 6.283; return set(0, 0, 0, '#e4dcff', 0.04, 14); }
      if (p.kind === 3) {
        const i = stair++, u = (i % 397) / 397, leg = Math.min(3, Math.floor(u * 4)), f = u * 4 - leg, a = STAIR[leg], b = STAIR[leg + 1];
        const step = Math.floor(f * 9) / 9;
        t.n = leg * 9 + Math.floor(f * 9);
        return set(a[0] + (b[0] - a[0]) * (step + rr(0, 0.11)), a[1] + (b[1] - a[1]) * step + rr(0, 0.014), a[2] + (b[2] - a[2]) * step + 0.03, i % 5 ? '#ffd27a' : '#fff0c4', 0.036, 3);
      }
      if (p.kind === 1) { const z = rr(-1.7, 0.95), x = rr(-1.15, 1.15) * (1 - Math.max(0, -z) * 0.22); return set(x, FLOOR, z, Math.abs(x) < 0.3 && z < -0.5 ? '#c9a566' : '#3fa8a4', 0.034, 1); }
      if (p.kind === 8 || p.kind === 5) { const side = R() < 0.5 ? -1 : 1, z = rr(-0.9, 0.8); return set(side * (rr(0.72, 1.12) + z * 0.05), FLOOR + R() * R() * 0.12, z, R() < 0.5 ? '#9a9388' : '#5f7f70', rr(0.028, 0.048), 0); }
      const l = Math.floor(R() * LAYERS), a = R() * Math.PI, out = R() < 0.3 ? rr(0, 0.015) : R() * R() * 0.26, at = archAt(l, a, out);
      return set(at[0], at[1], at[2] + 0.015, ROCK[l][out < 0.02 ? 0 : 1], out < 0.02 ? 0.038 : 0.031, 0);
    });
  }
  function insideSolids() {
    const F = [];
    const face = (c, ...v) => F.push({ s: 2, c: hex(c), v });
    const quad = (c, a, b, d, e) => { face(c, ...a, ...b, ...d); face(c, ...a, ...d, ...e); };
    quad('#2a1c1c', [-0.9, FLOOR, -2], [0.9, FLOOR, -2], [0.9, 1.0, -2], [-0.9, 1.0, -2]);
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * 6.283, b = (i + 1) / 24 * 6.283, [x, y, z, r] = DOOR;
      face('#17233f', x, y, z, x + Math.cos(a) * r, y + Math.sin(a) * r, z, x + Math.cos(b) * r, y + Math.sin(b) * r, z);
      quad('#e8a552', [x + Math.cos(a) * r, y + Math.sin(a) * r, z + 0.01], [x + Math.cos(b) * r, y + Math.sin(b) * r, z + 0.01], [x + Math.cos(b) * (r + 0.035), y + Math.sin(b) * (r + 0.035), z + 0.01], [x + Math.cos(a) * (r + 0.035), y + Math.sin(a) * (r + 0.035), z + 0.01]);
    }
    /* each arch is a silhouette: darkest at your shoulder, warmest by the stair */
    const BODY = ['#14101c', '#1f182b', '#2d2139', '#3e2b40', '#523744', '#694546'];
    const LIP = ['#3a2f52', '#4a3a5e', '#5e4566', '#77526a', '#946268', '#b57a62'];
    for (let l = 0; l < LAYERS; l++) for (let i = 0; i < 28; i++) {
      const a = Math.PI * i / 28, b = Math.PI * (i + 1) / 28;
      quad(LIP[l], archAt(l, a, 0), archAt(l, b, 0), archAt(l, b, 0.06), archAt(l, a, 0.06));
      quad(BODY[l], archAt(l, a, 0.06), archAt(l, b, 0.06), archAt(l, b, 0.26), archAt(l, a, 0.26));
      quad(BODY[l], archAt(l, a, 0.26), archAt(l, b, 0.26), archAt(l, b, 0.6), archAt(l, a, 0.6));
      F[F.length - 2].fade = [1, 1, 0]; F[F.length - 1].fade = [1, 0, 0];
    }
    quad('#0e2a2e', [-1.6, FLOOR - 0.03, 1.1], [1.6, FLOOR - 0.03, 1.1], [0.8, FLOOR - 0.03, -2], [-0.8, FLOOR - 0.03, -2]);
    for (let leg = 0; leg < 4; leg++) for (let i = 0; i < 9; i++) {
      const a = STAIR[leg], b = STAIR[leg + 1], p = (u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
      const q = p(i / 9), r = p((i + 1.15) / 9);
      quad(i % 2 ? '#a96f35' : '#c48843', [q[0], q[1] - 0.075, q[2]], [r[0], q[1] - 0.075, q[2]], [r[0], q[1], q[2]], [q[0], q[1], q[2]]);
    }
    return F;
  }

  /* ---------- world two: under the hill ---------- */
  const TUN = [
    [[-0.78, 0.46], [-0.72, 0.16], [-0.3, 0.1], [0.04, -0.14], [-0.42, -0.27], [-0.52, -0.52]],
    [[-0.3, 0.1], [0.34, 0.2], [0.72, 0.0], [0.98, 0.02]],
    [[0.04, -0.14], [0.46, -0.24], [0.5, -0.5], [0.16, -0.6]],
  ];
  const HALL = { x: 0.08, y: -0.6, rx: 0.36, ry: 0.17 };
  const ground = (x) => 0.42 + 0.1 * Math.cos(x * 2.1) + 0.025 * Math.sin(x * 11);
  function segDist(x, y, a, b) {
    const dx = b[0] - a[0], dy = b[1] - a[1];
    const t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy), 0, 1);
    return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t);
  }
  const hollow = (x, y) => {
    let d = 9;
    for (const line of TUN) for (let i = 0; i < line.length - 1; i++) d = Math.min(d, segDist(x, y, line[i], line[i + 1]) - 0.085);
    const h = (Math.hypot((x - HALL.x) / HALL.rx, (y - HALL.y) / HALL.ry) - 1) * HALL.ry;
    return Math.min(d, h);
  };
  const LAMPS = [[-0.62, 0.2], [-0.06, 0.04], [0.5, 0.17], [-0.4, -0.22], [0.47, -0.36], [-0.14, -0.53], [0.32, -0.55]];
  const LADDERS = [[-0.77, 0.45, -0.72, 0.13], [-0.45, -0.25, -0.52, -0.55], [0.47, -0.22, 0.5, -0.5]];

  function hill(count) {
    seed = 31;
    const pts = [];
    const add = (x, y, z, col, size, kind, extra) => pts.push(Object.assign({ x, y, z, c: hex(col), size, kind: kind || 0, ph: R() * 6.28 }, extra || {}));
    const k = Math.sqrt(count / 6200);
    /* grass along the hill */
    for (let x = -1.3; x < 1.3; x += 0.011 / k) for (let j = 0; j < 2; j++) add(x + rr(-0.006, 0.006), ground(x) + j * 0.022 + rr(0, 0.012), rr(-0.06, 0.06), R() < 0.3 ? '#8fe0b4' : '#4cc38a', 0.032 / k, 10);
    /* lamps */
    LAMPS.forEach(([x, y], n) => {
      for (let i = 0; i < 30 * k * k; i++) { const a = R() * 6.28, q = Math.sqrt(R()); add(x + Math.cos(a) * q * 0.028, y + Math.sin(a) * q * 0.04, -0.1 + rr(-0.02, 0.02), q < 0.55 ? '#fff0b8' : '#e5a63b', 0.038 / k, 11, { lamp: n }); }
      for (let i = 1; i < 6; i++) add(x, y + 0.04 + i * 0.012, -0.1, '#6d5a40', 0.022 / k, 11, { lamp: n });
    });
    /* ladders */
    LADDERS.forEach(([x0, y0, x1, y1], n) => {
      for (let i = 0; i <= 26 * k; i++) { const u = i / (26 * k); for (const side of [-0.038, 0.038]) add(x0 + (x1 - x0) * u + side, y0 + (y1 - y0) * u, -0.04, '#e0a86c', 0.03 / k, 12, { lad: n, u }); }
      for (let r = 1; r < 8; r++) { const u = r / 8; for (let j = -2; j <= 2; j++) add(x0 + (x1 - x0) * u + j * 0.013, y0 + (y1 - y0) * u, -0.04, '#b88655', 0.028 / k, 12, { lad: n, u }); }
    });
    /* the drum */
    for (let i = 0; i < 46 * k; i++) { const a = i / (46 * k) * 6.283; add(HALL.x + Math.cos(a) * 0.09, HALL.y - 0.02 + Math.sin(a) * 0.03, 0.02 + Math.sin(a) * 0.04, '#f2ebe0', 0.033 / k, 13); add(HALL.x + Math.cos(a) * 0.09, HALL.y - 0.1 + Math.sin(a) * 0.03, 0.02 + Math.sin(a) * 0.04, '#d66847', 0.033 / k, 13); }
    for (let i = 0; i < 80 * k; i++) add(HALL.x + rr(-0.088, 0.088), HALL.y - rr(0.035, 0.095), 0.06, i % 3 ? '#a8492f' : '#d66847', 0.03 / k, 13);
    /* a crooked tree and a few stars */
    const branch = (x, y, a, len, depth) => {
      const x1 = x + Math.cos(a) * len, y1 = y + Math.sin(a) * len;
      for (let i = 0; i < 12 * len * 6 * k; i++) { const u = i / (12 * len * 6 * k); add(x + (x1 - x) * u + rr(-0.005, 0.005) * depth, y + (y1 - y) * u, -0.02 + rr(-0.02, 0.02), '#a390b2', (0.022 + depth * 0.004) / k, 10); }
      if (depth > 1) { branch(x1, y1, a + rr(0.35, 0.8), len * 0.72, depth - 1); branch(x1, y1, a - rr(0.3, 0.7), len * 0.68, depth - 1); }
    };
    branch(0.62, ground(0.62) + 0.01, 1.75, 0.22, 4);
    for (let i = 0; i < 130 * k; i++) add(rr(-2.2, 2.2), rr(0.55, 1.7), rr(-1.8, -1), R() < 0.2 ? '#ffffff' : '#9d9ab8', rr(0.022, 0.046) / Math.sqrt(k), 2);
    /* a moon */
    for (let i = 0; i < 170 * k * k; i++) { const a = R() * 6.28, q = Math.sqrt(R()) * 0.13; const x = -0.55 + Math.cos(a) * q, y = 0.95 + Math.sin(a) * q; if (Math.hypot(x + 0.49, y - 0.99) < 0.11) continue; add(x, y, -0.6, '#f2ebe0', 0.038 / k, 10); }
    /* tunnel rims, then the earth itself */
    const rim = 0.017 / k;
    for (let y = -0.82; y < 0.55; y += rim) for (let x = -1.3; x < 1.3; x += rim) {
      const d = hollow(x, y);
      if (d > 0 && d < rim * 1.15 && y < ground(x) - 0.02) add(x, y, 0.035, '#e8c79c', 0.026 / k, 0);
    }
    const need = count - pts.length;
    let cell = Math.sqrt(2.35 / Math.max(500, need));
    for (let row = 0, y = -0.84; y < 0.56; y += cell, row++) for (let x = -1.3 + (row % 2) * cell / 2; x < 1.3; x += cell) {
      const xx = x + rr(-0.004, 0.004), yy = y + 0.016 * N(x, row * 0.13);
      if (yy > ground(xx) - 0.012 || hollow(xx, yy) < rim) continue;
      const depth = ground(xx) - yy, band = Math.sin(depth * 17 + N(xx * 2, 0) * 1.6);
      const near = hollow(xx, yy) < 0.06;
      add(xx, yy, 0.02 + 0.025 * N(xx * 2, yy * 2), near ? '#c08a68' : depth < 0.07 ? '#b98a5e' : band > 0.45 ? '#9a604e' : band > -0.3 ? '#774646' : '#593a46', cell * 1.42, 0);
    }
    return pts;
  }
  function hillSolids() {
    const F = [];
    const face = (c, ...v) => F.push({ s: 0, c: hex(c), v });
    const st = 0.04;
    for (let x = -1.32; x < 1.32; x += st) for (let y = -0.84; y < 0.56; y += st) {
      const cx = x + st / 2, cy = y + st / 2;
      if (cy > ground(cx)) continue;
      const open = hollow(cx, cy) < 0;
      const z = open ? -0.22 : -0.02;
      const depth = ground(cx) - cy, band = Math.sin(depth * 17 + N(cx * 2, 0) * 1.6);
      const c = open ? '#140e0d' : band > 0.45 ? '#412825' : band > -0.3 ? '#331f22' : '#291b22';
      const top = (a) => Math.min(y + st, ground(a));
      face(c, x, y, z, x + st, y, z, x + st, top(x + st), z);
      face(c, x, y, z, x + st, top(x + st), z, x, top(x), z);
    }
    return F;
  }

  window.AP_SCENE = { inside, insideSolids, DOOR, shore, shoreSolids, hill, hillSolids, SEA, POSTS, HALL, LAMPS, faceZ, shoreEdge, inCave, ground, hex };
})();
