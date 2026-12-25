// The galley's passage. It only ever sails on: each line you reach finds it nearer, and going back does not bring it back.
// Without this file the water is level, the galley waits on the first line, and it is in the picture.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let hushed = false, at = 0, stir = 0, clock = 0, last = 0, going = false;
  const still = () => reduced.matches || hushed;
  const place = (ship, x, y, turn, size = 1) => ship.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${turn.toFixed(2)}) scale(${size})`);
  const show = (el, yes) => el.setAttribute('visibility', yes ? 'visible' : 'hidden');
  const DEG = 180 / Math.PI;

  // A line of water. A slow swell runs through it the way the galley is going, and a scroll stirs it up.
  const line = (el, { size, rest, drift, wait }) => {
    const ship = $('.ship', el), path = $('path', el);
    return { el, t: 0, draw(here) {
      const w = el.clientWidth, h = el.clientHeight, level = h - 8, col = el.parentNode.clientWidth, wide = innerWidth > 719;
      const swell = (wide ? 2.6 : 2.2) + stir, k = 2 * Math.PI / (wide ? 300 : 190), p = clock * 1.15;
      const y = (x) => level - swell * (1 - Math.exp(-Math.max(0, x) / 60)) * (.8 * Math.sin(k * x + p) + .2 * Math.sin(1.7 * k * x + 1.6 * p + 1));
      let d = 'M-2 ' + level;
      for (let x = 0; x < w + 12; x += 6) d += `L${x} ${y(x).toFixed(2)}`;
      path.setAttribute('d', d + `V${h + 4}H-2Z`);
      const t = Math.max(0, this.t - wait), s = size(wide) / 160, stop = rest(col, wide);
      show(ship, here && (still() || t > 0));
      const x = still() && !this.t ? stop : stop - drift(col, wide) * (1 - Math.exp(-t / 45)) + (w + 90 * s - stop) * Math.exp(-t / 1.9);
      const span = 40 * s;
      place(ship, x, (y(x - span) + y(x + span)) / 2 + 2 * s, Math.atan2(y(x + span) - y(x - span), 2 * span) * DEG * .8 + 1.6 * Math.sin(clock * .9), s);
    } };
  };

  // The top of the painted wave, and of the line it runs on into, in the picture's own units.
  const WAVE = [[1000, 452], [1020, 446.8], [1040, 441.8], [1060, 437.5], [1080, 434.2], [1100, 432.9], [1120, 433.4], [1140, 435.2], [1160, 437.6], [1180, 440.8], [1200, 444.6], [1220, 448.7], [1240, 452.6], [1260, 456], [1280, 458.7], [1300, 460.8], [1320, 462.6], [1340, 463.7], [1360, 463.8], [1380, 462.6], [1400, 459.8], [1420, 455.5], [1440, 450], [1460, 443.8], [1480, 437.6], [1500, 432.5], [1520, 429.6], [1540, 429.1], [1560, 430.1], [1580, 432.7], [1599, 437.2], [1625, 444], [1660, 451], [1700, 454], [1750, 452.5], [1820, 450.5], [1900, 451], [9999, 451]];
  const top = (x) => { const i = Math.max(1, WAVE.findIndex((p) => p[0] >= x)), [a, b] = [WAVE[i - 1], WAVE[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };
  const REST = 1130, EDGE = 1198, FULL = 1481, BOW = 85;
  const el = $('.bay'), lit = $('#lit rect'), unlit = $('#unlit rect'), ebb = $('#ebb'), ships = [...el.querySelectorAll('.ship')];
  let moored = false, ride = 1; // once the film beside the picture is paused, the galley comes to rest too
  // It touches the picture's edge, and the picture's colour runs out over it and along the wave until the picture is whole.
  const bay = { el, t: 0, draw(here) {
    const r = el.getBoundingClientRect(), from = 392 + (document.documentElement.clientWidth - r.left) / r.width * 1089 + 80, long = 3.4 + (from - REST) / 175;
    const done = still(), u = done ? 1 : Math.min(1, this.t / long), x = from + (REST - from) * (1 - (1 - u) ** 2.2);
    const touch = long * (1 - ((EDGE + BOW - REST) / (from - REST)) ** (1 / 2.2)), v = done ? 1 : Math.min(1, Math.max(0, (this.t - touch) / 3)), edge = EDGE + (FULL - EDGE) * v * v * (3 - 2 * v);
    lit.setAttribute('width', edge - 392); unlit.setAttribute('x', edge);
    ebb.setAttribute('x1', edge); ebb.setAttribute('x2', edge + 500);
    const bow = top(x - 45), stern = top(x + 45), rock = ride * (1.7 * Math.sin(clock * 1.05) + stir * 1.1 * Math.sin(clock * 2.6));
    ships.forEach((s) => { show(s, here || done); place(s, x, (bow + stern + 2 * top(x)) / 4 + .5, Math.atan2(stern - bow, 90) * 40 + rock); });
  } };

  const lines = [
    line($('.is-far'), { size: (wide) => wide ? 48 : 34, rest: (col, wide) => col - (wide ? 60 : 70), drift: (col, wide) => wide ? 330 : col < 330 ? 60 : col * .6, wait: 1.6 }),
    line($('.is-near'), { size: () => 44, rest: (col) => col * .74, drift: (col) => col * .5, wait: 0 }),
    bay];

  const all = () => lines.forEach((l, i) => l.draw(i === at));
  const paint = () => lines.forEach((l, i) => { if (l.on) l.draw(i === at); });
  const tick = (now) => {
    const dt = Math.min(.05, (now - last) / 1000); last = now; clock += dt; stir *= Math.exp(-dt / 1.5); ride += ((moored ? 0 : 1) - ride) * Math.min(1, dt * 2);
    lines.forEach((l, i) => { if (l.on && i === at) l.t += dt; });
    paint();
    if (going = !still() && lines.some((l) => l.on)) requestAnimationFrame(tick);
  };
  const wake = () => { if (still()) return all(); if (!going) { going = true; last = performance.now(); requestAnimationFrame(tick); } };

  // One sail at a time: it is never taken from a line you can still see.
  const sail = () => { const to = lines.findLastIndex((l) => l.ready); if (to > at && !lines[at].on) { at = to; all(); } wake(); };
  const watch = (what, l, key, rootMargin, threshold) => new IntersectionObserver(([e]) => { l[key] = threshold ? e.intersectionRatio >= threshold : e.isIntersecting; sail(); }, { rootMargin, threshold }).observe(what);
  lines.forEach((l) => watch(l.el, l, 'on', '-64px 0px 0px', 0));
  watch(lines[1].el, lines[1], 'ready', '-64px 0px -84px', .9);
  watch($('.berth'), bay, 'ready', '-64px 0px -92px', .95);

  let y = scrollY;
  addEventListener('scroll', () => { stir = Math.min(5.4, stir + Math.abs(scrollY - y) * .018); y = scrollY; }, { passive: true });
  addEventListener('resize', wake);

  if (!reduced.matches) {
    const PLAY = 'M4 2.5l9 5.5-9 5.5z', PAUSE = 'M3.5 2.5h3.2v11H3.5zM9.3 2.5h3.2v11H9.3z';
    const signs = lines.slice(0, 2).map((l) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'hush'; b.setAttribute('aria-label', 'Still the water'); b.setAttribute('aria-pressed', false);
      b.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${PAUSE}"/></svg>`;
      b.addEventListener('click', () => { hushed = !hushed; signs.forEach((s) => { s.setAttribute('aria-pressed', hushed); $('path', s).setAttribute('d', hushed ? PLAY : PAUSE); }); wake(); });
      return l.el.appendChild(b);
    });
    $('#play .film-b').addEventListener('click', () => { moored = $('#play video').paused; });
  }
  all();
})();
