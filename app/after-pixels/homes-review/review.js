// The review page: a list, a concept in a frame, and a glass pane over the frame to mark parts on.
{
  const $ = (id) => document.getElementById(id), make = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  const all = CONCEPTS.flatMap((g) => g.items), byId = new Map(all.map((c) => [c.id, c]));
  const page = $('page'), view = $('view'), glass = $('glass'), box = $('box'), sheet = $('sheet'), say = $('say'), stage = $('stage');
  const keep = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } } };

  // ---- Saving. Every note is kept here first, then sent; it leaves the queue only once the store has it.
  const notes = new Map(), seen = new Set(keep.get('seen') || []), queue = new Map(Object.entries(keep.get('queue') || {}));
  let db = null, busy = false, state = 'Finding your notes…';
  for (const [id, q] of queue) if (q.note) notes.set(id, q.note);
  const store = () => { const o = {}; for (const [id, q] of queue) o[id] = q; if (!keep.set('queue', o)) { for (const id in o) o[id] = { ...o[id], snap: null }; keep.set('queue', o); } };
  const send = async () => {
    if (!db || busy) return;
    busy = true;
    for (const [id, q] of [...queue]) {
      try {
        if (q.gone) { await db.doc('notes/' + id).delete(); await db.doc('snaps/' + id).delete(); }
        else { await db.doc('notes/' + id).set(q.note); if (q.snap) await db.doc('snaps/' + id).set(q.snap); }
        if (queue.get(id) === q) { queue.delete(id); store(); }
      } catch (e) {
        if (q.snap && /quota|invalid/.test(e?.code)) { q.snap = null; store(); continue; }
        state = 'Some notes haven’t been sent yet. They are safe on this device, and I’ll keep trying.'; break;
      }
    }
    busy = false;
    if (!queue.size) state = '';
    paint();
  };
  const put = (id, note, snap) => { notes.set(id, note); queue.set(id, { note, snap: snap || null }); store(); paint(); send(); };
  const remove = (id) => { notes.delete(id); queue.set(id, { gone: true }); store(); paint(); send(); };
  setInterval(() => { if (queue.size) send(); }, 15000);
  addEventListener('online', send);
  (async () => {
    try { db = await window.claude?.use?.('db'); } catch {}
    if (!db) { state = 'Notes are kept on this device only just now. When you’re done, open Your notes and copy them into the chat.'; paint(); return; }
    const slow = setTimeout(() => { state = 'I can’t reach your saved notes yet. New ones are safe on this device.'; paint(); }, 10000);
    db.collection('notes').onSnapshot((s) => {
      if (!s.metadata.fromCache) { clearTimeout(slow); if (!queue.size) state = ''; }
      const there = new Set(s.docs.map((d) => d.id));
      for (const d of s.docs) if (!queue.has(d.id)) notes.set(d.id, d.data());
      if (!s.metadata.fromCache) for (const id of [...notes.keys()]) if (!there.has(id) && !queue.has(id)) notes.delete(id);
      paint();
    }, () => { clearTimeout(slow); db = null; state = 'I can’t reach your saved notes. New ones stay on this device; copy them into the chat when you’re done.'; paint(); });
    db.doc('progress/seen').get().then((s) => { for (const id of s.data()?.ids || []) seen.add(id); paint(); }).catch(() => {});
    send();
  })();
  const saw = (id) => { if (seen.has(id)) return; seen.add(id); keep.set('seen', [...seen]); if (db) db.doc('progress/seen').set({ ids: [...seen] }).catch(() => {}); };

  // ---- The list and the notes.
  const tally = (id) => { const n = { good: 0, bad: 0, note: 0 }; for (const x of notes.values()) if (x.concept === id) n[x.kind]++; return [n.good && `${n.good} good`, n.bad && `${n.bad} bad`, n.note && `${n.note} note${n.note > 1 ? 's' : ''}`].filter(Boolean).join(', '); };
  const marks = new Map();
  for (const g of CONCEPTS) {
    if (!g.items.length) continue;
    const ul = make('ul', null, 'tiles');
    for (const c of g.items) {
      const li = make('li'), a = make('a'), img = make('img'), did = make('span', '', 'did');
      a.href = '#' + c.id; img.src = (c.at.startsWith('homes-5') ? 'homes-5/shots/' : 'homes-4/shots/') + c.shot + '.jpg'; img.alt = ''; img.loading = 'lazy';
      a.append(img, make('b', c.name), make('span', c.kind), did); li.append(a); ul.append(li); marks.set(c.id, did);
    }
    $('groups').append(make('h2', g.group), make('p', g.about), ul);
  }
  const paint = () => {
    for (const [id, el] of marks) el.textContent = tally(id) || (seen.has(id) ? 'Looked at' : '');
    $('state').textContent = [seen.size && `${[...seen].filter((s) => byId.has(s)).length} of ${all.length} looked at.`, state].filter(Boolean).join(' ');
    $('to-notes').hidden = !notes.size; $('to-notes').textContent = `Your notes (${notes.size})`;
    if (!$('notes').hidden && !document.activeElement?.closest('#rows li.editing')) rows();
    if (current) $('name').replaceChildren(make('b', current.name), make('span', [current.kind, tally(current.id)].filter(Boolean).join(' · ')));
  };
  const KIND = { good: 'Good', bad: 'Bad', note: 'Note' };
  const sorted = () => CONCEPTS.flatMap((g) => g.items).map((c) => [c, [...notes].filter(([, n]) => n.concept === c.id).sort((a, b) => a[1].at < b[1].at ? -1 : 1)]).filter(([, n]) => n.length);
  const rows = () => {
    const out = [];
    for (const [c, list] of sorted()) {
      const ul = make('ul');
      for (const [id, n] of list) {
        const li = make('li'), p = make('p'), b = make('b', KIND[n.kind] || 'Note', n.kind), acts = make('div');
        p.append(b, n.text ? '  ' + n.text : '');
        const show = make('button', 'Show me', 'plain'), edit = make('button', 'Change', 'plain'), del = make('button', 'Delete', 'plain');
        show.onclick = () => { showing = n; location.hash = c.id; };
        del.onclick = () => { remove(id); toast('Deleted', 'Undo', () => put(id, n)); };
        edit.onclick = () => {
          li.className = 'editing';
          const t = make('textarea'), k = make('div', null, 'kinds'); t.value = n.text; t.setAttribute('aria-label', 'Your note');
          for (const kind of ['good', 'bad', 'note']) { const x = make('button', kind === 'note' ? 'Just a note' : KIND[kind]); x.dataset.kind = kind; x.onclick = () => { li.className = ''; put(id, { ...n, kind, text: t.value.trim() }); rows(); }; k.append(x); }
          k.style.maxWidth = '420px'; acts.replaceChildren(t, k); t.focus();
        };
        acts.append(show, edit, del);
        li.append(p, make('p', n.scope === 'page' ? 'The whole page' : n.words ? `On “${n.words.slice(0, 110)}${n.words.length > 110 ? '…' : ''}”` : 'On a part of the page', 'on'), acts); ul.append(li);
      }
      out.push(make('h2', `${c.name}, ${c.kind.toLowerCase()}`), ul);
    }
    if (!out.length) out.push(make('p', 'No notes yet. Open a concept and press Mark.'));
    $('rows').replaceChildren(...out);
  };
  const asText = () => sorted().map(([c, list]) => `${c.name} (${c.kind}, ${c.id})\n` + list.map(([, n]) => `- ${KIND[n.kind]}: ${n.text || '(no words)'}\n  ${n.scope === 'page' ? 'whole page' : `on “${n.words}”`}; ${n.page}, ${n.view?.w} wide, scrolled ${n.scroll?.y}, box ${JSON.stringify(n.box)}, ${n.el}`).join('\n')).join('\n\n');
  $('copy').onclick = async () => {
    const text = asText();
    try { await navigator.clipboard.writeText(text); $('copied').textContent = 'Copied'; }
    catch { const t = make('textarea'); t.value = text; t.rows = 8; t.setAttribute('aria-label', 'Your notes as text'); $('copied').replaceChildren(t); t.focus(); t.select(); }
  };
  let bye = 0;
  const toast = (text, act, run) => {
    const t = $('toast'), b = act && make('button', act); clearTimeout(bye);
    if (b) b.onclick = () => { t.hidden = true; run(); };
    t.replaceChildren(make('span', text), ...(b ? [b] : [])); t.hidden = false; bye = setTimeout(() => { t.hidden = true; }, 5000);
  };

  // ---- One concept.
  let current = null, showing = null, ready = false, where = '';
  const ask = (m) => page.contentWindow?.postMessage({ review: 1, ...m }, '*');
  const answers = new Map(); let count = 0;
  const wait = (m, ms) => new Promise((done) => { const n = ++count; answers.set(n, done); ask({ ...m, n }); setTimeout(() => { if (answers.delete(n)) done(null); }, ms); });
  const hints = new Set();
  const route = () => {
    const id = location.hash.slice(1), c = byId.get(id);
    stop();
    $('list').hidden = !!c || id === 'notes'; $('notes').hidden = id !== 'notes'; $('look').hidden = !c;
    document.body.style.overflow = c ? 'hidden' : '';
    if (!c) { current = null; page.removeAttribute('src'); page.src = 'about:blank'; paint(); if (id === 'notes') rows(); scrollTo(0, id === 'notes' ? 0 : listAt); return; }
    current = c; ready = false; saw(id);
    const i = all.indexOf(c); $('prev').disabled = !i; $('next').disabled = i === all.length - 1;
    const h = $('hint'); h.hidden = hints.has(id) || !!showing; h.firstChild.textContent = c.look;
    page.title = c.name; page.src = showing ? showing.page : c.at; paint();
  };
  let listAt = 0;
  addEventListener('scroll', () => { if (!$('list').hidden) listAt = scrollY; }, { passive: true });
  addEventListener('hashchange', route);
  const go = (d) => { const c = all[all.indexOf(current) + d]; if (c) { showing = null; location.replace('#' + c.id); } };
  $('prev').onclick = () => go(-1); $('next').onclick = () => go(1);
  document.querySelectorAll('.back').forEach((b) => { b.onclick = () => { showing = null; location.hash = 'all'; }; });
  $('name').onclick = () => { location.hash = notes.size && tally(current.id) ? 'notes' : 'all'; };
  $('to-notes').onclick = () => { location.hash = 'notes'; };
  $('hint').lastElementChild.onclick = () => { $('hint').hidden = true; if (current) hints.add(current.id); };
  $('wide').onclick = (e) => { const on = stage.classList.toggle('phone'); e.currentTarget.setAttribute('aria-pressed', on); };

  // ---- Marking.
  let marking = false, start = null, area = null, chain = [], step = 0, scope = 'area';
  const place = (b) => { box.hidden = !b; if (b) Object.assign(box.style, { left: b.x - 5 + 'px', top: b.y - 5 + 'px', width: b.w + 10 + 'px', height: b.h + 10 + 'px' }); };
  const mark = () => {
    if (marking || !current) return;
    marking = true; ask({ do: 'freeze' }); glass.hidden = false; place(null); $('hint').hidden = true; $('bar').hidden = true; $('marking').hidden = false; $('toast').hidden = true;
  };
  const stop = () => {
    if (!marking) return;
    marking = false; start = null; area = null; talk?.stop?.(); ask({ do: 'thaw' }); glass.hidden = true; sheet.hidden = true; place(null); view.style.transform = ''; $('bar').hidden = false; $('marking').hidden = true;
  };
  let facts = null;
  const open = async (b, how) => {
    area = b; scope = how; place(b); sheet.hidden = false; say.value = keep.get('draft') || '';
    $('bigger').hidden = !(chain.length > step + 1);
    $('about').textContent = how === 'page' ? 'About the whole page' : 'About this part';
    const wide = innerWidth >= 900, s = sheet.getBoundingClientRect(), v = view.getBoundingClientRect(), g = stage.getBoundingClientRect();
    sheet.style.left = sheet.style.top = sheet.style.right = ''; view.style.transform = '';
    if (wide && b) {
      const room = g.width - (v.left - g.left + b.x + b.w), left = room > s.width + 24 ? v.left - g.left + b.x + b.w + 12 : Math.max(8, v.left - g.left + b.x - s.width - 12);
      sheet.style.left = Math.min(left, g.width - s.width - 8) + 'px'; sheet.style.right = 'auto'; sheet.style.top = Math.max(8, Math.min(v.top - g.top + b.y, g.height - s.height - 8)) + 'px';
      say.focus();
    } else if (b && b.y < s.height + 20) view.style.transform = `translateY(${s.height + 20 - b.y}px)`;
    const f = wait({ do: 'facts', box: b }, 4000); facts = f;
    const got = await f;
    if (facts === f && !sheet.hidden && how === 'area') $('about').textContent = got?.facts.words ? `“${got.facts.words}”` : 'About this part';
  };
  const point = (e) => { const r = glass.getBoundingClientRect(); return { x: Math.max(0, Math.min(r.width, e.clientX - r.left)), y: Math.max(0, Math.min(r.height, e.clientY - r.top)) }; };
  glass.addEventListener('pointerdown', (e) => { if (!sheet.hidden || (e.pointerType === 'mouse' && e.button)) return; e.preventDefault(); glass.setPointerCapture(e.pointerId); start = { ...point(e), id: e.pointerId, far: false }; });
  glass.addEventListener('pointermove', (e) => {
    if (!start || e.pointerId !== start.id) return;
    const p = point(e); if (Math.hypot(p.x - start.x, p.y - start.y) > 10) start.far = true;
    if (start.far) place({ x: Math.min(p.x, start.x), y: Math.min(p.y, start.y), w: Math.abs(p.x - start.x), h: Math.abs(p.y - start.y) });
  });
  glass.addEventListener('pointerup', async (e) => {
    if (!start || e.pointerId !== start.id) return;
    const s = start, p = point(e); start = null;
    if (s.far) { chain = []; step = 0; const b = { x: Math.min(p.x, s.x), y: Math.min(p.y, s.y), w: Math.abs(p.x - s.x), h: Math.abs(p.y - s.y) }; if (b.w > 8 && b.h > 8) return open(b, 'area'); return place(null); }
    const got = await wait({ do: 'pick', x: p.x, y: p.y }, 800); if (!marking || !sheet.hidden) return;
    chain = got?.boxes?.length ? got.boxes : [{ x: Math.max(0, p.x - 60), y: Math.max(0, p.y - 30), w: 120, h: 60 }]; step = 0; open(chain[0], 'area');
  });
  glass.addEventListener('pointercancel', () => { start = null; if (sheet.hidden) place(null); });
  glass.addEventListener('wheel', (e) => { e.preventDefault(); if (sheet.hidden) ask({ do: 'wheel', x: e.deltaX, y: e.deltaY }); }, { passive: false });
  $('bigger').onclick = () => { keep.set('draft', say.value || null); step++; open(chain[step], 'area'); };
  $('whole').onclick = () => { chain = []; open(null, 'page'); };
  $('mark').onclick = mark; $('stop').onclick = stop; $('never').onclick = () => { keep.set('draft', null); stop(); };
  say.addEventListener('input', () => keep.set('draft', say.value || null));
  sheet.addEventListener('submit', (e) => e.preventDefault());
  sheet.addEventListener('click', async (e) => {
    const kind = e.target.dataset?.kind; if (!kind || sheet.dataset.busy) return;
    const text = say.value.trim(); if (kind === 'note' && !text) { say.focus(); say.placeholder = 'A note needs some words'; return; }
    sheet.dataset.busy = 1;
    const got = await facts, c = current, b = area, id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6), round = (o) => o && Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Math.round(v)]));
    delete sheet.dataset.busy;
    const f = got?.facts || { page: where || c.at, view: { w: Math.round(view.offsetWidth), h: Math.round(view.offsetHeight) }, scroll: null, words: '', el: '' };
    put(id, { v: 1, concept: c.id, name: c.name, version: c.kind, kind, text, scope, box: round(b), at: new Date().toISOString(), snap: !!got?.snap, ...f, page: tidy(f.page) }, got?.snap);
    keep.set('draft', null); stop(); toast(`${KIND[kind]}. Saved`, 'Undo', () => remove(id));
  });
  const tidy = (p) => { const i = String(p).search(/homes-[45]\//); return i > -1 ? String(p).slice(i) : String(p); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') stop(); else if (e.key === 'm' && current && !marking && !/^(input|textarea)$/.test(e.target.localName) && !e.metaKey && !e.ctrlKey) mark(); });
  addEventListener('resize', () => { if (marking && sheet.hidden) place(null); });

  addEventListener('message', (e) => {
    const m = e.data; if (e.source !== page.contentWindow || !m || m.review !== 1) return;
    if (m.is === 'here') {
      ready = true; where = tidy(m.page); if (marking) stop();
      if (showing) { const n = showing; showing = null; ask({ do: 'show', y: n.scroll?.y || 0, box: n.box, el: n.el, w: n.view?.w }); }
    } else if (m.is === 'shown' && m.box) { glass.hidden = false; glass.style.pointerEvents = 'none'; place(m.box); setTimeout(() => { glass.style.pointerEvents = ''; if (!marking) { glass.hidden = true; place(null); } }, 2600); }
    else if (m.is === 'mark') mark();
    else if (m.is === 'leaving') { let u; try { u = new URL(m.url); } catch { return; } if (!/^https?:$/.test(u.protocol)) return; toast('That goes to the live site.'); const a = make('a', 'Open it'); a.href = u.href; a.target = '_blank'; a.rel = 'noopener'; $('toast').append(a); }
    else if (answers.has(m.n)) { const done = answers.get(m.n); answers.delete(m.n); done(m); }
  });

  // ---- Dictation, where the browser has it. On a phone the keyboard's own microphone does this.
  let talk = null;
  window.claude?.use?.('dictation').then((d) => {
    if (!d) return;
    const b = $('mic'); let base = '', on = false; talk = { stop: () => on && d.stop().catch(() => {}) }; b.hidden = false;
    const write = (t) => { say.value = [base, t].filter(Boolean).join(' '); keep.set('draft', say.value || null); };
    d.onPartial(({ text }) => { if (!sheet.hidden) write(text); }); d.onFinal(({ text }) => { if (!sheet.hidden) { write(text); base = say.value; } });
    d.onState(({ state: s }) => { on = s === 'listening'; b.textContent = on ? 'Stop' : 'Dictate'; });
    b.onclick = () => { if (on) return d.stop().catch(() => {}); base = say.value.trim(); d.start().catch(() => { b.hidden = true; }); };
  }).catch(() => {});

  route(); paint();
}
