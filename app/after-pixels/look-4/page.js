(() => {
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const bar = $('#bar'), art = $('#art'), fig = $('#fig'), frame = $('#sheet'), scene = $('#scene'), door = $('#door');

// The door's view: each thing you can say moves you to that part of the first room's picture. [x, y] in the picture's pixels, then zoom.
const PLACES = {
  start: { x: 1010, y: 502, z: 1 },
  wrack: { x: 520, y: 760, z: 1.6, say: 'Search the tideline', reply: 'Wedged in the wrack, half buried, is a boat-hook from the galley’s last visit. You work it loose.' },
  cave: { x: 790, y: 600, z: 1.5, say: 'Into the cave', reply: 'A wide cave swallows the swell, and somewhere inside it a stair climbs to the keep.' },
  up: { x: 1285, y: 290, z: 1.6, say: 'Look up', reply: 'Far above the cliff, pale rings of light spin slowly against the stars.' }
};
let place = 'start', mx = 0, my = 0;
function aim() {
  const v = scene.parentElement, w = v.clientWidth, h = v.clientHeight, p = PLACES[place];
  const cover = Math.max(w / 1800, h / 1004), k = cover * p.z, big = cover * 1.6;
  scene.style.width = 1800 * big + 'px'; scene.style.height = 1004 * big + 'px';
  const px = place === 'start' && innerWidth >= 900 ? 1025 : p.x;
  const x = Math.min(0, Math.max(w - 1800 * k, w / 2 - px * k - (still ? 0 : mx * 14)));
  const y = Math.min(0, Math.max(h - 1004 * k, h / 2 - p.y * k - (still ? 0 : my * 10)));
  scene.style.transform = `translate(${x}px,${y}px) scale(${p.z / 1.6})`;
}
$$('.says button').forEach(b => b.onclick = () => {
  place = b.dataset.s; const p = PLACES[place];
  door.classList.add('opened');
  scene.classList.add('move'); aim();
  $('#you').textContent = 'You: “' + p.say + '”';
  const g = $('#game'); g.textContent = '';
  p.reply.split(' ').forEach((word, i) => { const s = document.createElement('span'); s.textContent = word; s.style.animationDelay = (.25 + i * .045) + 's'; g.append(s, ' '); });
  if (door.getBoundingClientRect().top < 0) door.scrollIntoView({ block: 'center' });
});
door.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = door.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; scene.classList.add('move'); aim(); });
door.addEventListener('pointerleave', () => { mx = my = 0; aim(); });

const HEROES = [
  ['Halvard', 'Bright guild plate, a shield, and a reputation for finishing the job.', 'Master stroke'],
  ['Wren', 'A cutpurse who went straight, mostly. Royal coin is clean coin.', 'Alley gambit'],
  ['Isolde', 'She knows the wizard up there by reputation, and doesn’t think much of him.', 'Inferno']
];
let hero = 0;
function pick(i) {
  hero = i;
  const [name, line, move] = HEROES[i];
  $('#desc').textContent = line;
  $('#move').innerHTML = `Once a run: <b>${move}</b>`;
  $('#name').textContent = name;
  $$('[data-go]').forEach(a => a.href = 'session.html?h=' + i);
  $$('.pick button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.h === i));
  frame.contentWindow?.setHero?.(i);
}
$$('.pick button').forEach(b => b.onclick = () => pick(+b.dataset.h));
addEventListener('message', e => { if (e.data === 'sheet-ready') frame.contentWindow.setHero(hero); });
pick(0);

// menu
const mb = $('.menu-btn'), menu = $('#menu');
const shut = () => { menu.hidden = true; mb.setAttribute('aria-expanded', 'false'); };
mb.onclick = () => { menu.hidden = !menu.hidden; mb.setAttribute('aria-expanded', String(!menu.hidden)); };
menu.onclick = shut;
addEventListener('pointerdown', e => { if (!bar.contains(e.target)) shut(); });
addEventListener('keydown', e => { if (e.key === 'Escape') shut(); });

// The griffin: on a phone, scrolling pans from the griffin to the galley; a mouse moves it too.
let gx = 0, gy = 0;
function frameArt() {
  const fw = fig.clientWidth, fh = fig.clientHeight, r = fig.getBoundingClientRect();
  const wide = innerWidth >= 900;
  // rows 150 to 880 of the picture: above is a flat band, below is flat sea
  const k = wide ? Math.max(fh / 790, fw / 1500) : fh / 735, h = 1004 * k, w = 1800 * k;
  const through = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + fh * .4)));
  const focus = wide ? .5 : still ? .40 : .34 + Math.min(1, Math.max(0, (through - .45) * 2)) * .31;
  let x = fw / 2 - w * focus, y = -150 * k;
  if (!still) { x += gx * -22; y += gy * -10; }
  art.style.height = h + 'px'; art.style.width = w + 'px';
  art.style.transform = `translate3d(${Math.min(0, Math.max(fw - w, x))}px,${Math.min(0, Math.max(fh - h, y))}px,0)`;
}
fig.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = fig.getBoundingClientRect(); gx = (e.clientX - r.left) / r.width - .5; gy = (e.clientY - r.top) / r.height - .5; art.style.transition = 'transform .5s cubic-bezier(.16,1,.3,1)'; frameArt(); });
fig.addEventListener('pointerleave', () => { gx = gy = 0; frameArt(); setTimeout(() => art.style.transition = '', 500); });

const chrome = () => bar.classList.toggle('scrolled', scrollY > 200);
addEventListener('scroll', () => { frameArt(); chrome(); shut(); }, { passive: true });
new ResizeObserver(() => { scene.classList.remove('move'); aim(); }).observe(scene.parentElement);
addEventListener('resize', () => { frameArt(); chrome(); });
aim(); frameArt(); chrome();

// The door opens once the picture behind it is ready.
if (still) door.classList.add('opened');
else scene.decode().catch(() => {}).then(() => setTimeout(() => door.classList.add('opened'), 450));
})();
