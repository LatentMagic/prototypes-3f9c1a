/* Look 2: the door, the first turn, the hero choice, the real session parts and how to start. */
(function () {
  const DS = window.MCPGameStoreDesignSystem_ef1abd;
  const h = React.createElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const $ = (q) => document.querySelector(q);
  const clamp = (n) => Math.max(0, Math.min(1, n));

  /* Each hero's sheet as it stands before the first move: monorepo delve/1.v1.json and scene/src/lib/domain/hero-class.ts. */
  const STATS = ['Strength', 'Dexterity', 'Constitution', 'Intelligence', 'Wisdom', 'Charisma'];
  const sign = (n) => (n < 0 ? '−' : '+') + Math.abs(n);
  const hero = (name, cls, line, hp, ac, stats, skills, key, ult, ultDoes, protection, heavy) => ({
    line,
    sheet: {
      name, cls, hp, hpMax: hp, threat: 0, threatMax: 18, carry: 3, insp: true, adv: { streak: 0, longest: 0 },
      gear: [
        { name: 'Healing draught', kind: 'once', does: 'Heals 10', state: 'held', label: 'Held' },
        { name: key, kind: 'key', does: '', state: 'held', label: 'Held' }],
      abilities: [{ name: ult, of: 1, left: 1, ult: true, does: ultDoes }],
      fight: { defence: ac, acGear: 0, protection, heavy },
      stats: STATS.map((k, i) => ({ k, ab: k.slice(0, 3).toUpperCase(), say: sign(stats[i]) })),
      skills: skills.map(([n, s]) => ({ name: n, say: sign(stats[s] + 2) }))
    }
  });
  const HEROES = [
    hero('Halvard', 'Fighter', 'Bright plate, a shield, and a reputation for finishing the job.', 24, 16, [3, 1, 2, 0, 0, 0],
      [['Athletics', 0], ['Perception', 4], ['Survival', 4], ['Intimidation', 5]], 'Guild pry bar', 'Master stroke', 'Saved for the moment a job has to be finished.', 'Plate and shield', { name: 'Hew', die: 'd4', modifier: 3, bonus: 2 }),
    hero('Wren', 'Rogue', 'A cutpurse who went straight, mostly.', 22, 14, [0, 3, 1, 1, 0, 2],
      [['Acrobatics', 1], ['Sleight of hand', 1], ['Stealth', 1], ['Investigation', 3], ['Perception', 4], ['Deception', 5], ['Persuasion', 5]], 'Roll of lockpicks', 'Alley gambit', 'A feint from your thieving days.', 'Leather jerkin', { name: 'Needle', die: 'd4', modifier: 3, bonus: 4 }),
    hero('Isolde', 'Fire mage', 'Knows the hired wizard by reputation, and doesn’t think much of it.', 20, 12, [0, 1, 0, 3, 2, 0],
      [['Investigation', 3], ['Lore', 3], ['Insight', 4], ['Medicine', 4]], 'Book of fire cantrips', 'Inferno', 'The biggest spell you know. You can call it up once.', 'No armour', { name: 'Fire bolt', die: 'd8', modifier: 3, bonus: 4 })
  ];

  /* The first turn of an adventure, told twice: in the chat, and on the session page that records it. A Perception check is +2 for all three heroes. */
  const FOUND = 'Wedged in the wrack, half buried, is a boat-hook from the galley’s last visit. You work it loose.';
  const toStart = () => $('#start').scrollIntoView();

  /* The session page's own head, sheet and run card. */
  function Session({ i }) {
    const c = HEROES[i].sheet;
    const trained = c.skills.some((k) => k.name === 'Perception');
    const s = { hero: c.name + ' the ' + c.cls, hpMax: c.hpMax, threat: 0, threatMax: c.threatMax, live: true, end: null,
      lines: [['Room', 'Entered The shingle'], ['Wisdom', 'Search the wrack along the tideline', 'Success', 'd20 14 + 2 = 16 vs 10'], ['Gear', 'Took a boat-hook']],
      detail: { 1: { parts: [['+', 2, trained ? 'Perception' : 'WIS']], skill: trained ? 'Perception' : null } } };
    const m = DS.DelveSession.read(s);
    const sheet = { ...c, gear: [...c.gear, { name: 'Boat-hook', kind: 'once', does: 'Strikes for 4', state: 'held', label: 'Held' }], adv: { streak: 1, longest: 1 } };
    return h(React.Fragment, null,
      h('section', { className: 'gs-sess-head' },
        h('img', { src: '../design-system/assets/covers/delve.svg', alt: '' }),
        h('div', { className: 'gs-sess-text' },
          h('span', { className: 'gs-sess-label' }, 'Delve · First free'),
          h('h3', { className: 'gs-sess-title' }, 'Griffin’s Roost'),
          h(DS.Button, { onClick: toStart }, 'Play'))),
      h('div', { className: 'dv4-lay' },
        h(DS.DelveSheet, { key: i, c: sheet }),
        h(DS.DelveRunCard, { key: 'run' + i, s, m, phone: innerWidth < DS.DelveSession.phoneWidth })));
  }

  /* The design system's chat picture, as How it works draws it. */
  ReactDOM.createRoot($('#chat')).render(h(DS.ChatPicture, {
    title: 'Your AI chat', toolBy: 'After Pixels', mark: '../design-system/assets/logo.svg', height: 'auto', width: 440,
    label: 'The first turn of Griffin’s Roost, played in a chat',
    turns: [
      { from: 'ai', tool: 'Delve', text: 'The shingle below the cliff, wet and black under the stars. A tangle of weed lines the tideline, and something long and iron glints in it.' },
      { from: 'user', text: 'I search the wrack along the tideline.' },
      { from: 'ai', tool: 'Delve', blocks: [{ type: 'roll', label: 'Perception', roll: 14, mod: 2, target: 10, result: 'hit', outcome: 'Success' }], text: FOUND }
    ]
  }));

  const sessionRoot = ReactDOM.createRoot($('#session'));

  /* starting: the address to paste and the words to say, each copied with a tap */
  const ADDRESS = 'https://play.afterpixels.com';
  const copy = (t) => (navigator.clipboard ? navigator.clipboard.writeText(t).then(() => true, () => false) : false);
  function Address() {
    const [said, setSaid] = React.useState('Copy');
    const go = () => Promise.resolve(copy(ADDRESS)).then((ok) => { setSaid(ok ? 'Copied' : 'Select it'); setTimeout(() => setSaid('Copy'), 2400); });
    return h('div', { className: 'address' }, h('code', null, ADDRESS.replace('https://', '')), h('button', { type: 'button', onClick: go, 'aria-live': 'polite' }, said));
  }
  ReactDOM.createRoot($('#address')).render(h(Address));
  const lineRoot = ReactDOM.createRoot($('#line'));

  const draw = (i) => {
    const name = HEROES[i].sheet.name;
    sessionRoot.render(h(Session, { i }));
    lineRoot.render(h(DS.SpeechBubble, { key: name, copy: true, wrap: true, onCopy: copy }, 'Play Delve on After Pixels. I’ll be ' + name + '.'));
  };
  draw(0);

  /* choosing a hero */
  const tiles = [...document.querySelectorAll('.hero')];
  function choose(i, focus) {
    tiles.forEach((n, j) => { n.setAttribute('aria-checked', i === j); n.tabIndex = i === j ? 0 : -1; });
    if (focus) tiles[i].focus();
    $('#hero-line').textContent = HEROES[i].line;
    draw(i);
  }
  tiles.forEach((n, i) => {
    n.addEventListener('click', () => choose(i));
    n.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (d) { e.preventDefault(); choose((i + d + 3) % 3, true); }
    });
  });

  /* the menu */
  const bar = $('#bar'), menu = $('#menu'), mb = $('.bar-menu'), scrim = $('#scrim');
  const setMenu = (open) => { menu.hidden = scrim.hidden = !open; mb.setAttribute('aria-expanded', open); mb.textContent = open ? 'Close' : 'Menu'; bar.classList.toggle('is-open', open); };
  mb.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  scrim.addEventListener('click', () => setMenu(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); mb.focus(); } });
  document.querySelectorAll('a[href="#"]').forEach((a) => a.addEventListener('click', (e) => e.preventDefault()));

  /* the view through the door leans with the cursor, and on a phone with the scroll; the griffin stays in it */
  const art = $('#art');
  const want = { cx: 724, cy: 0 }, now = { cx: 724, cy: 0 };
  let px = 0, py = 0, raf = 0;
  function aim() {
    const s = still.matches ? 0 : 1;
    want.cx = 724 + s * (px * 46 + clamp(scrollY / 500) * 30);
    want.cy = s * (py * -7 + clamp(scrollY / 500) * 26);
    if (!raf) raf = requestAnimationFrame(step);
  }
  function step() {
    let moving = false;
    for (const k in want) { now[k] += (want[k] - now[k]) * .08; art.style.setProperty('--' + k, now[k].toFixed(2)); if (Math.abs(want[k] - now[k]) > .3) moving = true; }
    raf = moving ? requestAnimationFrame(step) : 0;
  }
  addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || scrollY > innerHeight) return; px = e.clientX / innerWidth * 2 - 1; py = e.clientY / innerHeight * 2 - 1; aim(); });

  function scroll() {
    bar.classList.toggle('is-off-top', scrollY > 24);
    document.body.classList.toggle('is-deep', scrollY > innerHeight * .8);
    aim();
  }
  addEventListener('scroll', scroll, { passive: true });
  addEventListener('resize', scroll);
  scroll();

  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target); } }), { threshold: .12 });
  document.querySelectorAll('.rise').forEach((el) => seen.observe(el));
})();
