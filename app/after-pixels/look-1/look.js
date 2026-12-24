(() => {
const $ = (s) => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion:reduce)');
const wide = matchMedia('(min-width:1100px)');

/* ---- the heroes: words and figures from delve/1.v1.json and the engine's hero classes ---- */
const STATS = ['Strength', 'Dexterity', 'Constitution', 'Intelligence', 'Wisdom', 'Charisma'];
const HEROES = [
  { name: 'Halvard', cls: 'Fighter', c: '#E5A63B',
    says: 'Bright plate, a shield, and a reputation for finishing the job.',
    kit: [['Weapon', 'Longsword'], ['Heavy blow', 'Hew'], ['Once only', 'Master stroke']],
    hp: 24, defence: 16, armour: 'Plate and shield', die: 'd4', bonus: 2, values: [3, 1, 2, 0, 0, 0],
    trained: [['Athletics', 0], ['Intimidation', 5], ['Perception', 4], ['Survival', 4]],
    ult: 'The stroke the guild knows you for, saved for the moment a job has to be finished. You only get it once.',
    pack: [['Healing draught', 'once', 'Heals 10'], ['Pry bar', 'key', '']] },
  { name: 'Wren', cls: 'Rogue', c: '#7FCBC8',
    says: 'A cutpurse who went straight, mostly.',
    kit: [['Weapon', 'Dagger'], ['Heavy blow', 'Needle'], ['Once only', 'Alley gambit']],
    hp: 22, defence: 14, armour: 'Leather jerkin', die: 'd4', bonus: 4, values: [0, 3, 1, 1, 0, 2],
    trained: [['Stealth', 1], ['Acrobatics', 1], ['Sleight of Hand', 1], ['Deception', 5], ['Perception', 4], ['Investigation', 3], ['Persuasion', 5]],
    ult: 'A feint from your thieving days, and the knife arrives from the other side. You have only the one surprise like it in you.',
    pack: [['Healing draught', 'once', 'Heals 10'], ['Lockpicks', 'key', '']] },
  { name: 'Isolde', cls: 'Fire mage', c: '#F08D63',
    says: 'Knows the hired wizard by reputation, and doesn’t think much of it.',
    kit: [['Heavy blow', 'Fire bolt'], ['Once only', 'Inferno'], ['In the pack', 'Cantrip book']],
    hp: 20, defence: 12, armour: 'No armour', die: 'd8', bonus: 4, values: [0, 1, 0, 3, 2, 0],
    trained: [['Insight', 4], ['Investigation', 3], ['Lore', 3], ['Medicine', 4]],
    ult: 'A roaring burst of flame, the biggest spell you know. You can call it up once.',
    pack: [['Healing draught', 'once', 'Heals 10'], ['Cantrip book', 'key', '']] },
];
const signed = (n) => (n < 0 ? '−' : '+') + Math.abs(n);
/* The object the design system's DelveSheet reads, at the start of a run. */
const sheetOf = (h) => ({
  name: h.name, cls: h.cls, hp: h.hp, hpMax: h.hp, threat: 0, threatMax: 18, carry: 3, insp: true, adv: { streak: 0, longest: 0 },
  gear: h.pack.map(([name, kind, does]) => ({ name, kind, does, state: 'held', label: 'Held' })),
  abilities: [{ name: h.kit.find((k) => k[0] === 'Once only')[1], of: 1, left: 1, ult: true, does: h.ult }],
  fight: { defence: h.defence, acGear: 0, protection: h.armour, heavy: { name: h.kit.find((k) => k[0] === 'Heavy blow')[1], die: h.die, modifier: 3, bonus: h.bonus } },
  skills: h.trained.map(([name, i]) => ({ name, say: signed(h.values[i] + 2) })),
  stats: STATS.map((k, i) => ({ k, ab: k.slice(0, 3).toUpperCase(), say: signed(h.values[i]) })),
});

const roster = $('.tl-roster');
HEROES.forEach((h, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'tl-hero'; b.setAttribute('role', 'radio'); b.style.setProperty('--c', h.c);
  b.innerHTML = `<span class="tl-name"><b>${h.name}</b><small>${h.cls}</small></span><span class="tl-more"><span><span class="tl-says">${h.says}</span><span class="tl-kit">${h.kit.map(([t, d]) => `<span><i>${t}</i><em>${d}</em></span>`).join('')}</span></span></span>`;
  b.onclick = () => choose(i);
  b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = (i + d + 3) % 3; choose(n); roster.children[n].focus(); };
  roster.appendChild(b);
});

const DS = window.MCPGameStoreDesignSystem_ef1abd;
const real = window.ReactDOM && ReactDOM.createRoot($('#tl-real'));
function drawSheet(i) {
  if (!real || !DS) return;
  ReactDOM.flushSync(() => real.render(React.createElement(DS.DelveSheet, { key: i, c: sheetOf(HEROES[i]) })));
  /* show it open, on the pack: the sheet folds on a phone until tapped */
  requestAnimationFrame(() => {
    const fold = $('#tl-real .dl-fold');
    if (fold && getComputedStyle(fold).display !== 'none' && fold.getAttribute('aria-expanded') === 'false') fold.click();
    const pack = document.querySelectorAll('#tl-real .dl-tab')[2];
    if (pack && pack.getAttribute('aria-expanded') === 'false') pack.click();
  });
}
/* The words to say, in the design system's own bubble. */
if (window.ReactDOM && DS) ReactDOM.createRoot($('#tl-say')).render(React.createElement(DS.SpeechBubble, { wrap: true, copy: true, onCopy: (t) => navigator.clipboard && navigator.clipboard.writeText(t).catch(() => {}) }, 'Play Delve on After Pixels'));

function choose(i) {
  const h = HEROES[i];
  [...roster.children].forEach((b, n) => { b.setAttribute('aria-checked', n === i); b.tabIndex = n === i ? 0 : -1; });
  $('.tl-play').textContent = 'Play as ' + h.name;
  $('#tl-h4').textContent = h.name + '’s sheet';
  $('.tl-pick').textContent = 'Choose ' + h.name + ', and say what you do.';
  drawSheet(i);
}

/* ---- the torch ---- */
const open = $('.tl-open'), scene = $('.tl-scene'), bar = $('.tl-bar');
let geo, hand = null, handAt = 0, pos = null;
function layout() {
  const W = open.clientWidth, H = open.clientHeight;
  let s, ix, iy;
  /* wide: the knight stands clear of the words and the griffin clear of the menu */
  if (wide.matches) { s = Math.min(1.05, W / 1650); ix = Math.max(0, (W - 1650 * s) / 2); iy = Math.max(90 - 110 * s, H - 1004 * s); }
  else { s = Math.max(.34, Math.min(.46, (H - 330) / 1004)); if (W > 500) s = Math.max(s, W / 1500); ix = W / 2 - 1000 * s; iy = Math.max(30, (H - 290 - 1004 * s) / 2 + 40); }
  geo = { s, ix, iy, W, H };
  scene.style.setProperty('--ix', ix + 'px'); scene.style.setProperty('--iy', iy + 'px'); scene.style.setProperty('--iw', 1800 * s + 'px');
  scene.style.setProperty('--mx', ix + 1270 * s + 'px'); scene.style.setProperty('--my', iy + 300 * s + 'px'); scene.style.setProperty('--mr', 345 * s + 'px');
}
/* Left alone, the torch climbs the stair as you scroll: the knight, the steps, the keep. */
const PATH = [[655, 585], [960, 470], [1320, 240]];
function home(t) {
  const k = Math.min(1, t) * (PATH.length - 1), a = Math.min(PATH.length - 2, Math.floor(k)), f = k - a;
  return [geo.ix + geo.s * (PATH[a][0] + (PATH[a + 1][0] - PATH[a][0]) * f), geo.iy + geo.s * (PATH[a][1] + (PATH[a + 1][1] - PATH[a][1]) * f)];
}
const point = (x, y) => { const r = open.getBoundingClientRect(); hand = [x - r.left, y - r.top]; handAt = performance.now(); };
open.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') point(e.clientX, e.clientY); });
open.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hand = null; });
['touchstart', 'touchmove'].forEach((n) => open.addEventListener(n, (e) => point(e.touches[0].clientX, e.touches[0].clientY), { passive: true }));

function frame(now) {
  const y = window.scrollY, vh = geo.H;
  if (y < vh * 1.1) {
    const touching = hand && (wide.matches || now - handAt < 2200);
    const to = still.matches ? home(0) : touching ? hand : home(y / (vh * .55));
    pos = !pos || still.matches ? to : [pos[0] + (to[0] - pos[0]) * .09, pos[1] + (to[1] - pos[1]) * .09];
    const flicker = still.matches ? 1 : 1 + Math.sin(now / 190) * .012 + Math.sin(now / 73) * .008 + Math.sin(now / 900) * .025;
    scene.style.setProperty('--x', pos[0] + 'px'); scene.style.setProperty('--y', pos[1] + 'px');
    scene.style.setProperty('--r', (wide.matches ? 380 * geo.s : 420 * geo.s) * flicker + 'px');
  }
  requestAnimationFrame(frame);
}
function onScroll() {
  bar.classList.toggle('is-down', window.scrollY > 40);
  /* the story's soft edge only once it is on its way up, never over the first screen's button */
  $('.tl-roost').style.setProperty('--fade', Math.min(1, window.scrollY / 260));
}

/* ---- menu ---- */
const menu = $('.tl-links'), mb = $('.tl-menubtn');
const setMenu = (on) => { menu.classList.toggle('is-open', on); bar.classList.toggle('is-open', on); mb.setAttribute('aria-expanded', on); mb.textContent = on ? 'Close' : 'Menu'; };
mb.onclick = () => setMenu(!menu.classList.contains('is-open'));
menu.addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; if (a.hasAttribute('data-dead')) e.preventDefault(); else setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('is-open')) { setMenu(false); mb.focus(); } });
document.addEventListener('pointerdown', (e) => { if (!bar.contains(e.target)) setMenu(false); });

choose(0); layout(); onScroll(); requestAnimationFrame(frame);
addEventListener('resize', () => { layout(); onScroll(); });
addEventListener('scroll', onScroll, { passive: true });
})();
