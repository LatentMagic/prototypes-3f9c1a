// Concept 3. Everything here is optional: without it each page still reads whole.
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  // Choosing what to say: your line fills in where it will stay, then the game answers and its board changes. Reduced motion swaps at once.
  $$('[data-turns]').forEach((box) => {
    const tabs = $$('[role=tab]', box), list = $('[role=tablist]', box), now = $('.pick-now', box);
    const panel = (t) => document.getElementById(t.getAttribute('aria-controls'));
    const pics = $$('.play-pic img', box), boards = $$('.board', box);
    const show = (id, fresh) => boards.forEach((b) => { const on = b.dataset.pic === id; b.toggleAttribute('data-off', !on); b.classList.toggle('is-fresh', on && fresh); });
    const wide = matchMedia('(min-width:960px)');
    const turn = () => list.setAttribute('aria-orientation', wide.matches && box.classList.contains('is-heroes') ? 'vertical' : 'horizontal');
    turn(); wide.addEventListener('change', turn);
    // If the answer would land below the screen, bring it up, but never push the board or the choices off the top.
    const reveal = (p) => {
      const top = Math.min(...[...boards, list].map((e) => e.getBoundingClientRect().top)) - $('.ap-top').offsetHeight - 8;
      const over = p.getBoundingClientRect().bottom + 16 - innerHeight;
      let by = Math.max(0, Math.min(over, top));
      // The board is above the screen, and it and the answer fit together: bring both in.
      if (top < 0 && over - top <= 0) by = top;
      if (by) scrollBy({ top: by, behavior: calm.matches ? 'auto' : 'smooth' });
    };
    let run = 0;
    const choose = async (tab, focus) => {
      if (focus) tab.focus({ preventScroll: true });
      if (tab.getAttribute('aria-selected') === 'true') return;
      const mine = ++run, p = panel(tab), me = $('.me-t', p), words = me.textContent;
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
        panel(t).toggleAttribute('data-off', !on);
        panel(t).removeAttribute('data-step');
      });
      [...now.children].forEach((s, i) => s.toggleAttribute('data-off', tabs[i] !== tab));
      pics.forEach((i) => i.classList.toggle('is-on', i.dataset.pic === p.id));
      reveal(p);
      if (calm.matches) { show(p.id, false); return; }
      if (boards.length) show($('[data-base]', box).dataset.pic, false);
      p.dataset.step = 'typing';
      const rest = document.createElement('i'), said = document.createTextNode('');
      me.replaceChildren(said, rest);
      const n = 22;
      for (let i = 1; i <= n; i++) {
        const at = Math.ceil(words.length * i / n);
        said.data = words.slice(0, at); rest.textContent = words.slice(at);
        await wait(24); if (mine !== run) { me.textContent = words; return; }
      }
      me.textContent = words;
      await wait(220); if (mine !== run) return;
      show(p.id, true);
      p.dataset.step = 'answer'; await wait(1100); if (mine !== run) return;
      p.removeAttribute('data-step');
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => choose(t));
      t.addEventListener('keydown', (e) => {
        const to = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault(); choose(tabs[(to + tabs.length) % tabs.length], true);
      });
    });
  });

  // Choosing an app on How to start
  $$('[data-tabs]').forEach((box) => {
    const tabs = $$('[role=tab]', box);
    const pick = (t, focus) => {
      tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; });
      $$('[data-film-n]', box).forEach((f) => { f.hidden = f.dataset.filmN !== t.dataset.filmIs; });
      if (focus) t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => pick(t));
      t.addEventListener('keydown', (e) => {
        const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (to === undefined) return;
        e.preventDefault(); pick(tabs[(to + tabs.length) % tabs.length], true);
      });
    });
  });
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const live = b.nextElementSibling;
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; live.textContent = 'Copied'; }
    catch { getSelection().selectAllChildren(b.previousElementSibling); live.textContent = 'Selected. Copy it with your keyboard.'; }
    setTimeout(() => { b.textContent = 'Copy'; live.textContent = ''; }, 2000);
  }));

  // The game someone came from stays with them. One that needs the Pass starts them on a free game, and says so.
  const NAMES = { delve: 'Delve', common: 'Common', accuse: 'Accuse', chain: 'Chain', where: 'Where', salvage: 'Salvage', guess: 'Guess' };
  const from = new URLSearchParams(location.search).get('game');
  if (document.body.dataset.page === 'start' && Object.hasOwn(NAMES, from)) {
    const free = ['delve', 'accuse', 'guess'].includes(from), line = `Play ${NAMES[free ? from : 'accuse']} on After Pixels`;
    $$('.mcp-say').forEach((s) => { $('.a', s).textContent = line; s.setAttribute('aria-label', 'Copy: ' + line); });
    if (!free) {
      $('[data-name]').textContent = NAMES[from]; $('[data-pass-note]').hidden = false;
      $$('[data-after]').forEach((p) => { p.textContent = `Once you have the Pass, type Play ${NAMES[from]} on After Pixels.`; });
    }
  }

  // On a phone the header's button takes over once the page's own has scrolled away.
  const cta = $('.open-act .mcp-btn-main');
  if (cta) new IntersectionObserver(([e]) => document.body.classList.toggle('has-cta', e.isIntersecting || e.boundingClientRect.top > 0)).observe(cta);

  // Films play while they are on screen, and stop for good once paused. Reduced motion waits to be asked.
  $$('.film').forEach((f) => {
    const v = $('[data-film]', f), b = $('.film-b', f);
    let held = calm.matches, seen = false;
    const read = () => { f.classList.toggle('is-playing', !v.paused); b.setAttribute('aria-label', v.paused ? 'Play the film' : 'Pause the film'); };
    ['play', 'pause'].forEach((t) => v.addEventListener(t, read));
    b.addEventListener('click', () => { held = !v.paused; if (held) v.pause(); else v.play().catch(() => {}); });
    // A film can start a little way in, on the line being typed. Its finished still gives way to that frame before it is on screen, not under the reader's eye.
    if (v.dataset.from && !held) {
      const early = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        early.disconnect();
        // Loaded whole first: a server that can't send part of a file can't start one part-way.
        fetch(v.currentSrc || v.src).then((r) => r.blob()).then((film) => {
          if (!v.paused || v.currentTime) return;
          v.addEventListener('loadedmetadata', () => { v.currentTime = +v.dataset.from; }, { once: true });
          v.addEventListener('seeked', () => { v.removeAttribute('poster'); v.dataset.set = ''; if (seen && !held) v.play().catch(() => {}); }, { once: true });
          v.src = URL.createObjectURL(film);
        }).catch(() => { delete v.dataset.from; if (seen && !held) v.play().catch(() => {}); });
      }, { rootMargin: '900px 0px' });
      early.observe(v);
    }
    new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen && !held && (!v.dataset.from || 'set' in v.dataset)) v.play().catch(() => {}); else if (!seen) v.pause();
    }, { threshold: .5 }).observe(v);
    read();
  });
})();
