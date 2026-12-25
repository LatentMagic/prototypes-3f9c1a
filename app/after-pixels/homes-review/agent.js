// Runs inside a concept page when the review page shows it in a frame. It holds the page still while a part is
// being marked, says what is under the finger, and hands over a copy of the page as it looked at that moment.
(() => {
  if (parent === window || window.__review) return;
  window.__review = true;
  const tell = (m) => parent.postMessage({ review: 1, ...m }, '*');
  const born = performance.now();

  // Holding still: scripts' frames and timers wait, and running animations and videos pause.
  let still = false, lost = 0, since = 0, paused = [], shot = null;
  const waiting = [];
  const now = performance.now.bind(performance), later = window.setTimeout.bind(window), frame = window.requestAnimationFrame.bind(window);
  const stopLater = window.clearTimeout.bind(window), stopFrame = window.cancelAnimationFrame.bind(window);
  try { performance.now = () => (still ? since : now()) - lost; } catch {}
  const hold = (kind, id, run) => { if (!still) return run(); waiting.push({ key: kind + id, run }); };
  window.requestAnimationFrame = (f) => { const id = frame((t) => hold('f', id, () => f(performance.now()))); return id; };
  window.setTimeout = (f, ms, ...a) => { if (typeof f !== 'function') return later(f, ms, ...a); const id = later(() => hold('t', id, () => f(...a)), ms); return id; };
  const every = window.setInterval.bind(window);
  window.setInterval = (f, ms, ...a) => every(() => { if (!still) typeof f === 'function' ? f(...a) : later(f, 0); }, ms);
  window.cancelAnimationFrame = (id) => { drop('f' + id); stopFrame(id); };
  window.clearTimeout = (id) => { drop('t' + id); stopLater(id); };
  const drop = (key) => { const i = waiting.findIndex((w) => w.key === key); if (i > -1) waiting.splice(i, 1); };

  // Anything that starts moving after the hold is held too.
  const halt = () => { for (const a of document.getAnimations()) if (a.playState === 'running' && a.timeline === document.timeline) try { a.pause(); paused.push(() => a.play()); } catch {} };
  for (const kind of ['transitionrun', 'animationstart']) addEventListener(kind, () => { if (still) halt(); }, true);
  const freeze = () => {
    if (still) return;
    since = now(); still = true;
    halt();
    for (const v of document.querySelectorAll('video')) if (!v.paused) { v.pause(); paused.push(() => v.play().catch(() => {})); }
    shot = copy();
  };
  const thaw = () => {
    if (!still) return;
    lost += now() - since; still = false; shot = null;
    paused.splice(0).forEach((f) => { try { f(); } catch {} });
    waiting.splice(0).forEach((w) => frame(() => w.run()));
  };

  // Safari can't write WebP and gives a much larger PNG, so a big one is halved, and dropped if that isn't enough.
  const draw = (el) => {
    let d = el.toDataURL('image/webp', .7);
    if (d.length > 120000) { const c = document.createElement('canvas'); c.width = el.width / 2; c.height = el.height / 2; c.getContext('2d').drawImage(el, 0, 0, c.width, c.height); d = c.toDataURL('image/webp', .6); }
    return d.length > 160000 ? null : d;
  };
  // The page as it looks now, as text. It is written as XML, which reopens as the same tree even where the HTML was loose. Scripts go; what they and the animations had done stays.
  const copy = () => {
    try {
      const root = document.documentElement, twin = root.cloneNode(true);
      const real = [root, ...root.querySelectorAll('*')], fake = [twin, ...twin.querySelectorAll('*')];
      const at = new Map(real.map((el, i) => [el, fake[i]]));
      const quiet = document.createElement('style');
      quiet.textContent = '*,*::before,*::after{transition:none!important}*::before,*::after{animation-delay:-999s!important;animation-play-state:paused!important}';
      twin.querySelector('head').append(quiet);
      for (const a of document.getAnimations()) {
        const el = a.effect?.target, f = at.get(el);
        if (!f || a.effect.pseudoElement) continue;
        const style = getComputedStyle(el);
        for (const k of a.effect.getKeyframes()) for (const p of Object.keys(k)) {
          if (/^(offset|computedOffset|easing|composite)$/.test(p)) continue;
          const name = p === 'cssOffset' ? 'offset' : p.startsWith('--') ? p : p.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
          f.style.setProperty(name, style.getPropertyValue(name), 'important');
        }
      }
      real.forEach((el, i) => {
        const f = fake[i];
        if (getComputedStyle(el).animationName !== 'none') f.style.setProperty('animation', 'none', 'important');
        if (i && (el.scrollTop || el.scrollLeft)) f.setAttribute('data-review-scroll', `${el.scrollLeft},${el.scrollTop}`);
        if (el.localName === 'input') { if (/checkbox|radio/.test(el.type)) f.toggleAttribute('checked', el.checked); else if (el.type !== 'password') f.setAttribute('value', el.value); }
        else if (el.localName === 'textarea') f.textContent = el.value;
        else if (el.localName === 'video') { if (el.currentTime > 0) f.setAttribute('data-review-time', el.currentTime); }
        else if (el.localName === 'canvas') try { const d = draw(el); if (d) f.setAttribute('data-review-canvas', d); } catch {}
        else if (el.localName === 'dialog' && el.open && el.matches(':modal')) f.setAttribute('data-review-modal', '');
      });
      twin.querySelectorAll('script,noscript').forEach((s) => s.remove());
      return new XMLSerializer().serializeToString(twin);
    } catch { return null; }
  };
  const pack = async (text) => {
    if (!text) return null;
    if (!window.CompressionStream) return text.length < 200000 ? { raw: text } : null;
    const buf = new Uint8Array(await new Response(new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());
    let s = '';
    for (let i = 0; i < buf.length; i += 32768) s += String.fromCharCode(...buf.subarray(i, i + 32768));
    const gz = btoa(s);
    return gz.length < 240000 ? { gz } : null;
  };

  const rect = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
  const seen = (r) => { const x = Math.max(0, r.x), y = Math.max(0, r.y); return { x, y, w: Math.min(innerWidth, r.x + r.w) - x, h: Math.min(innerHeight, r.y + r.h) - y }; };
  const pick = (x, y) => {
    const out = [];
    for (let el = document.elementFromPoint(x, y); el && el !== document.documentElement; el = el.parentElement) {
      const r = seen(rect(el)), last = out[out.length - 1];
      if (r.w < 20 || r.h < 14) continue;
      if (last && r.w * r.h < last.w * last.h * 1.2) continue;
      out.push(r);
    }
    // A tap on empty space finds only the page itself; offer a patch round the finger first.
    if (!out[0] || out[0].w * out[0].h > innerWidth * innerHeight * .5) { const w = Math.min(200, innerWidth), h = 110; out.unshift({ x: Math.max(0, Math.min(innerWidth - w, x - w / 2)), y: Math.max(0, Math.min(innerHeight - h, y - h / 2)), w, h }); }
    return out.slice(0, 7);
  };
  const path = (el) => {
    const bits = [];
    for (; el && el !== document.body && el.parentElement; el = el.parentElement) {
      if (el.id) { bits.unshift('#' + CSS.escape(el.id)); break; }
      const same = [...el.parentElement.children].filter((c) => c.localName === el.localName);
      bits.unshift(el.localName + (same.length > 1 ? `:nth-of-type(${same.indexOf(el) + 1})` : ''));
    }
    return bits.join(' > ') || 'body';
  };
  const words = (b) => {
    const out = [], walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), r = document.createRange();
    for (let n; (n = walk.nextNode()) && out.join(' ').length < 240;) {
      if (!n.data.trim() || /^(script|style)$/.test(n.parentElement.localName)) continue;
      r.selectNodeContents(n);
      for (const q of r.getClientRects()) {
        const w = Math.min(q.right, b.x + b.w) - Math.max(q.left, b.x), h = Math.min(q.bottom, b.y + b.h) - Math.max(q.top, b.y);
        if (w > 4 && h > q.height * .5 && n.parentElement.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) !== false) { out.push(n.data.trim().replace(/\s+/g, ' ')); break; }
      }
    }
    return out.join(' ').slice(0, 240);
  };
  const film = () => { for (const v of document.querySelectorAll('video')) { const r = seen(rect(v)); if (v.currentTime > 0 && r.w > 40 && r.h > 40) return { file: (v.currentSrc || v.src).split('/').pop(), at: +v.currentTime.toFixed(2) }; } return null; };
  const facts = (b) => {
    const mid = b && document.elementFromPoint(b.x + b.w / 2, b.y + b.h / 2);
    let el = mid;
    while (el?.parentElement && b) { const r = rect(el); if (r.w >= b.w * .8 && r.h >= b.h * .8) break; el = el.parentElement; }
    return { page: location.pathname + location.search, title: document.title, scroll: { x: Math.round(scrollX), y: Math.round(scrollY) },
      view: { w: innerWidth, h: innerHeight, dpr: devicePixelRatio, long: document.documentElement.scrollHeight },
      after: Math.round((still ? since : now()) - born), words: b ? words(b) : '', film: film(), el: el ? path(el) : '' };
  };

  const inside = () => tell({ is: 'here', page: location.pathname + location.search, title: document.title });
  const show = ({ y, box, el, w, was }) => {
    scrollTo({ top: y, behavior: 'instant' });
    later(() => {
      let b = box;
      if (box && w !== innerWidth) try { const t = document.querySelector(el); if (t) { t.scrollIntoView({ block: 'center', behavior: 'instant' }); b = seen(rect(t)); } } catch {}
      // The page may be at another moment than when the note was made; only point at what is really there.
      const same = !was || !b || (b === box ? words(b).slice(0, 40) === was.slice(0, 40) : true);
      tell({ is: 'shown', box: same ? b : null, moved: !same });
    }, 350);
  };
  addEventListener('message', async (e) => {
    const m = e.data;
    if (e.source !== parent || !m || m.review !== 1) return;
    if (m.do === 'hello') inside();
    else if (m.do === 'freeze') { freeze(); tell({ is: 'still' }); }
    else if (m.do === 'thaw') thaw();
    else if (m.do === 'pick') tell({ is: 'picked', n: m.n, boxes: pick(m.x, m.y) });
    else if (m.do === 'wheel') { shot = null; scrollBy({ top: m.y, left: m.x, behavior: 'instant' }); }
    else if (m.do === 'facts') { const f = facts(m.box), s = shot || copy(); tell({ is: 'facts', n: m.n, facts: f, snap: await pack(s).catch(() => null) }); }
    else if (m.do === 'show') show(m);
  });
  // A link to the live site can't open in the frame, so the review page offers it instead.
  addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a || e.defaultPrevented) return;
    if (/^https?:$/.test(a.protocol) && a.host !== location.host) { e.preventDefault(); tell({ is: 'leaving', url: a.href }); }
    else if (a.target && a.target !== '_self') a.target = '_self';
  });
  addEventListener('keydown', (e) => { if (e.key === 'm' && !e.metaKey && !e.ctrlKey && !e.altKey && !/^(input|textarea|select)$/.test(e.target.localName) && !e.target.isContentEditable) tell({ is: 'mark' }); });
  inside();
})();
