// The sheet that follows a play, the films, and the choices on How to start.
// Without this file every word is still on the page.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  // The bar comes once the first button has gone, and goes when a later one is in view.
  const bar = $('.bar'), cta = $$('main .mcp-btn-main').filter((b) => !b.closest('.bar'));
  // The state of the game at the line you are reading: the hero's health and the threat, or the things turned over.
  const lines = $$('[data-hp],[data-tiles]'), play = $('#play');
  const HP = 24, TIDE = 18;
  let was = null, t;
  // A turn counts once its die, or its new thing, has been read, so the sheet never tells you first.
  const lands = (l) => ($('.roll,.now', l) || l).getBoundingClientRect().top;
  const read = () => {
    if (bar) {
      const seen = (b) => { const r = b.getBoundingClientRect(); return r.bottom > 64 && r.top < innerHeight; };
      bar.classList.toggle('is-on', cta[0].getBoundingClientRect().bottom < 64 && !cta.some(seen));
      if (lines.length) { const p = play.getBoundingClientRect(); bar.classList.toggle('in-play', p.top < innerHeight * .4 && p.bottom > innerHeight * .6); }
    }
    if (!lines.length) return;
    let now = lines[0];
    for (const l of lines) if (lands(l) < innerHeight * .5) now = l;
    if (now === was) return;
    const d = now.dataset;
    if (d.hp) {
      const hurt = was && +d.hp < +was.dataset.hp;
      $$('.is-hp').forEach((m) => { m.style.setProperty('--v', d.hp / HP); $('.n', m).textContent = d.hp + ' of ' + HP; m.classList.toggle('is-hit', !!hurt); });
      clearTimeout(t); t = setTimeout(() => $$('.is-hp').forEach((m) => m.classList.remove('is-hit')), 1200);
      $$('.is-tide').forEach((m) => { m.style.setProperty('--v', d.tide / TIDE); $('.n', m).textContent = d.tide + ' of ' + TIDE; });
      $$('.way a').forEach((a, i) => i + 1 === +d.room ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'));
      $$('.sheet-r').forEach((n) => { n.textContent = $('#room-' + d.room + ' h3 span').textContent; });
      $$('.scene img').forEach((p) => p.classList.toggle('is-on', p.dataset.rooms.includes(d.room)));
      $('.pack .is-late')?.classList.toggle('is-on', +d.hp < HP);
    } else {
      $$('.tiles,.bar-tiles').forEach((g) => { [...g.children].forEach((c, i) => c.classList.toggle('is-on', i < +d.tiles)); g.classList.toggle('is-done', 'done' in d); });
      $('.tiles-n').textContent = 'done' in d ? 'Things with a mouth' : ['', 'One of four showing', 'Two of four showing', 'Three of four showing'][d.tiles];
    }
    was = now;
  };
  if (bar) { addEventListener('scroll', read, { passive: true }); addEventListener('resize', read); read(); }

  // Films play only while they are on screen. With reduced motion they wait on their still until asked.
  const PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5l9 5.5-9 5.5z"/></svg><span>Play film</span>', PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3.2v11H3.5zM9.3 2.5h3.2v11H9.3z"/></svg><span>Pause film</span>';
  $$('.film').forEach((f) => {
    const v = $('video', f), b = $('.film-b', f);
    let want = !still.matches, on = false;
    const label = () => { b.innerHTML = v.paused ? PLAY : PAUSE; };
    const go = () => { v.play().catch(() => {}); };
    v.addEventListener('play', label); v.addEventListener('pause', label);
    b.addEventListener('click', () => { want = v.paused; want ? go() : v.pause(); });
    new IntersectionObserver(([e]) => { on = e.isIntersecting; if (!on) v.pause(); else if (want) go(); }, { threshold: .25 }).observe(v);
    f.swap = (src, say, cap) => { v.poster = src + '-still.png'; v.src = src + '.mp4'; v.setAttribute('aria-label', say); $('.fine', f).textContent = cap; if (on && want) go(); label(); };
    label();
  });

  // How to start: your app picks its steps and their film; the game picks the line you type and what comes back.
  const press = (g, b) => $$('button', g).forEach((x) => x.setAttribute('aria-pressed', x === b));
  const show = (sel, k) => $$(sel).forEach((x) => x.classList.toggle('is-on', x.dataset.for === k));
  $$('.tiles-a button').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.app;
    press(b.parentNode, b); show('.app', k);
    $('.watch').hidden = k === 'muse';
    $('.is-connect').swap(k === 'claude' ? 'films/claude' : 'films/any-app', k === 'claude' ? 'A silent film of adding After Pixels in Claude: open Plugins, find After Pixels, choose Add and sign in.' : 'A silent film of adding After Pixels to an AI app: copy the address, paste it under connectors and sign in.', k === 'claude' ? 'In Claude, on a computer' : 'A general picture, on a computer');
  }));
  const games = $$('[data-game]');
  const pick = (b) => {
    const line = 'Play ' + b.textContent + ' on After Pixels', say = $('.line .mcp-say');
    press(b.parentNode, b); show('.first', b.dataset.game);
    $('.a', say).textContent = line; say.setAttribute('aria-label', 'Copy: ' + line);
  };
  games.forEach((b) => b.addEventListener('click', () => pick(b)));
  // The game you came from is already chosen.
  const from = games.find((b) => b.dataset.game === new URLSearchParams(location.search).get('game'));
  if (from) pick(from);
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch { return; }
    $('b', b).textContent = 'Copied'; b.nextElementSibling.textContent = 'Copied';
    setTimeout(() => { $('b', b).textContent = 'Copy'; b.nextElementSibling.textContent = ''; }, 2400);
  }));
})();
