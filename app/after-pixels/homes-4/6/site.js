// Concept 6. The page reads without this; it adds the real date, runs the films, and carries the chosen game to Get started.
(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)], $ = (s, r = document) => r.querySelector(s);
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  // A day is a UTC day, the same for every player, and a week starts on Monday (prd.md).
  const now = new Date(), DAY = 864e5, fmt = (d, o) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o }).format(d);
  $$('[data-date]').forEach((e) => { e.textContent = fmt(now, { weekday: 'long' }) + ' ' + fmt(now, { day: 'numeric', month: 'long' }); });
  const at = (now.getUTCDay() + 6) % 7;
  $$('[data-week]').forEach((w) => [...w.children].forEach((i, n) => { i.className = n < at ? '' : n === at ? 'is-today' : 'is-next'; }));
  $$('[data-days]').forEach((r) => [...r.children].forEach((c, n) => { if (n) c.textContent = fmt(new Date(+now + n * DAY), { weekday: 'short' }); }));
  // This week's Delve runs to Sunday, and the next one starts in Monday's column.
  $$('[data-weeks]').forEach((r) => { r.children[0].style.gridColumn = 'span ' + (7 - at); if (at) r.children[1].style.gridColumn = 'span ' + at; else r.children[1].remove(); });
  const turn = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));
  const h = turn.getHours(), m = turn.getMinutes();
  const clock = !h && !m ? 'midnight' : h === 12 && !m ? 'noon' : (h % 12 || 12) + (m ? ':' + String(m).padStart(2, '0') : '') + (h < 12 ? 'am' : 'pm');
  $$('[data-turn]').forEach((e) => { e.textContent = 'New ones at ' + clock; });

  // The example player stays signed in from page to page in this tab, until Sign out or Today as a visitor.
  const KEY = 'ap-example-player', page = document.body.dataset.page;
  let inn = false;
  try {
    if (page === 'player') sessionStorage.setItem(KEY, '1'); else if (page === 'index') sessionStorage.removeItem(KEY);
    inn = sessionStorage.getItem(KEY) === '1';
  } catch { /* storage refused: each page is a visitor's */ }
  if (inn) {
    $$('[data-who]').forEach((e) => { e.innerHTML = `<a class="mcp-btn mcp-btn-secondary${e.closest('.ap-menu') ? ' is-block' : ''}" href="index.html">Sign out</a>`; });
    $$('.ap-brand, .ap-nav a[href="index.html"], .ap-menu-panel > a[href="index.html"]').forEach((a) => { a.href = 'player.html'; });
    $$('main a.mcp-btn').forEach((a) => { if (a.textContent === 'Start free' && !a.closest('[data-say]')) a.remove(); });
    $$('main .lk[href="start.html"]').forEach((a) => { a.href = 'player.html'; });
    $$('[data-say]').forEach((e) => {
      const line = e.dataset.say, b = e.firstElementChild;
      b.outerHTML = `<span class="saywrap"><button type="button" class="mcp-say is-wrap is-copy" aria-label="Copy: ${line}"><span class="mcp-say-in"><span class="a">${line}</span></span></button><span class="mcp-say-live" role="status"></span></span>`;
      $('.small', e).textContent = 'Press it to copy, then paste.';
      const s = $('.mcp-say', e), a = $('.a', s);
      s.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(line); } catch { return; }
        if (s.classList.contains('is-done')) return;
        s.classList.add('is-done'); a.insertAdjacentHTML('afterend', '<span class="b" aria-hidden="true">Copied</span>'); s.nextElementSibling.textContent = 'Copied';
        setTimeout(() => { s.classList.remove('is-done'); $('.b', s)?.remove(); s.nextElementSibling.textContent = ''; }, 2400);
      });
    });
  }

  // Copying: when the browser refuses, say so and select the words.
  const select = (e) => { const r = document.createRange(), s = getSelection(); r.selectNodeContents(e); s.removeAllRanges(); s.addRange(r); };
  $$('.mcp-say.is-copy').forEach((s) => s.addEventListener('click', () => setTimeout(() => {
    const box = s.closest('.saywrap'); $('.copy-no', box)?.remove();
    if (s.classList.contains('is-done')) return;
    s.nextElementSibling.insertAdjacentHTML('afterend', '<span class="copy-no" role="status">Copy didn’t work. Select this line and copy it yourself: <b></b></span>'); const b = $('.copy-no b', box); b.textContent = $('.a', s).textContent; select(b);
  }, 300)));
  $$('[data-copy]').forEach((b) => b.addEventListener('click', async () => {
    const [box, , live] = b.parentElement.children;
    try { await navigator.clipboard.writeText(box.textContent); live.textContent = ''; b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy address'; }, 2400); }
    catch { select(box); live.textContent = 'Copy didn’t work. Select the address and copy it yourself.'; }
  }));

  // Films play while at least half in view, silently, and stop when asked. With reduced motion they wait on the finished picture.
  const ICON = { pause: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1h3.5v12H2zM8.5 1H12v12H8.5z" fill="currentColor"/></svg>', play: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 1l10 6-10 6z" fill="currentColor"/></svg>' };
  $$('.film').forEach((f) => {
    const v = $('video', f), b = $('.film-btn', f); if (!v || !b) return;
    let held = still.matches, seen = false;
    const label = () => { b.innerHTML = held ? ICON.play + 'Play' : ICON.pause + 'Pause'; };
    const run = () => { if (!held && seen) v.play().catch((e) => { if (e.name === 'NotAllowedError') { held = true; label(); } }); else v.pause(); };
    if (!held && v.dataset.first) v.poster = v.dataset.first;
    b.hidden = false; label();
    b.addEventListener('click', () => { held = !held; label(); run(); });
    new IntersectionObserver((es) => { seen = es[es.length - 1].isIntersecting; run(); }, { threshold: 0.5 }).observe(v);
    f.reload = () => { v.load(); run(); };
  });

  // The seven days, free or with the Pass.
  $$('[data-seg]').forEach((s) => {
    const q = document.getElementById(s.dataset.seg), bs = $$('button', s);
    bs.forEach((b) => b.addEventListener('click', () => {
      bs.forEach((x) => x.setAttribute('aria-pressed', x === b));
      q.classList.toggle('is-free', b.value === 'free');
      $$('[data-need]', q).forEach((e) => { e.textContent = b.value === 'free' ? 'Needs the Pass' : e.dataset.need; });
    }));
  });

  // The sample streak ends yesterday, whichever day this is.
  $$('.mcp-streak-run').forEach((r) => {
    const days = $$('.mcp-streak-wk', r);
    const said = days.map((d, n) => {
      const day = new Date(+now - (days.length - n) * DAY), was = d.classList.contains('is-on') ? 'completed' : d.classList.contains('is-fail') ? 'failed' : 'not played';
      d.classList.remove('is-now'); $('.mcp-streak-day', d).textContent = fmt(day, { day: 'numeric' });
      const wide = $('.is-wide', d), slim = $('.is-narrow', d), mon = fmt(day, { month: 'short' });
      wide.textContent = !n || day.getUTCDate() === 1 ? mon : ''; slim.textContent = n === 4 || (n > 4 && day.getUTCDate() === 1) ? mon : '';
      return fmt(day, { day: 'numeric', month: 'long' }) + ' ' + was;
    });
    r.setAttribute('aria-label', 'The last 10 days, oldest first: ' + said.join(', '));
  });

  // Get started: ?game=, ?app= and ?pass fill the page in, and the choices rewrite it.
  const go = $('#go'); if (!go) return;
  const GAMES = JSON.parse($('#games').textContent), APPS = JSON.parse($('#appsteps').textContent);
  const url = new URL(location.href), pass = url.searchParams.has('pass');
  const pick = $('#game'), apps = $$('input[name=app]'), v = $('#how-film video');
  if (GAMES[url.searchParams.get('game')]) pick.value = url.searchParams.get('game');
  const asked = apps.find((a) => a.value === url.searchParams.get('app')); if (asked) asked.checked = true;
  const draw = (first) => {
    const id = pick.value, g = GAMES[id], a = apps.find((x) => x.checked).value, s = APPS[a], needs = pass || !g.free;
    $('#cover').innerHTML = `<span class="mcp-art-2" data-art="${id}"></span>`; APParts.art($('#cover'));
    $('#h1').textContent = needs ? `Get the Pass, then play${pass ? ' today' : ' ' + g.name}.` : 'Play one today.';
    $('#line').textContent = pass ? g.pass_line : g.line;
    $('#account').hidden = needs || inn; $('#need').hidden = !needs;
    $('#signup').href = `https://www.afterpixels.com/sign-up?game=${id}&app=${a}`; $('#freeway').href = `start.html?app=${a}`;
    $('#add-t').textContent = s.title; $('#add').innerHTML = s.html; $('#addr').hidden = a !== 'other';
    const say = $('.steps .mcp-say'); $('.a', say).textContent = `Play ${g.name} on After Pixels`; say.setAttribute('aria-label', 'Copy: ' + $('.a', say).textContent);
    // Claude and an app added by its address each have a true film. For the others, show what comes back.
    const film = a === 'claude' || a === 'other', src = a === 'claude' ? 'claude' : 'any-app';
    $('#how-film').hidden = !film; $('#opening').hidden = film;
    $('#open-in').replaceChildren($(`template[data-open="${id}"]`).content.cloneNode(true));
    $('#open-note').textContent = id === 'delve' ? 'How The Griffin’s Roost opens. Each app looks a little different.' : 'A sample, so it gives no real one away. Each app looks a little different.';
    $('#film-note').textContent = a === 'claude' ? 'Adding it in Claude, start to finish.' : 'Adding it by its address, start to finish.';
    if (!v.src.endsWith(src + '.mp4')) { v.src = src + '.mp4'; v.poster = src + (still.matches ? '-still.jpg' : '-first.jpg'); $('#how-film .film').reload(); }
    if (!first) { url.searchParams.set('game', id); url.searchParams.set('app', a); history.replaceState(null, '', url); }
  };
  pick.addEventListener('change', () => draw()); apps.forEach((x) => x.addEventListener('change', () => draw()));
  addEventListener('load', () => draw(true));
})();
