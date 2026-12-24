// The quiet part of the page: a word you can guess, the record drawn with the design system's own parts, the videos and the line you can copy.
(() => {
  const $ = (id) => document.getElementById(id);

  const copy = $('copy'), copied = $('copied');
  copy.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText('Play After Pixels'); } catch { return; }
    copy.style.width = copy.offsetWidth + 'px';
    copy.textContent = copied.textContent = 'Copied';
    setTimeout(() => { copy.textContent = 'Play After Pixels'; copy.style.width = ''; copied.textContent = ''; }, 2400);
  });

  /* ---------- Guess, on a practice word ---------- */
  const WORD = 'CHAIR', board = $('board'), reply = $('reply'), ask = $('ask'), input = $('word'), hint = $('hint');
  const said = ['SPRAY', 'GUARD'];
  let over = false;
  const score = (g) => {
    const left = [...WORD].filter((c, i) => g[i] !== c);
    return [...g].map((c, i) => {
      if (WORD[i] === c) return 'h';
      const at = left.indexOf(c);
      if (at < 0) return 'x';
      left.splice(at, 1); return 'n';
    });
  };
  const SAY = { h: 'in place', n: 'in the word, elsewhere', x: 'not in the word' };
  function draw(fresh) {
    board.replaceChildren(...Array.from({ length: 6 }, (_, r) => {
      const row = document.createElement('div'), g = said[r], marks = g && score(g);
      row.setAttribute('role', 'img');
      row.setAttribute('aria-label', g ? `Guess ${r + 1}: ${[...g].map((c, i) => `${c} ${SAY[marks[i]]}`).join(', ')}` : `Guess ${r + 1}: empty`);
      if (fresh && r === said.length - 1) row.className = 'is-new';
      for (let i = 0; i < 5; i++) {
        const t = document.createElement('span');
        t.style.setProperty('--i', i);
        if (g) { t.textContent = g[i]; t.className = 'is-' + marks[i]; }
        row.append(t);
      }
      return row;
    }));
  }
  const told = (g) => {
    const m = score(g);
    const of = (k) => [...g].filter((c, i) => m[i] === k);
    const join = (a) => (a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a.at(-1) : a[0]);
    const here = of('h'), near = of('n');
    if (!here.length && !near.length) return `None of ${g} is in the word.`;
    return [here.length && `${join(here)} ${here.length > 1 ? 'are' : 'is'} in place.`, near.length && `${join(near)} ${near.length > 1 ? 'are' : 'is'} in the word, somewhere else.`].filter(Boolean).join(' ');
  };
  let hinted = false;
  const end = (text) => { over = true; reply.textContent = text; input.value = ''; input.disabled = true; ask.querySelector('button').textContent = 'Start again'; hint.hidden = true; };
  ask.addEventListener('submit', (e) => {
    e.preventDefault();
    if (over) {
      said.length = 2; over = false; hinted = false; input.disabled = false; hint.hidden = false; reply.textContent = 'A is in place now.';
      ask.querySelector('button').textContent = 'Say it'; draw(); input.focus(); return;
    }
    const g = input.value.trim().toUpperCase();
    if (!/^[A-Z]{5}$/.test(g)) { reply.textContent = 'Say a word of five letters.'; input.focus(); return; }
    said.push(g); input.value = ''; draw(true);
    if (g === WORD) end(`You found it in ${said.length} of 6 guesses${hinted ? '.' : ', and you didn’t use your hint.'}`);
    else if (said.length === 6) end(`That was the last guess. The word was ${WORD}.`);
    else reply.textContent = told(g);
  });
  hint.addEventListener('click', () => { hinted = true; reply.textContent = `Letter 1 is ${WORD[0]}.`; hint.hidden = true; input.focus(); });
  draw();

  /* ---------- Accuse, on a case from the game's page ---------- */
  document.querySelectorAll('.suspects button').forEach((b) => b.addEventListener('click', () => {
    const right = b.textContent === 'Madame Zara';
    $('verdict').textContent = right ? 'Solved: Madame Zara did it, with the brass bugle, in the big top. She left incense behind.' : `It was not ${b.textContent}. Read the clues again.`;
    document.querySelectorAll('.suspects button').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
  }));

  /* ---------- the connection videos: one screen, the browser's controls only once it plays ---------- */
  const film = $('film'), play = $('play');
  const FILMS = { claude: ['Video: connecting After Pixels in Claude', 'Watch it connect, 20 seconds'], 'any-app': ['Video: connecting After Pixels in any AI app', 'Watch it connect, 24 seconds'] };
  play.addEventListener('click', () => { film.currentTime = 0; film.controls = true; play.hidden = true; film.play(); film.focus(); });
  document.querySelectorAll('[data-film]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.film;
    film.pause(); film.controls = false; film.src = `../home-videos/${k}.mp4#t=1.2`;
    film.setAttribute('aria-label', FILMS[k][0]); play.querySelector('span').textContent = FILMS[k][1]; play.hidden = false;
    document.querySelectorAll('[data-film]').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
  }));

  /* ---------- the record ---------- */
  const DS = window.MCPGameStoreDesignSystem_ef1abd, R = window.React, D = window.ReactDOM;
  if (!DS || !R || !D) return;
  const root = (id) => D.createRoot($(id));
  // Halvard, the fighter of Griffin's Roost (delve 1.v1.json); his stats are the fighter's. The boat-hook joins the pack when you find it above.
  const signed = (n) => (n < 0 ? '−' : '+') + Math.abs(n);
  const stats = { Strength: 3, Dexterity: 1, Constitution: 2, Intelligence: 0, Wisdom: 0, Charisma: 0 };
  const hero = (found) => ({
    name: 'Halvard', cls: 'Fighter', hp: 24, hpMax: 24, threat: 1, threatMax: 18, carry: 3, insp: true,
    gear: [{ name: 'Healing draught', kind: 'once', does: 'Heals 10', label: 'Held', state: 'held' }, { name: 'Pry bar', kind: 'key', does: '', label: 'Held', state: 'held' },
      ...(found ? [{ name: 'Boat-hook', kind: 'once', does: 'Deals 4 damage', label: 'Held', state: 'held' }] : [])],
    abilities: [{ name: 'Master stroke', of: 1, left: 1, ult: true, does: '' }],
    fight: { defence: 16, acGear: 0, protection: 'Plate and shield', heavy: { name: 'Hew', die: 'd4', modifier: 3, bonus: 2 } },
    adv: { streak: 0, longest: 0 },
    skills: [['Athletics', 'Strength'], ['Perception', 'Wisdom'], ['Survival', 'Wisdom'], ['Intimidation', 'Charisma']].map(([name, st]) => ({ name, say: signed(stats[st] + 2) })),
    stats: Object.entries(stats).map(([k, n]) => ({ k, ab: k.slice(0, 3).toUpperCase(), say: signed(n) })),
  });
  const sheet = root('sheet');
  const drawSheet = (found) => {
    sheet.render(R.createElement(DS.DelveSheet, { c: hero(found) }));
    $('sheet-note').textContent = found ? 'A sample hero for Griffin’s Roost. The boat-hook you found on this page is in his pack.' : 'A sample hero for Griffin’s Roost, with room in the pack.';
  };
  let found = false;
  try { found = !!JSON.parse(localStorage.getItem('ap-home3'))?.hook; } catch {}
  drawSheet(found);
  addEventListener('ap:found', (e) => drawSheet(e.detail));
  // open on the pack where the sheet has its five tiles; a phone's stays folded, as the session page's does
  setTimeout(() => {
    const fold = $('sheet').querySelector('.dl-fold');
    if (fold && getComputedStyle(fold).display === 'none') $('sheet').querySelector('.dl-tab[aria-label^="Pack"]')?.click();
  }, 100);

  const marks = ['won', 'won', 'played', 'not-played', 'won', 'won', 'won', 'won', 'won'];
  const recent = marks.map((mark, i) => ({ day: `2026-12-${String(16 + i).padStart(2, '0')}`, mark, now: i === marks.length - 1 }));
  root('streak').render(R.createElement(DS.StreakCard, { streak: { play: 5, unit: 'day', recent } }));
  root('badge').render(R.createElement(DS.Achievement, { name: 'Daily Word', line: 'Win seven days in a row.', index: 1, progress: 5, target: 7 }));
})();
