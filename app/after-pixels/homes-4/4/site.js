// Concept 4. Without this file every page still reads, with every line and answer open; pressing, choosing and copying need it.
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)], $ = (s, r = document) => r.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), phone = () => innerWidth < 900;

  // The answer arrives a word at a time, after the die lands. The text is in the page all along.
  const words = (p) => {
    let i = 0;
    const walk = (n) => [...n.childNodes].forEach((c) => {
      if (c.nodeType !== 3) return walk(c);
      const f = document.createDocumentFragment();
      c.data.split(/(\s+)/).forEach((w) => {
        if (!w.trim()) return f.append(w);
        const s = document.createElement('span'); s.className = 'c4-w'; s.style.setProperty('--i', i++); s.textContent = w; f.append(s);
      });
      c.replaceWith(f);
    });
    walk(p);
  };
  $$('[data-stage] .c4-ans').forEach(words);
  const timers = new WeakMap();
  const tell = (panel) => {
    if (calm.matches) return;
    const play = $('.c4-play:not([hidden])', panel), die = $('.c4-die b', play);
    $$('.is-new').forEach((x) => x.classList.remove('is-new'));
    void play.offsetWidth;
    play.style.setProperty('--wait', die ? '420ms' : '60ms');
    play.classList.add('is-new');
    if (!die) return;
    const face = die.dataset.n || (die.dataset.n = die.textContent);
    clearInterval(timers.get(die));
    let k = 0;
    const t = setInterval(() => { k += 1; if (k > 6) { clearInterval(t); die.textContent = face; } else die.textContent = 1 + ((+face * 7 + k * 11) % 20); }, 60);
    timers.set(die, t);
  };
  // On a phone the answer opens under the line: move only as far as it takes to see all of it, and never lose the line.
  const reveal = (line, panel) => {
    if (!phone()) return;
    const head = $('.ap-top').getBoundingClientRect().height + 12, room = line.getBoundingClientRect().top - head, under = panel.getBoundingClientRect().bottom + 8 - innerHeight;
    if (under > 0 && room > 0) scrollBy({ top: Math.min(under, room), behavior: calm.matches ? 'auto' : 'smooth' });
  };

  $$('[data-stage]').forEach((st) => {
    const picks = $$('.c4-pick', st), panel = (b) => document.getElementById(b.getAttribute('aria-controls'));
    picks.forEach((b) => b.addEventListener('click', () => {
      const top = b.getBoundingClientRect().top;
      picks.forEach((o) => { o.setAttribute('aria-expanded', o === b); panel(o).toggleAttribute('data-off', o !== b); });
      scrollBy({ top: b.getBoundingClientRect().top - top, behavior: 'instant' }); // keep the pressed line under the finger
      reveal(b, panel(b)); tell(panel(b));
    }));
    $$('[data-again]', st).forEach((a) => a.addEventListener('click', () => {
      const p = a.closest('.c4-panel'), all = $$('.c4-play', p), i = all.findIndex((x) => !x.hidden), n = (i + 1) % all.length;
      const top = a.getBoundingClientRect().top;
      all[i].hidden = true; all[n].hidden = false;
      $('.c4-n b', p).textContent = n + 1;
      if (phone()) scrollBy({ top: a.getBoundingClientRect().top - top, behavior: 'instant' });
      tell(p);
    }));
  });

  // The covers are links to each game's page; here they choose the game on the spot. A modified click still opens the page.
  const strip = $('[data-strip]');
  if (strip) {
    const tabs = $$('[data-tab]', strip), stages = $$('[data-stage]');
    strip.setAttribute('role', 'tablist'); $('[data-soon]', strip).setAttribute('role', 'presentation');
    const pick = (id, focus) => {
      tabs.forEach((t) => { const on = t.dataset.tab === id; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus({ preventScroll: true }); });
      stages.forEach((s) => { s.hidden = s.dataset.stage !== id; });
      $('[data-own]').hidden = id !== 'delve'; // the box is for Delve's stair
    };
    const go = (id, focus) => { pick(id, focus); history.replaceState(null, '', id === 'delve' ? location.pathname : `#say-${id}`); tell($(`#m-${id} .c4-panel:not([data-off])`)); };
    tabs.forEach((t, i) => {
      t.setAttribute('role', 'tab'); t.removeAttribute('aria-current'); t.setAttribute('aria-controls', `m-${t.dataset.tab}`);
      t.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); go(t.dataset.tab); });
      t.addEventListener('keydown', (e) => {
        const n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (e.key === ' ') { e.preventDefault(); go(t.dataset.tab); }
        if (n === undefined) return;
        e.preventDefault(); go(tabs[(n + tabs.length) % tabs.length].dataset.tab, true);
      });
    });
    stages.forEach((s) => { s.setAttribute('role', 'tabpanel'); s.setAttribute('aria-labelledby', `tab-${s.dataset.stage}`); });
    const from = location.hash.replace('#say-', '');
    pick(tabs.some((t) => t.dataset.tab === from) ? from : 'delve');
  }

  // A line of your own is kept in this tab until you've started, and is still in the box if you come back.
  const KEY = 'c4-line', store = { get: () => { try { return sessionStorage.getItem(KEY) || ''; } catch { return ''; } }, set: (v) => { try { sessionStorage.setItem(KEY, v); return true; } catch { return false; } } };
  $$('[data-own]').forEach((f) => {
    const i = $('input[name=say]', f);
    if (!i.value) i.value = store.get();
    f.addEventListener('submit', (e) => {
      const v = i.value.trim();
      if (!v) { e.preventDefault(); i.value = ''; i.reportValidity(); return; }
      if (store.set(v)) { e.preventDefault(); location.href = `${f.getAttribute('action')}?game=delve&line=kept`; }
    });
  });

  // Films play only on screen, never by themselves under reduced motion, and always have a stop.
  $$('[data-film]').forEach((v) => {
    const b = v.closest('figure').querySelector('[data-film-btn]'); let held = calm.matches;
    const say = () => { b.textContent = v.paused ? 'Play film' : 'Pause film'; };
    ['play', 'pause'].forEach((e) => v.addEventListener(e, say)); say();
    b.addEventListener('click', () => { held = !v.paused; v.paused ? v.play() : v.pause(); });
    new IntersectionObserver(([e]) => { if (!e.isIntersecting) v.pause(); else if (!held) v.play().catch(() => {}); }, { threshold: 0.35 }).observe(v);
  });

  $$('.c4-copy').forEach((b) => b.addEventListener('click', async () => {
    const l = $('[data-l]', b); let ok = true;
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch { const r = document.createRange(); r.selectNodeContents($('span', b)); getSelection().removeAllRanges(); getSelection().addRange(r); ok = false; }
    l.textContent = ok ? 'Copied' : 'Selected'; setTimeout(() => { l.textContent = 'Copy'; }, 2000);
  }));

  // How to start: the game comes through the address, and your line from where you left it.
  const start = $('[data-start]');
  if (!start) return;
  const G = JSON.parse($('#g-data').textContent), q = new URLSearchParams(location.search);
  const id = Object.hasOwn(G, q.get('game') || '') ? q.get('game') : 'delve', g = G[id];
  const mine = id !== 'delve' ? '' : (q.get('say') || (q.get('line') ? store.get() : '')).trim();
  const t = `Play ${g.n} on After Pixels`, say = $('[data-bubble] .mcp-say'); say.setAttribute('aria-label', `Copy: ${t}`); $('.a', say).textContent = t;
  $$('[data-g]').forEach((x) => { x.hidden = x.dataset.g !== id; });
  if (g.p) { $('h1').textContent = document.title = `How to start ${g.n}`; const p = $('[data-pass]'); p.hidden = false; p.innerHTML = `${g.n} comes with <a href="pass.html">the Pass</a>, £3 a month. If you don’t have it, start with <a href="start.html?game=guess">Guess</a> or <a href="start.html?game=accuse">Accuse</a>, free every day.`; }
  if (mine) {
    $('[data-mine]').hidden = false; const c = $('[data-mine] .c4-copy'); c.dataset.copy = mine; $('span', c).textContent = mine;
    const p = $('[data-pass]'); p.hidden = false; p.textContent = 'Your line is kept, and it’s waiting at step 3.';
  }
  const app = () => {
    const a = $('input[name=app]:checked').value;
    $$('[data-app]').forEach((x) => { x.hidden = x.dataset.app !== a; });
    $$('[data-side]').forEach((x) => { x.hidden = x.dataset.side !== a; });
  };
  $$('input[name=app]').forEach((r) => r.addEventListener('change', app)); app();
})();
