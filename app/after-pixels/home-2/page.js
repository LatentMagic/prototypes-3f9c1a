// The page round the bed: scroll, the moves, the puzzle, and the quiet parts.
(() => {
const $ = id => document.getElementById(id);
const q = new URLSearchParams(location.search);
const canvas = $('bed');
const reduceQ = matchMedia('(prefers-reduced-motion: reduce)');
const L = APWorlds(innerWidth / innerHeight < 1);
let engine;
try { engine = APEngine(canvas, L, { still: reduceQ.matches, flat: q.has('flat') }); }
catch (err) { if (!q.has('flat')) location.search = '?flat'; throw err; }   // a failed shader: the still drawing instead
window.__engine = engine;

const portrait = engine.portrait, { NX } = L;
engine.setFrame(L.roost, portrait ? { pitch: .60, yaw: -.1, wide: NX * .76, tall: 124, ty: 30, tz: -6 } : { pitch: .56, yaw: -.1, wide: NX * .76, tall: 100, ty: 15, tz: -2 });
engine.setFrame(L.cave, { pitch: .74, yaw: 0, wide: NX * .66, tall: portrait ? 110 : 96, ty: 14, tz: portrait ? 4 : 6 });
engine.setFrame(L.sleep, { pitch: .92, yaw: portrait ? -.08 : -.14, wide: portrait ? NX * .66 : NX * .72, tall: portrait ? 122 : 96, ty: 8, tz: 0 });
const markFrame = { pitch: .98, yaw: 0, wide: NX * .60, tall: 84, ty: 8, tz: 0 };
Object.assign(markFrame, { tz: -7, tall: 100 });
engine.setFrame(L.mark, markFrame);

// ---------- today's puzzle ----------
const ANSWER = 'PEARL';
function marksFor(word) {
  const marks = Array(5).fill('x'), left = [...ANSWER];
  for (let i = 0; i < 5; i++) if (word[i] === ANSWER[i]) { marks[i] = 'h'; left[i] = null; }
  for (let i = 0; i < 5; i++) if (marks[i] !== 'h') { const k = left.indexOf(word[i]); if (k >= 0) { marks[i] = 'n'; left[k] = null; } }
  return marks.join('');
}
let rows = [{ word: 'SPRAY', marks: marksFor('SPRAY') }];
const dailyFrame = { pitch: 1.18, yaw: 0, wide: 108, tall: portrait ? 122 : 134, ty: 4, tz: 0 };
const dailyWorld = () => { const W = L.daily(rows); engine.setFrame(W, dailyFrame); return W; };

// ---------- what you keep ----------
const yoursWorld = () => {
  const W = L.yours([L.roost, L.sleep, null]);
  engine.setFrame(W, { pitch: 1.02, yaw: -.04, wide: portrait ? 119 : 204, tall: portrait ? 122 : 96, ty: 6, tz: portrait ? 0 : -2 });
  const t = W.tiles[0], x0 = t.x - L.hx, z0 = t.z - L.hz - t.d * .3, took = engine.taken;
  W.floaters = push => {
    const up = W.keeps[0].up;
    for (let row = 0; row < 9; row++) for (let c = 0; c < 10; c++)     // the Roost's amber moon, so you know it again
      if (Math.hypot(c - 4.5, row) < 5) push(x0 + 6 + (c - 4.5) * 1.8, 17 + row * 1.8 + up * 8, z0 - 4, 1.55, .86, .56, .2);
    if (up > .05) {                                                  // its griffin, small, up and round
      const a = still() ? .9 : performance.now() / 520, gx = t.x - L.hx + Math.cos(a) * 15, gz = t.z - L.hz + Math.sin(a) * 13, gy = 24 + up * 14, f = -Math.sign(Math.sin(a)) || 1, flap = still() ? 2 : Math.sin(a * 5) * 3;
      for (let k = -2; k <= 2; k++) push(gx + k * 2.5 * f, gy + (k === 2 ? 2.3 : 0), gz, 2.9 * up, k === 2 ? .93 : .82, k === 2 ? .9 : .42, k === 2 ? .84 : .28);
      for (let k = 1; k <= 4; k++) for (const s of [-1, 1]) push(gx - k * .7 * f, gy + 1.5 + flap * k / 3, gz + s * k * 2.4, 2.7 * up, k > 2 ? .93 : .82, k > 2 ? .9 : .42, k > 2 ? .84 : .28);
    }
    if (took) {                                                      // and the boat-hook you took, standing beside it
      const hx0 = x0 - t.w * .06, hz0 = z0 + t.d * .62;
      for (let k = -9; k <= 5; k++) push(hx0 + k * 1.3, 24 + k * 1.1, hz0, 1.7, .78, .52, .34);
      [[6,2.1],[7,2.4],[8,2.7],[9,3],[8,3.7],[7,4.2],[6,4.1],[5,3.3]].forEach(([x, y]) => push(hx0 + x * 1.3, 18 + y * 3, hz0, 1.8, .9, .93, .98));
    }
  };
  return W;
};

engine.setStops([L.roost, L.sleep, dailyWorld(), yoursWorld(), L.mark]);

// the first moment: the pins of the mark rise into the first world
if (!reduceQ.matches && scrollY < 40 && !q.has('nointro')) {
  engine.stops[0] = L.mark;
  setTimeout(() => engine.turn(0, L.roost, 2.2, L.hx, L.hz), 700);
}

// ---------- scroll: one screen, one world, one set of words. The words never cross each other or the world ----------
const slides = [...document.querySelectorAll('.slide')], panels = slides.map(s => s.querySelector('.panel')), lead = document.querySelector('.lead');
const LAST = slides.length - 1;
const names = ['Griffin\'s Roost: a ruined sea keep at night, built from thousands of square pins, with a chained griffin.', 'Cold Sleep: a colony ship among the stars, one pod open. Reach for a pod and someone sits up.', 'A word puzzle board in pins.', 'Your record in pins: Griffin\'s Roost, Cold Sleep, a solved word puzzle, and the days you came back.', 'The After Pixels mark, raised out of the pins, with the griffin unchained behind it.'];
let geo = [], pos = 0, target = 0, raf = 0, prev = 0;
const pageH = () => $('stage').clientHeight || innerHeight;
function measure() {
  const H = canvas.clientHeight, W = canvas.clientWidth, wide = W >= 900;
  geo = slides.map((s, i) => {
    if (wide) { const r = panels[i].getBoundingClientRect(); return { l: r.right + (i === 1 ? 84 : i === 3 ? 0 : -10), t: 92, r: W - 10, b: H - 16 }; }
    let t = i === 0 ? lead.offsetTop + lead.offsetHeight + 2 : 68;
    let b = H - panels[i].offsetHeight + (i === 3 ? -14 : 16);   // the record's names sit under its things
    if (b - t < 170) { b = Math.max(b, t + 150); }
    return { l: 0, t, r: W, b };
  });
  place(); onScroll();
}
function place() {
  const i = Math.min(LAST - 1, Math.floor(pos)), m = pos - i, a = geo[i], b = geo[i + 1];
  if (!a) return;
  const free = {}; for (const k in a) free[k] = a[k] + (b[k] - a[k]) * L.smooth(0, 1, m);
  engine.setFree(free); engine.setPos(pos);
}
function step(now) {
  const dt = Math.min(.05, prev ? (now - prev) / 1000 : .016); prev = now;
  const d = target - pos, v = dt * Math.max(1, Math.abs(d)) / 1.05;
  pos = Math.abs(d) <= v ? target : pos + Math.sign(d) * v;
  place();
  raf = pos === target ? 0 : requestAnimationFrame(step);
}
function show(n) {
  slides.forEach((s, k) => s.classList.toggle('on', k === n));
  canvas.setAttribute('aria-label', names[n]);
}
function onScroll() {
  const n = Math.max(0, Math.min(LAST, Math.round(scrollY / pageH())));
  if (n !== target) { target = n; show(n); }
  if (pos !== target) {
    if (reduceQ.matches) { pos = target; place(); } else if (!raf) { prev = 0; raf = requestAnimationFrame(step); }
  }
  // past the worlds, the bed rests
  engine.wake(scrollY < $('track').offsetHeight - 80 && !document.hidden);
}
addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', () => requestAnimationFrame(measure));
const ro = new ResizeObserver(() => measure()); panels.forEach(p => ro.observe(p));
document.fonts.ready.then(measure);
document.addEventListener('visibilitychange', onScroll);
const goTo = n => scrollTo({ top: n * pageH() });
// a focused control brings its screen into place
slides.forEach((s, i) => s.addEventListener('focusin', () => { if (Math.round(scrollY / pageH()) !== i) goTo(i); }));
document.querySelectorAll('a[href="#start"], a[href="#pricing"]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); goTo(LAST); panels[LAST].querySelector(a.hash === '#pricing' ? '.pass a' : '.cta a').focus({ preventScroll: true }); }));
measure();

// ---------- names on things, so the record reads as yours and the ship as something to touch ----------
const still = () => pauseBtn.classList.contains('is-still');
const tagBox = $('tags');
function tagsFor(n) {
  const W = engine.stops[n];
  if (n === 1) return W.tags || [];
  if (n !== 3) return [];
  const names_ = ['Griffin\'s Roost', 'Cold Sleep', 'Puzzle solved'];
  const out = W.tiles.map((t, k) => [names_[k], t.x - L.hx, 16, t.z - L.hz + t.d / 2 + 4]);
  out.push(portrait ? ['Days you came back', W.tiles[1].x - L.hx, 8, W.tiles[2].z - L.hz + W.tiles[2].d / 2 + 4] : ['Days you came back', 0, 6, W.tiles[0].z - L.hz + W.tiles[0].d / 2 + 36]);
  return out;
}
let tagged = 0;
engine.on('frame', p => {
  const n = Math.round(p), on = p === n && (n === 1 || n === 3);
  tagBox.classList.toggle('on', on);
  if (!on) return;
  const list = tagsFor(n);
  const floor = panels[n].getBoundingClientRect().top - canvas.getBoundingClientRect().top;   // a name stays clear of the words
  const low = canvas.clientWidth < 900 ? floor - 10 : canvas.clientHeight;
  if (tagged !== list.length) { tagBox.innerHTML = list.map(() => '<span></span>').join(''); tagged = list.length; }
  list.forEach(([text, x, y, z], k) => {
    const el = tagBox.children[k], s = engine.project(x, y, z);
    if (el.textContent !== text) el.textContent = text;
    const w = el.offsetWidth, left = Math.max(8, Math.min(canvas.clientWidth - w - 8, s.x - w / 2));
    el.style.transform = `translate(${Math.round(left)}px,${Math.round(Math.min(s.y - 12, low - el.offsetHeight))}px)`;
  });
});
engine.on('news', text => caption(text));

// ---------- what the world says to someone who cannot see it ----------
const SAID = {
  water: 'The sea takes it, and a fish leaps.', shingle: 'Loose stones. They stay where they fall.', scrub: 'Birds break out of the scrub.', stone: 'Old stone. It doesn\'t give.',
  griffin: 'The griffin beats its wings against the chain.', moon: 'The rings turn faster.', wood: 'A mooring post. It holds.', weed: 'Wet weed, and something iron in it.',
  snow: 'Your print stays in the frost.', tile: 'The tiles bob under your hand.', ground: 'The ground gives under your hand.' };
const caption = text => { $('caption').textContent = text; };
engine.on('touch', k => caption(SAID[k] || SAID.ground));
engine.on('cursor', k => caption({ water: 'Sea', shingle: 'Shingle', scrub: 'Scrub', stone: 'Stonework', wood: 'Mooring post', weed: 'Wrack', snow: 'Frost', tile: 'Board' }[k] || 'Ground'));

// ---------- the moves ----------
const line = $('line'), roll = $('roll'), pack = $('pack'), moves = $('moves');
const FIRST = line.textContent;
let busyMove = false, natural = false;
const choice = (move, text, main) => `<button type="button" class="mcp-cb-choice${main ? ' is-main' : ''}" data-move="${move}">${text}</button>`;
const START = choice('search', 'Search the wrack along the tideline') + choice('cave', 'Take the sea cave');
const OUT = {
  success: 'Wedged in the wrack, half buried, is a boat-hook from the galley\'s last visit. You work it loose.',
  partial: 'The shingle slides as you pull it free, and you bark a shin on a rock. The boat-hook is yours.',
  miss: 'You wade into the wrack after a glint, and the weed rolls under your boot and drops you hard on the stones. It was a broken bottle.' };
// the roll, drawn as the design system's roll line
const TIER = { success: ['strong', 'won', 'Hit'], partial: ['weak', 'warn', 'Weak hit'], miss: ['miss', 'lost', 'Miss'] };
function rollLine(act) {
  let [die, tone, word] = TIER[act.tier]; if (act.die === 20) word = 'Critical hit';
  return `<p class="mcp-cb mcp-cb-roll"><span class="mcp-cb-sr">Perception: d20 rolled ${act.die} plus 2, ${act.total} against 10. ${word}.</span><span class="mcp-cb-roll-in" aria-hidden="true"><b>Perception</b><span class="mcp-cb-roll-eq"><span class="mcp-cb-roll-die"><svg class="mcp-dl-die is-${die}" viewBox="-5 -5 46 50" width="34" height="37"><polygon class="hx" points="18,0 36,10 36,30 18,40 0,30 0,10"/><text class="nm" x="18" y="20.5">${act.die}</text></svg></span><span>+ 2</span><span class="mcp-cb-roll-sum">= <b>${act.total}</b></span><span class="mcp-cb-roll-vs">vs 10</span></span></span><span class="mcp-cb mcp-cb-status is-${tone} mcp-cb-roll-out">${word}</span></p>`;
}
const hero = slides[0];
const clear = () => { roll.innerHTML = ''; pack.hidden = true; };
moves.addEventListener('click', e => {
  const b = e.target.closest('button[data-move]'); if (!b || busyMove) return;
  const kind = b.dataset.move, hadFocus = document.activeElement === b;
  const done = () => { if (hadFocus) moves.querySelector('button')?.focus({ preventScroll: true }); measure(); };
  if (kind === 'search') {
    busyMove = true; b.setAttribute('aria-disabled', 'true'); b.classList.add('is-picked');
    clear(); hero.classList.add('acted'); line.textContent = 'You wade into the wrack after a glint.';
    engine.home();
    engine.search(+q.get('die') || 1 + (crypto.getRandomValues(new Uint32Array(1))[0] % 20));
  } else if (kind === 'cave') {
    engine.home(); clear(); hero.classList.add('acted');
    line.textContent = 'A wide cave opens in the cliff\'s foot and swallows the swell, and somewhere inside it a stair climbs to the keep.';
    names[0] = 'Inside the sea cave: black water, glow worms, and a lit stair climbing to a door.'; canvas.setAttribute('aria-label', names[0]);
    engine.turn(0, L.cave, 2, L.cave.cave ? L.cave.cave.x : L.hx, L.hz * 1.6);
    moves.innerHTML = choice('go', 'Climb the stair in your own chat', true) + choice('back', 'Go back to the shingle');
    done();
  } else if (kind === 'go') { goTo(LAST); }
  else {
    const wasCave = engine.stops[0] === L.cave;
    engine.reset(); clear(); hero.classList.remove('acted'); line.textContent = FIRST;
    names[0] = names[0].startsWith('Inside') ? 'Griffin\'s Roost: a ruined sea keep at night, built from thousands of square pins, with a chained griffin.' : names[0];
    if (wasCave) engine.turn(0, L.roost, 1.6);
    moves.innerHTML = START;
    refreshKept(); done();
  }
});
engine.on('landed', act => {
  line.textContent = OUT[act.tier];
  roll.innerHTML = rollLine(act);
  if (act.die === 20) natural = true;
  const got = [act.tier === 'miss' ? '' : 'In your pack: a boat-hook', act.die === 20 ? 'Achievement: Natural Twenty' : ''].filter(Boolean).join('. ');
  pack.textContent = got; pack.hidden = !got;
  moves.innerHTML = choice('cave', 'Take the sea cave') + choice('back', 'Try that search again');
  busyMove = false;
  moves.querySelector('button').focus({ preventScroll: true, focusVisible: false });
  refreshKept(); measure();
});

// ---------- your word ----------
const input = $('word'), result = $('result'), go = $('guessGo');
let over = false;
const say = m => ({ h: 'right place', n: 'in the word, another place', x: 'not in it' }[m]);
$('guess').addEventListener('submit', e => {
  e.preventDefault();
  if (over) { rows = [{ word: 'SPRAY', marks: marksFor('SPRAY') }]; over = false; go.textContent = 'Say it'; input.disabled = false; result.textContent = 'Try one. SPRAY has been said: P, R and A are in the word, each somewhere else.'; engine.turn(2, dailyWorld(), 1.2); return; }
  const word = input.value.toUpperCase().replace(/[^A-Z]/g, '');
  if (word.length !== 5) { result.textContent = 'Say a word of five letters.'; input.focus(); return; }
  if (window.APWords && !APWords(word) && word !== ANSWER) { result.textContent = `${word} isn't a word we know. Try another.`; input.select(); return; }
  const marks = marksFor(word); rows = [...rows, { word, marks }];
  const next = dailyWorld();
  engine.turn(2, next, 1.3, next.x0, next.rowZ(rows.length - 1));
  input.value = '';
  result.textContent = [...word].map((c, i) => `${c} ${say(marks[i])}`).join(', ') + '.';
  if (word === ANSWER) { over = true; result.textContent = `${ANSWER}. You got it in ${rows.length - 1}.`; }
  else if (rows.length === 6) { over = true; result.textContent = `Out of rows. It was ${ANSWER}.`; }
  if (over) { go.textContent = 'Start again'; input.disabled = true; }
  if (matchMedia('(pointer: coarse)').matches) input.blur();
});
input.addEventListener('input', () => { input.value = input.value.replace(/[^a-z]/gi, ''); });

// ---------- pause ----------
const pauseBtn = $('pause');
let paused = false, forcedPlay = false;
function paintPause() { const stopped = reduceQ.matches ? !forcedPlay : paused; const t = stopped ? 'Play motion' : 'Pause motion'; pauseBtn.classList.toggle('is-still', stopped); pauseBtn.setAttribute('aria-label', t); pauseBtn.title = t; }
pauseBtn.addEventListener('click', () => {
  if (reduceQ.matches) { forcedPlay = !forcedPlay; engine.setStill(!forcedPlay); }
  else { paused = !paused; engine.setPaused(paused); }
  paintPause();
});
reduceQ.addEventListener('change', () => { forcedPlay = false; engine.setStill(reduceQ.matches); paintPause(); });
paintPause();

// ---------- kept ----------
function refreshKept() {
  const W = yoursWorld(); engine.stops[3] = W; engine.wake(true);
  $('yoursLine').textContent = engine.taken ? 'The boat-hook you just took, your worlds, your puzzles and the days you came back. Tomorrow it\'s all where you left it.' : 'Your worlds, your puzzles and the days you came back. Leave tonight, and tomorrow it\'s where you left it.';
  $('carry').textContent = engine.taken ? 'Carrying a healing draught, a guild pry bar and the boat-hook you just took.' : 'Carrying a healing draught and a guild pry bar.';
  $('achs').textContent = natural ? 'Achievements: Out Alive, Regular, Natural Twenty' : 'Achievements: Out Alive, Regular';
}
refreshKept();

// ---------- how to add it ----------
const film = $('film'), filmVideo = $('filmVideo');
document.querySelectorAll('[data-film]').forEach(b => b.addEventListener('click', () => {
  filmVideo.src = `../home-videos/${b.dataset.film}.mp4`; filmVideo.poster = `../home-videos/${b.dataset.film}-still.png`;
  filmVideo.setAttribute('aria-label', b.dataset.film === 'claude' ? 'Adding After Pixels to Claude' : 'Adding After Pixels to any other AI app');
  film.showModal(); if (!reduceQ.matches) filmVideo.play().catch(() => {});
}));
film.addEventListener('close', () => filmVideo.pause());
film.addEventListener('click', e => { if (e.target === film) film.close(); });

// ---------- small things ----------
const menuBtn = $('menuBtn'), menu = $('menu');
const setMenu = open => { menu.classList.toggle('is-open', open); menuBtn.setAttribute('aria-expanded', open); };
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
document.addEventListener('pointerdown', e => { if (!e.target.closest('.mcp-menu-wrap')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); } });
menu.addEventListener('click', () => setMenu(false));
$('copy').addEventListener('click', () => {
  const ok = () => { $('copied').textContent = 'Copied'; setTimeout(() => { $('copied').textContent = ''; }, 2400); };
  navigator.clipboard ? navigator.clipboard.writeText('Play After Pixels').then(ok, () => {}) : 0;
});

engine.lost = () => location.search.includes('flat') || (location.search = '?flat');
engine.start();
})();
