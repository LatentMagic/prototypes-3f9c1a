// The films, the button that follows you on a phone, and the choices on How to start.
// Without this file every word is still on the page.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  // The bar shows whenever no main button is wholly in view.
  const bar = $('.bar');
  if (bar) {
    const seen = new Set();
    const io = new IntersectionObserver((es) => { es.forEach((e) => e.intersectionRatio >= .9 ? seen.add(e.target) : seen.delete(e.target)); bar.classList.toggle('is-on', !seen.size); }, { rootMargin: '-64px 0px 0px', threshold: .9 });
    $$('main .mcp-btn-main').filter((b) => !b.closest('.bar')).forEach((b) => io.observe(b));
  }

  // Films play only while they are on screen. With reduced motion they wait on their still until asked.
  const PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5l9 5.5-9 5.5z"/></svg>', PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3.2v11H3.5zM9.3 2.5h3.2v11H9.3z"/></svg>';
  $$('.film').forEach((f) => {
    const v = $('video', f), b = $('.film-b', f);
    let want = !still.matches, on = false;
    const label = () => { b.innerHTML = v.paused ? PLAY : PAUSE; b.setAttribute('aria-label', v.paused ? 'Play film' : 'Pause film'); };
    const go = () => { v.play().catch(() => {}); };
    v.addEventListener('play', label); v.addEventListener('pause', label);
    b.addEventListener('click', () => { want = v.paused; want ? go() : v.pause(); });
    new IntersectionObserver(([e]) => { on = e.isIntersecting; if (!on) v.pause(); else if (want) go(); }, { threshold: .25 }).observe(v);
    f.swap = (src) => { v.poster = src + '.jpg'; v.src = src + '.mp4'; if (on && want) go(); label(); };
    label();
  });

  // How to start: your app picks its steps and their film; the game picks the line you type and what comes back.
  const press = (g, b) => $$('button', g).forEach((x) => x.setAttribute('aria-pressed', x === b));
  const show = (sel, k) => $$(sel).forEach((x) => x.classList.toggle('is-on', x.dataset.for === k));
  $$('.tiles-a button').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.app;
    press(b.parentNode, b); show('.app', k);
    $('.watch').hidden = $('.is-connect').hidden = k === 'muse';
    $('.is-connect').swap(k === 'claude' ? 'films/claude' : 'films/any-app');
    $('.is-connect .film-h b').textContent = k === 'claude' ? 'Or from Plugins, on a computer' : 'On a computer';
    $('.is-connect video').setAttribute('aria-label', k === 'claude' ? 'A silent film of adding After Pixels in Claude: open Plugins, find After Pixels, choose Add and sign in.' : 'A silent film of adding After Pixels to an AI app: copy the address, paste it under connectors and sign in.');
  }));
  const games = $$('[data-game]');
  const pick = (b) => {
    const line = 'Play ' + b.textContent + ' on After Pixels', say = $('.steps .mcp-say');
    press(b.parentNode, b); show('.first', b.dataset.game);
    say.textContent = say.closest('button').dataset.copy = line;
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
