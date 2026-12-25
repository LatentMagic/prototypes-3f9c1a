// After Pixels parts: the phone menu, card rows, chats, covers and the copying speech bubble. Load with `defer`.
// Everything it does is optional: without it a page still shows, except that data-art covers stay empty.
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // <div class="mcp-art mcp-art-2" data-art="delve"></div> gets its ground colour and pieces.
  const ART = /*ART*/{"guess": ["forest", ["ga-w ga-w1", "ga-w ga-w2", "ga-w ga-w3"]], "accuse": ["wine", ["ga-m-ring", "ga-m-bar", "ga-m-cap"]], "where": ["forest", ["ga-wh-needle", "ga-wh-ans"]], "salvage": ["indigo", ["ga-sv-hull", "ga-sv-p ga-sv-miss ga-sv-m1", "ga-sv-p ga-sv-miss ga-sv-m2", "ga-sv-p ga-sv-miss ga-sv-m3", "ga-sv-p ga-sv-miss ga-sv-m4", "ga-sv-p ga-sv-hit ga-sv-h1", "ga-sv-p ga-sv-hit ga-sv-h2", "ga-sv-p ga-sv-hit ga-sv-h3"]], "chain": ["wine", ["ga-ch-l ga-ch-l1", "ga-ch-l ga-ch-l2", "ga-ch ga-ch-1", "ga-ch ga-ch-o ga-ch-2", "ga-ch ga-ch-o ga-ch-3", "ga-ch ga-ch-o ga-ch-4", "ga-ch ga-ch-5"]], "common": ["indigo", ["ga-cm ga-cm-1", "ga-cm ga-cm-2", "ga-cm ga-cm-3", "ga-cm ga-cm-4"]], "delve": ["wine", ["ga-d-out", "ga-d-in", "ga-d-st", "ga-d-st2", "ga-d-st3", "ga-d-post l", "ga-d-post r", "ga-d-fl l", "ga-d-fl r"]], "escape": ["indigo", ["ga-e-door", "ga-e-knob", "ga-e-win"]]};
  const art = (root = document) => $$('[data-art]', root).forEach((el) => {
    const a = ART[el.dataset.art];
    if (!a || el.firstElementChild) return;
    el.classList.add('mcp-art', 'is-' + a[0]);
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="mcp-art-st">' + a[1].map((c) => `<i class="${c}"></i>`).join('') + '</div>';
  });

  // A finger poses the cover while it is down, as hover does for a mouse.
  const press = (on) => (e) => {
    if (on && e.pointerType === 'mouse') return;
    if (on) e.target.closest?.('.mcp-art-host')?.setAttribute('data-press', '');
    else $$('[data-press]').forEach((h) => h.removeAttribute('data-press'));
  };
  addEventListener('pointerdown', press(true));
  ['pointerup', 'pointercancel'].forEach((t) => addEventListener(t, press(false)));

  // <div class="ap-menu"><button aria-expanded="false" aria-controls="id">Menu</button><div id="id" class="ap-menu-panel" hidden>
  $$('.ap-menu').forEach((m) => {
    const b = m.querySelector('button'), p = m.querySelector('.ap-menu-panel');
    if (!b || !p) return;
    const set = (open) => { p.hidden = !open; b.setAttribute('aria-expanded', open); };
    b.addEventListener('click', () => set(p.hidden));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !p.hidden) { set(false); b.focus(); } });
    addEventListener('pointerdown', (e) => { if (!m.contains(e.target)) set(false); });
    m.addEventListener('focusout', (e) => { if (e.relatedTarget && !m.contains(e.relatedTarget)) set(false); });
    p.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
  });

  // A card row's Previous and Next: shown only while the row overflows, dimmed at an end.
  $$('.mcp-crow').forEach((c) => {
    const t = c.querySelector('.mcp-crow-track'), nav = c.querySelector('.mcp-crow-nav');
    if (!t || !nav) return;
    const [prev, next] = $$('button', nav);
    const read = () => {
      nav.hidden = t.scrollWidth <= t.clientWidth + 1;
      prev.setAttribute('aria-disabled', t.scrollLeft <= 1);
      next.setAttribute('aria-disabled', t.scrollLeft + t.clientWidth >= t.scrollWidth - 1);
    };
    const move = (d) => t.scrollBy({ left: d * (t.firstElementChild.getBoundingClientRect().width + 24), behavior: still() ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    t.addEventListener('scroll', read, { passive: true });
    new ResizeObserver(read).observe(t);
    read();
  });

  // A chat of fixed height opens on its latest turn; the pill goes back to the start.
  $$('.mcp-chat').forEach((c) => {
    const b = c.querySelector('.mcp-chat-body'), up = c.querySelector('.mcp-chat-up');
    if (!b || b.classList.contains('is-auto')) return;
    let moved = false;
    const mark = () => { const m = b.scrollTop > 4; b.dataset.more = m ? 'up' : ''; if (up) up.hidden = !m; };
    const end = () => { if (!moved) b.scrollTop = b.scrollHeight; mark(); };
    ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((t) => b.addEventListener(t, () => { moved = true; }, { passive: true }));
    b.addEventListener('scroll', mark, { passive: true });
    up?.addEventListener('click', () => { moved = true; b.scrollTo({ top: 0, behavior: still() ? 'auto' : 'smooth' }); });
    new ResizeObserver(end).observe(b);
    end();
  });

  // <button class="mcp-say is-copy"> copies its words and says "Copied" for 2.4 seconds, only if the copy worked.
  $$('.mcp-say.is-copy').forEach((s) => {
    const words = s.querySelector('.a'), live = s.nextElementSibling?.matches('.mcp-say-live') ? s.nextElementSibling : null;
    let t;
    s.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(words.textContent.trim()); } catch { return; }
      clearTimeout(t);
      if (!s.classList.contains('is-done')) {
        s.classList.add('is-done');
        words.insertAdjacentHTML('afterend', '<span class="b" aria-hidden="true">Copied</span>');
      }
      if (live) live.textContent = 'Copied';
      t = setTimeout(() => { s.classList.remove('is-done'); s.querySelector('.b')?.remove(); if (live) live.textContent = ''; }, 2400);
    });
  });

  // today/*.html?home=<your page, relative to today/> points the header, "All games" and the Pass at your page, so a visitor can get back.
  const home = new URLSearchParams(location.search).get('home');
  if (home) {
    const to = new URL(home, location.href);
    if (to.origin === location.origin) {
      $$('[data-nav]').forEach((a) => { a.href = to.href; });
      $$('[data-game]').forEach((a) => { a.search = '?home=' + encodeURIComponent(home); });
    }
  }

  art();
  window.APParts = { art };
})();
