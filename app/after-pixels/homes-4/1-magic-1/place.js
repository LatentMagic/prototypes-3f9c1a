// The board, keeping your place. Delve's play stops on the word it had reached when you leave it, and the same words wait in What you keep.
// There is one caret: it is in the play while you are there, and in What you keep once you have gone.
// The place is one number on this device. Without this script every piece stands still and the play shows its finished first exchange.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  const saved = (box, key, v) => { try { if (v === undefined) return window[box].getItem(key); window[box].setItem(key, v); } catch { /* it lasts as long as the page */ } return null; };
  const kept = () => { const n = parseFloat(saved('localStorage', 'ap-delve-place')); return n >= 0 ? n : null; };
  const keep = (n) => saved('localStorage', 'ap-delve-place', n.toFixed(2));
  let again = saved('sessionStorage', 'ap-delve-visit') === '1'; saved('sessionStorage', 'ap-delve-visit', '1');
  const mk = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const set = (n, c, on) => { if (n.classList.contains(c) !== on) n.classList.toggle(c, on); };

  // ---- the play: the words and pauses of ../films/delve.md, set in the page's own type ----
  // a sentence is not left on one of these if a better word is near, and never on one of the first few
  const DULL = /^(a|an|the|of|and|to|my|your|its|his|in|into|on|off|by|with|after|for|at|it|i|you|who|that|be|has|have|had|not|let|one|could|find|does)$/i, BARE = /^(a|an|the|of|and|to|my|your|its|his|i)$/i;
  const rest = (words, i) => { // the nearest word worth waiting on, from the i-th
    const w = words.map((x) => x.replace(/[^\p{L}’]/gu, '')), from = Math.min(Math.max(i, 3), w.length - 1);
    if (w.length - from <= 3) return w.length - 1; // so near the end, the sentence is finished
    for (const [no, far] of [[DULL, 2], [BARE, 9]]) for (let n = from; n < w.length && n <= from + far; n++) if (!no.test(w[n])) return n;
    return w.length - 1;
  };
  const play = $('.play'), hold = $('.v-place');
  let quiet = () => {};
  let ws = [], from = 0;
  const show = (now) => { // the words so far, in What you keep: all of them, or as much of the end as fits, from a place a reader can start
    if (!hold) return;
    const w = now.words, last = w.length - 1;
    const fits = (i) => {
      const p = mk('p', now.me ? 'me' : ''); ws = w.slice(i).map((x) => mk('span', x.y && now.lit ? 'y' : '', x.text)); from = i;
      if (i && !w[i - 1].text.endsWith('.')) p.append('…');
      ws.forEach((s, n) => { if (n < last - i) p.append(s, ' '); else { const end = mk('span', 'end'); end.append(s, mk('i', 'car')); p.append(end); } });
      hold.replaceChildren(p);
      return p.offsetHeight <= hold.clientHeight - 6;
    };
    const starts = w.map((x, i) => i).filter((i) => !i || (last - i > 1 && (/[.,]$/.test(w[i - 1].text) || /^(and|with|into|in|after)$/.test(w[i].text))));
    if (starts.find(fits) === undefined) w.findIndex((x, i) => fits(i));
  };

  if (play) {
    const el = {}, log = $('.play-l', play), view = $('.play-v', play), comp = $('.play-c', play), typed = $('.ty', play);
    const button = $('.pause', play.closest('.pc,.box')), rests = !!play.closest('.on');
    $$('[data-k]', log).forEach((p) => { el[p.dataset.k] = p; });
    const text = (p) => p.textContent.replace(/\s+/g, ' ').trim(), one = text(el.m1), two = text(el.m2);
    const split = (p, cls) => { // wrap each word, keeping the lit phrase
      [...p.childNodes].forEach((n) => {
        if (n.nodeType === 1) { split(n, cls); return; }
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((w) => f.append(w.trim() ? mk('span', cls, w) : w));
        n.replaceWith(f);
      });
      return $$('.' + cls, p);
    };
    const say = (key, at, step, waits = {}) => { let t = at; const w = split(el[key], 'w').map((s, i) => { t += waits[i] || 0; const o = { s, t }; t += step; return o; }); return { key, at, w, end: w[w.length - 1].t }; };
    const keys = (s, at, pause) => { let t = at; return [...s].map((c, i) => { if (i === pause) t += .5; const n = Math.sin(i * 12.9898) * 43758.5453; t += .045 * (.62 + .76 * (n - Math.floor(n))); return t; }); };
    let T, clock, fresh = false, beat = 0, last = 0, raf = 0, seat = [], tall = [], foot = 0, eye = 0, stop = 0, air = null;
    const caret = mk('i', 'at');

    const plan = () => {
      const k1 = keys(one, 2.4, one.indexOf('with')), send1 = k1[k1.length - 1] + .35;
      const a = say('try', send1 + 1.5, .14), b = say('crab', a.end + .7, .13);
      const k2 = keys(two, b.end + 4.5, -1), send2 = k2[k2.length - 1] + .35;
      const c = say('sq', send2 + 1, .13, { 14: .35 }), d = say('stays', c.end + .8, .13);
      T = { k1, send1, a, b, k2, send2, c, d, end: d.end + 3.4 };
      ['bite', 'm1', 'm2'].forEach((k) => { el[k].s = split(el[k], 's'); });
      // a first visitor sees the answer land, then has time to read it. Someone back after a while starts there too if their place would show no answer.
      // What you keep never opens before the crab, because the sheet beside it has already been bitten
      clock = kept();
      if (rests) clock = clock === null ? c.w[12].t : Math.max(clock, b.w[2].t);
      else if (clock === null || (!again && (clock < b.end || (clock >= send2 && clock < c.w[5].t)))) { clock = b.at - .45; fresh = true; }
      if (clock >= T.end) clock = 0;
    };
    // where the play is: the passage being told, and the words of it already there
    const parts = () => T.parts ??= [
      { at: 0, key: 'bite' }, { at: T.k1[0], key: 'k1', from: 'm1', line: one, k: T.k1 }, { at: T.send1, key: 'm1', me: true }, { at: T.a.at, key: 'try', x: T.a }, { at: T.b.at, key: 'crab', x: T.b },
      { at: T.k2[0], key: 'k2', from: 'm2', line: two, k: T.k2 }, { at: T.send2, key: 'm2', me: true }, { at: T.c.at, key: 'sq', x: T.c }, { at: T.d.at, key: 'stays', x: T.d }];
    const here = (t) => parts().findLast((p) => p.at <= t);
    const word = (s) => ({ s, text: s.textContent, y: !!s.closest('.y') });
    const place = (t) => {
      const p = here(t), lit = play.classList.contains('lit');
      if (p.x) return { key: p.key, lit, words: p.x.w.filter((w) => w.t <= t).map((w) => word(w.s)) };
      if (p.k) return { key: p.key, me: true, lit: false, words: p.line.slice(0, p.k.filter((k) => k <= t).length).trim().split(' ').map((x) => ({ text: x })) };
      return { key: p.key, me: p.me, lit: lit || p.key === 'm2', words: el[p.key].s.map(word) };
    };
    const settle = (t) => {
      if (fresh) return Math.max(t, T.b.end);
      const p = here(t);
      if (p.x) {
        const ws = p.x.w, i = ws.findLastIndex((w) => w.t <= t);
        return ws[i + 1] ? Math.max(t, ws[rest(ws.map((w) => w.s.textContent), i)].t) : t;
      }
      if (p.k) { // a word being typed is finished first
        const ws = p.line.split(' '), n = p.k.filter((k) => k <= t).length, i = p.line.slice(0, n).trim().split(' ').length - 1;
        return Math.max(t, p.k[ws.slice(0, rest(ws, i) + 1).join(' ').length - 1]);
      }
      return t;
    };

    const seats = () => { // every measurement the drawing needs, taken once
      const spot = (n) => ({ y: n.offsetTop, b: n.offsetTop + n.offsetHeight, x: n.offsetLeft, r: n.offsetLeft + n.offsetWidth });
      seat = [...['open', 'bite', 'm1', 'roll', 'm2'].map((k) => ({ k, ...spot(el[k]) })), ...[T.a, T.b, T.c, T.d].flatMap((x) => x.w.map((w) => Object.assign(w, spot(w.s)))) ];
      Object.values(el).forEach((n) => { n.y = n.offsetTop; });
      T.bite = spot(el.bite.s[el.bite.s.length - 1]);
      const is = typed.textContent; tall = [one, two].map((l) => { typed.textContent = l; return comp.offsetHeight + 10; }); typed.textContent = is;
    };
    const at = (k) => seat.find((s) => s.k === k).y;
    let words = null, shift = '', spot = '', line = -1;
    const draw = () => {
      const t = clock, first = t < T.send1, on = { open: first, bite: first, m1: !first && t < T.send2, roll: t >= T.send1 + .5 && t < T.send2, try: t >= T.a.at - .1 && t < T.send2, crab: t >= T.a.end && t < T.send2, m2: t >= T.send2, sq: t >= T.send2 + .5, stays: t >= T.c.end };
      [T.a, T.b, T.c, T.d].forEach((x) => x.w.forEach((w) => set(w.s, 'up', t >= w.t)));
      set(play, 'lit', (t >= T.a.w[5].t && t < T.send2) || t >= T.c.w[8].t);
      const ks = first ? T.k1 : T.k2, now = first ? one.slice(0, ks.filter((k) => k <= t).length) : t < T.send2 ? two.slice(0, ks.filter((k) => k <= t).length) : '';
      if (now !== words && !air) { words = now; typed.textContent = now; set(comp, 'has', !!now); }
      // the message just sent goes to the top, and the log keeps its last line in sight
      let low = 0; seat.forEach((s) => { if (s.k ? on[s.k] : t >= s.t) low = Math.max(low, s.b); });
      const y = Math.max(t >= T.send2 ? at('m2') - 14 : t >= T.send1 ? at('m1') - 14 : 0, low + 12 - view.clientHeight + (now ? tall[first ? 0 : 1] : 0), 0), mv = `translateY(${-Math.round(y)}px)`;
      // what has scrolled off is gone, so no half line is left at the top
      Object.keys(on).forEach((k) => set(el[k], 'up', !!on[k] && el[k].y > y - 2));
      if (mv !== shift) { shift = mv; log.style.transform = mv; }
      log.style.opacity = t > T.end - .4 ? 0 : 1;
      foot = now ? view.clientHeight : low - y;
      // one caret: in the box while a line is typed, else after the last word told, else where the answer is about to start
      const p = here(t), next = t >= T.send1 + .5 && t < T.a.at ? T.a : t >= T.send2 + .5 && t < T.c.at ? T.c : null;
      const w = next ? next.w[0] : p.x ? p.x.w.findLast((x) => x.t <= t) : p.key === 'bite' ? T.bite : null;
      set(caret, 'here', !!w && !now);
      if (w && !now) {
        const x = next ? w.x : w.r + 2, to = `translate(${x}px,${w.y}px)`;
        if (to !== spot) { caret.style.transition = w.y === line ? 'transform .1s linear' : 'none'; caret.style.transform = to; spot = to; line = w.y; }
      }
      set(play, 'is-told', !!raf && beat <= 0 && (p.k ? t < p.k[p.k.length - 1] + .3 : p.x ? t < p.x.end + .2 : false));
    };
    const tick = (n) => {
      const d = Math.min(.1, (n - last) / 1000); last = n; raf = requestAnimationFrame(tick);
      if (beat > 0) beat -= d; else clock += d;
      if (fresh && clock >= T.b.end) { fresh = false; beat = 2.8; }
      if (stop && clock >= stop) { clock = stop; stop = 0; done = true; mark(); go(); return; }
      if (clock >= T.end) { clock = 0; log.style.transition = 'opacity .25s linear'; draw(); void log.offsetHeight; log.style.transition = ''; } else draw();
      if (foot !== eye) { eye = foot; look(); }
    };
    const cut = () => { play.classList.add('is-cut'); draw(); void log.offsetHeight; play.classList.remove('is-cut'); }; // there at once, with nothing fading in
    const start = () => {
      if (T) return;
      plan(); if (asked) clock = settle(clock); log.append(caret); play.classList.add('is-on'); seats();
      const fit = new ResizeObserver(() => { if (air) land(); seats(); spot = ''; draw(); if (!raf) show(place(clock)); });
      fit.observe(view); if (hold) fit.observe(hold);
      cut(); show(place(fresh ? T.b.end : clock));
    };

    // it runs while it is seen. Leaving, it comes to rest on a word; coming back, the caret waits a moment and it goes on
    let asked = still || saved('sessionStorage', 'ap-delve-still') === '1', done = false, near = false;
    const icon = (h) => '<i><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + (h ? '<path d="M6 4L20 12L6 20Z"/>' : '<path d="M6 4H10V20H6ZM14 4H18V20H14Z"/>') + '</svg></i>';
    const mark = () => { button.setAttribute('aria-label', (asked || done ? 'Play' : 'Pause') + ' the Delve example'); button.innerHTML = icon(asked || done); set(root, 'is-paused', asked); set(play, 'is-done', done); };
    const go = () => {
      const on = !asked && !done && near && !play.dataset.off && !document.hidden;
      if (on && !raf) {
        start(); beat = rests ? 1.1 : fresh ? 0 : again ? .8 : 2.8; again = true; // someone back on another day has time to find their place
        if (rests) { // it finishes the exchange it was stopped in, and rests there
          if (clock > T.b.end - .1 && clock < T.k2[0] - .6) clock = T.k2[0] - .6;
          stop = clock < T.b.end - .1 ? T.b.end : clock < T.d.end - .1 ? T.d.end : 0;
        }
        last = performance.now(); raf = requestAnimationFrame(tick);
      } else if (!on && raf) { cancelAnimationFrame(raf); raf = 0; clock = settle(clock); fresh = false; draw(); keep(clock); show(place(clock)); }
    };
    button.hidden = false; if (!still) start(); mark();
    button.addEventListener('click', () => { if (done) done = false; else asked = !asked; saved('sessionStorage', 'ap-delve-still', asked && !still ? '1' : '0'); mark(); go(); });
    // it is left when the line being told goes under the header, and come back to when that line is clear of it
    let inView = false;
    const look = () => {
      const r = play.getBoundingClientRect(), n = r.top + (foot || r.height) - 65 > (near ? 40 : 84) && r.top < innerHeight - r.height * .2;
      if (n !== near) { near = n; go(); }
      open();
    };
    const open = () => { const pc = hold?.closest('.pc'); if (pc) set(pc, 'is-open', !near && (inView || pc.classList.contains('is-open'))); }; // once open, it stays so until the play is come back to
    if (hold) new IntersectionObserver((e) => { inView = e[e.length - 1].isIntersecting; open(); }, { threshold: .8 }).observe(hold.parentElement);
    addEventListener('scroll', look, { passive: true }); addEventListener('resize', look); look();
    document.addEventListener('visibilitychange', go);
    addEventListener('click', (e) => { if (T && e.target.closest('a')) keep(settle(clock)); });
    addEventListener('pageshow', (e) => { if (e.persisted && T && kept() !== null) { clock = kept(); cut(); } });
    quiet = (off) => { if (off) play.dataset.off = 1; else delete play.dataset.off; go(); };

    // ---- drawing back, the words stay and the picture leaves: each one goes from its seat in the play to its seat in What you keep ----
    const pin = $('.bd-pin');
    const land = () => { if (!air) return; air.box.remove(); air.src.forEach((s) => s.classList.remove('is-away')); hold.closest('.pc').classList.remove('is-away'); play.classList.remove('is-flying'); air = null; };
    quiet.fly = (down) => {
      if (!T) return;
      if (air) { if (air.down !== down) { air.down = down; air.moves.forEach((m) => m.reverse()); } return; }
      const now = place(clock); show(now);
      if (now.key[0] === 'k') { typed.replaceChildren(...now.words.flatMap((w, i) => [i ? ' ' : '', w.s = mk('span', '', w.text)])); words = null; }
      const mine = now.words.slice(from), o = pin.getBoundingClientRect();
      const box = mk('div', 'fly'), src = [], moves = [], size = (n) => parseFloat(getComputedStyle(n).fontSize);
      const k = size(now.words[0].s) / size(hold.firstChild), end = ws.length - 1;
      box.style.font = getComputedStyle(hold.firstChild).font;
      const runs = []; // words that share a line in both places keep together
      ws.forEach((s, i) => {
        const b = s.getBoundingClientRect(), w = mine[i].s, a = w.getBoundingClientRect(), run = runs[runs.length - 1];
        const one = { s, w, a, b, tip: i === end }; if (run && Math.abs(run[0].a.top - a.top) < 4 && Math.abs(run[0].b.top - b.top) < 4) run.push(one); else runs.push([one]);
      });
      const at = (r, x) => `translate(${x - o.left}px,${r.top - o.top}px)`, ART = { duration: 560, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'both' };
      let flew = false;
      runs.forEach((run, n) => {
        // a run moves in one piece. One that would have to cross the others leaves its old line and appears on its new one
        const { a: a0, b: b0 } = run[0], before = runs[n - 1]?.[0].a, cross = n === runs.length - 1 ? flew && Math.abs(before.top - a0.top) < 4 : Math.abs(b0.left - a0.left) > 40;
        flew = !cross;
        run.forEach(({ s, w, a, b, tip }) => {
          const f = mk('span', s.className, s.textContent), A = `${at(a, a.left)} scale(${k})`, B = at(b, b.left);
          if (tip) f.append(mk('i', 'car')); // the caret goes with the last word
          box.append(f); src.push(w); w.classList.add('is-away');
          moves.push(cross
            ? f.animate([{ transform: A, opacity: 1 }, { transform: A, opacity: 0, offset: .25 }, { transform: B, opacity: 0, offset: .25 }, { transform: B, opacity: 0, offset: .62 }, { transform: B, opacity: 1 }], { duration: 560, fill: 'both' })
            : f.animate([{ transform: A }, { transform: B }], ART));
        });
      });
      // Delve's own title crosses the words on its way, so it steps out while it does
      $$('.pc-lead .tx>*').forEach((n) => moves.push(n.animate([{ opacity: 1 }, { opacity: 0, offset: .15 }, { opacity: 0, offset: .5 }, { opacity: 1, offset: .72 }, { opacity: 1 }], 560)));
      pin.append(box); hold.closest('.pc').classList.add('is-away'); play.classList.add('is-flying');
      air = { box, src, moves, down };
      if (!down) moves.forEach((m) => { m.reverse(); });
      moves[0].onfinish = land;
    };
  }

  // on a phone the start row sits under Delve and What you keep comes after the free games, so both are moved there for the keyboard too
  const lead = $('.pc-lead'), row = $('.go');
  if (lead) {
    const phone = matchMedia('(max-width:619.98px)'), li = document.createElement('li'), pass = $('.pc-pass'), mine = $('.pc-keep');
    li.className = 'go-li'; li.setAttribute('role', 'presentation');
    const seat = () => {
      if (phone.matches) { li.append(row); lead.after(li); $('.pc-accuse').after(mine, pass); }
      else if (li.isConnected) { $('.big').after(row); li.remove(); $('.pc-start').after(pass, mine); }
    };
    phone.addEventListener('change', seat); seat();
  }
  const opened = $('.play-b');
  if (opened) { // on Delve's own page too, so the word it stopped on is on the first screen
    const phone = matchMedia('(max-width:619.98px)'), words = row.parentElement, seat = () => { if (phone.matches) opened.after(row); else words.append(row); };
    phone.addEventListener('change', seat); seat();
  }

  // ---- drawing back: one timed move between two finished states, never a half-way one ----
  const LIVE = matchMedia('(prefers-reduced-motion:no-preference) and (min-width:900px) and (min-height:700px),(prefers-reduced-motion:no-preference) and (min-width:620px) and (max-width:899.98px) and (min-height:940px)');
  const bd = $('.bd'), pin = $('.bd-pin');
  if (bd) {
    let back = false, by = false;
    const far = () => pin.getBoundingClientRect().top - bd.getBoundingClientRect().top;
    const turn = (b, now) => {
      if (b === back) return;
      back = b; if (now) pin.classList.add('is-set');
      if (b) quiet(b);
      if (!now) quiet.fly?.(b);
      pin.classList.toggle('is-back', b); if (!b) quiet(b);
      if (now) { void pin.offsetHeight; requestAnimationFrame(() => requestAnimationFrame(() => pin.classList.remove('is-set'))); }
    };
    const read = (now) => {
      if (!LIVE.matches) { by = false; turn(false, true); return; }
      const d = far(); if (d > 50) by = false;
      if (d > 50) turn(true, now); else if (d < 12 && !by) turn(false, now);
    };
    addEventListener('scroll', () => read(false), { passive: true });
    LIVE.addEventListener('change', () => read(true));
    addEventListener('pageshow', () => read(true));
    read(true);
    // a covered piece reached by keyboard is uncovered first
    pin.addEventListener('focusin', (e) => { if (!LIVE.matches) return;
      if (!back && e.target.closest('.pc-roost,.pc-start,.pc-pass,.pc-keep')) { by = true; turn(true, false); }
      else if (back && e.target.closest('.pc-lead') && e.target.matches(':focus-visible')) { by = false; scrollTo(0, 0); turn(false, false); } }); // and the way back to the play, and its pause button, is open again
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
