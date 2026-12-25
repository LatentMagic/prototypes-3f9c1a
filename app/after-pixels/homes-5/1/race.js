// Get it before they do. A round is a script played against a clock that can be stopped at any instant.
(() => {
  const $ = (i) => document.getElementById(i);
  document.documentElement.classList.add('js');
  const stage = $('stage'), th = $('th'), tl = $('tl'), box = $('box'), ty = $('ty'), big = $('big'), who = $('who'), q = $('q'), A = $('a'), B = $('b'), gap = $('gap'), live = $('live'), pauseB = $('pause');
  const rm = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width:900px) and (min-height:521px)'), own = matchMedia('(hover:hover) and (min-width:900px)');
  const LOGO = '../../homes-4/parts/img/mark.svg', START = '../../homes-4/2/start.html';
  const cls = (n, on) => stage.classList.toggle(n, on);
  const el = (tag, c, html) => { const e = document.createElement(tag); if (c) e.className = c; if (html != null) e.innerHTML = html; return e; };
  const say = (t) => { live.textContent = t; };

  // ---- the clock
  let run = null, state = 'race', T = 0, speed = 1, last = 0, waits = [];
  const stop = { held: false, user: false, away: false, touch: false, menu: false };
  const stopped = () => Object.values(stop).some(Boolean);
  let anims = [];
  const freeze = () => { anims = stage.getAnimations({ subtree: true }).filter((a) => a.playState === 'running'); anims.forEach((a) => a.pause()); };
  const thaw = () => { anims.forEach((a) => { try { a.play(); } catch {} }); anims = []; };
  const set = (k, v) => { const was = stopped(); stop[k] = v; if (!was && stopped()) freeze(); if (was && !stopped()) thaw(); };
  const tick = (t) => {
    const dt = Math.min(50, t - last); last = t;
    if (!stopped()) {
      T += dt * speed;
      const due = waits.filter((w) => w.at <= T); waits = waits.filter((w) => w.at > T); due.forEach((w) => w.go());
      if (follow && !stage.classList.contains('back')) { const d = th.scrollHeight - th.clientHeight - th.scrollTop; if (d > .5) th.scrollTop += Math.max(1, d * .16); }
    }
    requestAnimationFrame(tick);
  };
  let follow = true;
  ['wheel', 'touchmove'].forEach((e) => th.addEventListener(e, () => { if (own.matches) follow = false; }, { passive: true }));
  const w = (ms) => { const r = run; return new Promise((go, no) => { const end = () => (r.dead ? no('over') : go()); if (rm.matches) return Promise.resolve().then(end); waits.push({ at: T + ms, go: end }); }); };
  // The end of a turn: time passes, or with reduced motion the page waits to be asked.
  let nextStep = null;
  const beat = (ms) => { if (!rm.matches) return w(ms); const r = run; return new Promise((go, no) => { nextStep = () => { nextStep = null; r.dead ? no('over') : go(); }; }); };

  // ---- the chat's parts
  const add = (e) => { follow = true; tl.append(e); if (rm.matches) th.scrollTop = 1e6; return e; };
  const type = async (s, ms = 46) => { box.classList.add('full'); if (rm.matches) { ty.textContent += s; return; } for (let i = 0; i < s.length; i++) { ty.textContent += s[i]; await w(ms * (s[i] === ' ' ? 1.5 : .7 + ((i * 7) % 5) / 7)); } };
  const rub = async (n = 1e3) => { n = Math.min(n, ty.textContent.length); if (rm.matches) { ty.textContent = ''; } else for (; n--;) { ty.textContent = ty.textContent.slice(0, -1); await w(19); } if (!ty.textContent) box.classList.remove('full'); };
  const send = async () => { const t = ty.textContent; ty.textContent = ''; box.classList.remove('full'); add(el('p', 'me in', t)); say('They say: ' + t); await w(330); };
  const tool = async (g) => { add(el('p', 'tool in', `<img src="${LOGO}" width="14" height="14" alt=""><span>After Pixels · <b>Called ${g}</b></span>`)); await w(420); };
  const tell = async (t, ms = 42) => { const p = add(el('p', 'say')); say(t); for (const x of t.split(' ')) { p.append(el('s', '', x), ' '); await w(ms); } return p; };
  const brd = (c, rows) => add(el('div', 'brd ' + c, rows.join('')));
  const count = { clue: 0, wrong: 0 };

  // ---- the rounds
  const common = (items, shown) => {
    const b = brd('cm', items.map((x, i) => (i < shown ? `<div>${x}</div>` : '<div class="no">?</div>')));
    return { b, scan: async (n) => { for (let i = 0; i < n; i++) { b.children[i].classList.add('look'); await w(230); } await w(200); [...b.children].forEach((c) => c.classList.remove('look')); },
      turn: async (i) => { const d = b.children[i]; d.textContent = items[i]; d.className = 'turn'; count.clue++; say('Clue: ' + items[i]); await w(520); d.className = ''; },
      shut: async () => { b.classList.add('shut'); await w(300); b.classList.remove('shut'); } };
  };
  const ROOM = ['You slip through the sea gate into a short passage. Two of the captain’s bandits stand together here, salt-stained and short of sleep, with cudgels and cutlasses.', 'Then one of them looks up.', 'What do you do?'];
  const km = (n) => n.toLocaleString('en-GB') + ' km';
  const R = {
    common: { name: 'Common', q: 'What connects these?', a: 'chips', open: 'Chips', async play(first) {
      const I = ['A CASINO', 'A LAPTOP', 'A COOKIE', 'A PLATE OF FISH'];
      let c;
      if (first) {
        add(el('p', 'stamp', 'They’re a made-up player, on a made-up round')); add(el('p', 'me', 'Play Common on After Pixels'));
        add(el('p', 'tool', `<img src="${LOGO}" width="14" height="14" alt=""><span>After Pixels · <b>Called Common</b></span>`)); c = common(I, 1);
        th.scrollTop = 1e6; await w(650);
      } else { await begin('Common'); await tool('Common'); c = common(I, 1); await w(500); }
      await c.turn(1); await c.scan(2);
      await beat(700); await type('Things that eat your evenings'); await w(420); await send();
      await c.shut(); await tool('Common'); count.wrong++; await tell('“Things that eat your evenings” wasn’t it.');
      c = common(I, 2); await w(350); await c.turn(2); await c.scan(3);
      await beat(700); await type('casino, laptop, cookie'); await w(800); await rub(); await type('Is it the internet?'); await w(420); await send();
      await c.shut(); await tool('Common'); count.wrong++; await tell('Not quite: it’s something each of them has.');
      c = common(I, 3); await w(350); await c.turn(3); await c.scan(4);
      await beat(700); await type('a plate of fish??', 58); await w(1000); await rub(); await w(900); await type('Oh', 120); await w(700); await rub(); await type('Things with chips'); await w(300); gone(); await send();
      await tool('Common'); await tell('Correct! Things with chips.'); c = common(I, 4);
      for (let i = 0; i < 4; i++) { c.b.children[i].classList.add('ok'); await w(130); } await w(900); return 'them';
    } },
    where: { name: 'Where', q: 'Which country is hidden?', a: 'Luxembourg', open: 'Luxembourg', async play() {
      const rows = [], N = { Egypt: 2523, France: 0, Germany: 0, Belgium: 0, Switzerland: 224 };
      const draw = async (c) => {
        const row = ([n, d], i, live) => `<div><small>${i + 1}</small><b>${n}</b>${d ? `<u class="${live ? 'go' : ''}" style="--w:${Math.max(9, Math.sqrt(d / 2600) * 100)}%"></u>` : '<span></span>'}<em>${d ? km(d) : '<small>shares a border</small> 0 km'}</em></div>`;
        const b = brd('wh', rows.map((r, i) => row(r, i, i === rows.length - 1)));
        const [, d] = rows.at(-1), e = b.lastElementChild.querySelector('em');
        if (d && !rm.matches) for (let i = 1; i <= 18; i++) { e.textContent = km(Math.round(d * (1 - (1 - i / 18) ** 2.4))); await w(48); }
      };
      const go = async (c, line) => { await send(); await tool('Where'); rows.push([c, N[c]]); if (N[c]) await tell(`${c} is ${km(N[c])} away.`); else await tell(`${c} shares a border with it.`); await draw(c); count.clue++; count.wrong++; };
      await begin('Where'); await tool('Where'); await tell('Six guesses. Which country first?', 34); await w(300);
      await type('Egypt'); await w(200); await go('Egypt'); await beat(600);
      await type('France'); await w(200); await go('France'); await beat(700);
      await type('Germany'); await w(200); await go('Germany'); await beat(1100);
      await type('Easy. Belgium'); await w(300); await go('Belgium'); await beat(800);
      await type('what', 90); await w(900); await rub(); await type('Switzerland then'); await w(300); await go('Switzerland'); await beat(900);
      await type('there’s nothing left', 52); await w(1300); await rub(); await w(700); await type('Hang on', 80); await w(800); await rub(); await type('Luxembourg'); await w(300); gone(); await send();
      await tool('Where'); await tell('Found, on the last guess.');
      brd('wh', [...rows.map(([n, d], i) => `<div><small>${i + 1}</small><b>${n}</b><span></span><em>${km(d)}</em></div>`), '<div class="ok in"><small>6</small><b>Luxembourg</b><span></span><em>Found</em></div>']);
      await w(1300); return 'them';
    } },
    chain: { name: 'Chain', q: 'What’s the middle word?', a: 'bean', open: 'Bean', async play() {
      const W = ['BLACK', 'C…', 'B…', 'B…', 'PIPE'], known = [1, 0, 0, 0, 1];
      const draw = (cl = '') => brd('ch ' + cl, W.map((x, i) => `<div style="--i:${i}"><small>${i + 1}</small><b>${x}</b>${!known[i] && (known[i - 1] || known[i + 1]) ? '<em>open</em>' : ''}</div>`));
      const wrong = async (i, now) => { await send(); await tool('Chain'); count.wrong++; };
      await begin('Chain'); await tool('Chain'); await tell('Each word joins the next.', 34); draw(); await w(1100);
      await type('Coffee'); await w(150); await send(); await tool('Chain'); await tell('Black coffee. Yes.'); W[1] = 'COFFEE'; known[1] = 1; let b = draw(); b.children[1].classList.add('fit'); await w(900);
      await type('Bag'); await w(150); await send(); await tool('Chain'); await tell('Bagpipe. Yes.'); W[3] = 'BAG'; known[3] = 1; b = draw(); b.children[3].classList.add('fit'); await beat(1500);
      const miss = async (word, line, next) => { await send(); await tool('Chain'); await tell(line); W[2] = word.toUpperCase(); b = draw(); b.children[2].classList.add('try'); await w(820); W[2] = next; b.children[2].children[1].textContent = next; b.children[2].classList.remove('try'); count.wrong++; count.clue++; };
      await type('Break, obviously'); await w(350); await miss('Break', 'Coffee break is real, but it isn’t break.', 'BE…'); await beat(1000);
      await type('coffee be'); await w(900); await rub(); await type('Beer?'); await w(350); await miss('Beer', 'Not beer. Here’s another letter.', 'BEA…'); await beat(1100);
      await type('Coffee bear', 60); await w(1100); await type(' is not a thing'); await w(900); await rub(); await type('Bear', 80); await w(500); await send();
      await tool('Chain'); count.wrong++; count.clue++; gone('Too late now'); await tell('Not bear. That’s all its letters, so I’ll give you this one: bean.'); W[2] = 'BEAN'; b = draw(); await w(500); b.classList.add('stair'); await w(1300); return 'none';
    } },
    delve: { name: 'Delve', q: 'What happens next?', async play() {
      cls('dk', true); await begin('Delve'); await tool('Delve'); add(el('p', 'stamp in', 'The Griffin’s Roost, a little way in')); await w(500);
      await tell(ROOM[0], 62); await beat(900);
      await tell(ROOM[1], 150); await beat(1300);
      const p = await tell(ROOM[2], 150); p.style.fontWeight = 600; label(); await w(1500);
      await type('I', 60); await w(1300); await rub(); await w(1100); await type('I could', 90); await w(1500); await rub(); await w(1600);
      q.textContent = 'There’s no answer to get first.'; say('They don’t answer. There’s no answer to get first. What do you do?'); run.done = true; pauseLabel(); await new Promise(() => {});
    } },
  };
  const ORDER = ['common', 'where', 'chain', 'delve'];
  const begin = async (g) => { await type(`Play ${g} on After Pixels`, 26); await w(220); await send(); };

  // ---- the two buttons
  const slab = (e, text, sub, on, soft) => { e.hidden = !text; e.querySelector('b').textContent = text || ''; e.querySelector('small').textContent = sub || ''; e.on = on; e.at = performance.now(); e.classList.toggle('soft', !!soft); };
  const gone = (t) => { if (state === 'race') { state = 'late'; slab(A, t || 'They’ve got it', 'You can’t get ahead of that.', null, true); slab(B); } };
  let two = false, was2 = false, id = 'common', side = 'a', at = null, idle = 0, seal = null, timer = 0;
  const marks = {}, blurb = {};
  document.querySelectorAll('.rounds [data-r]').forEach((b) => { blurb[b.dataset.r] = b.querySelector('span').textContent; });
  const label = () => {
    if (state === 'race') {
      const d = id === 'delve';
      if (d) { slab(A, 'I know what I’d do', wide.matches ? 'Press F, or click anywhere' : 'Press here, or anywhere'); slab(B, wide.matches && 'So do I', 'Press J'); }
      else { slab(A, 'I know it', wide.matches ? 'Press F, or click anywhere' : 'Press here, or anywhere'); slab(B, wide.matches && 'No, I know it', 'Someone beside you? They press J'); }
    } else if (state === 'on') { slab(A, 'Hurry them up', 'Yours is in. Let’s see theirs.', () => { speed = 3.5; }, true); slab(B); }
  };

  const mark = (g, m) => { marks[g] = m; document.querySelectorAll('.rounds [data-r]').forEach((b) => { b.toggleAttribute('aria-current', b.dataset.r === id); if (b.dataset.r === id) b.setAttribute('aria-current', 'true'); b.querySelector('span').textContent = marks[b.dataset.r] || blurb[b.dataset.r]; }); };

  const start = async (g, first) => {
    if (run) run.dead = true; const mine = run = {}; waits = []; anims = []; clearTimeout(timer); nextStep = null;
    Object.assign(stop, { held: false, user: false, touch: false }); speed = 1; id = g; state = 'race'; at = null; seal = null; count.clue = count.wrong = 0;
    ['held', 'yours', 'ask', 'told', 'back'].forEach((c) => cls(c, false)); gap.hidden = true; gap.innerHTML = ''; big.innerHTML = ''; who.textContent = 'Them'; ty.textContent = ''; box.classList.remove('full');
    tl.style.transform = ''; tl.innerHTML = ''; th.scrollTop = 0; follow = true;
    cls('ease', !first); cls('dk', false); cls('dv', g === 'delve'); setTimeout(() => cls('ease', false), 700);
    q.textContent = R[g].q; $('mk').hidden = g === 'delve'; mark(g); label(); pauseLabel();
    let got; try { got = await R[g].play(first); } catch (e) { if (e !== 'over') throw e; return; }
    if (run === mine) finish(got);
  };

  // ---- pressing
  const press = (s) => {
    if (state !== 'race') return;
    if (stop.user) { set('user', false); pauseLabel(); }
    side = s; was2 = two; if (s === 'b') two = true;
    stop.touch = false; if (!stopped()) freeze(); stop.held = true; state = 'held'; idle = 0;
    at = { ...count }; navigator.vibrate?.(18);
    cls('held', true); cls('was', stage.classList.contains('dk')); cls('dk', true);
    big.innerHTML = `<h3>${two ? (s === 'a' ? 'Left side. ' : 'Right side. ') : ''}Say it out loud.</h3>${rm.matches ? '' : '<span class="car"></span>'}<p>This page can’t hear you. ${id === 'delve' ? 'Say it anyway.' : 'You’ll mark yourself.'}</p>`;
    cls('yours', true);
    const back = ['Not yet', 'Let them carry on', unpress, true];
    if (rm.matches) { stage.classList.remove('held'); cls('dk', true); slab(A, 'I’ve said it', '', () => release()); slab(B, ...back); pauseB.hidden = true; }
    else { timer = setTimeout(release, 4200); slab(s === 'a' ? A : B, ...back); slab(s === 'a' ? B : A); }
  };
  // Pressed too soon, or by accident: it never happened, and they pick up mid-word.
  const unpress = () => {
    if (state !== 'held') return;
    clearTimeout(timer); at = null; two = was2; big.innerHTML = ''; cls('held', false); cls('yours', false); cls('dk', stage.classList.contains('was'));
    state = 'race'; label(); stop.held = false; if (!stopped()) thaw(); pauseLabel(); say('Carrying on.'); if (document.activeElement === document.body) A.focus({ preventScroll: true });
  };
  const release = () => {
    cls('held', false); pauseB.hidden = false;
    seal = el('p', 'me sealed in', 'You said it here'); tl.append(seal); follow = true;
    if (id === 'delve') return delveSaid();
    cls('yours', false); cls('dk', stage.classList.contains('was')); state = 'on'; label(); stop.held = false; if (!stopped()) thaw(); pauseLabel();
  };
  const delveSaid = () => {
    state = 'told'; run.dead = true; q.textContent = 'There was no answer to get first.'; mark('delve', 'You said what you’d do'); cls('told', true); pauseB.hidden = true;
    big.innerHTML = '<h3>Only the game can answer that.</h3><p>You type what you’d do, and the dice decide how it goes. One player flicked a spark at the nearest bandit’s beard. It caught. The bandits will wait for you.</p>';
    // Pressed before the game had finished speaking: let it finish, so there is something to have answered.
    tl.querySelectorAll('.say').forEach((p) => p.remove()); ROOM.forEach((t) => seal.before(el('p', 'say', t))); seal.previousElementSibling.style.fontWeight = 600;
    th.scrollTop = 1e6; requestAnimationFrame(() => { th.scrollTop = 1e6; });
    slab(A, 'Start free', 'Say it in the game. This adventure is free.', () => { location.href = START + '?game=delve'; }); slab(B, wide.matches && 'Race again', 'From the top', () => start('common'));
  };

  // ---- how it ends
  const finish = (got) => {
    pauseB.hidden = true; speed = 1;
    if (!at) return lost(got);
    state = 'ask'; cls('yours', true); cls('ask', true);
    big.innerHTML = `<h3>Did you say ${R[id].a}?</h3>`;
    slab(A, 'Yes', '', () => won(got)); slab(B, 'No', '', () => { seal.textContent = 'You said something else here'; seal.classList.add('miss'); lost(got, true); });
    A.focus({ preventScroll: true });
  };
  const next = (auto) => {
    const n = ORDER[ORDER.indexOf(id) + 1] || 'common', go = () => start(n);
    slab(A, `Next: ${R[n].name}`, n === 'delve' ? 'Its first adventure is free' : 'A different kind of game', go);
    slab(B, `Play ${R[id].name}`, 'Every day, with the Pass', () => { location.href = `${START}?game=${id}`; }, true);
    if (auto && !rm.matches) timer = setTimeout(() => { if (!stop.away) go(); }, 6500);
  };
  const lost = (got, wrong) => {
    state = 'done'; cls('ask', false); cls('yours', true); cls('told', true); mark(id, got === 'none' ? 'Nobody got it' : 'They got it first');
    if (!wrong) idle++;
    const t = got === 'none' ? 'Nobody got that one.' : wrong ? 'Then they got there first.' : 'They got there first.';
    big.innerHTML = `<h3>${t}</h3><p>${wrong ? 'One go each round. Have the next one.' : idle > 1 ? 'Press when you know it, even halfway through a word.' : `It was ${R[id].a}. The next one’s a different kind of game.`}</p>`; say(t);
    next(!wrong && idle < 2);
  };
  const word = (n, one, many) => (n ? `${['', 'a', 'two', 'three', 'four', 'five', 'six'][n]} ${n > 1 ? many : one}` : '');
  const won = (got) => {
    state = 'done'; const c = id === 'common' ? count.clue - at.clue : 0, g = count.wrong - at.wrong;
    const lead = [word(c, 'clue', 'clues'), word(g, 'wrong guess', 'wrong guesses')].filter(Boolean).join(' and ');
    const name = two ? (side === 'a' ? 'Left side' : 'Right side') : 'You'; mark(id, `${name} got it first`);
    seal.textContent = R[id].open; seal.classList.add('open'); cls('ask', false); cls('yours', false);
    const title = got === 'none' ? `${name} got it. They never did.` : `${name} ${two ? 'was' : 'were'} ${lead || 'just'} ahead.`;
    // step back
    const from = th.scrollTop; cls('back', true);
    const H = th.clientHeight - 8, all = tl.scrollHeight;
    // Too long to read small: start from the reply that was on screen when they pressed.
    let top = 0; if (H / all < .4) for (let e = seal, n = 0; e && n < 2; e = e.previousElementSibling) { top = e.offsetTop - 6; if (e.matches('.brd,.tool')) n++; }
    const s = Math.min(.56, H / (all - top));
    const theirs = [...tl.querySelectorAll('.me:not(.sealed)')].at(-1), end = got === 'none' ? tl.lastElementChild : theirs;
    tl.style.transition = 'none'; tl.style.transform = `translateY(${-from}px)`; th.scrollTop = 0; tl.offsetWidth; tl.style.transition = ''; tl.style.transform = `translate(0,${4 - top * s}px) scale(${s})`;
    const mid = (e) => 4 + (e.offsetTop - top + e.offsetHeight / 2) * s, y1 = mid(seal), y2 = mid(end), x = th.clientWidth * s + 2;
    gap.innerHTML = `<i style="left:${x}px;top:${y1}px;height:${Math.max(4, y2 - y1)}px"></i><div style="left:${x + 28}px;top:${Math.max(80, Math.min(H - 80, (y1 + y2) / 2))}px"><b>${title}</b></div>`; gap.hidden = false; say(title);
    next(false);
  };

  // ---- hands on it
  const pauseLabel = () => { pauseB.hidden = !!run?.done; pauseB.textContent = rm.matches ? 'Next step' : stop.user ? 'Carry on' : 'Pause'; };
  pauseB.onclick = (e) => { e.stopPropagation(); if (rm.matches) return nextStep?.(); set('user', !stop.user); pauseLabel(); };
  // Reading the menu costs nobody the round, and the tap that shuts it is only that.
  const menu = document.querySelector('.bar-menu'); let shut = false;
  new MutationObserver(() => set('menu', menu.getAttribute('aria-expanded') === 'true')).observe(menu, { attributes: true, attributeFilter: ['aria-expanded'] });
  addEventListener('pointerdown', () => { shut = stop.menu; }, true); addEventListener('keydown', () => { shut = false; }, true);
  [A, B].forEach((e, i) => {
    e.onclick = (ev) => { ev.stopPropagation(); set('touch', false); if (state === 'race') { if (!shut) press(i ? 'b' : 'a'); } else if (performance.now() - e.at > 450) e.on?.(); };
    // A finger stops the chat as it lands; if it turns out to be a scroll, the chat carries on.
    e.addEventListener('pointerdown', (ev) => { if (state !== 'race' || shut) return; if (ev.pointerType === 'mouse') press(i ? 'b' : 'a'); else set('touch', true); });
    ['pointercancel', 'pointerleave'].forEach((n) => e.addEventListener(n, () => setTimeout(() => set('touch', false), 60)));
  });
  stage.addEventListener('click', (e) => { if (e.target.closest('a,button,.ap-menu,.bar,.rounds')) return; if (state === 'race' && !shut) press(wide.matches && e.clientX > innerWidth / 2 && two ? 'b' : 'a'); });
  addEventListener('keydown', (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || stop.away || stop.menu) return; const k = e.key.toLowerCase(), on = e.target.closest?.('a,button,input');
    if (state === 'held' && k === 'escape') return unpress();
    if (state === 'race' && (k === 'f' || k === 'j')) { e.preventDefault(); return press(k === 'f' ? 'a' : 'b'); }
    if (state === 'race' && k === ' ' && (!on || on === A)) { e.preventDefault(); return press('a'); }
    if (state === 'ask' && (k === 'y' || k === 'n')) return (k === 'y' ? A : B).click();
    if (state !== 'held' && (k === 'f' || k === 'j')) (k === 'f' ? A : B).click();
  });
  document.querySelectorAll('.rounds [data-r]').forEach((b) => { b.onclick = () => { idle = 0; start(b.dataset.r); }; });
  new IntersectionObserver(([e]) => set('away', e.intersectionRatio < .5), { threshold: [0, .5, 1] }).observe(stage);
  wide.addEventListener('change', label);
  requestAnimationFrame((t) => { last = t; tick(t); });
  start('common', true);
})();
