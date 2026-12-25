// The sentence builds the keep: each phrase puts the thing it names in its place, and then the sun comes up. Told once.
// And a wind off the sea, which stirs a cape on the first screen and a loose rope in the keep.
// Without this file, or with reduced motion, both pictures are simply whole and still.
(() => {
  const $ = (s) => document.querySelector(s);
  const still = matchMedia('(prefers-reduced-motion: reduce)'), short = matchMedia('(max-height: 479.98px)');
  const scene = $('.scene'), view = $('.view'), bar = $('.bar'), rope = $('.rope'), cape = $('.cape'), pic = $('.hero .pic');

  // The wind. It blows only over a picture that is on screen, and a press on either picture stills it.
  const cloth = cape.lastElementChild, at = cloth.getAttribute('points').split(' ').map(Number), hushes = [...document.querySelectorAll('.hush')], seen = new Set();
  let held = false, frame = 0, then = 0, t = 0, swing = 0;
  const blow = (now) => {
    frame = requestAnimationFrame(blow);
    if (now - then < 30) return; // slow enough that every other frame will do
    t += Math.min(now - then, 50) / 1000; then = now;
    const gust = .72 + .2 * Math.sin(t * .53) + .16 * Math.sin(t * 1.31 + 1);
    if (seen.has(pic)) {
      let p = '';
      for (let i = 0; i < at.length; i += 2) {
        const d = Math.max(0, (570 - at[i]) / 87), a = 9 * gust * d ** 1.7;
        p += `${(at[i] + a * .4 * Math.cos(d * 3.6 - t * 2.9)).toFixed(1)} ${(at[i + 1] + a * Math.sin(d * 3.8 - t * 2.9)).toFixed(1)} `;
      }
      cloth.setAttribute('points', p);
    }
    if (seen.has(view)) {
      swing *= .976;
      const a = 9 * gust + swing, x = (s) => (550.5 + a * s ** 1.5 * Math.sin(t * 1.9 - s * .9)).toFixed(1);
      rope.setAttribute('d', `M550.5 476C550.5 575 ${x(.62)} 670 ${x(1)} 772`);
    }
  };
  const weather = () => {
    const on = !held && !still.matches && seen.size;
    if (on && !frame) { then = performance.now(); frame = requestAnimationFrame(blow); }
    if (!on && frame) { cancelAnimationFrame(frame); frame = 0; }
    cape.toggleAttribute('hidden', still.matches);
    hushes.forEach((b) => { b.hidden = still.matches; b.setAttribute('aria-pressed', held); });
  };
  const io = new IntersectionObserver((es) => { es.forEach((e) => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); weather(); });
  io.observe(pic); io.observe(view);
  hushes.forEach((b) => b.addEventListener('click', () => { held = !held; weather(); }));
  still.addEventListener('change', weather);
  weather();

  // The keep. A phrase is reached when this much of the picture is clear of the header and the button at the foot.
  const AT = [.34, .72, .86, .97];
  let has = -1, moved = 0, told = 0, timer = 0, y = scrollY, speed = 0;
  const set = (n) => { has = n; told = performance.now(); for (let i = 1; i < 5; i++) scene.classList.toggle('has-' + i, i <= n); };
  const whole = () => { scene.classList.remove('is-live', 'is-quick', 'has-1', 'has-2', 'has-3', 'has-4'); clearTimeout(timer); removeEventListener('scroll', look); removeEventListener('resize', look); };
  const step = () => {
    timer = 0;
    const r = view.getBoundingClientRect(), foot = innerHeight - (bar.classList.contains('is-on') ? bar.offsetHeight : 0);
    if (r.bottom < 0 || still.matches || short.matches) return whole();
    if (r.top > innerHeight) { if (has) { set(0); scene.classList.remove('is-quick'); scene.classList.add('is-live'); } return; }
    if (has < 0) return whole();
    if (has > 3) { timer = setTimeout(whole, 3200); return; }
    const now = performance.now(), clear = (Math.min(r.bottom, foot) - Math.max(r.top, 64)) / r.height;
    // Once it has begun, a thumb at rest lets the sentence finish by itself. Past a flick, or leaving at the top, it is told in the same order, quicker.
    const rest = has && now - moved > 420, leaving = r.top < 60, fast = !rest && (leaving || speed > 1.5);
    const due = leaving || ((rest || fast) && clear >= AT[0]) ? 4 : fast && clear > .05 ? 1 : AT.filter((a) => clear >= a).length;
    if (due > has && (!has || now - told >= (rest ? has === 3 ? 760 : 640 : fast ? 100 : 380))) {
      scene.classList.toggle('is-quick', fast);
      set(has + 1);
      if (has === 1) swing = 26;
    }
    if (has) timer = setTimeout(step, 50);
  };
  const look = () => { const now = performance.now(); speed = Math.abs(scrollY - y) / Math.max(now - moved, 8); moved = now; y = scrollY; if (!timer) step(); };
  Promise.all([...view.querySelectorAll('img')].map((i) => i.decode())).then(() => { addEventListener('scroll', look, { passive: true }); addEventListener('resize', look); look(); }).catch(() => {});
})();
