// The board. Without this script every piece stands in one still grid and the play shows its finished first exchange.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const icon = (held) => '<i><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + (held ? '<path d="M6 4L20 12L6 20Z"/>' : '<path d="M6 4H10V20H6ZM14 4H18V20H14Z"/>') + '</svg></i>';
  // one pause button for a film or a play: it runs while seen, and stops on request
  const player = (box, button, run, what) => {
    let held = still, seen = false;
    const go = () => run(!held && seen && !box.dataset.off);
    const mark = () => { button.setAttribute('aria-label', (held ? 'Play the ' : 'Pause the ') + what); button.innerHTML = icon(held); };
    button.hidden = false; mark();
    button.addEventListener('click', () => { held = !held; mark(); go(); });
    new IntersectionObserver((e) => { seen = e[e.length - 1].isIntersecting; go(); }, { threshold: .15 }).observe(box);
    return go;
  };

  $$('.film-w').forEach((f) => {
    const v = $('video', f);
    if (still) { v.poster = v.dataset.still; v.load(); }
    player(f, $('.pause', f), (on) => { if (on) v.play().catch(() => {}); else v.pause(); }, 'film');
  });

  // ---- the play: the words and pauses of ../films/delve.md, set in the page's own type ----
  let quiet = () => {};
  $$('.play').forEach((play) => {
    const el = {}, log = $('.play-l', play), view = $('.play-v', play), comp = $('.play-c', play), typed = $('.ty', play);
    $$('[data-k]', log).forEach((p) => { el[p.dataset.k] = p; });
    const text = (p) => p.textContent.replace(/\s+/g, ' ').trim(), one = text(el.m1), two = text(el.m2);
    const split = (p) => { // wrap each word, keeping the lit phrase
      [...p.childNodes].forEach((n) => {
        if (n.nodeType === 1) { split(n); return; }
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((w) => { if (!w.trim()) { f.append(w); return; } const s = document.createElement('span'); s.className = 'w'; s.textContent = w; f.append(s); });
        n.replaceWith(f);
      });
      return $$('.w', p);
    };
    const say = (key, at, step, rests = {}) => { let t = at; const w = split(el[key]).map((s, i) => { t += rests[i] || 0; const o = { s, t }; t += step; return o; }); return { key, at, w, end: w[w.length - 1].t }; };
    const keys = (s, at, pause) => { let t = at; return [...s].map((c, i) => { if (i === pause) t += .5; const n = Math.sin(i * 12.9898) * 43758.5453; t += .045 * (.62 + .76 * (n - Math.floor(n))); return t; }); };
    let T, clock, last = 0, raf = 0, seat = [];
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
    const set = (n, c, on) => { if (n.classList.contains(c) !== on) n.classList.toggle(c, on); };
    let words = '', shift = '';
    const draw = () => {
      const t = clock, first = t < T.send1, on = { open: first, bite: first, m1: !first && t < T.send2, roll: t >= T.send1 + .5 && t < T.send2, try: t >= T.a.at - .1 && t < T.send2, crab: t >= T.a.end && t < T.send2, m2: t >= T.send2, sq: t >= T.send2 + .5, stays: t >= T.c.end };
      [T.a, T.b, T.c, T.d].forEach((x) => x.w.forEach((w) => set(w.s, 'up', t >= w.t)));
      set(play, 'lit', (t >= T.a.w[5].t && t < T.send2) || t >= T.c.w[8].t);
      const ks = first ? T.k1 : T.k2, now = first ? one.slice(0, ks.filter((k) => k <= t).length) : t < T.send2 ? two.slice(0, ks.filter((k) => k <= t).length) : '';
      if (now !== words) { words = now; typed.textContent = now; set(comp, 'has', !!now); }
      // the message just sent goes to the top, and the log keeps its last line in sight
      let low = 0; seat.forEach((s) => { if (s.k ? on[s.k] : t >= s.w.t) low = Math.max(low, s.b); });
      const y = Math.max(t >= T.send2 ? at('m2') - 14 : t >= T.send1 ? at('m1') - 14 : 0, low + 12 - view.clientHeight + (now ? comp.offsetHeight + 10 : 0), 0), mv = `translateY(${-Math.round(y)}px)`;
      // what has scrolled off is gone, so no half line is left at the top
      Object.keys(on).forEach((k) => set(el[k], 'up', !!on[k] && el[k].offsetTop > y - 2));
      if (mv !== shift) { shift = mv; log.style.transform = mv; }
      log.style.opacity = t > T.end - .4 ? 0 : 1;
    };
    const tick = (n) => {
      clock += Math.min(.1, (n - last) / 1000); last = n;
      if (clock >= T.end) { clock = 0; log.style.transition = 'opacity .25s linear'; draw(); void log.offsetHeight; log.style.transition = ''; } else draw();
      raf = requestAnimationFrame(tick);
    };
    const start = () => { if (T) return; plan(); play.classList.add('is-on'); seats(); new ResizeObserver(() => { seats(); draw(); }).observe(view); log.style.transition = 'none'; draw(); void log.offsetHeight; log.style.transition = ''; };
    if (!still) start();
    const go = player(play, $('.pause', play.parentElement), (on) => { if (on) { start(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } } else { cancelAnimationFrame(raf); raf = 0; } }, 'play');
    if (play.closest('.pc-lead')) quiet = (off) => { if (off) play.dataset.off = 1; else delete play.dataset.off; go(); };
  });

  // on a phone the start row sits under Delve, so it is moved there for the keyboard too
  const lead = $('.pc-lead'), row = $('.go');
  if (lead) {
    const phone = matchMedia('(max-width:619.98px)'), li = document.createElement('li');
    li.className = 'go-li'; li.setAttribute('role', 'presentation');
    const seat = () => { if (phone.matches) { li.append(row); lead.after(li); } else if (li.isConnected) { $('.big').after(row); li.remove(); } };
    phone.addEventListener('change', seat); seat();
  }

  // ---- drawing back: one timed move between two finished states, never a half-way one ----
  const LIVE = matchMedia('(prefers-reduced-motion:no-preference) and (min-width:900px) and (min-height:700px),(prefers-reduced-motion:no-preference) and (min-width:620px) and (max-width:899.98px) and (min-height:940px)');
  const bd = $('.bd'), pin = $('.bd-pin');
  if (bd) {
    let back = false, kept = false;
    const far = () => pin.getBoundingClientRect().top - bd.getBoundingClientRect().top;
    const set = (b, now) => {
      if (b === back) return;
      back = b; if (now) pin.classList.add('is-set');
      pin.classList.toggle('is-back', b); quiet(b);
      if (now) { void pin.offsetHeight; requestAnimationFrame(() => requestAnimationFrame(() => pin.classList.remove('is-set'))); }
    };
    const read = (now) => {
      if (!LIVE.matches) { kept = false; set(false, true); return; }
      const d = far(); if (d > 50) kept = false;
      if (d > 50) set(true, now); else if (d < 12 && !kept) set(false, now);
    };
    addEventListener('scroll', () => read(false), { passive: true });
    LIVE.addEventListener('change', () => read(true));
    addEventListener('pageshow', () => read(true));
    read(true);
    // a covered piece reached by keyboard is uncovered first
    pin.addEventListener('focusin', (e) => { if (LIVE.matches && !back && e.target.closest('.pc-roost,.pc-start,.pc-pass,.pc-keep')) { kept = true; set(true, false); } });
  }

  // ---- a piece opens into its page, and the page goes back into its piece ----
  const file = (u) => new URL(u, location.href).pathname.split('/').pop() || 'index.html';
  const seatOf = (u) => $$('.pc').find((p) => { const a = $('h3 a', p); return a && file(a.href) === file(u); });
  let pressed;
  addEventListener('click', (e) => { pressed = e.target.closest('.pc'); });
  addEventListener('pageswap', (e) => {
    if (!e.viewTransition || !pressed) return;
    $$('.lead').forEach((l) => { l.style.viewTransitionName = 'none'; }); pressed.style.viewTransitionName = 'piece';
  });
  addEventListener('pagereveal', async (e) => {
    if (!e.viewTransition) return;
    e.viewTransition.ready.catch(() => {}); // a second, faster page change skips the first
    const from = window.navigation?.activation?.from?.url, p = !$('.lead') && from && seatOf(from);
    if (p) p.style.viewTransitionName = 'piece';
    try { await e.viewTransition.finished; } catch { /* skipped */ }
    if (p) p.style.viewTransitionName = '';
  });
  addEventListener('pageshow', () => { $$('.pc,.lead').forEach((p) => { p.style.viewTransitionName = ''; }); });

  // ---- the Pass: what is open to you ----
  $$('.pick button').forEach((b) => b.addEventListener('click', () => {
    $('.pbd').dataset.show = b.dataset.v; $$('.pick button').forEach((x) => x.setAttribute('aria-pressed', x === b));
  }));

  // ---- How to start: the app you use, and the game you came for ----
  const line = $('[data-line]');
  if (line) {
    const NAMES = { delve: 'Delve', guess: 'Guess', accuse: 'Accuse', where: 'Where', salvage: 'Salvage', chain: 'Chain', common: 'Common' }, PASS = ['where', 'salvage', 'chain', 'common'];
    const from = new URLSearchParams(location.search), q = from.get('game');
    const set = (g) => {
      line.textContent = NAMES[g] ? `Play ${NAMES[g]} on After Pixels` : 'Play After Pixels';
      line.closest('button').setAttribute('aria-label', 'Copy: ' + line.textContent);
      $$('.gpick button').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.g || '') === (NAMES[g] ? g : '')));
      $('[data-pass]').hidden = !PASS.includes(g) || g === q; // the line at the top already says it for the game they came for
      if (PASS.includes(g)) $('[data-pass-g]').textContent = NAMES[g];
    };
    $$('.gpick button').forEach((b) => b.addEventListener('click', () => set(b.dataset.g)));
    set(q);
    if (NAMES[q]) {
      const h = $('[data-for]'); h.hidden = false;
      if (!PASS.includes(q)) h.textContent = q === 'delve' ? 'Your first adventure is free, start to finish.' : `${NAMES[q]} is free every day.`;
      else h.innerHTML = `${NAMES[q]} needs <a href="pass.html">the Pass</a>, £3 a month.`;
    }
    const apps = $$('.apps button');
    apps.forEach((b) => b.addEventListener('click', () => {
      apps.forEach((x) => x.setAttribute('aria-pressed', x === b));
      $$('[data-app]').forEach((x) => x.classList.toggle('is-on', x.dataset.app === b.dataset.a));
      $('[data-app-name]').textContent = b.dataset.a === 'other' ? 'your AI app' : b.textContent;
    }));
    (apps.find((b) => b.dataset.a === from.get('app')) || apps[0]).click(); // often picked already, on the page before
    $$('.addr button').forEach((b) => b.addEventListener('click', async () => {
      const c = $('code', b.parentElement);
      try { await navigator.clipboard.writeText(c.textContent); } catch { getSelection().selectAllChildren(c); return; }
      b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy'; }, 2400);
    }));
  }
})();
