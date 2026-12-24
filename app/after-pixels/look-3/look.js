const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');
const fine = matchMedia('(pointer: fine)');
const NAMES = { halvard: 'Halvard', wren: 'Wren', isolde: 'Isolde' };
let hero = 'wren';

/* choosing: the plate, the words, the button and the sheet all follow */
const frame = $('.session');
const send = () => frame.contentWindow?.setHero?.(hero);
function pick(id) {
  if (id === hero) return;
  const from = hero;
  hero = id;
  $$('[data-pick]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.pick === id));
  $$('[data-plate]').forEach((p) => {
    p.classList.toggle('on', p.dataset.plate === id);
    p.classList.toggle('in', p.dataset.plate === id);
    p.classList.toggle('was', p.dataset.plate === from);
  });
  $$('[data-bio]').forEach((p) => p.classList.toggle('on', p.dataset.bio === id));
  $$('[data-n]').forEach((e) => (e.textContent = NAMES[id]));
  send();
}
$$('[data-pick]').forEach((b) => (b.onclick = () => pick(b.dataset.pick)));
frame.addEventListener('load', () => setTimeout(send, 300));

/* the coast: the whole of it where there is room, the keep and the galley where there is not */
const wide = matchMedia('(min-width:700px)'), coast = $('.coast .art');
const frameCoast = () => coast.setAttribute('viewBox', wide.matches ? '0 215 1800 750' : '600 215 960 750');
wide.addEventListener('change', frameCoast);
frameCoast();

/* menu */
const float = $('.float'), drop = $('.drop'), btns = $$('.menubtn');
let opener;
function menu(open, from) {
  drop.hidden = !open;
  if (open) { opener = from; drop.classList.toggle('low', float.contains(from)); $('a', drop).focus({ preventScroll: true }); }
  btns.forEach((b) => b.setAttribute('aria-expanded', open && b === opener));
}
btns.forEach((b) => (b.onclick = () => menu(drop.hidden, b)));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drop.hidden) { menu(false); opener.focus(); } });
addEventListener('pointerdown', (e) => { if (!drop.hidden && !drop.contains(e.target) && !e.target.closest('.menubtn')) menu(false); });
drop.onclick = (e) => { if (e.target.closest('a')) menu(false); };

/* pictures answer the cursor with depth and a lantern's light; with no cursor, the scroll does it */
const plates = $$('[data-depth]');
function shine(p, x, y) {
  p.style.setProperty('--x', (x - 0.5).toFixed(3));
  p.style.setProperty('--y', (y - 0.5).toFixed(3));
  p.style.setProperty('--lx', (x * 100).toFixed(1) + '%');
  p.style.setProperty('--ly', (y * 100).toFixed(1) + '%');
}
plates.forEach((p) => {
  p.addEventListener('pointermove', (e) => {
    if (still.matches || !fine.matches) return;
    const r = p.getBoundingClientRect();
    p.classList.add('lit');
    shine(p, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  });
  p.addEventListener('pointerleave', () => { if (!fine.matches) return; p.classList.remove('lit'); shine(p, 0.5, 0.5); });
});

/* the floating menu stays out of the way while reading down, and comes back on the way up */
const after = $('.after');
let queued = false, last = scrollY;
function onScroll() {
  queued = false;
  const d = scrollY - last;
  if (scrollY < 200 || d > 6) { float.classList.remove('up'); float.inert = true; if (drop.classList.contains('low') || d > 6) menu(false); }
  else if (d < -6) { float.classList.add('up'); float.inert = false; }
  if (Math.abs(d) > 6 || scrollY < 200) last = scrollY;
  float.classList.toggle('night', after.getBoundingClientRect().top < (wide.matches ? 60 : innerHeight - 30));
  if (still.matches || fine.matches) return;
  plates.forEach((p) => {
    const b = p.getBoundingClientRect();
    const t = Math.max(0, Math.min(1, 1 - (b.top + b.height / 2) / innerHeight));
    p.classList.toggle('lit', b.top < innerHeight && b.bottom > 0);
    shine(p, 0.15 + t * 0.7, 0.2 + t * 0.6);
  });
}
addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', () => { menu(false); onScroll(); });
onScroll();

/* the one turn plays out the first time it is seen; every line keeps its space, so nothing below moves */
const chat = $('.chat'), typed = $('.typed');
if (!still.matches && 'IntersectionObserver' in window) {
  const text = typed.dataset.text;
  typed.innerHTML = '<span></span><span style="visibility:hidden"></span>';
  const [a, b] = typed.children;
  b.textContent = text;
  chat.classList.add('wait');
  new IntersectionObserver((es, o) => {
    if (!es[0].isIntersecting) return;
    o.disconnect();
    let i = 0;
    const step = () => {
      a.textContent = text.slice(0, ++i);
      b.textContent = text.slice(i);
      if (i < text.length) return setTimeout(step, 28);
      chat.classList.add('thinking');
      setTimeout(() => chat.classList.remove('wait', 'thinking'), 700);
    };
    setTimeout(step, 250);
  }, { threshold: 1 }).observe($('.you'));
}

/* the narrow two-column hero needs the griffin's head further in */
const tablet = matchMedia('(min-width:700px) and (max-width:999px)'), heroArt = $('.hero-plate .art');
const frameHero = () => heroArt.setAttribute('viewBox', tablet.matches ? '150 75 950 800' : '105 75 950 800');
tablet.addEventListener('change', frameHero);
frameHero();
