// Every block reads and looks whole without this file; it adds the turns a visitor can take.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Brings what a move changed on to the screen, and only if it is off it.
const near = (el) => el.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
const pop = (el, delay = 0) => { el.classList.remove('pop'); void el.offsetWidth; el.style.animationDelay = delay + 'ms'; el.classList.add('pop'); };

/* Guess. */
const WORD = 'CRANE';
const TRIES = ['GUARD', 'BRAIN', 'CRANE'];
const rows = [['SPRAY', ['x', 'x', 'near', 'near', 'x']]];
let done = false, used = 0;
const input = $('#g-in'), say = $('#g-say'), tryBtn = $('#g-try');
const kept = $('#g-kept');
const lines = $$('#g-grid > div');

function score(word) {
  const marks = [...word].map((c, i) => (c === WORD[i] ? 'hit' : 'x'));
  const left = [...WORD].filter((c, i) => marks[i] !== 'hit');
  [...word].forEach((c, i) => {
    const at = left.indexOf(c);
    if (marks[i] !== 'hit' && at > -1) { marks[i] = 'near'; left.splice(at, 1); }
  });
  return marks;
}
function told(word, marks) {
  const pick = (m) => [...word].filter((_, i) => marks[i] === m);
  const list = (a) => (a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a.at(-1) : a[0]);
  const hit = pick('hit'), near = pick('near');
  const out = [];
  if (hit.length) out.push(`${list(hit)} ${hit.length > 1 ? 'are' : 'is'} in place.`);
  if (near.length) out.push(`${list(near)} ${near.length > 1 ? 'are' : 'is'} in the word, somewhere else.`);
  return `${word}. ${out.join(' ') || 'None of those letters are in it.'}`;
}
function draw(fresh) {
  const shown = rows;
  lines.forEach((line, r) => {
    const row = shown[r];
    line.classList.toggle('live', !done && r === shown.length);
    $$('.t', line).forEach((t, i) => {
      t.className = 't' + (row ? ' n-' + row[1][i] : '');
      t.textContent = row ? row[0][i] : (!done && r === shown.length ? input.value.toUpperCase()[i] || '' : '');
      if (fresh && row && r === shown.length - 1) pop(t, i * 80);
    });
  });
}
function guess(word) {
  if (done) return;
  if (!/^[A-Z]{5}$/.test(word)) { say.textContent = 'A guess is a word of five letters.'; return; }
  const marks = score(word);
  rows.push([word, marks]);
  used = rows.length;
  input.value = '';
  const won = word === WORD;
  if (won || used === 6) {
    done = true;
    say.textContent = won ? `${word}. You found it in ${used} of 6 guesses.` : `Out of guesses. The word was ${WORD}.`;
    const hadFocus = document.activeElement === document.body || $('.guess').contains(document.activeElement);
    // What an account keeps, shown where you would want it.
    $('#g-form').hidden = true;
    $('#g-stuck').hidden = true;
    // Rows never used give their room to what is kept, so the way to start stays near.
    lines.slice(used).forEach((l) => (l.hidden = true));
    kept.hidden = false;
    if (hadFocus) $('#g-go').focus({ preventScroll: true });
    near($('#g-go'));
  } else say.textContent = told(word, marks);
  draw(true);
  const next = TRIES.find((w) => !rows.some((r) => r[0] === w));
  if (next) tryBtn.textContent = 'Say ' + next;
}
input.addEventListener('input', () => { input.value = input.value.replace(/[^a-z]/gi, ''); draw(); });
$('#g-form').addEventListener('submit', (e) => { e.preventDefault(); guess(input.value.toUpperCase()); });
tryBtn.addEventListener('click', () => guess(tryBtn.textContent.slice(4)));

/* The doors. Each opens once as you reach it and stays open. Its picture is described where it stands. */
const doors = $$('.way');
if (still) doors.forEach((d) => d.classList.add('open'));
else {
  const seen = new IntersectionObserver((list) => list.forEach((e) => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    const img = $('img', e.target);
    img.loading = 'eager';
    // The door waits for its picture, so it never opens onto nothing.
    img.decode().catch(() => {}).then(() => setTimeout(() => e.target.classList.add('open'), 200));
  }), { threshold: 0.45 });
  doors.forEach((d) => seen.observe(d));
}

/* The first room of Griffin's Roost. */
const out = $('#d-out');
const choose = (b) => ['#d-wrack', '#d-cave'].forEach((s) => $(s).setAttribute('aria-pressed', $(s) === b));
$('#d-wrack').addEventListener('click', (e) => {
  choose(e.currentTarget);
  // The real roll: d20 14, plus 2 for Halvard's trained Perception, against 10 on an easy search.
  out.innerHTML = '<p class="mcp-cb mcp-cb-roll"><span class="mcp-cb-sr">Perception: d20 rolled 14 plus 2, 16 against 10. Success.</span><span class="mcp-cb-roll-in" aria-hidden="true"><b>Perception</b><span class="mcp-cb-roll-eq"><svg class="mcp-dl-die is-strong" viewBox="-5 -5 46 50" width="34" height="37" aria-hidden="true"><polygon class="hx" points="18,0 36,10 36,30 18,40 0,30 0,10"/><text class="nm" x="18" y="20.5" style="font-size:17.6px">14</text></svg><span>+ 2</span><span class="mcp-cb-roll-sum">= <b>16</b></span><span class="mcp-cb-roll-vs">vs 10</span></span></span><span class="mcp-cb-roll-out" aria-hidden="true">Success</span></p><p>Wedged in the wrack, half buried, is a boat-hook from the galley\'s last visit. You work it loose.</p>';
  if (!still) pop($('.mcp-dl-die', out));
  const slot = $('#k-hook');
  slot.className = 'found';
  slot.innerHTML = '<span class="g"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M3 21L15 9M15 9V3h6v8h-3"/></svg></span><b>Boat-hook</b><span>Strike 4</span>';
  $('#k-count').textContent = '3 of 3';
  if (!still) pop(slot);
  near($('.sheet'));
});
$('#d-cave').addEventListener('click', (e) => {
  choose(e.currentTarget);
  out.innerHTML = '<p>A wide cave opens in the cliff\'s foot and swallows the swell. Somewhere inside it, a stair climbs to the keep.</p><a class="mcp-btn mcp-btn-main" href="../../canon/index.html?state=sign-up">Start free and climb it</a>';
});

/* Accuse. */
const WHY = {
  Coco: 'Coco was in the cook tent, and the killer was in the big top.',
  'Ivan the Mighty': 'Ivan was in the generator truck, and the killer was in the big top.',
  'Bella Flint': "Not Bella. Zara had the bugle, so she can't have been in the costume tent. Who does that leave there?",
};
$$('#a-sus button').forEach((b) => b.addEventListener('click', () => {
  const v = $('#a-say');
  if (v.dataset.solved) return;
  const name = b.dataset.name;
  if (WHY[name]) { b.classList.add('no'); b.setAttribute('aria-disabled', 'true'); v.textContent = WHY[name]; return; }
  v.dataset.solved = 1;
  b.classList.add('yes'); b.setAttribute('aria-pressed', 'true');
  v.classList.add('done');
  v.textContent = 'Madame Zara it was. The cook tent and the truck were taken and hers was not the costume tent, so she was in the big top.';
  $('#a-art').classList.add('mcp-art-host', 'is-on');
}));

/* The line, copied. */
$('#copy').addEventListener('click', async () => {
  const note = $('#copy-note');
  try { await navigator.clipboard.writeText('Play After Pixels'); note.textContent = 'Copied. Now say it in your AI chat.'; }
  catch { note.textContent = 'Type it just like that in your AI chat.'; }
});

/* Each cover's shapes drop into place as you reach it, then play their turn, once. */
if (!still) {
  const reach = new IntersectionObserver((list) => list.forEach((e) => {
    if (!e.isIntersecting) return;
    reach.unobserve(e.target);
    e.target.classList.replace('wait', 'build');
    if (e.target.matches('.cover')) setTimeout(() => e.target.classList.add('is-on'), 900);
  }), { threshold: 0.5 });
  $$('.cover, .accuse .mcp-art, .soon .mcp-art').forEach((c) => {
    if (c.getBoundingClientRect().top < innerHeight) return;
    c.classList.add('wait');
    reach.observe(c);
  });
}

/* One screen for both connection videos. A video loads when asked for. */
const tv = $('.screen'), tabs = $$('.which button'), go = $('.screen .go');
const poster = $('img', tv);
tabs.forEach((tab) => tab.addEventListener('click', () => {
  tabs.forEach((t) => t.setAttribute('aria-pressed', t === tab));
  poster.src = tab.dataset.poster;
  go.setAttribute('aria-label', 'Watch it connect in ' + tab.textContent.replace(/^In /, ''));
  $('video', tv)?.remove();
  poster.hidden = go.hidden = false;
}));
go.addEventListener('click', () => {
  const tab = $('.which [aria-pressed=true]');
  const v = document.createElement('video');
  Object.assign(v, { src: tab.dataset.src, controls: true, playsInline: true, muted: true, autoplay: true, poster: poster.src });
  v.setAttribute('aria-label', tab.dataset.label);
  poster.hidden = go.hidden = true;
  tv.append(v);
  v.focus();
});
