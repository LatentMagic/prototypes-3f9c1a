// Second thoughts. Without this script, or with reduced motion, every line stands finished.
// In Delve a plain line is typed, rubbed out and thought of again; then a spark leaves the player's words and lands on the same words
// in the answer. A finger throws the same spark, and each puzzle throws a small one as it is reached.
// The first try, "I attack the bandit", is ours, not from a saved play; it is never sent and never answered.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LIVE = matchMedia('(prefers-reduced-motion:no-preference) and (min-width:900px) and (min-height:700px),(prefers-reduced-motion:no-preference) and (min-width:620px) and (max-width:899.98px) and (min-height:940px)'); // as in ../1-alt/board.css
  const EASE = 'cubic-bezier(.16,1,.3,1)'; // --ease
  let back = false, look = () => {}, drawn = () => {};
  document.addEventListener('touchstart', () => {}, { passive: true }); // without a listener, Safari on a phone never shows :active

  // on a phone the start row sits under Delve, so it is moved there for the keyboard too
  const lead = $('.pc-lead'), row = $('.go');
  if (lead) {
    const phone = matchMedia('(max-width:619.98px)'), li = document.createElement('li');
    li.className = 'go-li'; li.setAttribute('role', 'presentation');
    const seat = () => { if (phone.matches) { li.append(row); lead.after(li); } else if (li.isConnected) { $('.big').after(row); li.remove(); } };
    phone.addEventListener('change', seat); seat();
  }

  if (!still) {
    const wrap = (n, name) => { const s = document.createElement('span'); s.className = name; s.append(n); return s; };
    const letters = (el) => { // each letter of a lit phrase, numbered
      let i = 0; const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), found = [];
      while (walk.nextNode()) found.push(walk.currentNode);
      found.forEach((t) => t.replaceWith(...[...t.data].map((c) => { if (!c.trim()) return c; const s = wrap(c, 'c'); s.style.setProperty('--i', i++); return s; })));
      return $$('.c', el);
    };

    // ---- the spark: thrown from one place to another, it falls as a thrown thing does ----
    const thrower = (host, size) => {
      const canvas = document.createElement('canvas'), g = canvas.getContext('2d'); canvas.className = 'embers';
      let list = [], hot, warm;
      const frame = (now) => {
        const k = canvas.width / canvas.clientWidth; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
        const was = list; list = []; list.unshift(...was.filter((e) => e(now))); // one that lands may add flecks
        if (list.length) requestAnimationFrame(frame); else canvas.remove();
      };
      const dot = (x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
      return (from, to, lift, ms, land, flecks = 0) => {
        if (!canvas.isConnected) {
          host.append(canvas); const k = Math.min(3, devicePixelRatio || 1); canvas.width = canvas.clientWidth * k; canvas.height = canvas.clientHeight * k;
          const css = getComputedStyle(canvas); hot = css.color; warm = css.borderTopColor; requestAnimationFrame(frame);
        }
        const box = canvas.getBoundingClientRect(), ax = from.x - box.left, ay = from.y - box.top, bx = to.x - box.left, by = to.y - box.top;
        const drop = by - ay, high = Math.max(lift, lift - drop), v = 2 * high + 2 * Math.sqrt(high * high + high * drop);
        const at = (u) => [ax + (bx - ax) * u, ay - v * u + (drop + v) * u * u];
        let t0, down = false;
        list.push((now) => {
          t0 ??= now; const u = (now - t0) / ms, n = 14, tail = .24;
          g.strokeStyle = warm;
          for (let i = n; i > 0; i--) { const q = Math.max(0, u - tail * i / n), z = Math.min(1, u - tail * (i - 1) / n); if (z > q) { g.globalAlpha = .8 * (1 - (i - .5) / n); g.lineWidth = 2 * size * (1 - .8 * i / n); g.beginPath(); g.moveTo(...at(q)); g.lineTo(...at(z)); g.stroke(); } }
          g.globalAlpha = 1; g.fillStyle = hot;
          if (u < 1) dot(...at(Math.max(0, u)), size * Math.min(1, .4 + u * 5));
          if (u >= 1 && !down) { // what is knocked off as it lands: a few square flecks that go up and go out
            down = true; land();
            for (let i = 0; i < flecks; i++) { const x = bx + [2, -11, 8, -5, 15][i], up = [26, 15, 19, 31, 13][i], life = [620, 480, 560, 760, 430][i], side = [-3, -6, 4, 5, 6][i], late = [0, 40, 70, 150, 110][i]; list.push((t) => { const p = (t - now - late) / life; if (p >= 1) return false; if (p < 0) return true; const e = 1 - (1 - p) ** 2, w = 2.4 * (1 - p * .5); g.globalAlpha = 1 - p * p; g.fillStyle = p < .35 ? hot : warm; g.fillRect(x + side * e - w / 2, by - 5 - up * e - w / 2, w, w); g.globalAlpha = 1; return true; }); }
          }
          return u < 1 + tail;
        });
      };
    };
    const middle = (el) => { const r = el.getClientRects()[0]; return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
    // the colour catches where the spark lands, and runs both ways from there
    const catches = (cs, x, y, pace) => {
      const far = cs.map((c) => { const p = middle(c); return Math.hypot(p.x - x, p.y - y); }), near = far.indexOf(Math.min(...far));
      cs.forEach((c, i) => { const css = getComputedStyle(c), own = c.closest('.y') ? css.getPropertyValue('--yours') : css.color, hot = css.getPropertyValue('--hot'); c.animate([{ color: css.color }, { color: hot, offset: .16 }, { color: hot, offset: .3 }, { color: own }], { duration: 900, delay: Math.abs(i - near) * pace, fill: 'backwards' }); });
    };

    // ---- Delve ----
    const play = $('.play');
    if (play) {
      const card = play.parentElement, log = $('.play-l', play), was = $('.was', play), me = $('.me', play), roll = $('.roll', play), an = $('.an', play), box = $('.play-c', play), ty = $('.ty', play), button = $('.pause', card);
      const line = me.textContent, first = play.dataset.first, phrase = $('.y', me).textContent, p0 = line.indexOf(phrase), p1 = p0 + phrase.length;
      const split = (n) => [...n.childNodes].forEach((c) => { if (c.nodeType === 1) split(c); else c.replaceWith(...c.data.split(/(\s+)/).map((w) => (w.trim() ? wrap(w, 'w') : w))); });
      split(an);
      const words = $$('.w', an), beard = $$('.y .w', an).at(-1), lit = letters($('.y', an)), spark = $('.from', me), struck = letters(spark);
      const toss = thrower(play, 2.6);
      let run = [], i = 0, t = 0, last = 0, raf = 0, held = false, on = false, told = root.classList.contains('is-told'), sendAt = 0;

      const show = (s, n) => { // the letters in the box; the ones that will come back are lit as they are typed
        while (ty.childNodes.length > n) ty.lastChild.remove();
        for (let k = ty.childNodes.length; k < n; k++) ty.append(s === line && k >= p0 && k < p1 ? wrap(s[k], 'y') : document.createTextNode(s[k]));
        box.classList.toggle('is-full', n > 0);
      };
      const clear = () => { $$('.up', play).forEach((x) => x.classList.remove('up')); an.classList.remove('is-lit'); box.classList.remove('is-sent'); play.classList.remove('is-key'); show('', 0); };
      const finish = () => { on = false; told = true; clear(); play.dataset.at = 'told'; log.style.transform = ''; root.classList.remove('is-told'); try { sessionStorage.setItem('second', 1); } catch { /* private window */ } };
      const ask = () => { clear(); play.dataset.at = 'was'; log.style.transform = `translateY(${was.offsetHeight}px)`; };
      const send = () => { // the words leave the box and rise to their place
        const a = ty.getBoundingClientRect(), b = me.getBoundingClientRect(), css = getComputedStyle(me), pad = parseFloat(getComputedStyle(ty).paddingTop);
        const from = `translate(${a.left - b.left - parseFloat(css.paddingLeft)}px,${a.top + pad - b.top - parseFloat(css.paddingTop)}px)`;
        play.dataset.at = 'said'; log.style.transform = ''; show('', 0); box.classList.remove('is-sent');
        me.animate([{ transform: from }, { transform: 'none' }], { duration: 560, easing: EASE });
      };
      const plan = () => {
        // [when, what]; the gaps between keys are uneven, as a hand's are, and the same every time
        run = []; i = 0; t = 0; let at = 0, k = 0;
        const uneven = () => { const n = Math.sin(++k * 12.9898) * 43758.5453; return .66 + .7 * (n - Math.floor(n)); };
        const wait = (s) => { at += s; }, act = (f) => run.push([at, f]);
        const type = (s, from, pace, stops = {}) => { act(() => play.classList.add('is-key')); for (let j = from; j < s.length; j++) { wait((stops[j] || 0) + pace * uneven() * (s[j - 1] === ' ' ? 1.4 : 1)); act(() => show(s, j + 1)); } run.push([at + .3, () => play.classList.remove('is-key')]); };
        wait(.9); type(first, 0, .05);
        wait(.6); for (let j = first.length - 1; j > 1; j--) { act(() => show(first, j)); wait(j === first.length - 1 ? .2 : .03); } // one key, a breath, then the key held down
        wait(.6); type(line, 2, .04, { [line.indexOf(' and set')]: .2, [line.indexOf('beard')]: .22 });
        wait(.3); act(() => box.classList.add('is-sent')); wait(.11); sendAt = at; act(send);
        wait(.5); act(() => roll.classList.add('up'));
        wait(.5); act(() => $('b', roll).classList.add('up'));
        wait(.3);
        const seen = words.filter((w) => w.offsetParent), fly = .62; let lands = at;
        seen.forEach((w) => {
          if (w === beard) { // the sentence says "leaps to", waits, and the spark gets there with the word
            lands = at + .2; run.push([lands - fly, () => { catches(struck, 0, 0, 16); toss(middle(spark), middle(beard), 15, fly * 1000, () => { if (play.dataset.at !== 'said') return; const m = middle(beard); an.classList.add('is-lit'); beard.classList.add('up'); catches(lit, m.x, m.y, 26); }, 5); }]);
            at = lands + .32; return;
          }
          act(() => w.classList.add('up')); wait(/\.$/.test(w.textContent) ? .42 : .095);
        });
        wait(.9); act(finish);
        run.sort((a, b) => a[0] - b[0]);
      };
      const tick = (n) => { raf = 0; if (!on) return; t += Math.min(.1, (n - last) / 1000); last = n; while (on && i < run.length && run[i][0] <= t) run[i++][1](); raf = raf || (on ? requestAnimationFrame(tick) : 0); };
      const wake = () => { if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
      const start = () => { ask(); plan(); on = true; wake(); };

      const mark = () => { button.setAttribute('aria-label', held ? 'Play the typing' : 'Pause the typing'); button.innerHTML = '<i><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + (held ? 'M6 4L20 12L6 20Z' : 'M6 4H10V20H6ZM14 4H18V20H14Z') + '"/></svg></i>'; };
      button.hidden = false; mark();
      button.addEventListener('click', () => { held = !held; root.classList.toggle('is-held', held); mark(); if (held) finish(); else start(); }); // stopped, the whole exchange is there to read

      // a touch on the chat: while the line is being typed it is sent; after that, a spark flies from the finger
      play.addEventListener('click', (e) => {
        if (held || back) return;
        if (on && t < sendAt) { show(line, line.length); while (run[i][0] < sendAt) i++; t = sendAt; return; }
        if (!on && told) toss({ x: e.clientX, y: e.clientY }, middle(beard), 26, 460, () => { const m = middle(beard); catches(lit, m.x, m.y, 22); }, 5);
      });

      look = () => {
        const r = play.getBoundingClientRect(), high = innerHeight, part = back ? 0 : (Math.min(r.bottom, high) - Math.max(r.top, 64)) / r.height;
        if (on && part < .15) { if (back) setTimeout(() => { if (on && back) finish(); }, 200); else finish(); }
        if (!on && !told && !held && part > .5) start();
      };
      if (told) finish(); else ask();
      addEventListener('scroll', () => look(), { passive: true });
      addEventListener('resize', () => { if (!on && !told) ask(); look(); });
      addEventListener('pageshow', () => { look(); wake(); });
      look();
    }

    // ---- the puzzles: your word is thrown into the answer, once as it is reached, and again under a hand ----
    const tiles = $$('.home .pc').filter((p) => $('.ex', p)).map((el) => {
      const from = $('.me .y', el), to = $('.an .y', el), cs = letters(to), toss = thrower(el, 1.7); let busy = false;
      const leap = () => {
        if (busy || root.classList.contains('is-held')) { el.classList.remove('is-dim'); return; }
        busy = true; el.classList.add('is-dim'); seen.unobserve($('.ex', el));
        toss(middle(from), middle(to), 9, 400, () => { const m = middle(to); el.classList.remove('is-dim'); catches(cs, m.x, m.y, 22); setTimeout(() => { busy = false; }, 500); });
      };
      el.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') leap(); });
      el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') leap(); });
      el.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) leap(); });
      return { el, leap, below: $('.ex', el).getBoundingClientRect().bottom > innerHeight };
    });
    let next = 0;
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      seen.unobserve(e.target); const x = tiles.find((q) => q.el.contains(e.target)), now = performance.now(); next = Math.max(now, next + 170); setTimeout(x.leap, next - now);
    }), { threshold: 1, rootMargin: '0px 0px -10% 0px' });
    tiles.forEach((x) => { if (x.below) { x.el.classList.add('is-dim'); seen.observe($('.ex', x.el)); } });
    drawn = () => { drawn = () => {}; tiles.forEach((x, n) => { if (!x.below) setTimeout(x.leap, 380 + n * 90); }); }; // on a computer they are all in view, so they answer as Delve draws back
  }

  // ---- drawing back, as on the board: one timed move between two finished states ----
  const bd = $('.bd'), pin = $('.bd-pin');
  if (bd) {
    let kept = false;
    const far = () => pin.getBoundingClientRect().top - bd.getBoundingClientRect().top;
    const set = (b, now) => {
      if (b === back) return;
      back = b; if (now) pin.classList.add('is-set');
      pin.classList.toggle('is-back', b); setTimeout(look, b ? 0 : 480);
      if (b && !now) drawn();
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
})();
