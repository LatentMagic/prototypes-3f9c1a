// The whole table. Three things live here: Delve being played, the table drawing back under the thumb, and the turns after it.
// Without this script, with reduced motion or in a very short window, every piece stands in one still board.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // kept in step with the two moving layouts in table.css
  const PHONE = matchMedia('(prefers-reduced-motion:no-preference) and (max-width:619.98px) and (min-height:540px)');
  const WIDE = matchMedia('(prefers-reduced-motion:no-preference) and (min-width:900px) and (min-height:700px),(prefers-reduced-motion:no-preference) and (min-width:620px) and (max-width:899.98px) and (min-height:940px)');
  const put = (n, c, on) => { if (n.classList.contains(c) !== on) n.classList.toggle(c, on); };
  // wrap each word, keeping the tinted phrase
  const split = (p) => {
    [...p.childNodes].forEach((n) => {
      if (n.nodeType === 1) { if (!n.matches('.ap-sr')) split(n); return; }
      const f = document.createDocumentFragment();
      n.textContent.split(/([ \n]+)/).forEach((w) => {
        if (!w.trim()) { f.append(w); return; }
        const s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.append(s);
      });
      n.replaceWith(f);
    });
    return $$('.w', p);
  };

  // one choice to pause, for the play and for the turns
  let held = still;
  try { held = still || localStorage.getItem('ap-held') === '1'; } catch { /* private window */ }
  const pauses = [], onHold = [];
  const mark = () => pauses.forEach(([b, what]) => {
    b.setAttribute('aria-label', (held ? 'Play the ' : 'Pause the ') + what);
    b.innerHTML = '<i><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + (held ? '<path d="M6 4L20 12L6 20Z"/>' : '<path d="M6 4H10V20H6ZM14 4H18V20H14Z"/>') + '</svg></i>';
  });
  const pause = (b, what) => {
    b.hidden = false; pauses.push([b, what]); mark();
    b.addEventListener('click', () => { held = !held; try { localStorage.setItem('ap-held', held ? '1' : '0'); } catch { /* private window */ } mark(); onHold.forEach((f) => f()); });
  };

  // ---- Delve being played: the words and pauses of ../films/delve.md, set in the page's own type ----
  const lead = $('.pc-lead'), play = $('.play', lead);
  let playing = () => {};
  {
    const el = {}, log = $('.play-l', play), view = $('.play-v', play), comp = $('.play-c', play), typed = $('.ty', play);
    $$('[data-k]', log).forEach((p) => { el[p.dataset.k] = p; });
    const text = (p) => p.textContent.replace(/\s+/g, ' ').trim(), one = text(el.m1), two = text(el.m2);
    const say = (key, at, step, rests = {}) => { let t = at; const w = split(el[key]).map((s, i) => { t += rests[i] || 0; const o = { s, t }; t += step; return o; }); return { at, w, end: w[w.length - 1].t }; };
    const keys = (s, at, stop) => { let t = at; return [...s].map((c, i) => { if (i === stop) t += .5; const n = Math.sin(i * 12.9898) * 43758.5453; t += .045 * (.62 + .76 * (n - Math.floor(n))); return t; }); };
    let T, clock, last = 0, raf = 0, seat = [], words = '', shift = '', seen = false, off = false;
    const plan = () => {
      const k1 = keys(one, 2.4, one.indexOf('with')), send1 = k1[k1.length - 1] + .35;
      const a = say('try', send1 + 1.5, .14), b = say('crab', a.end + .7, .13, { 5: .9, 10: 1.3, 11: .35 });
      const k2 = keys(two, b.end + 4.5, -1), send2 = k2[k2.length - 1] + .35;
      const c = say('sq', send2 + 1, .13, { 14: .35 }), d = say('stays', c.end + .8, .13);
      T = { k1, send1, a, b, k2, send2, c, d, end: d.end + 3.4 };
      clock = b.end + .3; // a visitor arrives on a finished exchange, so the point is there before anything moves
    };
    const seats = () => { seat = [...['open', 'bite', 'm1', 'roll', 'm2'].map((k) => ({ k, y: el[k].offsetTop, b: el[k].offsetTop + el[k].offsetHeight })), ...[T.a, T.b, T.c, T.d].flatMap((x) => x.w.map((w) => ({ w, b: w.s.offsetTop + w.s.offsetHeight })))]; };
    const at = (k) => seat.find((s) => s.k === k).y;
    const draw = () => {
      const t = clock, first = t < T.send1, on = { open: first, bite: first, m1: !first && t < T.send2, roll: t >= T.send1 + .5 && t < T.send2, try: t >= T.a.at - .1 && t < T.send2, crab: t >= T.a.end && t < T.send2, m2: t >= T.send2, sq: t >= T.send2 + .5, stays: t >= T.c.end };
      [T.a, T.b, T.c, T.d].forEach((x) => x.w.forEach((w) => put(w.s, 'up', t >= w.t)));
      put(play, 'lit', (t >= T.a.w[5].t && t < T.send2) || t >= T.c.w[8].t);
      const ks = first ? T.k1 : T.k2, now = first ? one.slice(0, ks.filter((k) => k <= t).length) : t < T.send2 ? two.slice(0, ks.filter((k) => k <= t).length) : '';
      if (now !== words) { words = now; typed.textContent = now; put(comp, 'has', !!now); }
      // the message just sent goes to the top, and the log keeps its last line in sight
      let low = 0; seat.forEach((s) => { if (s.k ? on[s.k] : t >= s.w.t) low = Math.max(low, s.b); });
      const y = Math.max(t >= T.send2 ? at('m2') - 14 : t >= T.send1 ? at('m1') - 14 : 0, low + 12 - view.clientHeight + (now ? comp.offsetHeight + 10 : 0), 0), mv = `translateY(${-Math.round(y)}px)`;
      // what has scrolled off is gone, so no half line is left at the top
      Object.keys(on).forEach((k) => put(el[k], 'up', !!on[k] && el[k].offsetTop > y - 2));
      if (mv !== shift) { shift = mv; log.style.transform = mv; }
      log.style.opacity = t > T.end - .4 ? 0 : 1;
    };
    // a change that should not be seen happening
    const jump = () => { log.style.transition = 'none'; draw(); void log.offsetHeight; log.style.transition = ''; };
    const tick = (n) => {
      clock += Math.min(.1, (n - last) / 1000); last = n;
      if (clock >= T.end) { clock = 0; jump(); } else draw();
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (T) return; plan(); play.classList.add('is-on'); seats(); new ResizeObserver(() => { seats(); draw(); }).observe(view); jump(); };
    const go = () => {
      if (!held && seen && !off) { start(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } } else { cancelAnimationFrame(raf); raf = 0; }
    };
    if (!still) start();
    playing = (on) => { off = !on; go(); };
    onHold.push(go); pause($('.pause', lead), 'play');
    new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; go(); }, { threshold: .15 }).observe(play);
  }

  // ---- the turns: one piece asks, answers and makes its cover's own move, then rests ----
  const list = $('.bd-l'), now = $('.now'), box = $('.now-l'), nowEx = $('.ex', box);
  const all = $$('.pc').filter((p) => $('.ex', p)), src = new Map(all.map((p) => [p, $('.ex', p).innerHTML]));
  let phone = false, order = [], who = null, clock = 0, steps = [], timer = 0, back = false, busy = 0, idle = 0;
  // the next piece in line; a second visit carries on from the last one
  let last = null, landed = false;
  try { last = all.find((p) => p.dataset.id === localStorage.getItem('ap-table')) || null; } catch { /* private window */ }
  const after = (p) => { const n = order[(order.indexOf(p) + 1) % order.length]; return landed && n === lead ? order[1] : n; };
  const fill = (p, fresh) => { // the piece's line, whole or about to be said
    const ex = phone ? nowEx : $('.ex', p);
    ex.innerHTML = src.get(p);
    const w = split($('.an', ex));
    if (phone) box.style.setProperty('--yours', getComputedStyle(p).getPropertyValue('--yours')); // its own cover's colour
    if (phone) $('b', box).textContent = $('h3', p).textContent;
    ex.classList.toggle('is-new', fresh);
    return w;
  };
  const rest = () => { // the piece that spoke goes quiet, its words left whole
    if (!who) return;
    put(who, 'is-on', false); put(who, 'is-lit', false);
    $$('.ex.is-new').forEach((x) => x.classList.remove('is-new'));
  };
  const seat = (p) => { who = p; landed = true; clock = 0; steps = [[2.4, next]]; if (phone) { fill(p, false); put(box, 'is-out', false); } put(p, 'is-lit', true); };
  const next = () => {
    const p = after(phone && landed ? last : who);
    rest(); if (phone) put(box, 'is-out', true);
    who = last = p; landed = false; clock = 0;
    try { localStorage.setItem('ap-table', p.dataset.id); } catch { /* private window */ }
    // its cover moves first, which is what the eye catches; then what was said to it, then its answer
    steps = [[.25, () => { put(p, 'is-lit', true); put(p, 'is-on', true); }], [.6, () => {
      const w = fill(p, true), t0 = clock + .9, step = .13;
      put(box, 'is-out', false);
      w.forEach((s, i) => steps.push([t0 + i * step, () => s.classList.add('up')]));
      steps.push([t0 + w.length * step + 3, next]);
    }]];
  };
  const beat = () => {
    clock += .05;
    const due = steps.filter((s) => s[0] <= clock); steps = steps.filter((s) => s[0] > clock);
    due.sort((a, b) => a[0] - b[0]).forEach((s) => s[1]());
  };
  const turns = () => { // they wait while the page is being scrolled, and stop on request
    const on = back && !busy && !held && !document.hidden;
    if (on && !timer) timer = setInterval(beat, 50);
    if (!on && timer) { clearInterval(timer); timer = 0; }
  };
  onHold.push(turns); pause($('.pause', now), 'turns');
  document.addEventListener('visibilitychange', turns);
  box.addEventListener('click', () => { if (who) $('h3 a', who).click(); }); // the line is part of its piece, so it opens it

  // ---- drawing back. Delve gives up its room and every other piece moves up into it, so no piece ever covers another ----
  // On a phone the table is exactly as far back as the thumb has drawn it, and the scroll comes to rest on one end or the other (scroll-snap in table.css).
  // With a wheel there is no thumb to follow: the first notch sets it off and it finishes by itself.
  const first = $('#games'), bd = $('.bd'), others = $$('.bd-l>:not(.pc-lead)'), tx = $('.tx', lead), art = $('.win img', lead);
  const mix = (a, b, q) => a + (b - a) * q, soft = (x) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
  let M = null, p = -1, speed = 0, raf = 0, then = 0;
  const measure = () => {
    [lead, tx, play, art, ...others].forEach((n) => { n.removeAttribute('style'); });
    M = null; p = -1; speed = 0; cancelAnimationFrame(raf); raf = 0;
    if (!phone && !WIDE.matches) return;
    const box = (n) => ({ x: n.offsetLeft, y: n.offsetTop, w: n.offsetWidth, h: n.offsetHeight }), at = others.map(box), g = parseFloat(getComputedStyle(list).columnGap);
    const near = box(lead), beside = box($('.pc-salvage')), far = phone ? { ...box($('.pc-guess')), y: beside.y } : { x: near.x, y: near.y, w: box($('.pc-guess')).w, h: box($('.pc-guess')).h };
    // a piece above rides on Delve's top edge, one below hangs from its bottom edge, one beside it keeps to that side
    const rows = at.map((b) => (b.y < far.y - 1 ? 'up' : b.y > far.y + 1 ? (phone || b.x < near.x + near.w - 1 ? 'down' : '') : b.x < far.x ? 'left' : 'right'));
    M = { near, far, rows, g, band: play.offsetTop, bar: tx.offsetHeight, end: phone ? tx.offsetHeight : $('.pc-guess .tx').offsetHeight };
    M.run = phone ? near.y + near.h - far.y - far.h : 200;
    bd.style.setProperty('--run', M.run + 'px');
  };
  const place = (q) => {
    const { near: a, far: b, rows, g } = M, x = mix(a.x, b.x, q), y = mix(a.y, b.y, q), w = mix(a.w, b.w, q), h = mix(a.h, b.h, q), bar = mix(M.bar, M.end, q), out = (1 - q) * g * 3;
    lead.style.cssText = `width:${w.toFixed(2)}px;height:${h.toFixed(2)}px;transform:translate(${(x - a.x).toFixed(2)}px,${(y - a.y).toFixed(2)}px)`;
    // the chat slides down off the picture and is gone behind Delve's name by the time the table is a little over half way back
    play.style.transform = `translateY(${((h - 2 - bar - M.band) * soft(q / .62)).toFixed(2)}px) scale(${(w / a.w).toFixed(4)})`;
    tx.style.height = bar.toFixed(2) + 'px'; tx.style.setProperty('--q', q.toFixed(3)); art.style.setProperty('--q', q.toFixed(3));
    const move = { up: [0, y - b.y], down: [0, y + h - b.y - b.h], left: [x - b.x - out, y + h / 2 - b.y - b.h / 2], right: [x + w - b.x - b.w + (phone ? out : 0), phone ? y + h / 2 - b.y - b.h / 2 : 0] };
    others.forEach((n, i) => { const m = move[rows[i]]; n.style.transform = q === 1 || !m ? '' : `translate(${m[0].toFixed(2)}px,${m[1].toFixed(2)}px)`; });
  };
  const show = (q) => {
    if (q === p) return;
    p = q; place(q);
    put(list, 'is-out', q > .02); put(list, 'is-going', q > 0 && q < 1); put(list, 'is-far', q > .5);
    if (back !== (q === 1)) {
      back = q === 1; put(list, 'is-back', back);
      if (back) seat(phone ? lead : who || after(last)); else rest();
    }
    turns(); playing(q < .08 && !busy);
  };
  const glide = (n) => { // eases off and lands without a bounce, and turns round from wherever it is
    const to = goal(), dt = Math.min(.034, (n - then) / 1000), k = 12; then = n;
    speed += (k * k * (to - p) - 2 * k * speed) * dt;
    const q = p + speed * dt;
    if (Math.abs(to - q) < .003 && Math.abs(speed) < .05) { speed = 0; raf = 0; show(to); return; }
    show(Math.min(1, Math.max(0, q))); raf = requestAnimationFrame(glide);
  };
  const goal = () => (scrollY > (p > .5 ? 16 : 24) ? 1 : 0);
  const read = (now) => {
    if (!M) return;
    if (phone) show(Math.min(1, Math.max(0, scrollY / M.run)));
    else if (now === true || p < 0) { cancelAnimationFrame(raf); raf = 0; speed = 0; show(goal()); }
    else if (!raf && goal() !== p) { then = performance.now(); raf = requestAnimationFrame(glide); }
  };
  const settle = () => {
    phone = PHONE.matches; rest(); back = false; who = null;
    all.forEach((x) => { $('.ex', x).innerHTML = src.get(x); });
    if (phone) fill(lead, false);
    measure();
    // on a phone the turns read across the table, row by row
    order = phone ? [...all].sort((a, b) => { const o = (n) => (n === lead && M ? M.far.y * 9 + M.far.x : n.offsetTop * 9 + n.offsetLeft); return o(a) - o(b); }) : all;
    read(true); if (M) first.removeAttribute('id'); else { first.id = 'games'; bd.style.removeProperty('--run'); } list.classList.add('is-set');
  };
  addEventListener('scroll', () => {
    busy = 1; read(); turns(); playing(false);
    clearTimeout(idle); idle = setTimeout(() => { busy = 0; turns(); playing(p < .08); }, 260);
  }, { passive: true });
  let size = '';
  const fit = () => { const s = [bd.offsetWidth, list.offsetHeight, PHONE.matches, WIDE.matches].join(); if (s !== size) { size = s; settle(); } };
  fit(); new ResizeObserver(fit).observe(bd);
  addEventListener('pageshow', () => read(true));
  // "Games" in the header means the whole table, or the first puzzle where the board stands still
  const games = () => { if (M && location.hash === '#games') scrollTo(0, M.run); };
  addEventListener('hashchange', games);
  addEventListener('click', (e) => { if (e.target.closest('a[href$="#games"]')) setTimeout(games); });
  addEventListener('load', () => { if (performance.getEntriesByType('navigation')[0]?.type === 'navigate') setTimeout(games); });
  // a piece reached by keyboard while it is out of sight brings the table back
  list.addEventListener('focusin', (e) => { if (M && p < 1 && !lead.contains(e.target) && e.target.matches(':focus-visible')) scrollTo(0, M.run); });

  // ---- a piece opens into its page, and the page goes back into its piece ----
  const file = (u) => new URL(u, location.href).pathname.split('/').pop() || 'index.html';
  let pressed;
  addEventListener('click', (e) => { pressed = e.target.closest('.pc') || (e.target.closest('.now-l') && who); });
  addEventListener('pageswap', (e) => { if (e.viewTransition && pressed) pressed.style.viewTransitionName = 'piece'; });
  addEventListener('pagereveal', async (e) => {
    if (!e.viewTransition) return;
    e.viewTransition.ready.catch(() => {}); // a second, faster page change skips the first
    const from = window.navigation?.activation?.from?.url, to = from && $$('.pc').find((x) => { const a = $('h3 a', x); return a && file(a.href) === file(from); });
    if (to) to.style.viewTransitionName = 'piece';
    try { await e.viewTransition.finished; } catch { /* skipped */ }
    if (to) to.style.viewTransitionName = '';
  });
  addEventListener('pageshow', () => { $$('.pc').forEach((x) => { x.style.viewTransitionName = ''; }); });
})();
