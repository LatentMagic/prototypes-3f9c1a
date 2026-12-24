/* The page round the moment: the words, the moves, the board, copy and pause. */
(function () {
  'use strict';
  const AP = window.AP;
  const $ = (id) => document.getElementById(id);
  const announce = (t) => { const a = $('announce'); a.textContent = ''; requestAnimationFrame(() => (a.textContent = t)); };
  const coarse = matchMedia('(pointer: coarse)').matches || innerWidth < 900;
  const RUN = coarse ? 'Run your finger along the words.' : 'Run your cursor along the words.';
  const TOUCH = coarse ? 'Touch anything in it. Drag to turn it.' : 'Click anything in it. Drag to turn it.';

  const ROSE = ['The shingle beach rises.', 'The mooring posts stand in the shallows.', 'The cliff and its cave rise, and the sea comes in.', 'A stair climbs from the cave to a broken keep.', 'Pale rings spin above the keep, among the stars.'];
  const chat = $('chat'), words = $('words'), line = $('line'), again = $('again'), moves = $('moves');
  line.textContent = RUN;

  /* one place under the world for what it says back */
  const answer = (text, after, tag) => {
    line.textContent = '';
    if (tag) { const t = document.createElement('span'); t.className = 'roll'; t.textContent = tag; line.append(t); }
    line.append(text);
    if (after) { const m = document.createElement('span'); m.className = 'more'; m.textContent = ' ' + after; line.append(m); }
  };

  let touched = false, byHand = false, away = false;
  const built = (on) => {
    chat.classList.toggle('built', on);
    again.textContent = !on ? 'Stand it up' : away ? 'Step back' : 'Read the words';
  };
  AP.on((name, data) => {
    if (name === 'rose') {
      again.textContent = 'Read the words';
      if (byHand) announce(ROSE[data]);
      if (AP.lifted() === 5) { chat.classList.add('built'); if (!touched) answer(TOUCH); }
    }
    if (name === 'did') { touched = true; answer(data); }
    if (name === 'eye') {
      away = !!data; if (chat.classList.contains('built')) built(true);
      $('stage-shore').setAttribute('aria-label', data === 'cave' ? 'Inside the sea cave: arches of rock over dark water, and a stair climbing to a round way up, with pale rings beyond it. Arrow keys turn it.' : data === 'wrack' ? 'Close on the wrack along the tideline: a long iron boat-hook rises out of the weed. Arrow keys turn it.' : shoreLabel);
    }
    if (name === 'light' && AP.lifted() === 5) { touched = true; answer(AP.sentences[data].getAttribute('aria-label')); }
    if (name === 'announce') announce(data);
    if (name === 'still') { built(true); answer('Touch the picture and it says what that is.'); $('hold').hidden = true; }
  });

  /* begin, or begin again: one sentence after another, from the shingle up */
  let timers = [], begun = 0;
  const shoreLabel = $('stage-shore').getAttribute('aria-label');
  const stop = () => { timers.forEach(clearTimeout); timers = []; };
  const raise = (first, asked) => {
    stop();
    [0, 1, 2, 3, 4].forEach((i) => timers.push(setTimeout(function go() {
      /* paused holds what would start by itself, never what you ask for */
      if (document.hidden || (!asked && $('hold').getAttribute('aria-pressed') === 'true')) { timers.push(setTimeout(go, 500)); return; }
      AP.say(i);
    }, first + i * 260)));
  };
  again.addEventListener('click', () => {
    byHand = true;
    if (away && chat.classList.contains('built')) { AP.back(); answer(TOUCH); return; }
    if (chat.classList.contains('built')) {
      stop(); built(false); touched = false;
      if (AP.still()) return;
      AP.fold(); answer(RUN);
    } else if (AP.still()) built(true);
    else raise(0, true);
  });

  /* the sentences: a finger or a cursor lifts them; a tap or Enter lifts one */
  const under = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); const s = el && el.closest('.s'); return s ? +s.dataset.s : -1; };
  let ran = false, moved = null;
  words.addEventListener('pointerdown', (e) => { ran = false; moved = [e.clientX, e.clientY]; });
  words.addEventListener('pointermove', (e) => {
    const i = under(e);
    if (i < 0 || AP.still()) return;
    if (moved && Math.hypot(e.clientX - moved[0], e.clientY - moved[1]) < 8) return;
    /* a cursor that only happens to rest under the loading page does not count */
    if (performance.now() - begun < 500) return;
    byHand = true;
    if (AP.say(i)) ran = true;
  });
  const press = (i) => { byHand = true; if (!AP.say(i)) { AP.hop(i); AP.light(i, 1800); announce(ROSE[i]); } };
  AP.sentences.forEach((el, i) => {
    el.addEventListener('click', () => { if (!ran && !AP.still()) press(i); ran = false; });
    el.addEventListener('focus', () => { if (el.matches(':focus-visible') && chat.classList.contains('built')) AP.light(i); });
    el.addEventListener('blur', () => AP.light(-1));
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(i); } });
  });
  /* scroll on and it finishes standing */
  addEventListener('scroll', () => { if (scrollY > innerHeight * 0.25) { stop(); AP.sayAll(); } }, { passive: true });

  /* the two moves, answered as a chat answers */
  const MOVES = {
    search: ['Search the wrack along the tideline', "Wedged in the wrack, half buried, is a boat-hook from the galley's last visit. You work it loose.", '', 'Perception: success'],
    cave: ["Into the sea cave at the cliff's foot", 'You wade in under the cliff.', 'Somewhere ahead, a stair climbs to the keep.'],
  };
  let token = 0;
  ['search', 'cave'].forEach((k) => {
    const btn = $('m-' + k);
    btn.addEventListener('click', () => {
      const mine = ++token, [said, text, after, tag] = MOVES[k];
      stop(); byHand = false; touched = true; built(true);
      $('you').textContent = said;
      line.textContent = '';
      AP.move(k, btn, said, () => {
        if (mine !== token) return;
        answer(text, after, tag);
        const hadFocus = document.activeElement === btn || document.activeElement === document.body;
        btn.hidden = true; $('m-free').hidden = false; moves.classList.add('said');
        if (hadFocus) $('m-free').focus({ preventScroll: true });
        const other = $('m-' + (k === 'search' ? 'cave' : 'search')); other.hidden = false;
        if (k === 'search') { $('left-as').textContent = 'The shore, as you left it. The boat-hook is yours.'; $('stage-kept').setAttribute('aria-label', 'The shore again, as you left it, with the boat-hook you found.'); }
      });
    });
  });

  /* the word board: six guesses at five letters, as Guess gives */
  const form = $('guess'), input = $('g'), out = $('g-out'), button = $('g-say'), board = $('board');
  const ANSWER = 'shore', rows = [];
  for (let r = 0; r < 6; r++) {
    const row = document.createElement('div'); row.className = 'wd-row';
    for (let c = 0; c < 5; c++) { const t = document.createElement('span'); t.className = 'wd-t is-empty'; row.append(t); }
    board.append(row); rows.push(row);
  }
  const score = (word) => {
    const marks = ['miss', 'miss', 'miss', 'miss', 'miss'], left = {};
    for (let i = 0; i < 5; i++) if (word[i] === ANSWER[i]) marks[i] = 'hit'; else left[ANSWER[i]] = (left[ANSWER[i]] || 0) + 1;
    for (let i = 0; i < 5; i++) if (marks[i] !== 'hit' && left[word[i]] > 0) { marks[i] = 'near'; left[word[i]]--; }
    return marks;
  };
  const fill = (n, word, marks, turn) => [...rows[n].children].forEach((t, i) => {
    t.textContent = word[i]; t.className = 'wd-t is-' + marks[i] + (turn ? ' turn' : ''); t.style.animationDelay = i * 0.12 + 's';
  });
  const SAY = { hit: ' in place', near: ' elsewhere', miss: ' not in it' };
  let used = 1, busy = false;
  fill(0, 'stair', score('stair'));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (busy || button.hidden) return;
    const word = input.value.toLowerCase().replace(/[^a-z]/g, '');
    if (word.length !== 5) { out.textContent = 'A guess takes five letters.'; input.focus(); return; }
    busy = true; input.value = ''; input.blur();
    const n = used++, marks = score(word);
    const r = board.getBoundingClientRect();
    if (r.top < 60 || r.bottom > innerHeight) board.scrollIntoView({ block: 'center', behavior: AP.reduced ? 'auto' : 'smooth' });
    const aim = (k) => { const b = rows[n].children[k % 5].getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; };
    const land = () => {
      fill(n, word, marks, !AP.reduced);
      const read = [...word.toUpperCase()].map((c, i) => c + SAY[marks[i]]).join(', ');
      board.setAttribute('aria-label', 'A word board. Latest guess: ' + read);
      setTimeout(() => {
        busy = false;
        const won = word === ANSWER, over = won || used === 6;
        out.textContent = won ? 'You got it in ' + used + '.' : over ? 'The word was SHORE.' : read + '.';
        if (over) { const had = document.activeElement === button || document.activeElement === document.body; button.hidden = true; input.hidden = true; $('g-more').hidden = false; if (had) $('g-more').focus({ preventScroll: true }); }
      }, AP.reduced ? 0 : 800);
    };
    if (AP.still()) land(); else AP.fly(button, word.toUpperCase(), aim, land, 0.6);
  });

  /* the connection film: one player, two apps */
  const film = $('film'), play = $('play');
  const FILMS = { claude: ['claude', 'Connecting After Pixels to Claude'], 'any-app': ['any-app', 'Connecting After Pixels to any AI app'] };
  const toggle = () => { if (film.paused) film.play(); else film.pause(); };
  play.addEventListener('click', toggle); film.addEventListener('click', toggle);
  film.addEventListener('play', () => { play.classList.add('playing'); play.querySelector('span').textContent = 'Pause the video'; });
  film.addEventListener('pause', () => { play.classList.remove('playing'); play.querySelector('span').textContent = 'Watch it connect'; });
  document.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => {
    const [name, label] = FILMS[b.dataset.v], was = !film.paused;
    document.querySelectorAll('.tabs button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    film.pause(); film.poster = '../home-videos/' + name + '-still.png'; film.src = '../home-videos/' + name + '.mp4'; film.setAttribute('aria-label', label);
    if (was) film.play();
  }));
  new IntersectionObserver(([e]) => { if (!e.isIntersecting) film.pause(); }).observe(film);

  /* copy the words that start it */
  const copy = $('copy'), copied = $('copied');
  let back = 0;
  copy.addEventListener('click', () => {
    const done = (t) => { copied.textContent = t; clearTimeout(back); back = setTimeout(() => (copied.textContent = 'Tap to copy.'), 2400); };
    (navigator.clipboard ? navigator.clipboard.writeText('Play After Pixels') : Promise.reject()).then(() => done('Copied. Paste it into your AI chat.'), () => done('Select the words and copy them.'));
  });

  /* pause */
  const hold = $('hold'), menu = $('menu'), nav = $('nav');
  const shut = () => { menu.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); };
  menu.addEventListener('click', () => { const on = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', on); nav.classList.toggle('open', on); });
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) shut(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('open')) { shut(); menu.focus(); } });
  addEventListener('pointerdown', (e) => { if (!e.target.closest('.bar')) shut(); });
  hold.addEventListener('click', () => {
    const on = hold.getAttribute('aria-pressed') !== 'true';
    hold.setAttribute('aria-pressed', on);
    hold.querySelector('span').textContent = on ? 'Play motion' : 'Pause motion';
    AP.pause(on);
    if (on) document.querySelectorAll('video').forEach((v) => v.pause());
    announce(on ? 'Motion paused.' : 'Motion playing.');
  });

  /* begin once the letters can be drawn: a moment to see it is a reply in words, then it stands up */
  const begin = () => {
    AP.start();
    begun = performance.now();
    if (!AP.still()) raise(1500);
  };
  Promise.race([document.fonts.load('600 52px "Hanken Grotesk"').then(() => document.fonts.ready), new Promise((r) => setTimeout(r, 2000))]).then(begin, begin);
})();
