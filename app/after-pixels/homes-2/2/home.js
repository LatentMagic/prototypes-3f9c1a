/* The page's moves. The words and checks of the first room are the game's own (delve content, edition 1). */
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const wide = matchMedia('(min-width: 900px)');
  const stage = $('#stage'), hero = $('#hero'), log = $('#log'), ask = $('#ask'), die = $('.die'), pause = $('#pause');
  const kept = { hp: 24, hook: false, where: 'at the door' };

  const SHINGLE = 'The shingle below the cliff, wet and black under the stars. The galley’s empty mooring posts stand in the shallows. A wide cave swallows the swell, and far above, pale rings of light spin slowly.';
  const ROLLS = {
    success: { word: 'Success', harm: 0, hook: true, text: 'Wedged in the wrack, half buried, is a boat-hook from the galley’s last visit. You work it loose.' },
    partial: { word: 'Success, at a cost', harm: 1, hook: true, text: 'The shingle slides as you pull the boat-hook free, and you bark a shin on a rock.' },
    miss: { word: 'Failure', harm: 2, hook: false, text: 'You wade in after a glint, and the weed drops you hard on the stones. It was a broken bottle.' },
  };

  function paint(cls, label) {
    stage.className = 'stage ' + cls + (stage.classList.contains('still') ? ' still' : '');
    $('#door').setAttribute('aria-label', label);
  }
  /* the pictures come after the first screen, so they never slow it */
  const fetchArt = () => $$('img[data-src]').forEach((i) => { i.src = i.dataset.src; i.removeAttribute('data-src'); });
  addEventListener('load', () => setTimeout(fetchArt, 200));
  ['pointerover', 'focusin', 'touchstart'].forEach((t) => ask.addEventListener(t, fetchArt, { once: true, passive: true }));
  function say(html) {
    ask.hidden = true; log.hidden = false; log.innerHTML = html;
    /* the next move takes the focus, and the reply is read out */
    log.querySelector('.moves > *').focus({ preventScroll: true });
    const text = [...log.querySelectorAll('h2, p')].map((n) => n.lastChild.textContent).join(' ');
    setTimeout(() => { $('#heard').textContent = text; }, 150);
  }
  function toStage() {
    if (wide.matches) { if (scrollY > 4) scrollTo({ top: 0 }); return; }
    const top = $('.scene').getBoundingClientRect().top + scrollY - 60;
    scrollTo({ top });
  }
  function room() {
    fetchArt(); hero.classList.add('open'); here('on the shingle', 'shingle');
    paint('room', 'The doorway opens on Griffin’s Roost: a chained griffin on a ruined keep before an amber sun, pale rings around it and the sea below');
    pause.hidden = false;
    say(`<span class="mcp-say">Play Delve on After Pixels</span><h2>Griffin’s Roost</h2><p>${SHINGLE}</p><div class="moves"><button type="button" class="mcp-btn mcp-btn-secondary" data-m="search">Search the wrack along the tideline</button><button type="button" class="mcp-btn mcp-btn-secondary" data-m="cave">Go into the sea cave</button></div>`);
    toStage();
  }
  function search() {
    const n = 1 + Math.floor(Math.random() * 20);
    const grade = n >= 10 ? 'success' : n >= 5 ? 'partial' : 'miss';
    const r = ROLLS[grade];
    kept.hp -= r.harm; kept.hook = r.hook; played = true;
    if (n === 20) earn('nat');
    die.className = 'die on ' + grade;
    let ticks = calm.matches ? 0 : 5;
    const tick = () => { die.textContent = ticks ? 1 + Math.floor(Math.random() * 20) : n; if (ticks--) setTimeout(tick, 70); };
    tick();
    paint('room later', 'Out past the keep, a galley under a striped sail');
    sheet();
    say(`<span class="mcp-say">Search the wrack</span><p class="roll ${grade}"><b aria-hidden="true">${n}</b>You rolled ${n}. ${r.word}.</p><p>${r.text}</p><p>${r.harm ? `You lose ${r.harm} hit point${r.harm > 1 ? 's' : ''}. ` : ''}The tide is higher now, and that sail is closer.</p><div class="moves"><button type="button" class="mcp-btn mcp-btn-secondary" data-m="cave">Go into the sea cave</button></div>`);
  }
  function cave() {
    die.className = 'die'; here('in the sea cave', 'stair');
    paint('cave', 'The sea stair: an armoured hero climbs the cliff toward the ruined keep while waves break below');
    say(`<span class="mcp-say">Go into the sea cave</span><h2>The sea cave</h2><p>The cliff stair climbs the wall toward the keep. A line of weed hangs high above your head, where the tide reached last night. A dark sail shows beyond the arch.</p><div class="moves"><a class="mcp-btn mcp-btn-main" href="#start">Start free and take the stair</a><button type="button" class="mcp-lnk" data-m="again">Play the shingle again</button></div>`);
  }
  function again() { kept.hp = 24; kept.hook = false; die.className = 'die'; room(); }

  $('#go').addEventListener('click', room);
  stage.addEventListener('click', () => { if (stage.classList.contains('rest')) room(); });
  const MOVES = { search, cave, again };
  log.addEventListener('click', (e) => { const b = e.target.closest('[data-m]'); if (b) MOVES[b.dataset.m](); });
  pause.addEventListener('click', () => {
    const still = stage.classList.toggle('still');
    pause.setAttribute('aria-pressed', still); pause.textContent = still ? 'Play motion' : 'Pause motion';
  });

  /* the sheet is an example until you play above; then it is what you did */
  let played = false;
  function here(where, pic) {
    played = true; kept.where = where;
    const t = $('#thumb-img'); t.removeAttribute('data-src'); t.src = `img/${pic}.jpg`;
    sheet();
  }
  function sheet() {
    if (!played) return;
    $('#sheet-tag').textContent = 'Your room, hit points and pack, from your turn at the top';
    $('#where').textContent = kept.where.replace(/^(in|on) /, '');
    $('#where').previousSibling.textContent = `You stand ${kept.where.split(' ')[0]} `;
    $('#hp-n').textContent = kept.hp + '/24';
    $('#hp').setAttribute('aria-valuenow', kept.hp);
    $('#hp i').style.width = (kept.hp / 24) * 100 + '%';
    $('#slot').className = kept.hook ? '' : 'empty';
    $('#slot-n').textContent = kept.hook ? 'Boat-hook' : 'Still on the shingle';
  }
  function earn(key) {
    const a = $('#ach-' + key);
    a.querySelector('.mcp-ach-badge').classList.remove('is-todo');
    a.querySelector('.mcp-ach-status').textContent = 'Earned';
  }

  /* Guess: scored as the game scores it */
  const WORD = 'SHOAL';
  const rows = $('#rows'), word = $('#word'), gsay = $('#guess-say');
  let tries = 0;
  const empty = '<li aria-hidden="true">' + '<b></b>'.repeat(5) + '</li>';
  function score(g) {
    const left = [...WORD], marks = [...g].map(() => 'x');
    [...g].forEach((c, i) => { if (c === WORD[i]) { marks[i] = 'h'; left[i] = null; } });
    [...g].forEach((c, i) => { const at = left.indexOf(c); if (marks[i] !== 'h' && at > -1) { marks[i] = 'n'; left[at] = null; } });
    return marks;
  }
  const done = [];
  $('#guess-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const g = word.value.trim().toUpperCase();
    if (!/^[A-Z]{5}$/.test(g)) { gsay.textContent = 'Five letters, A to Z.' + (tries ? '' : ' SPRAY is a good start.'); word.focus(); return; }
    const marks = score(g); tries++;
    const NAMES = { h: 'right place', n: 'in the word', x: 'not in it' };
    done.push(`<li aria-label="${[...g].map((c, i) => c + ' ' + NAMES[marks[i]]).join(', ')}">` + [...g].map((c, i) => `<b class="${marks[i]} new" style="--i:${i}" aria-hidden="true">${c}</b>`).join('') + '</li>');
    rows.innerHTML = done.join('') + empty.repeat(6 - tries);
    done[done.length - 1] = done[done.length - 1].replaceAll(' new"', '"');
    word.value = '';
    const won = g === WORD, out = !won && tries === 6;
    const near = marks.filter((m) => m !== 'x').length;
    gsay.textContent = won ? `You found it in ${tries} of 6.` : out ? `The word was ${WORD}. A new one comes tomorrow.` : `${g}: ${[...g].map((c, i) => c + ' ' + NAMES[marks[i]]).join(', ')}. ${near ? 'Getting closer.' : 'Now you know five it isn’t.'}`;
    if (won || out) $('#guess-form').innerHTML = '<a class="mcp-btn mcp-btn-main" href="#start">Play today’s word free</a>';
  });

  /* Accuse: the cover's ring goes round whoever you name */
  const VERDICT = {
    Coco: 'Not Coco. The clues put Coco in the cook tent.',
    Ivan: 'Not Ivan. He was in the generator truck.',
    Bella: 'Not Bella. Zara can’t be in the costume tent, so who is?',
    Zara: 'Solved. Only Madame Zara could have been in the big top.',
  };
  const lineup = $('#lineup'), suspects = $$('.suspects button');
  $('.suspects').addEventListener('click', (e) => {
    const b = e.target.closest('[data-s]'); if (!b) return;
    suspects.forEach((x) => x.setAttribute('aria-pressed', x === b));
    const won = b.dataset.s === 'Zara';
    $('#acc-say').textContent = VERDICT[b.dataset.s];
    lineup.style.setProperty('--i', suspects.indexOf(b));
    lineup.classList.add('at');
    lineup.classList.toggle('solved', won);
  });

  /* on a phone the two free puzzles share one room */
  const tabs = $$('.tabs [role=tab]'), tablist = $('.tabs');
  let chosen = 0;
  function rooms() {
    tablist.hidden = wide.matches;
    tabs.forEach((t, i) => {
      const panel = $('#' + t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected', i === chosen); t.tabIndex = i === chosen ? 0 : -1;
      panel.hidden = !wide.matches && i !== chosen;
      if (wide.matches) { panel.removeAttribute('role'); panel.removeAttribute('aria-labelledby'); }
      else { panel.setAttribute('role', 'tabpanel'); panel.setAttribute('aria-labelledby', t.id); }
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => { chosen = i; rooms(); });
    t.addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      chosen = e.key === 'Home' ? 0 : e.key === 'End' ? 1 : 1 - i; rooms(); tabs[chosen].focus();
    });
  });
  wide.addEventListener('change', rooms);
  rooms();

  /* touch: a cover plays while the finger is on it, as on Discover */
  $$('.mcp-art-host').forEach((h) => {
    const off = () => h.classList.remove('is-on');
    h.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') h.classList.add('is-on'); });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((t) => h.addEventListener(t, off));
  });

  /* the phone menu closes once you've chosen, or on Escape or a press elsewhere */
  const menu = $('#menu');
  const shut = () => { menu.open = false; };
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) shut(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.open) { shut(); menu.querySelector('summary').focus(); } });
  addEventListener('pointerdown', (e) => { if (!menu.contains(e.target)) shut(); });
  wide.addEventListener('change', shut);
  /* easing starts once the page has arrived */
  const ready = () => requestAnimationFrame(() => requestAnimationFrame(() => document.documentElement.classList.add('ready')));
  if (document.readyState === 'complete') ready(); else addEventListener('load', ready);

  /* copy the line, or the address */
  const copy = (text, el, done) => {
    const tell = (t) => { $('#copied').textContent = t; };
    const byHand = () => { getSelection().selectAllChildren(el); tell('Copy didn’t work. Select it and copy it yourself.'); };
    if (!navigator.clipboard) return byHand();
    navigator.clipboard.writeText(text).then(() => { tell('Copied. Paste it into your app.'); done(); }, byHand);
  };
  const flash = (node, text) => { const was = node.textContent; if (was === text) return; node.textContent = text; setTimeout(() => { node.textContent = was; }, 2400); };
  ['#copy', '#copy-end'].forEach((id) => $(id).addEventListener('click', () => { const a = $(id + ' .a'); copy('Play After Pixels', a, () => flash(a, 'Copied')); }));
  $('#copy-addr').addEventListener('click', (e) => { const word = e.currentTarget.firstChild; copy('https://play.afterpixels.com', $('#addr'), () => flash(word, 'Copied')); });

  /* one player, two films: a still as you near it, the film only when asked */
  const film = $('#film'), picks = $$('.watch');
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { film.poster ||= film.dataset.poster; o.disconnect(); } }, { rootMargin: '600px' }).observe(film);
  let on = '';
  const label = () => picks.forEach((b) => {
    const mine = b.dataset.v === on;
    b.setAttribute('aria-pressed', mine);
    b.textContent = mine && !film.paused ? 'Pause' : 'Watch: ' + (b.dataset.v === 'claude' ? 'Claude' : 'any AI app');
  });
  function show(v) {
    if (on === v && !film.paused) return film.pause();
    if (on !== v) { on = v; film.poster = `img/${v}.jpg`; film.src = `../../home-videos/${v}.mp4`; }
    film.play();
    if (!wide.matches) film.scrollIntoView({ block: 'nearest' });
  }
  picks.forEach((b) => b.addEventListener('click', () => show(b.dataset.v)));
  film.addEventListener('click', () => show(on || 'any-app'));
  film.addEventListener('play', label); film.addEventListener('pause', label);
})();
