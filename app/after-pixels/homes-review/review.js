// The review page: a list, a concept in a frame, and a glass pane over the frame to mark parts on.
{
  const $ = (id) => document.getElementById(id), make = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
  const all = CONCEPTS.flatMap((g) => g.items), byId = new Map(all.map((c) => [c.id, c]));
  const view = $('view'), glass = $('glass'), box = $('box'), sheet = $('sheet'), say = $('say'), stage = $('stage');
  const keep = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }, keys() { try { return Object.keys(localStorage); } catch { return []; } } };

  // ---- Saving. Each note is kept on this device first, under its own key, then sent; its key goes once the store has it.
  const notes = new Map(), seen = new Set(keep.get('seen') || []), queue = new Map(), copies = new Map();
  let db = null, looking = true, busy = false, slow = false, failed = false, onDevice = true;
  for (const k of keep.keys()) if (k.startsWith('q:')) { const q = keep.get(k); if (q) { queue.set(k.slice(2), q); if (q.note) notes.set(k.slice(2), q.note); } }
  const store = (id) => { const q = queue.get(id); let ok = keep.set('q:' + id, q); if (!ok && q?.snap) ok = keep.set('q:' + id, { ...q, snap: null }); if (q) onDevice = ok; };
  const within = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no({ code: 'unavailable' }), ms))]);
  const send = async () => {
    if (!db || busy) return;
    busy = true;
    let bad = false;
    for (const [id, q] of [...queue]) {
      if (queue.get(id) !== q) continue;
      try {
        // A deleted note's copy of the page stays in the store, so that Undo can bring the note back whole.
        if (q.gone) await within(db.doc('notes/' + id).delete(), 15000);
        else { if (q.snap) await within(db.doc('snaps/' + id).set(q.snap), 20000).catch((e) => { if (!/quota|invalid/.test(e?.code)) throw e; q.note = { ...q.note, snap: false }; }); await within(db.doc('notes/' + id).set(q.note), 15000); }
        if (queue.get(id) === q) { queue.delete(id); store(id); }
      } catch { bad = true; break; }
    }
    busy = false; failed = bad; paint();
    if (!bad && queue.size) send();
  };
  // What to tell the reader about where their notes are. Empty when all is well.
  const state = () => {
    if (!db && !looking) return onDevice ? 'Notes are only on this device just now. When you’re done, open Your notes and copy them into the chat.' : 'Nothing can be saved here. Copy your notes into the chat before you close this page.';
    if (failed || slow) return onDevice ? 'I can’t reach your saved notes just now. New ones are safe on this device, and I’ll keep trying.' : 'Your last notes aren’t saved yet. Keep this page open, or copy them into the chat.';
    return looking ? 'Finding your notes…' : '';
  };
  const put = (id, note, snap) => { if (snap) copies.set(id, snap); notes.set(id, note); queue.set(id, { note, snap: snap || queue.get(id)?.snap || copies.get(id) || null }); store(id); paint(); send(); };
  const remove = (id) => { const s = queue.get(id)?.snap; if (s) copies.set(id, s); notes.delete(id); queue.set(id, { gone: true }); store(id); paint(); send(); };
  setInterval(() => { if (queue.size) send(); }, 15000);
  addEventListener('online', send);
  (async () => {
    try { db = await window.claude?.use?.('db'); } catch {}
    if (!db) { looking = false; return paint(); }
    const late = setTimeout(() => { slow = true; paint(); }, 10000);
    db.collection('notes').onSnapshot((s) => {
      const sure = !s.metadata.fromCache, there = new Set(s.docs.map((d) => d.id));
      if (sure) { clearTimeout(late); slow = looking = false; }
      for (const d of s.docs) if (!queue.has(d.id)) notes.set(d.id, d.data());
      if (sure) for (const id of [...notes.keys()]) if (!there.has(id) && !queue.has(id)) notes.delete(id);
      paint();
    }, () => { clearTimeout(late); db = null; looking = false; paint(); });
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
  const editing = () => $('rows').querySelector('.editing');
  const paint = () => {
    for (const [id, el] of marks) el.textContent = tally(id) || (seen.has(id) ? 'Looked at' : '');
    const s = state();
    $('state').textContent = [seen.size && `${[...seen].filter((x) => byId.has(x)).length} of ${all.length} looked at.`, s].filter(Boolean).join(' ');
    $('how').textContent = s && !looking ? s : 'I can read these from here. When you’re done, tell me “read my notes” in the chat.';
    $('to-notes').hidden = !notes.size; $('to-notes').textContent = `Your notes (${notes.size})`;
    if (!$('notes').hidden && !editing()) rows();
    if (current) $('name').replaceChildren(make('b', current.name), make('span', [current.kind, tally(current.id)].filter(Boolean).join(' · ')));
  };
  const KIND = { good: 'Good', bad: 'Bad', note: 'Note' };
  const sorted = () => all.map((c) => [c, [...notes].filter(([, n]) => n.concept === c.id).sort((a, b) => a[1].at < b[1].at ? -1 : 1)]).filter(([, n]) => n.length);
  const quote = (n, most) => n.words.length > most ? `“${n.words.slice(0, most)}…”` : `“${n.words}”`;
  let notesAt = 0;
  const rows = () => {
    const held = document.activeElement?.closest?.('#rows li')?.dataset.id, which = document.activeElement?.textContent, out = [];
    for (const [c, list] of sorted()) {
      const ul = make('ul');
      for (const [id, n] of list) {
        const li = make('li'), p = make('p'), b = make('b', KIND[n.kind] || 'Note', n.kind), acts = make('div'); li.dataset.id = id;
        p.append(b, n.text ? '  ' + n.text : '');
        const show = make('button', 'Show me', 'plain'), edit = make('button', 'Change', 'plain'), del = make('button', 'Delete', 'plain');
        show.onclick = () => { notesAt = scrollY; showing = n; location.hash = c.id; };
        del.onclick = () => { const next = li.nextElementSibling || li.previousElementSibling; li.remove(); remove(id); (next?.isConnected ? next.querySelector('button') : $('copy')).focus({ preventScroll: true }); toast('Deleted', 'Undo', () => { put(id, n); if (!$('notes').hidden && !editing()) rows(); }); };
        edit.onclick = () => {
          li.className = 'editing';
          const t = make('textarea'), k = make('div', null, 'kinds'), no = make('button', 'Cancel', 'plain'); t.value = n.text; t.setAttribute('aria-label', 'Your note');
          const done = () => { li.className = ''; if (!editing()) rows(); };
          for (const kind of ['good', 'bad', 'note']) { const x = make('button', kind === 'note' ? 'Just a note' : KIND[kind]); x.dataset.kind = kind; x.onclick = () => { li.className = ''; put(id, { ...n, kind, text: t.value.trim() }); done(); }; k.append(x); }
          no.onclick = done; k.style.maxWidth = '420px'; acts.replaceChildren(t, k, no); t.focus();
        };
        acts.append(show, edit, del);
        li.append(p, make('p', n.scope === 'page' ? 'The whole page' : n.words ? 'On ' + quote(n, 110) : 'On a part of the page', 'on'), acts); ul.append(li);
      }
      out.push(make('h2', `${c.name}, ${c.kind.toLowerCase()}`), ul);
    }
    if (!out.length) out.push(make('p', 'No notes yet. Open a concept and press Mark.'));
    $('rows').replaceChildren(...out);
    if (held) for (const x of $('rows').querySelectorAll('li')) if (x.dataset.id === held) ([...x.querySelectorAll('button')].find((y) => y.textContent === which) || x.querySelector('button')).focus({ preventScroll: true });
  };
  const asText = () => sorted().map(([c, list]) => `${c.name} (${c.kind}, ${c.id})\n` + list.map(([, n]) => `- ${KIND[n.kind]}: ${n.text || '(no words)'}\n  ${n.scope === 'page' ? 'whole page' : `on “${n.words}”`}; ${n.page}, ${n.view?.w} wide, scrolled ${n.scroll?.y}, box ${JSON.stringify(n.box)}, ${n.el}${n.film ? `, film ${n.film.file} at ${n.film.at}s` : ''}`).join('\n')).join('\n\n');
  $('copy').onclick = async () => {
    const text = asText();
    try { await navigator.clipboard.writeText(text); $('copied').textContent = 'Copied'; }
    catch { const t = make('textarea'); t.value = text; t.rows = 8; t.setAttribute('aria-label', 'Your notes as text'); $('copied').replaceChildren(t); t.focus(); t.select(); }
  };
  let bye = 0;
  const toast = (text, act, run) => {
    const t = $('toast'), b = act && make('button', act); clearTimeout(bye);
    if (b) b.onclick = () => { t.hidden = true; run(); };
    t.replaceChildren(make('span', text), ...(b ? [b] : [])); t.hidden = false; bye = setTimeout(() => { t.hidden = true; }, 6000);
  };

  // ---- One concept. Each gets a frame of its own: changing one frame's address would add steps for Back to walk through.
  let current = null, showing = null, ready = false, where = '', page = null;
  const load = (title, src) => { page?.remove(); page = null; if (!src) return; page = make('iframe'); page.title = title; page.src = src; view.prepend(page); };
  const ask = (m) => page?.contentWindow?.postMessage({ review: 1, ...m }, '*');
  const answers = new Map(); let count = 0;
  const wait = (m, ms) => new Promise((done) => { const n = ++count; answers.set(n, done); ask({ ...m, n }); setTimeout(() => { if (answers.delete(n)) done(null); }, ms); });
  const hints = new Set();
  let listAt = 0;
  const route = () => {
    const id = location.hash.slice(1), c = byId.get(id);
    stop(); unshow();
    $('list').hidden = !!c || id === 'notes'; $('notes').hidden = id !== 'notes'; $('look').hidden = !c;
    document.body.style.overflow = c ? 'hidden' : '';
    if (!c) { current = null; load(); paint(); scrollTo(0, id === 'notes' ? notesAt : listAt); return; }
    $('toast').hidden = true;
    current = c; ready = false; where = ''; saw(id);
    const i = all.indexOf(c); $('prev').disabled = !i; $('next').disabled = i === all.length - 1;
    $('hint').hidden = hints.has(id) || !!showing; $('hint').firstChild.textContent = c.look;
    load(c.name, showing ? showing.page : c.at); paint();
  };
  addEventListener('scroll', () => { if (!$('list').hidden) listAt = scrollY; else if (!$('notes').hidden) notesAt = scrollY; }, { passive: true });
  addEventListener('hashchange', route);
  const go = (d) => { const c = all[all.indexOf(current) + d]; if (c) { showing = null; location.replace('#' + c.id); } };
  $('prev').onclick = () => go(-1); $('next').onclick = () => go(1);
  document.querySelectorAll('.back').forEach((b) => { b.onclick = () => { showing = null; location.hash = 'all'; }; });
  $('name').onclick = () => { location.hash = tally(current.id) ? 'notes' : 'all'; };
  $('to-notes').onclick = () => { notesAt = 0; location.hash = 'notes'; };
  $('hint').lastElementChild.onclick = () => { $('hint').hidden = true; if (current) hints.add(current.id); };
  $('wide').onclick = (e) => { const on = stage.classList.toggle('phone'); e.currentTarget.setAttribute('aria-pressed', on); };

  // ---- Marking.
  let marking = false, start = null, area = null, chain = [], step = 0, scope = 'area', facts = null, pointed = 0, draft = { on: '', text: '' };
  const place = (b) => { box.hidden = !b; if (b) Object.assign(box.style, { left: b.x - 5 + 'px', top: b.y - 5 + 'px', width: b.w + 10 + 'px', height: b.h + 10 + 'px' }); };
  const unshow = () => { clearTimeout(pointed); glass.style.pointerEvents = ''; if (!marking) { glass.hidden = true; place(null); } };
  const mark = () => {
    if (marking || !current) return;
    unshow(); marking = true; ask({ do: 'freeze' }); if (page) page.inert = true;
    glass.hidden = false; $('hint').hidden = true; $('bar').hidden = true; $('marking').hidden = false; $('toast').hidden = true; $('whole').hidden = $('stop').hidden = false;
    $('marking').firstElementChild.textContent = matchMedia('(pointer:coarse)').matches ? 'Tap a part or draw a box. Swipe to scroll.' : 'Click a part or draw a box';
    $('whole').focus({ preventScroll: true });
  };
  const stop = () => {
    if (!marking) return;
    marking = false; start = null; area = null; facts = null; talk?.stop?.(); ask({ do: 'thaw' }); if (page) page.inert = false;
    glass.hidden = true; sheet.hidden = true; place(null); view.style.transform = ''; $('bar').hidden = false; $('marking').hidden = true; $('mark').focus({ preventScroll: true });
  };
  // Puts the note beside the marked part where there is room, and otherwise above it with the page moved to suit.
  const fit = () => {
    if (sheet.hidden) return;
    const b = area; view.style.transform = ''; sheet.style.cssText = '';
    if (!b) return;
    const s = { w: sheet.offsetWidth, h: sheet.offsetHeight }, W = stage.clientWidth, H = stage.clientHeight, left = (stage.classList.contains('phone') ? (W - view.offsetWidth) / 2 : 0) + b.x, top = (stage.classList.contains('phone') ? (H - view.offsetHeight) / 2 : 0) + b.y;
    if (innerWidth >= 900) {
      const down = Math.max(8, Math.min(top - 5, H - s.h - 8)), at = (x, y) => { sheet.style.cssText = `left:${x}px;right:auto;top:${y}px`; };
      if (W - left - b.w > s.w + 28) return at(left + b.w + 16, down);
      if (left > s.w + 28) return at(left - s.w - 16, down);
      if (H - top - b.h > s.h + 28) return at(Math.max(8, Math.min(left, W - s.w - 8)), top + b.h + 16);
      if (top > s.h + 28) return at(Math.max(8, Math.min(left, W - s.w - 8)), top - s.h - 16);
    }
    // While words are being typed a phone's keyboard hides the lower half, so the part comes up under the note.
    const typing = document.activeElement === say && matchMedia('(pointer:coarse)').matches;
    if (typing || top < s.h + 22) view.style.transform = `translateY(${s.h + 22 - top}px)`;
  };
  const learn = () => {
    const how = scope, f = facts = wait({ do: 'facts', box: area }, 3000);
    f.then((got) => { if (facts === f && !sheet.hidden && how === 'area' && got?.facts.words) $('about').textContent = `“${got.facts.words}”`; });
  };
  const open = (b, how) => {
    const fresh = sheet.hidden;
    area = b; scope = how; place(b); sheet.hidden = false;
    if (fresh) say.value = draft.on === current.id ? draft.text : '';
    $('bigger').hidden = !(chain.length > step + 1); $('about').textContent = how === 'page' ? 'About the whole page' : 'About this part';
    $('whole').hidden = $('stop').hidden = true; $('marking').firstElementChild.textContent = how === 'page' ? 'About the whole page' : 'Wrong part? Tap another.';
    fit(); if (fresh) (innerWidth >= 900 ? say : sheet).focus({ preventScroll: true });
    learn();
  };
  const point = (e) => { const r = glass.getBoundingClientRect(); return { x: Math.max(0, Math.min(r.width, e.clientX - r.left)), y: Math.max(0, Math.min(r.height, e.clientY - r.top)) }; };
  const between = (a, b) => ({ x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) });
  const LIFT = 14;
  glass.addEventListener('pointerdown', (e) => { if (!marking || start || sheet.dataset.busy || (e.pointerType === 'mouse' && e.button)) return; e.preventDefault(); glass.setPointerCapture(e.pointerId); start = { ...point(e), id: e.pointerId, at: e.clientY, does: '' }; });
  glass.addEventListener('pointermove', (e) => {
    if (!start || e.pointerId !== start.id) return;
    const p = point(e), dx = Math.abs(p.x - start.x), dy = Math.abs(p.y - start.y);
    // A finger going almost straight up or down is scrolling; any other direction draws.
    if (!start.does && Math.hypot(dx, dy) > LIFT) start.does = e.pointerType !== 'mouse' && sheet.hidden && dy > dx * 3 ? 'scroll' : 'draw';
    if (start.does === 'scroll') { ask({ do: 'wheel', x: 0, y: start.at - e.clientY }); start.at = e.clientY; } else if (start.does) place(between(start, p));
  });
  glass.addEventListener('pointerup', async (e) => {
    if (!start || e.pointerId !== start.id) return;
    const s = start, p = point(e); start = null;
    if (s.does === 'scroll') return;
    say.blur();
    if (s.does) { const b = between(s, p); if (b.w < 12 || b.h < 12) return place(area); chain = []; step = 0; return open(b, 'area'); }
    const got = await wait({ do: 'pick', x: p.x, y: p.y }, 800); if (!marking) return;
    chain = got?.boxes?.length ? got.boxes : [{ x: Math.max(0, p.x - 60), y: Math.max(0, p.y - 30), w: 120, h: 60 }]; step = 0; open(chain[0], 'area');
  });
  glass.addEventListener('pointercancel', () => { start = null; place(sheet.hidden ? null : area); });
  glass.addEventListener('wheel', (e) => { e.preventDefault(); if (marking && sheet.hidden) ask({ do: 'wheel', x: e.deltaX, y: e.deltaY }); }, { passive: false });
  $('bigger').onclick = () => { step++; open(chain[step], 'area'); };
  $('whole').onclick = () => { chain = []; open(null, 'page'); };
  $('mark').onclick = mark; $('stop').onclick = stop; $('never').onclick = () => { draft = { on: '', text: '' }; stop(); };
  say.addEventListener('focus', fit); say.addEventListener('blur', () => { if (!start) fit(); });
  say.addEventListener('input', () => { draft = { on: current?.id, text: say.value }; });
  sheet.addEventListener('submit', (e) => e.preventDefault());
  sheet.addEventListener('click', async (e) => {
    const kind = e.target.dataset?.kind; if (!kind || sheet.dataset.busy) return;
    const text = say.value.trim(); if (kind === 'note' && !text) { say.placeholder = 'A note needs some words'; say.focus(); return; }
    const c = current, b = area, how = scope, at = new Date().toISOString(); sheet.dataset.busy = 1;
    const got = await facts;
    delete sheet.dataset.busy;
    const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6), round = (o) => o && Object.fromEntries(Object.entries(o).map(([k, v]) => [k, Math.round(v)]));
    const f = got?.facts || { page: where || c.at, view: { w: Math.round(view.offsetWidth), h: Math.round(view.offsetHeight) }, scroll: null, words: '', el: '', film: null };
    put(id, { v: 1, concept: c.id, name: c.name, version: c.kind, kind, text, scope: how, box: round(b), at, snap: !!got?.snap, ...f, page: tidy(f.page) }, got?.snap);
    draft = { on: '', text: '' }; if (current === c) stop();
    toast(`${KIND[kind]}. ${!onDevice && (!db || failed) ? 'Not saved: copy your notes before you close' : !db || failed ? 'Saved on this device' : 'Saved'}`, 'Undo', () => { remove(id); if (text) draft = { on: c.id, text }; });
  });
  const tidy = (p) => { const i = String(p).search(/homes-[45]\//); return i > -1 ? String(p).slice(i) : String(p); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') stop(); else if (e.key === 'm' && current && !marking && !/^(input|textarea)$/.test(e.target.localName) && !e.metaKey && !e.ctrlKey) { e.preventDefault(); mark(); } });
  let wide = innerWidth;
  addEventListener('resize', () => {
    // A phone's keyboard only changes the height. A new width lays the page out again, so the old box means nothing.
    if (marking && innerWidth !== wide && area) { sheet.hidden = true; area = null; place(null); view.style.transform = ''; $('whole').hidden = $('stop').hidden = false; $('marking').firstElementChild.textContent = 'The page changed shape. Tap the part again.'; }
    wide = innerWidth; fit();
  });

  addEventListener('message', (e) => {
    const m = e.data; if (!page || e.source !== page.contentWindow || !m || m.review !== 1) return;
    if (m.is === 'here') {
      const first = !ready; ready = true; where = tidy(m.page);
      if (marking && first) { ask({ do: 'freeze' }); if (!sheet.hidden) learn(); } else if (marking) stop();
      if (showing) { const n = showing; showing = null; ask({ do: 'show', y: n.scroll?.y || 0, box: n.box, el: n.el, w: n.view?.w, was: n.words }); toast(`${KIND[n.kind]}. ${n.text || (n.words ? 'On ' + quote(n, 60) : '')}`); }
    } else if (m.is === 'shown' && !marking) {
      if (m.moved) toast('The page has moved on since you marked this.');
      if (m.box) { glass.hidden = false; glass.style.pointerEvents = 'none'; place(m.box); pointed = setTimeout(unshow, 2600); }
    } else if (m.is === 'mark') mark();
    else if (m.is === 'leaving') { let u; try { u = new URL(m.url); } catch { return; } if (!/^https?:$/.test(u.protocol)) return; toast('That goes to the live site.'); const a = make('a', 'Open it'); a.href = u.href; a.target = '_blank'; a.rel = 'noopener'; $('toast').append(a); }
    else if (answers.has(m.n)) { const done = answers.get(m.n); answers.delete(m.n); done(m); }
  });

  // ---- Dictation, where the browser has it. On a phone the keyboard's own microphone does this.
  let talk = null;
  window.claude?.use?.('dictation').then((d) => {
    if (!d) return;
    const b = $('mic'); let base = '', on = false; talk = { stop: () => on && d.stop().catch(() => {}) }; b.hidden = false;
    const write = (t) => { say.value = [base, t].filter(Boolean).join(' '); draft = { on: current?.id, text: say.value }; };
    d.onPartial(({ text }) => { if (!sheet.hidden) write(text); }); d.onFinal(({ text }) => { if (!sheet.hidden) { write(text); base = say.value; } });
    d.onState(({ state: s }) => { on = s === 'listening'; b.textContent = on ? 'Stop' : 'Dictate'; });
    b.onclick = () => { if (on) return d.stop().catch(() => {}); base = say.value.trim(); d.start().catch(() => { b.hidden = true; }); };
  }).catch(() => {});

  route(); paint();
}
