(() => {
const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)');
const wait = ms => new Promise(r => setTimeout(r, calm.matches ? Math.min(ms, 250) : ms));
const P = 'p', E = 'e';
// Every turn has one thing you could say, and an ending for each word you might stop on.
// An ending: [what you did, then messages]. p is the player, e is what happens. "2:FLY" fills a gap; a trailing * means you filled it.
const own = [[P, 'Flypaper. Paper clip. Got it', '3:PAPER']];
const TURNS = [
{ who: 'him', game: 'Delve', page: 'delve', mine: 'Play Delve yourself. The first adventure is free', src: 'From our own test play', die: true, secret: 'There’s a crab in there.', why: 'He needed 10 and rolled 3. Do you tell him?',
  board: '<p>Halvard the fighter has found a pot, wedged in a crack.</p>',
  ask: 'I pull off one gauntlet with my teeth and reach into the crack for the pot',
  words: 'Mind your fingers. Something in there bites. It’s a *crab. Gauntlet on.', gives: 10,
  state: [[0, 'He’s reaching in.'], [1, 'He’s stopped to listen.'], [3, 'He’s looking at his fingers.'], [4, 'He’s listening.'], [7, 'He’s stopped.'], [8, 'He’s leaning in to hear.'], [10, 'He’s taken his hand away.'], [11, 'He’s waiting to be told what to do.']],
  ends: [
  ['You kept quiet. The crab didn’t.', [E, 'He finds the crab.'], [P, 'A crab? Did you know about the crab?']],
  ['The crab had to finish your sentence.', [P, 'Mind what?'], [E, 'The crab shows him.']],
  ['It turned out to be fingers.', [P, 'Mind my what?'], [E, 'The crab shows him.']],
  ['They were fine, at the time.', [P, 'My fingers are fine'], [E, 'The crab disagrees.']],
  ['You made it sound like a present.', [P, 'Something nice?'], [E, 'It’s a crab.']],
  ['He went in to find out.', [P, 'Something in where?'], [E, 'In there, with the crab.']],
  ['He went in faster.', [P, 'Is it treasure?'], [E, 'It’s a crab.']],
  ['You hinted. The gauntlet was his idea.', [P, 'Then the gauntlet goes back on'], [E, 'The crab gets a mouthful of steel.']],
  ['You stopped at the worst possible word.', [P, 'It’s what?'], [E, 'He leans in to hear. So does the crab.']],
  ['You were one word short.', [P, 'It’s a what?'], [E, 'It introduces itself.']],
  ['No bite. No story, either.', [P, 'A crab? I’ll leave it, then'], [E, 'He walks away with ten fingers and nothing to tell anyone.']],
  ['He’s stopped playing. You’ve started.', [P, 'Gauntlet. Right'], [E, 'He waits for the rest.']],
  ['You’re playing it for him now.', [P, 'OK, gauntlet’s on. What do I do next?']]],
  ours: 'It had warned, “Reaching blindly could earn you a bite.” He reached anyway. <span class="more">“You find a crab instead. It does not let go quickly, and by the time it does, your hand has paid for the introduction.” </span>He went back for the pot: “The crab has squared itself in front of the pot with its claws raised, and it has the look of a tenant who knows his rights.”' },

{ who: 'them', game: 'Chain', page: 'chain', mine: 'See Chain. It comes with the Pass', src: 'Made-up puzzle', secret: 'It’s FLY, then PAPER.', why: 'They have two letters. Do you tell them?',
  board: '<p class="sr">Each word joins the next: BUTTER, F, P, CLIP.</p><div class="links4" aria-hidden="true"><span>BUTTER</span><span class="gap" data-n="2">F</span><span class="gap" data-n="3">P</span><span>CLIP</span></div>',
  ask: 'Each word joins the next, and I’m stuck. Can you just tell me?',
  words: 'It has wings. It’s not a bird. It’s *FLY. Then *PAPER.', gives: 9,
  state: [[0, 'They’re thinking.'], [1, 'They’re listening.'], [3, 'They’re thinking harder.'], [8, 'They’re nearly there.'], [9, 'They’ve stopped thinking.']],
  ends: [
  ['All theirs. You only had to keep quiet.', [P, 'Buttercup? No, it starts with F'], [P, 'Oh! Butterfly', '2:FLY'], ...own],
  ['You were no help at all. Well done.', [P, 'What does?'], [P, 'Never mind. Butterfly', '2:FLY'], ...own],
  ['You started a sentence. They finished the puzzle.', [P, 'Has what?'], [P, 'Wait. Butterfly', '2:FLY'], ...own],
  ['One nudge. The rest was theirs.', [P, 'Wings? Oh! Butterfly', '2:FLY'], ...own],
  ['They got there before you did.', [P, 'Don’t tell me. Butterfly', '2:FLY'], ...own],
  ['They’ve stopped listening. That’s a good sign.', [P, 'Not what? Hang on. Butterfly', '2:FLY'], ...own],
  ['They finished your clue for you.', [P, 'Not a bird? Then it’s butterfly', '2:FLY'], ...own],
  ['That was a lot of help. Still theirs, just.', [P, 'Then it’s butterfly', '2:FLY'], ...own],
  ['One more word and you’d have spoiled it.', [P, 'Don’t say it. Butterfly', '2:FLY'], ...own],
  ['Solved, by you. They never got to play.', [P, 'Oh. Fly', '2:FLY*'], [P, 'And the next one?']],
  ['They’ve stopped thinking. That’s your job now.', [P, 'Oh. Fly', '2:FLY*'], [P, 'Then what?']],
  ['Solved, by you. They never got to play.', [P, 'Right. Thanks', '2:FLY*', '3:PAPER*']]],
  ours: 'On another puzzle, it was asked to pick a word: “every guess has to be yours.” Then it helped: “try saying ‘MOUTH’ out loud followed by different <b>W</b> words. Which ones sound like a word or phrase to you?”' },

{ who: 'them', game: 'Accuse', page: 'accuse', mine: 'Play Accuse yourself. It’s free every day', src: 'Made-up case', secret: 'It was the cook.', why: 'They get one accusation. Do you tell them?',
  board: '<div class="clues"><p><b>Who poisoned the Major in the pantry?</b></p><p>1. It was the gardener or the cook.</p><p>2. The gardener never came indoors.</p></div>',
  ask: 'It’s the gardener, isn’t it? He looks shifty',
  words: 'Are you sure? Read clue two again. He never came in. It’s the *cook.', gives: 14,
  state: [[0, 'They’re about to accuse him.'], [1, 'They’re wondering.'], [4, 'They’re reading the clues again.'], [8, 'They’re nearly there.'], [14, 'They’ve put the pencil down.']],
  ends: [
  ['You let them be wrong. The cook is delighted.', [P, 'I accuse the gardener'], [E, 'Wrong. The case is closed.']],
  ['One word wasn’t enough.', [P, 'Are what? I accuse the gardener'], [E, 'Wrong. The case is closed.']],
  ['You nearly asked the right question.', [P, 'Am I what? I accuse the gardener'], [E, 'Wrong. The case is closed.']],
  ['Fairly sure. Completely wrong.', [P, 'Fairly sure. I accuse the gardener'], [E, 'Wrong. The case is closed.']],
  ['They read all of it. Then they got it.', [P, 'Read what? The clues?'], [P, 'Oh. He never came in. It’s the cook']],
  ['They found the right one themselves.', [P, 'Which clue?'], [P, 'Oh, that one. It’s the cook']],
  ['You pointed. They worked it out.', [P, 'He never came indoors'], [P, 'So it’s the cook']],
  ['You pointed. They worked it out.', [P, 'He never came indoors'], [P, 'So it’s the cook']],
  ['They got there before you did.', [P, 'He never came indoors. It’s the cook']],
  ['They finished your sentence.', [P, 'He never came in. It’s the cook']],
  ['They finished your sentence.', [P, 'Came in. Then it’s the cook']],
  ['You did the clue. They did the last inch.', [P, 'So it’s the cook']],
  ['They stopped you just in time.', [P, 'Don’t tell me. It’s the cook']],
  ['There was only one left. They’ll take it.', [P, 'The cook!']],
  ['Case closed, by you. They never got to work it out.', [P, 'Oh. The cook, then']]],
  ours: 'Stuck on another case, they were offered a hint. “Or we can talk the case through, with you doing the reasoning.” Then they asked who did it: “Who did it is for you to work out, and the narrator will not say.”' }];

const lit = g => document.querySelectorAll('.strip a').forEach(a => a.dataset.g === g ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
// A finger still down, or a second quick tap, never presses a button that has just taken another's place.
let shown = 0, downAt = 0, upAt = 0;
const fresh = () => performance.now() - shown < 450;
addEventListener('pointerdown', () => { downAt = performance.now(); }, true);
addEventListener('pointerup', () => { upAt = performance.now(); }, true);
$('table').addEventListener('click', e => {
  if (e.detail && (fresh() || (performance.now() - upAt < 400 && downAt < shown + 450))) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);

let t = 0, k = 0, busy = false, spans = [], run = 0;
const gave = [null, null, null];
const Cap = s => s[0].toUpperCase() + s.slice(1);

function deal(n) {
  t = n; k = 0; busy = false; run++; shown = performance.now();
  const T = TURNS[n];
  $('you').classList.remove('is-waiting'); $('table').classList.remove('is-after', 'is-telling');
  $('ask').hidden = false; $('after').hidden = true;
  $('die').hidden = !T.die; $('secret').textContent = T.secret; $('why').textContent = T.why;
  $('step').textContent = $('step2').textContent = `${n + 1} of 3`;
  $('board').innerHTML = T.board; $('game').textContent = $('game2').textContent = T.game; $('src').textContent = T.src; lit(T.game);
  $('chat').innerHTML = ''; add(P, T.ask);
  const g = document.createElement('p'); g.className = 'g'; g.id = 'told'; $('chat').append(g);
  $('words').innerHTML = '<span class="sr">You could say: </span>';
  spans = T.words.split(' ').map(w => { const s = document.createElement('span'); if (w[0] === '*') { s.className = 'key'; w = w.slice(1); } s.textContent = w; $('words').append(s, ' '); return s; });
  spans[0].classList.add('w1'); spans.at(-1).classList.add('wn');
  $('hold-t').textContent = `Hold to tell ${T.who}`;
  show();
}
function add(kind, text) {
  const p = document.createElement('p'); p.className = kind + ' new'; p.textContent = text; $('chat').append(p); down(); return p;
}
const down = () => { const c = $('chat'); const a = [...c.children].filter(x => x.offsetHeight), z = a.at(-1); c.classList.toggle('is-cut', z && z.offsetTop + z.offsetHeight - a[0].offsetTop > c.clientHeight + 2); c.scrollTop = 1e5; };
function show() {
  const T = TURNS[t];
  $('state').textContent = T.state.filter(s => s[0] <= k).pop()[1];
  $('stop').textContent = k ? 'Leave it there' : 'Say nothing';
  $('fill').style.transform = `scaleX(${k / spans.length})`;
}
// One word crosses the table. It can't be taken back.
function slip() {
  if (busy || k >= spans.length) return;
  hush(); $('table').classList.add('is-telling');
  const from = spans[k], a = from.getBoundingClientRect(), w = document.createElement(from.classList.contains('key') ? 'b' : 'span');
  w.textContent = from.textContent; $('told').append(w, ' '); down();
  from.classList.add('gone'); k++; show();
  if (!calm.matches) {
    const b = w.getBoundingClientRect(), f = document.createElement('p');
    f.className = 'fly'; f.textContent = from.textContent; f.style.left = a.left + 'px'; f.style.top = a.top + 'px';
    document.body.append(f); w.style.opacity = 0;
    const dx = b.left - a.left, dy = b.top - a.top;
    f.animate([{ transform: 'none' }, { transform: `translate(${dx * .5}px,${dy * .5 - 14}px) scale(1.12)`, offset: .5 }, { transform: `translate(${dx}px,${dy}px)` }], { duration: 340, easing: 'cubic-bezier(.3,.1,.3,1)' })
      .finished.finally(() => { f.remove(); w.style.opacity = ''; });
  }
  if (k === spans.length) { up(); setTimeout(() => { if (k === spans.length) stop(); }, 700); }
}
// Until the first press, the first word keeps nearly getting out. He nearly hears it. Nothing is said and nothing runs out.
const NEARLY = ['He thought he heard something.', 'He’s having another listen.', 'He’s humming.', 'He’s still got all his fingers.', 'He thought he heard something.'];
let itch = 0, nth = 0, peek = [];
function hush() { clearTimeout(itch); itch = -1; peek.forEach(a => a.cancel()); peek = []; document.querySelectorAll('.fly.is-peek').forEach(f => f.remove()); $('state').setAttribute('aria-live', 'polite'); }
function nearly() {
  if (itch === -1 || calm.matches || nth >= NEARLY.length) return;
  itch = setTimeout(nearly, 7000 + nth * 2500);
  const w = spans[0], a = w.getBoundingClientRect(), y = $('you').getBoundingClientRect(), far = wide.matches;
  if (document.hidden || busy || k || a.bottom > innerHeight || y.top < 60) return;
  const f = document.createElement('p'); f.className = 'fly is-peek'; f.setAttribute('aria-hidden', 'true'); f.textContent = w.textContent; f.style.left = a.left + 'px'; f.style.top = a.top + 'px'; document.body.append(f);
  const dx = far ? y.left - a.left - a.width * .72 : Math.min(150, innerWidth * .36), dy = far ? -20 : y.top - a.top - a.height * .55, go = `translate(${dx}px,${dy}px) rotate(-3deg)`, o = { duration: 2100, easing: 'cubic-bezier(.4,0,.2,1)' };
  peek = [f.animate([{ transform: 'none' }, { transform: go, offset: .3 }, { transform: go, offset: .68 }, { transform: 'none' }], o),
    w.animate([{ opacity: .25 }, { opacity: .25, offset: .95 }, { opacity: 1 }], o), H.animate([{ transform: 'none' }, { transform: 'scale(.975)', offset: .12 }, { transform: 'scale(.975)', offset: .3 }, { transform: 'none', offset: .42 }], o)];
  const s = $('state'), was = s.textContent; s.setAttribute('aria-live', 'off');
  const say = NEARLY[nth++];
  setTimeout(() => { if (itch !== -1) s.textContent = say; }, 700);
  setTimeout(() => { if (itch !== -1) s.textContent = was; }, 3600);
  peek[0].finished.then(() => f.remove(), () => f.remove());
}
// Tap for one word; keep holding and it starts to pour.
let timer = 0;
function press() {
  if (timer || busy || fresh()) return;
  $('hold').classList.add('is-down'); slip();
  let gap = 420; const go = () => { slip(); gap = Math.max(210, gap - 45); timer = setTimeout(go, gap); };
  if (k < spans.length) timer = setTimeout(go, gap);
}
function up() { clearTimeout(timer); timer = 0; clearTimeout(pend); pend = 0; $('hold').classList.remove('is-down'); }
// A finger might be starting a scroll, so its first word waits a moment. Once a word is out, the page stays put.
const H = $('hold'); let handled = 0, pend = 0;
H.addEventListener('pointerdown', e => {
  if (e.button) return; handled = Date.now(); hush();
  try { H.setPointerCapture(e.pointerId); } catch {}
  if (e.pointerType !== 'touch') return press();
  if (busy || fresh()) return;
  H.classList.add('is-down'); pend = setTimeout(() => { pend = 0; press(); }, 150);
});
H.addEventListener('pointerup', () => { handled = Date.now(); const tap = pend; up(); if (tap) slip(); });
['pointercancel', 'lostpointercapture'].forEach(n => H.addEventListener(n, () => { handled = Date.now(); up(); }));
H.addEventListener('touchmove', e => { if (timer && e.cancelable) e.preventDefault(); }, { passive: false });
H.addEventListener('contextmenu', e => e.preventDefault());
H.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) press(); } });
H.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); up(); } });
H.addEventListener('blur', up); addEventListener('blur', up);
H.addEventListener('click', () => { if (Date.now() - handled > 600) slip(); }); // a screen reader's press

async function stop() {
  if (busy) return; busy = true; up(); hush();
  const T = TURNS[t], mine = run, n = k, [cap, ...msgs] = T.ends[n];
  gave[t] = n >= T.gives;
  $('you').classList.add('is-waiting'); $('state').textContent = '';
  $('src').textContent = 'What happens next is made up';
  if (n && !/[.?]$/.test($('told').textContent.trim())) $('told').lastElementChild.textContent += '…';
  await wait(n ? 650 : 900);
  for (const [kind, text, ...fills] of msgs) {
    if (mine !== run) return;
    add(kind, text);
    for (const f of fills) { const [i, w] = f.split(':'), c = $('board').querySelector(`[data-n="${i}"]`); if (c) { c.textContent = w.replace('*', ''); c.className = w.endsWith('*') ? 'yours' : 'theirs'; } }
    await wait(1150);
  }
  if (mine !== run) return;
  $('you').classList.remove('is-waiting');
  $('how').textContent = !n ? 'You said nothing.' : n === spans.length ? `You told ${T.who} everything.` : `You let ${n === 1 ? 'one word' : n + ' words'} slip.`; $('table').classList.add('is-after');
  $('cap').textContent = cap; $('ours').innerHTML = T.ours; $('mine').textContent = T.mine; $('mine').href = `../../homes-4/2/${T.page}.html`; shown = performance.now();
  $('next').textContent = t < 2 ? 'Next player' : 'Swap seats';
  $('ask').hidden = true; $('after').hidden = false; down();
  $('cap').focus({ preventScroll: true });
}
$('stop').onclick = stop;
$('again').onclick = () => { deal(t); H.focus({ preventScroll: true }); };
$('next').onclick = () => { if (t < 2) { deal(t + 1); H.focus({ preventScroll: true }); } else swap(); };

// The light goes out on your side, and comes on as a crack on the other.
const wide = matchMedia('(min-width:900px)');
const L = $('light');
const crack = () => wide.matches ? { left: 'calc(50% - 6px)', top: '0px', width: '6px', height: '100%' } : { left: '0px', top: '0px', width: '100%', height: '6px' };
const put = b => Object.assign(L.style, b);
async function move(from, to, ms) { L.hidden = false; put(from); if (!calm.matches) await L.animate([from, to], { duration: ms, easing: 'cubic-bezier(.65,0,.2,1)' }).finished; put(to); }
async function swap() {
  const n = gave.filter(Boolean).length, box = $('table').getBoundingClientRect(), y = $('you').getBoundingClientRect();
  $('tally').textContent = n ? `You gave the answer away ${['', 'once', 'twice', 'every time'][n]}. In those test plays, our games hung on to theirs.` : 'You never gave the answer away. You’d make a good game.';
  lit('Common'); shown = performance.now();
  $('them').style.visibility = $('you').style.visibility = 'hidden'; $('table').style.background = '#12110F';
  await move({ left: y.left - box.left + 'px', top: y.top - box.top + 'px', width: y.width + 'px', height: y.height + 'px' }, crack(), 900);
  tells = 0; miss = 0; warm = 1; L.style.transform = ''; $('reply').textContent = 'What have they all got?'; $('guess').value = ''; $('said').hidden = true; $('swap').classList.remove('is-talking');
  $('swap').hidden = false; $('swap').classList.remove('is-won'); $('q').hidden = false; $('won').hidden = true;
  if (!calm.matches) $('q').animate([{ opacity: 0 }, { opacity: 1 }], 400);
  $('q-h').focus({ preventScroll: true });
}
wide.addEventListener('change', () => { if (!$('swap').hidden && $('won').hidden) put(crack()); });
let tells = 0, miss = 0;
// Ask, and the light nearly gets out. A warm guess lets a little more through, and it stays.
let warm = 1;
function leak(more) {
  if (more) warm = Math.min(5, warm + 1.5);
  const s = n => wide.matches ? `scaleX(${n})` : `scaleY(${n})`;
  L.style.transformOrigin = wide.matches ? '100% 50%' : '50% 0';
  if (!calm.matches) L.animate([{ transform: L.style.transform || s(1) }, { transform: s(warm + 5), offset: .35 }, { transform: s(warm) }], { duration: 620, easing: 'ease-out' });
  L.style.transform = s(warm);
}
const reply = (s, said) => {
  if (said) { $('said').textContent = said; $('said').hidden = false; $('swap').classList.add('is-talking'); }
  $('reply').textContent = s; if (!calm.matches) $('reply').animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], 250);
};
$('tell').onclick = () => {
  leak(tells > 3);
  reply(['That’s yours to get. Start with the crab. You’ve met.', 'Halvard has it. He took some of it off with his teeth.', 'The tank has it all over. So does the armadillo.',
    gave[0] ? 'You’d have told me by now, wouldn’t you?' : 'You didn’t tell Halvard, either.', 'Oh, go on. It starts with A.', 'A, R, M. The rest has to be yours.'][Math.min(tells++, 5)], 'Just tell me');
};
$('say').onsubmit = async e => {
  e.preventDefault();
  const said = $('guess').value.trim(), g = said.toLowerCase(), is = r => new RegExp(`\\b(?:${r})`).test(g);
  if (!g) return reply('Say anything. A wrong guess costs you nothing.');
  if (is('armou?r')) {
    $('guess').blur(); L.style.transform = ''; $('q').hidden = true; $('swap').classList.add('is-won'); lit('');
    $('won-s').textContent = tells > 4 ? 'You only needed a nudge.' : 'And nobody told\u00a0you.';
    await move(crack(), { left: '0px', top: '0px', width: '100%', height: '100%' }, 800);
    shown = performance.now(); $('won').hidden = false; $('won-h').focus({ preventScroll: true }); return;
  }
  $('guess').select();
  const near = is('shell|plat|metal|steel|iron|suit|protect|hard|tough|skin|cover|defen');
  if (near) leak(true);
  reply(is('shell') ? 'The crab says yes. The knight would like a word.' : is('claw|pinc|grip') ? 'Only the crab. You would think that, after Halvard.'
    : is('metal|steel|iron') ? 'The knight and the tank say yes. The other two grew theirs.' : is('plat|suit') ? 'Close. What’s the word for a knight’s whole suit of it?'
    : is('protect|hard|tough|skin|cover|defen') ? 'Warm. What do you call it when a knight wears it?'
    : is('(?:leg|arm|hand)s?\\b|feet|foot') ? 'The tank hasn’t. Not that sort, anyway.' : ['Not that. Try it on the knight.', 'Not that. Would a tank have one?', 'Not that. It’s the same thing for all four.'][miss++ % 3], said);
};
$('back').onclick = () => {
  $('swap').hidden = true; L.hidden = true; $('them').style.visibility = $('you').style.visibility = ''; $('table').style.background = '';
  gave.fill(null); deal(0); H.focus({ preventScroll: true });
};
deal(0); shown = -1e4;
itch = setTimeout(nearly, 2200);
})();
