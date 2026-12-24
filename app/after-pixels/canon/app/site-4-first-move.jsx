// PLAYGROUND (public-site), design 4: the first move is the front door.
// `front` opens inside a scene and plays a short run written in advance, with no AI behind it. So the page never tells a visitor they did
// something they didn't say, every line offered has an answer written for it, and the one box to type in is the last move, which the sample
// says it leaves unanswered. Nothing here guesses at typed words.
// `more` holds everything else.
// `setup-<game>` carries the game the visitor came for through adding After Pixels to their app, so Play on any game ends at that game.
// The scenes play invented samples (Delve's Orc Caves, Accuse's circus). Real editions appear only on `more` and `setup-delve`, and only their openings.
import React from 'react';
import { DS, GS, GS_GAMES, useGs } from './gs-data.jsx';
import { GsArt, gsUseMenuDismiss, gsKeepLast } from './gs-parts.jsx';
import { GsMark } from './gs-site.jsx';
import { GsAiLogo, gsPromptText } from './gs-connect.jsx';
import { gsPlans } from './gs-billing.jsx';
import { lbCopy } from './gs-library.jsx';
import { useSitePage } from './site-page.js';

const s4Still = () => !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const glide = () => (s4Still() ? 'auto' : 'smooth');
// True once the part has scrolled into view; from the start where motion is off, so the page is whole without it.
const useS4Seen = (at = 0.35) => {
  const ref = React.useRef(null); const [seen, setSeen] = React.useState(() => s4Still() || !window.IntersectionObserver);
  React.useEffect(() => {
    if (seen || !ref.current) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: at });
    io.observe(ref.current); return () => io.disconnect();
  }, [seen]);
  return [ref, seen];
};

// ---- The Delve sample: three moves. Each line offered has its own answer; `slip` marks one that throws a real d20 here in the page, and 10 or more works. ----
// An answer tells what the world does. It never adds a choice the visitor didn't make.
const S4_RUN = {
  title: 'The Orc Caves under Raven Hill',
  beats: [
    { place: 'The ridge', lead: 'The watchtower above Brackenford is on fire.',
      text: 'Orcs came up from the caves under Raven Hill and lit it. At dawn they march on the village. You’re Garrick, a knight, and you’re the only one here.',
      moves: [
        { say: 'Wake the village', ok: 'You hammer on doors until every lamp in Brackenford is lit. An old woman pushes a lantern into your hand. “They went back under the hill,” she says. “Somebody has to stop those drums.”' },
        { say: 'Run to the tower', ok: 'The heat stops you at the door. A guard lies on the steps, alive, his horn crushed flat. “Under the hill,” he says. “When the drums stop, they’re coming.”' },
        { say: 'Follow their tracks', ok: 'The tracks are deep and in no hurry. They run down the far side of the ridge to a crack in Raven Hill that breathes cold air. Far inside, something starts to drum.' },
        { say: 'Shout for survivors', ok: 'One voice answers, from the tower steps. It’s a guard, singed and furious. “Never mind me,” he says. “They’re under the hill, and they’ve got drums.”' },
        { say: 'Lie low and listen', ok: 'For a while there’s only the fire. Then the drums start, under the ground, right beneath you. They’re coming from inside the hill.' },
      ] },
    { place: 'The bridge', lead: 'Inside the hill, a rope bridge sags over a gorge.',
      text: 'Half its planks are gone. You can’t see the bottom.',
      moves: [
        { say: 'Test every plank', ok: 'You go plank by plank and trust none of them. Behind you, the last one drops. You never hear it land.',
          slip: 'The fourth plank snaps under your boot. You swing down hard against the rock and drag yourself up the far side. Deep in the hill, the drums beat faster.' },
        { say: 'Take it at a run', ok: 'The planks go like kindling behind you, and you land on the far side on both knees.',
          slip: 'The last plank isn’t there. The far edge hits you in the ribs, and hauling up the rest of you takes a while.' },
        { say: 'Haul myself along the ropes', ok: 'You haul yourself across, hand over hand. Nothing in the hill has heard you.',
          slip: 'Halfway over, one rope frays and goes. You swing into the far wall, armour first, and the clang runs on down the tunnel ahead of you.' },
        { say: 'Look for another way', ok: 'Under the lip of the gorge there’s a ledge, worn smooth by many feet. It goes all the way round, and nobody is guarding it.',
          slip: 'There’s a ledge under the lip, and it holds until you’re halfway round. You slide the last ten feet and land loudly on the far side.' },
        { say: 'Cut it down behind me', ok: 'You cross with your heart in your mouth, then cut the ropes, and the bridge falls away. That would stop an army. Then you see their other bridge, further along, and it’s made of stone.',
          slip: 'The first rope parts while you’re still on it. You arrive on the far side much faster than you meant to. The bridge won’t be used again.' },
      ] },
    { place: 'The troll', lead: 'A troll fills the tunnel, asleep on the watchtower’s bell.',
      text: 'There’s firelight beyond it. The drums are close now.',
      moves: [
        { say: 'Ring the bell', ok: 'The troll sits bolt upright, cracks its head on the roof and goes back to sleep for a different reason.',
          slip: 'The troll wakes up delighted, as if you’d called it to dinner. You get past it with half a cape.' },
        { say: 'Strike first', ok: 'Your blade bites deep, and the troll roars loud enough to shake dust from the roof. Its club swings once. Then it topples, and the bell rolls away down the tunnel, ringing.',
          slip: 'Your blade skids off hide like old bark. The troll opens one eye and swings, and your shield takes the worst of it. The swing leaves a gap just wide enough for a knight.' },
        { say: 'Creep past it', ok: 'You breathe when it breathes. One step, then another. Your cape brushes its ear, and it only sighs.',
          slip: 'You’re nearly by when your scabbard taps the bell. It’s a small, clear note, and the troll wakes behind you, roaring.' },
        { say: 'Offer it my bread', ok: 'It eats the bread, the cloth and very nearly your glove. It’s still chewing when you’re past it.',
          slip: 'It sniffs the bread, then sniffs you, and prefers you. You come out the far side with one sleeve.' },
        { say: 'Wish it good evening', ok: 'The troll looks at you, looks at the tunnel, and shuffles over to let you by.',
          slip: 'The troll considers this. Then it considers you, and you’re through its legs before it finishes.' },
      ] },
  ],
  end: { lead: 'The tunnel opens on a ring of war drums.', text: 'Skarn, the orc chief, puts down his sticks and stands up. He keeps standing up.' },
};
const d20 = () => 1 + Math.floor(Math.random() * 20);

// ---- The Accuse sample: canon's invented circus and its answer, with clues of our own that take a few steps. They leave one answer only. ----
// Asking and accusing are kept apart: a question gets its answer, and only a pick under "Make your accusation" fills the accusation.
const CASE = {
  lead: 'The ringmaster is dead in his own ring.',
  text: 'Four people were at the circus tonight, each in a different place with a different weapon. One of them killed Signor Marvello.',
  clues: ['Ivan the Mighty was in the generator truck, and so was the iron tent peg.', 'The sleeping draught was in the costume tent.', 'Madame Zara never had the sleeping draught.', 'Coco had the poisoned toffee apple, and he wasn’t in the big top.', 'The killer was in the big top.'],
  talk: [
    ['Where do I start?', 'With whoever a clue puts somewhere. One of the four is easy. Then see which places are left for the others.'],
    ['Was Bella in the costume tent?', 'No clue says so outright. The sleeping draught was in there, though, so ask yourself who could have been holding it.'],
    ['Can I trust the clues?', 'Yes. Every clue is true, and together they leave one answer.'],
  ],
  solved: 'Madame Zara did it. Ivan was in the truck, Coco was in the cook tent, and the sleeping draught puts Bella in the costume tent. That leaves Zara in the ring, with the bugle.',
  hint: 'Look at the costume tent again. Someone had the sleeping draught in there, and you can work out who.',
  slots: [
    { k: 'who', ask: 'Who did it?', pre: 'I accuse', right: 'Madame Zara', items: ['Coco', 'Bella Flint', 'Ivan the Mighty', 'Madame Zara'] },
    { k: 'what', ask: 'With what?', pre: 'with the', right: 'brass bugle', items: ['poisoned toffee apple', 'iron tent peg', 'sleeping draught', 'brass bugle'] },
    { k: 'where', ask: 'Where?', pre: 'in the', right: 'big top', items: ['big top', 'cook tent', 'generator truck', 'costume tent'] },
  ],
};

// ---- What a visitor has played, kept while the page is open, so Back from setup returns to it. ----
const freshRun = () => ({ log: [], last: null });
const freshCase = () => ({ picks: {}, asked: [], state: 'open', tries: 0 });
const kept = { scene: 'delve', run: freshRun(), acc: freshCase(), app: 'claude' };
const useKept = (k) => { const [v, set] = React.useState(kept[k]); return [v, (n) => { kept[k] = n; set(n); }]; };
const playedRun = () => kept.run.log.length === S4_RUN.beats.length;

// ---- Small parts ----
// A picture shown through a window on it: [x, y, w, h] in the picture's own pixels, one for a phone and one for a wide screen.
const S4Crop = ({ src, w, h, phone, wide = phone, alt, className = '' }) => {
  const v = (p, r) => ({ ['--' + p + 'r']: r[2] / r[3], ['--' + p + 'w']: (w / r[2]) * 100 + '%', ['--' + p + 'l']: (-r[0] / r[2]) * 100 + '%', ['--' + p + 't']: (-r[1] / r[3]) * 100 + '%' });
  return <div className={'s4-crop ' + className} style={{ ...v('p', phone), ...v('d', wide) }}><img src={src} alt={alt} width={w} height={h} /></div>;
};
const S4Said = ({ children }) => <p className="s4-said"><span className="gs-vh">You said: </span>{children}</p>;
const Lines = ({ lines, onSay, label = 'Things you can say', ask }) => <div className={'s4-choices' + (ask ? ' is-ask' : '')} role="group" aria-label={label}>{lines.map((c) => <button key={c} type="button" className="s4-choice" onClick={() => onSay(c)}>{c}</button>)}</div>;
// The last move is the visitor's own. The sample says before they type that it won't answer, so whatever they write is safe to show back.
const LastMove = ({ onSay }) => {
  const [v, setV] = React.useState(''); const box = React.useRef(null);
  const send = (e) => { e.preventDefault(); const t = v.trim(); if (!t) { box.current.focus(); return; } box.current.blur(); onSay(t); };
  return (
    <form className="s4-ask" onSubmit={send}>
      <label className="s4-q" htmlFor="s4-last">What do you do?</label>
      <div className="s4-type"><input id="s4-last" ref={box} className="mcp-in" value={v} maxLength={160} autoComplete="off" enterKeyHint="send" placeholder="In your own words" onChange={(e) => setV(e.target.value)} /><button type="submit" className="s4-send">Send</button></div>
      <p className="s4-note">Write anything. The sample stops here, so it won’t answer this one. The real game would.</p>
    </form>
  );
};

const S4Bar = ({ at, open }) => {
  const gs = useGs(); const [menu, setMenu] = React.useState(false); const wrap = React.useRef(null); gsUseMenuDismiss(menu, setMenu, wrap);
  // No link to Discover: `more` names every game that's out, and canon's list still holds sample games that aren't.
  const links = [['more', 'What you get', () => open('more')], ['how', 'How it works', gs.goHow]];
  const pick = (fn) => { setMenu(false); fn(); };
  return (
    <header className="gs-top s4-top">
      <div className="gs-wrap gs-top-in">
        <button type="button" className="gs-brand" aria-label="After Pixels, home" onClick={() => open('front')}><GsMark /><span>After Pixels</span></button>
        <nav className="gs-nav" aria-label="Main">{links.map(([id, l, fn]) => <button key={id} type="button" className="gs-navlink" aria-current={at === id ? 'page' : undefined} onClick={fn}>{l}</button>)}</nav>
        <div className="gs-top-end mcp-menu-wrap">
          <div className="gs-wide-only"><DS.Button variant="secondary" onClick={() => gs.go('signin')}>Sign in</DS.Button><DS.Button onClick={() => open('setup-delve')}>Play free</DS.Button></div>
          <div className="gs-narrow-only gs-menu-anchor" ref={wrap}>
            <DS.Button variant="secondary" aria-expanded={menu} aria-haspopup="menu" onClick={() => setMenu((m) => !m)}>Menu</DS.Button>
            {menu && <div className="gs-pop" role="menu" aria-label="Menu">
              {links.map(([id, l, fn]) => <button key={id} type="button" role="menuitem" className="gs-menu-item" onClick={() => pick(fn)}>{l}</button>)}
              <div className="gs-menu-div" role="separator" />
              <div className="gs-pop-cta"><DS.Button variant="secondary" block role="menuitem" onClick={() => pick(() => gs.go('signin'))}>Sign in</DS.Button><DS.Button block role="menuitem" onClick={() => pick(() => open('setup-delve'))}>Play free</DS.Button></div>
            </div>}
          </div>
        </div>
      </div>
    </header>
  );
};

// ---- The apps, set up as the deployed How it works does it (the monorepo's host-apps.ts and the live page, read 2026-12-24). Claude lists
// After Pixels; ChatGPT takes our address in its settings; Muse takes a message in a chat. `copy` is what the player takes with them.
// When an app lists us, give it `listing`, its own words in `find`, and how: 'listed'. ----
const S4_APPS = {
  chatgpt: { name: 'ChatGPT', how: 'paste', tag: 'Paste an address', copy: GS.link, find: <>Add a plugin in ChatGPT and look for <b>Add custom MCP server</b>. Paste this address and name it <b>After Pixels</b>.</>, shot: 'Paste our address into its settings.' },
  claude: { name: 'Claude', how: 'listed', tag: 'Find us in Plugins', listing: 'directory-claude', find: <>Open <b>Plugins</b> in Claude, find After Pixels and choose <b>Add</b>.</>, shot: 'Find After Pixels in Plugins and add it.' },
  muse: { name: 'Muse', how: 'message', tag: 'Send a message', copy: 'Add ' + GS.link + ' as an MCP server.', find: 'Send Muse this message in a chat.', shot: 'Send Muse one message.' },
};
const AppTiles = ({ value, onPick }) => {
  const gs = useGs();
  return (
    <div className="s4-apps" role="group" aria-label="Which app do you use?">
      {Object.entries(S4_APPS).map(([id, a]) => <button key={id} type="button" className="s4-app" aria-pressed={value === undefined ? undefined : value === id} onClick={() => onPick(id)}><GsAiLogo ai={id} size={28} /><span>{a.name}</span><small>{a.tag}</small></button>)}
      <button type="button" className="s4-app" onClick={() => gs.go('connect', { app: 'other' })}><GsAiLogo ai="other" size={28} /><span>Another</span><small>Paste an address</small></button>
    </div>
  );
};

// ---- A run as it's kept: its stops, what was said at each and how it went, saved where it stopped. `log` is the visitor's own, or the sample's. ----
const SAMPLE_LOG = [{ place: 'The ridge', said: 'Follow their tracks', roll: null, ok: true }, { place: 'The bridge', said: 'Test every plank', roll: 6, ok: false }, { place: 'The troll', said: 'Ring the bell', roll: 17, ok: true }];
const RunCard = ({ log, mine }) => {
  const last = mine && kept.run.last;
  const [ref, seen] = useS4Seen();
  return (
    <section ref={ref} className={'lb-card s4-run' + (seen ? ' is-seen' : '')} aria-label={mine ? 'The run you just played' : 'A sample run'}>
      <div className="gs-stack-xs"><span className="gs-label">{mine ? 'YOUR SAMPLE RUN' : 'A SAMPLE RUN'}</span><h3 className="mcp-t-card">{S4_RUN.title}</h3><p className="gs-small">Garrick the Knight</p></div>
      <ol className="s4-stops">{log.map((l, i) => (
        <li key={i} style={{ '--i': i }}><span className="s4-stop-n" aria-hidden="true">{i + 1}</span>
          <div className="s4-stop-t"><b>{l.place}</b><span className="gs-muted">“{l.said}”</span></div>
          {l.roll != null && <span className="s4-stop-d"><DS.DelveDie kind={l.ok ? 'strong' : 'miss'} value={l.roll} size={40} /><span className="gs-vh">{l.ok ? 'It worked' : 'A slip'}</span></span>}</li>))}
        <li className="is-next" style={{ '--i': log.length }}><span className="s4-stop-n" aria-hidden="true">{log.length + 1}</span><div className="s4-stop-t"><b>The orc chief</b><span className="gs-muted">{last ? <>“{last}”</> : 'Saved. You carry on from here.'}</span></div></li></ol>
    </section>
  );
};

// ---- The sample's own scenes past the ridge, drawn flat in the cover colours. A 1600x512 picture whose middle 960 is all a phone shows. ----
const PLANKS = [430, 482, 534, 638, 742, 794, 950, 1002, 1106, 1158];
const sag = (x) => 236 + 92 * (1 - ((x - 800) / 400) ** 2);
const Scene = ({ n, on }) => (
  <svg className={'s4-scene' + (on ? ' is-on' : '')} viewBox="0 0 1600 512" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {n === 1 && <>
      <rect width="1600" height="512" fill="#1D1B3A" /><path d="M470 0 L540 150 L610 0Z M720 0 L765 96 L812 0Z M930 0 L1004 180 L1080 0Z" fill="#2C0D2D" />
      <circle cx="1290" cy="150" r="190" fill="#421A28" /><circle cx="1290" cy="150" r="118" fill="#D66847" /><circle cx="1290" cy="150" r="66" fill="#E5A63B" />
      <path d="M0 0 H300 L250 110 L330 200 L420 232 L400 330 L452 420 L430 512 H0Z" fill="#421A28" /><path d="M1600 0 H1420 L1350 120 L1300 214 L1180 232 L1206 330 L1150 430 L1172 512 H1600Z" fill="#421A28" /><path d="M330 200 L420 232 L400 330 L452 420 L430 512 H380 L340 380 L350 270Z M1300 214 L1180 232 L1206 330 L1150 430 L1172 512 H1230 L1262 380 L1250 280Z" fill="#663049" />
      <g className="s4-sway"><path d="M400 168 Q800 330 1200 168 M400 236 Q800 420 1200 236" fill="none" stroke="#F2EBE0" strokeWidth="6" />
        {PLANKS.map((x) => <React.Fragment key={x}><path d={`M${x + 18} ${sag(x) - 82} V${sag(x) + 6}`} stroke="#F2EBE0" strokeWidth="3" /><rect x={x} y={sag(x)} width="38" height="15" fill="#E5A63B" transform={`rotate(${(800 - x) / 26} ${x + 19} ${sag(x)})`} /></React.Fragment>)}</g>
      <rect className="s4-fall" x="852" y="372" width="38" height="15" fill="#E5A63B" transform="rotate(38 871 380)" /></>}
    {n === 2 && <>
      <rect width="1600" height="512" fill="#2C0D2D" /><path d="M330 512 V300 Q330 20 800 20 Q1270 20 1270 300 V512Z" fill="#421A28" /><path d="M470 512 V310 Q470 84 800 84 Q1130 84 1130 310 V512Z" fill="#D66847" /><path d="M590 512 V330 Q590 170 800 170 Q1010 170 1010 330 V512Z" fill="#E5A63B" />
      <rect y="452" width="1600" height="60" fill="#1D1B3A" />
      <path d="M612 452 q0 -34 20 -52 q8 -50 48 -58 q40 8 48 58 q20 18 20 52Z" fill="#F2EBE0" /><rect x="608" y="440" width="144" height="16" fill="#A390B2" />
      <g className="s4-breathe"><path d="M640 372 Q700 196 890 196 Q1080 206 1110 452 H756 Q744 392 640 398Z" fill="#328A88" /><path d="M890 196 Q1080 206 1110 452 H1010 Q1000 270 890 196Z" fill="#226664" />
        <path d="M560 330 Q556 256 636 252 Q722 252 730 330 Q728 392 646 396 Q564 392 560 330Z" fill="#3E9F9C" /><path d="M712 268 L770 232 L738 312Z" fill="#328A88" /><path d="M560 344 Q520 346 522 372 Q540 390 578 374Z" fill="#328A88" /><path d="M590 322 q16 12 32 0 M644 322 q16 12 32 0" fill="none" stroke="#1D1B3A" strokeWidth="6" strokeLinecap="round" /><path d="M588 366 H660" stroke="#1D1B3A" strokeWidth="6" strokeLinecap="round" /><path d="M602 366 l7 -20 l8 20Z M640 366 l7 -20 l8 20Z" fill="#F2EBE0" />
        <path d="M780 330 Q700 372 706 452 H800 Q800 400 850 372Z" fill="#3E9F9C" /></g></>}
    {n === 3 && <>
      <rect width="1600" height="512" fill="#421A28" /><circle cx="800" cy="300" r="290" fill="#663049" /><circle cx="800" cy="300" r="222" fill="#D66847" /><circle cx="800" cy="300" r="156" fill="#E5A63B" />
      <rect y="436" width="1600" height="76" fill="#1D1B3A" />
      <g className="s4-rise"><path d="M612 470 Q616 250 726 226 H874 Q984 250 988 470Z" fill="#2C0D2D" /><path d="M716 226 Q706 96 800 92 Q894 96 884 226 Q800 262 716 226Z" fill="#2C0D2D" /><path d="M722 150 Q650 146 634 72 Q680 112 730 108Z M878 150 Q950 146 966 72 Q920 112 870 108Z" fill="#F2EBE0" /><path d="M752 158 l34 12 l-34 8Z M848 158 l-34 12 l34 8Z" fill="#E5A63B" /><path d="M762 220 l8 -30 l12 30Z M818 220 l12 -30 l8 30Z" fill="#F2EBE0" /><path d="M620 330 L540 398 M980 330 L1060 398" stroke="#2C0D2D" strokeWidth="44" strokeLinecap="round" /><path d="M560 404 L488 330 M1040 404 L1112 330" stroke="#F2EBE0" strokeWidth="10" strokeLinecap="round" /></g>
      {[[250, 1.1], [470, 1.25], [1130, 1.25], [1350, 1.1], [690, 1], [910, 1]].map(([x, k]) => <g key={x} transform={`translate(${x} 470) scale(${k})`}><path d="M-66 -76 H66 L52 30 H-52Z" fill="#328A88" /><path d="M-66 -76 L-30 30 L0 -76 L30 30 L66 -76" fill="none" stroke="#F2EBE0" strokeWidth="5" /><ellipse cy="-76" rx="66" ry="17" fill="#F2EBE0" /></g>)}</>}
  </svg>
);

// ---- Scene 1: the burning tower ----
const DelveScene = ({ open, onEnd }) => {
  const [run, setRun] = useKept('run'); const [busy, setBusy] = React.useState(null); const reply = React.useRef(null); const timer = React.useRef(0);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const n = run.log.length; const beat = S4_RUN.beats[n]; const last = run.log[n - 1]; const done = !beat;
  // What the visitor pressed is gone once the scene moves on, so focus goes to the answer.
  const moved = React.useRef(false);
  React.useEffect(() => { if (!moved.current || busy) return; moved.current = false; if (reply.current) reply.current.focus({ preventScroll: true }); }, [run, busy]);
  const toTop = () => window.scrollTo({ top: 0, behavior: glide() });
  const say = (text) => {
    if (busy) return;
    const m = beat.moves.find((x) => x.say === text);
    const roll = m.slip ? d20() : null; const ok = roll == null || roll >= 10;
    const next = { log: [...run.log, { place: beat.place, said: text, text: ok ? m.ok : m.slip, roll, ok }], last: null };
    const land = () => { setBusy(null); moved.current = true; setRun(next); onEnd(); };
    toTop();
    if (roll == null || s4Still()) { land(); return; }
    setBusy({ said: text }); timer.current = setTimeout(land, 1100);
  };
  const sayLast = (text) => { moved.current = true; setRun({ ...run, last: text }); onEnd(); };
  const again = () => { setRun(freshRun()); onEnd(); toTop(); };
  const now = done ? S4_RUN.end : beat;
  return (
    <>
      <div className={'s4-view is-delve is-at-' + n}>
        <img className="s4-view-ridge" src="assets/home-block-delve.jpg" alt={n === 0 ? 'A knight on a ridge, watching a tower burn above a village' : ''} width="1600" height="512" />
        {[1, 2, 3].map((k) => <Scene key={k} n={k} on={k === n} />)}
      </div>
      <div className="s4-panel gs-wrap">
        <div className={'s4-cols' + (n > 0 || busy ? ' is-going' : '') + (busy ? ' is-busy' : '') + (run.last ? ' is-last' : '')} key={busy ? 'b' + n : run.last ? 'end' : n}>
          {busy ? <div className="s4-told"><S4Said>{busy.said}</S4Said><p className="s4-rolled" role="status"><span className="s4-tumble"><DS.DelveDie kind="strong" value="?" size={44} /></span><b>The die rolls</b></p></div>
            : run.last ? <div className="s4-told" ref={reply} tabIndex={-1}><S4Said>{run.last}</S4Said>
              <p className="s4-body">In the real game, your AI works out what you mean, the game decides how it goes, and you hear what Skarn does about it.</p>
              <div className="s4-acts"><DS.Button onClick={() => document.getElementById('s4-reveal').scrollIntoView({ behavior: glide() })}>Play the real game</DS.Button><DS.Button variant="secondary" onClick={again}>Start again</DS.Button></div></div>
            : last ? <div className="s4-told" ref={reply} tabIndex={-1}><S4Said>{last.said}</S4Said>
              {last.roll != null && <p className="s4-rolled"><DS.DelveDie kind={last.ok ? 'strong' : 'miss'} value={last.roll} size={44} /><b>{last.ok ? 'It works' : 'A slip'}</b></p>}
              <p className="s4-body">{last.text}</p></div> : null}
          {!busy && <div className="s4-now"><h2 className="s4-lead">{now.lead}</h2><p className="s4-body">{now.text}</p>
            {done && !run.last && <LastMove onSay={sayLast} />}</div>}
          {!busy && !done && <div className="s4-do"><Lines lines={beat.moves.map((m) => m.say)} onSay={say} />
            {n === 0 && <p className="s4-note">This is a short sample, so pick a line. In the real game you say whatever you like.</p>}</div>}
        </div>
      </div>
    </>
  );
};

// ---- Scene 2: the dead ringmaster ----
const CaseScene = ({ onEnd }) => {
  const [acc, setAcc] = useKept('acc'); const { picks, state, asked } = acc; const out = React.useRef(null); const tried = React.useRef(acc.tries);
  const slot = CASE.slots.find((s) => !picks[s.k]); const right = state === 'solved'; const wrong = state === 'wrong';
  React.useEffect(() => { if (tried.current !== acc.tries && out.current) out.current.focus({ preventScroll: true }); tried.current = acc.tries; }, [acc.tries]);
  // The line just pressed is gone, so focus goes to what replaced it: the answer, or the next question.
  const answer = React.useRef(null); const heard = React.useRef(asked.length); const ask = React.useRef(null); const was = React.useRef(slot && slot.k);
  React.useEffect(() => { if (heard.current !== asked.length && answer.current) answer.current.focus({ preventScroll: true }); heard.current = asked.length; }, [asked]);
  React.useEffect(() => { const k = slot && slot.k; if (k && was.current !== k && ask.current) ask.current.focus({ preventScroll: true }); was.current = k; }, [slot]);
  const put = (next) => {
    if (!CASE.slots.every((s) => next[s.k])) { setAcc({ ...acc, picks: next, state: 'open' }); onEnd(); return; }
    const solved = CASE.slots.every((s) => next[s.k] === s.right); setAcc({ ...acc, picks: next, state: solved ? 'solved' : 'wrong', tries: acc.tries + 1 }); onEnd();
  };
  const clear = (k) => setAcc({ ...acc, picks: { ...picks, [k]: undefined }, state: 'open' });
  const left = CASE.talk.filter(([q]) => !asked.includes(q));
  return (
    <>
      <div className="s4-view is-case"><S4Crop src="assets/site/accuse-circus.jpg" w={1800} h={1004} phone={[0, 40, 1800, 964]} wide={[0, 60, 1800, 560]} alt="A clown, an acrobat, a strongman and a fortune teller stare down at the ringmaster’s body, a cigarette still smoking beside him" /></div>
      <div className="s4-panel gs-wrap">
        <div className="s4-cols is-case">
          <div className="s4-now"><h2 className="s4-lead">{CASE.lead}</h2><p className="s4-body">{CASE.text}</p>
            <ol className="s4-clues" aria-label="The clues">{CASE.clues.map((c) => <li key={c}>{c}</li>)}</ol></div>
          <div className="s4-do">
            {!right && <section className="s4-talk" aria-labelledby="s4-talk-h"><h3 id="s4-talk-h" className="s4-q">Talk it through</h3>
              {asked.map((q, i) => <div key={q} className="s4-turn" ref={i === asked.length - 1 ? answer : null} tabIndex={-1}><S4Said>{q}</S4Said><p>{CASE.talk.find(([x]) => x === q)[1]}</p></div>)}
              {left.length > 0 && <Lines ask label="Questions you can ask" lines={left.map(([q]) => q)} onSay={(q) => { setAcc({ ...acc, asked: [...asked, q] }); onEnd(); }} />}
              <p className="s4-note">This is a short sample, so pick a question. In the real game you ask whatever you like.</p></section>}
            <section className="s4-verdict" aria-labelledby="s4-acc-h"><h3 id="s4-acc-h" className="s4-q">{right ? 'Your accusation' : 'Make your accusation'}</h3>
              <p className="s4-accuse">{CASE.slots.map((s) => <React.Fragment key={s.k}>{s.pre} {picks[s.k] && !right ? <button type="button" className="s4-slot is-in" aria-label={'Change ' + picks[s.k]} onClick={() => clear(s.k)}>{picks[s.k]}</button> : <span className={'s4-slot' + (picks[s.k] ? ' is-in' : '')}>{picks[s.k] || <span className="gs-vh">blank</span>}</span>}{s.k === 'where' ? '.' : ', '}</React.Fragment>)}</p>
              {slot && <><p className="s4-body" ref={ask} tabIndex={-1}><b>{slot.ask}</b></p><Lines label={slot.ask} lines={slot.items} onSay={(t) => put({ ...picks, [slot.k]: t })} /></>}
              {wrong && <div className="s4-verdict" ref={out} tabIndex={-1}><h3 className="s4-q">That doesn’t fit the clues.</h3><p className="s4-body">{CASE.hint} The real game gives you one accusation. This is a sample, so have another go.</p>
                <div className="s4-acts"><DS.Button onClick={() => setAcc({ ...acc, picks: {}, state: 'open' })}>Accuse again</DS.Button>{acc.tries > 1 && <DS.Button variant="secondary" onClick={() => put(Object.fromEntries(CASE.slots.map((s) => [s.k, s.right])))}>Show me who did it</DS.Button>}</div></div>}
              {right && <div className="s4-verdict" ref={out} tabIndex={-1}><h3 className="s4-q is-ok">Solved</h3><p className="s4-body">{CASE.solved}</p>
                <div className="s4-acts"><DS.Button onClick={() => document.getElementById('s4-reveal').scrollIntoView({ behavior: glide() })}>Play today’s case</DS.Button><DS.Button variant="secondary" onClick={() => { setAcc(freshCase()); onEnd(); }}>Start again</DS.Button></div></div>}</section>
          </div>
        </div>
      </div>
    </>
  );
};

// ---- After the last move: what this is, then which app. ----
const REVEAL = {
  delve: { h: 'That was a bit of Delve', p: ['The sample gave you five lines a turn. In the real game there’s no list: you say what you do in your own words, and the story answers that.', 'Your AI tells it. The game rolls the dice and keeps the secrets. A new Delve comes out every week, each in a world of its own.'], free: 'Your first Delve is free with an account. You add After Pixels to your app once, whichever game you play.' },
  accuse: { h: 'That was Accuse', p: ['In the real game you ask your own questions and argue your own theories. Your AI talks them over with you, but it doesn’t know who did it either.', 'There’s a new case every day, and it’s free. Your friends get the same one.'], free: 'You need a free account. You add After Pixels to your app once, whichever game you play.' },
};
const Reveal = ({ scene, open }) => {
  const r = REVEAL[scene]; const [, setApp] = useKept('app');
  return (
    <section id="s4-reveal" className="s4-reveal" aria-labelledby="s4-reveal-h">
      <div className="gs-wrap s4-reveal-in">
        <div className="s4-reveal-t"><h2 id="s4-reveal-h" className="s4-h">{r.h}</h2>{r.p.map((x) => <p key={x} className="s4-body">{x}</p>)}</div>
        <div className="s4-reveal-k">{scene === 'delve' ? <RunCard log={kept.run.log} mine />
          : <section className="lb-card s4-casecard" aria-label="The case you just solved"><S4Crop src="assets/site/accuse-circus.jpg" w={1800} h={1004} phone={[560, 60, 1160, 580]} alt="" /><div className="lb-top"><div className="gs-stack-xs"><span className="gs-label">YOUR SAMPLE CASE</span><h3 className="mcp-t-card">The Marvello Circus</h3></div><p className="gs-vd is-ok">Solved</p></div>
            <dl className="s4-caserow">{[['Suspect', 'Madame Zara'], ['Weapon', 'Brass bugle'], ['Place', 'Big top']].map(([k, v]) => <div key={k}><dt className="gs-small">{k}</dt><dd>{v}</dd></div>)}</dl></section>}
          <p className="gs-small">{scene === 'delve' ? 'A real run is saved with your hero’s sheet.' : 'In the real game, this is saved to your account.'}</p></div>
        <div className="s4-pick"><h3 className="mcp-t-sec">Which app do you use?</h3><AppTiles onPick={(id) => { setApp(id); open('setup-' + (scene === 'delve' ? 'delve' : 'mystery')); }} /><p className="gs-small">{r.free}</p></div>
      </div>
    </section>
  );
};

// ---- The front door ----
// Escape joins here as a third scene, and on `more` as a second weekly game. Until it's out its tile opens nothing.
const S4_DOORS = [
  { id: 'delve', name: 'The burning tower', line: 'Delve, a new adventure every week' },
  { id: 'accuse', name: 'The dead ringmaster', line: 'Accuse, a new murder every day' },
];
const S4Front = ({ open }) => {
  const [scene, setScene] = useKept('scene'); const [, tick] = React.useState(0);
  const over = scene === 'delve' ? playedRun() : kept.acc.state === 'solved';
  const bump = () => tick((x) => x + 1);
  return (
    <main className={'s4-front is-' + scene + ((scene === 'delve' ? kept.run.log.length : Object.keys(kept.acc.picks).length + kept.acc.asked.length + kept.acc.tries) ? ' is-begun' : '')}>
      <div className="s4-stage">
        <div className="gs-wrap s4-intro"><h1 className="s4-h1">Games you play in your own words</h1>
          <p>You make your move by talking, in ChatGPT, Claude, Muse or any other AI app, and the game takes it from there. There’s a new adventure every week and new puzzles every day. Try one here, or <button type="button" className="gs-inlink" onClick={() => open('more')}>see what you get</button>.</p></div>
        {scene === 'delve' ? <DelveScene key="d" open={open} onEnd={bump} /> : <CaseScene key="c" onEnd={bump} />}
      </div>
      {over && <Reveal key={scene} scene={scene} open={open} />}
      <section className="s4-doors gs-wrap" aria-labelledby="s4-doors-h">
        <h2 id="s4-doors-h" className="mcp-t-card">Pick another way in</h2>
        <ul>{S4_DOORS.map((d) => <li key={d.id}><button type="button" className={'s4-door is-' + d.id} aria-pressed={scene === d.id} onClick={() => { setScene(d.id); window.scrollTo(0, 0); }}>
          {d.id === 'delve' ? <S4Crop src="assets/home-block-delve.jpg" w={1600} h={512} phone={[740, 20, 560, 420]} alt="" /> : <S4Crop src="assets/site/accuse-circus.jpg" w={1800} h={1004} phone={[690, 60, 980, 735]} alt="" />}
          <span className="s4-door-t"><b>{d.name}</b><span>{d.line}</span></span></button></li>)}
          <li><div className="s4-door is-soon"><GsArt art="escape" shape="landscape" /><span className="s4-door-t"><b>The locked room</b><span>Escape, coming soon</span></span></div></li></ul>
      </section>
      <OneMove />
      <S4Next open={open} />
      <Home open={open} />
    </main>
  );
};

// ---- Everything else, on one page ----
// One move, in the three parts it has. The parts arrive in order as the row comes into view.
const OneMove = () => {
  const [ref, seen] = useS4Seen(0.4);
  return (
    <section className="gs-wrap s4-sec" aria-labelledby="s4-move-h">
      <h2 id="s4-move-h" className="s4-h">How one move plays out</h2>
      <ol ref={ref} className={'s4-move' + (seen ? ' is-seen' : '')}>
        <li><div className="s4-move-v"><span className="s4-said">I test every plank</span></div><b>You make a move</b><p>In your own words, in the AI app you already use.</p></li>
        <li><div className="s4-move-v"><DS.DelveDie kind="strong" value={17} size={88} /></div><b>The game decides</b><p>It holds the rules, the dice and the answers.</p></li>
        <li><div className="s4-move-v"><p className="s4-quote">“Behind you, the last plank drops. You never hear it land.”</p></div><b>Your AI tells you what happened</b><p>It only knows what you’ve found so far.</p></li>
      </ol>
    </section>
  );
};
// What there is to play, in two halves: the weekly adventure and the daily puzzles. Each opens its part of `more`.
const S4Next = ({ open }) => {
  const [ref, seen] = useS4Seen(0.3);
  return (
    <section className="gs-wrap s4-sec s4-nextsec" aria-label="What there is to play">
      <div ref={ref} className={'s4-next' + (seen ? ' is-seen' : '')}>
        <article className="s4-half is-week"><S4Crop src="assets/site/griffins-roost.jpg" w={1800} h={1004} phone={[190, 185, 1000, 600]} alt="A chained griffin on a ruined sea keep" /><div><h2 className="s4-title">A new adventure every week</h2><p>Delve gives you a different world each time: a sea keep on a rising tide, or a ship adrift with something in its walls. Say anything, and the story goes on from what you said.</p><DS.TextLink onClick={() => open('more')}>See two of the worlds</DS.TextLink></div></article>
        <article className="s4-half is-day"><div className="s4-chat" role="img" aria-label="Common, being played: an egg and a tortoise both have a shell"><p>Egg. Tortoise. What do they share?</p><span className="s4-said">They both have a shell</span><p>Right, for 3 points. Here’s the next one.</p></div><div><h2 className="s4-title">New puzzles every day</h2><p>Find a hidden word, catch a murderer or track down a country. You say your guess in the chat, and the solving is up to you.</p><DS.TextLink onClick={() => { kept.jump = 's4-day-h'; open('more'); }}>See the puzzles</DS.TextLink></div></article>
      </div>
    </section>
  );
};
// The record and the price, short. `more` has both in full.
const Home = ({ open }) => {
  const gs = useGs(); const plans = gsPlans(gs.review.cur); const [ref, seen] = useS4Seen(0.35);
  return (
    <>
      <section className="s4-keptband" aria-labelledby="s4-hk"><div className={'gs-wrap s4-sec s4-homekept' + (playedRun() ? ' is-short' : '')}>
        <div className="s4-homekept-t"><h2 id="s4-hk" className="s4-h">It’s all kept</h2><p className="s4-body">A Delve run has its own page, with your hero’s sheet and the rooms you’ve reached. Check it as you play, or stop and carry on later.</p></div>
        {!playedRun() && <RunCard log={SAMPLE_LOG} />}
        <div ref={ref} className={'s4-homekept-c s4-grow s4-ach' + (seen ? ' is-seen' : '')}><div className="s4-named"><p className="s4-cap">A streak in Guess</p><DS.StreakCard streak={STREAK} headingId="s4-streak-home" /></div>
          <div className="s4-named"><p className="s4-cap" id="s4-ach-home">Achievements in Delve</p><section className="lb-card" aria-labelledby="s4-ach-home"><div className="s4-achs">{ACH.map((x, i) => <DS.Achievement key={x.name} index={i + 1} {...x} />)}</div></section></div><p className="gs-small">The streak and achievements here are examples.</p></div>
      </div></section>
      <section className="s4-startband" aria-labelledby="s4-hs"><div className="gs-wrap s4-start"><div><h2 id="s4-hs" className="s4-h">Free to start</h2><p className="s4-body">A free account gets your first Delve, and Guess and Accuse every day. The Pass opens the rest, for {plans.yearly.price} or {plans.monthly.price}.</p></div><div className="s4-acts"><DS.Button onClick={() => open('setup-delve')}>Play free</DS.Button><DS.Button variant="secondary" onClick={() => open('more')}>See what you get</DS.Button></div></div></section>
    </>
  );
};
// Openings shortened from each edition's own premise and first room. Nothing past the first room is told.
const S4_WORLDS = [
  { id: 'roost', name: 'Griffin’s Roost', mark: 'Free with an account', lead: '“Half now. Half when it’s free.”', pic: { src: 'assets/site/griffins-roost.jpg', phone: [190, 185, 1000, 640], wide: [0, 150, 1800, 640], alt: 'A chained griffin on a ruined sea keep, a yellow moon behind it and a galley on the water' },
    text: ['The herald asked the innkeeper for you by name. The crown’s griffin is taken, you’re the nearest sword the crown trusts, and he has just slid a purse across the table.', 'Bandits hold it in a ruined sea keep, and a galley is coming for it and sails on the high tide. You stand alone on the shingle below the walls. The tide is already rising.'] },
  { id: 'sleep', name: 'Cold Sleep', mark: 'Comes with the Pass', lead: 'Your pod opens years too early.', pic: { src: 'assets/site/cold-sleep.jpg', phone: [150, 60, 1500, 880], wide: [90, 40, 1590, 940], alt: 'A torn colony ship drifting in front of a yellow sun, a figure in a spacesuit on its hull and something pale crawling above' },
    text: ['The ship’s computer woke the captain to set things right, and she has stopped answering. It had the power to thaw one more pod. It chose yours.', 'The Long Hope is drifting off course with two thousand sleepers aboard. In the walls, something is tearing at the cables.'] },
];
const S4World = ({ w, children }) => {
  const [ref, seen] = useS4Seen(0.2);
  return (
    <article ref={ref} className={'s4-world is-' + w.id + (seen ? ' is-seen' : '')} aria-labelledby={'s4-' + w.id}>
      <S4Crop {...w.pic} w={1800} h={1004} />
      <div className="gs-wrap s4-world-in"><div className="s4-world-h"><h3 id={'s4-' + w.id} className="s4-title">{w.lead}</h3><p className="s4-world-n"><b>{w.name}</b><span>{w.mark}</span></p></div>
        <div className="s4-world-t">{w.text.map((t) => <p key={t}>{t}</p>)}<div className="s4-acts">{children}</div></div></div>
    </article>
  );
};
// Each puzzle is shown as a turn of play: what a player says and what the game says back, true to its rules, with no real answer in it.
const DAILIES = [
  ['word', 'Find the hidden word in six guesses.', 'Spray', 'R and A are in the word, both in other places.'],
  ['mystery', 'Work out who, with what and where.', 'Ivan, the tent peg, the truck', 'You get one accusation. Is that it?'],
  ['where', 'Find a country by how far off you are.', 'Is it Peru?', 'No. You’re 1,240 km away, border to border.'],
  ['chain', 'Find the words that join up.', 'Snow, ball, then room', 'Right. The next one starts with S.'],
  ['salvage', 'Find five wrecks on the sea bed.', 'Dive at B4', 'A hit. Part of a wreck is down there.'],
  ['common', 'Say what a few odd things share.', 'They all have a shell', 'Right. The sooner you see it, the more it scores.'],
];
const S4Puzzle = ({ k, line, said, back, open }) => { const g = GS_GAMES[k];
  return <li><button type="button" className={'s4-puz is-' + k} onClick={() => open('setup-' + k)}><span className="s4-chat"><span className="s4-said">{said}</span><span>{back}</span></span><span className="s4-puz-t"><b>{g.name}</b><span>{line}</span><span className="s4-puz-m">{g.free ? 'Free' : 'With the Pass'}</span></span></button></li>;
};
const S4Puzzles = ({ open }) => (
    <section className="gs-wrap s4-sec" aria-labelledby="s4-day-h">
      <div className="s4-sec-h"><h2 id="s4-day-h" className="s4-h">New puzzles for the days between</h2><p className="s4-body">Talk a puzzle over with your AI if you like, but it can’t see the answer. Your friends get the same ones on the same day.</p></div>
      <ul className="s4-six">{DAILIES.map(([k, line, said, back]) => <S4Puzzle key={k} k={k} line={line} said={said} back={back} open={open} />)}</ul>
      <p><DS.TextLink onClick={() => { kept.scene = 'accuse'; open('front'); }}>Try a sample case</DS.TextLink></p>
    </section>
);
// SAMPLE: a made-up record, drawn with the parts a player's own game page uses.
const STREAK = { play: 8, unit: 'day', recent: [['2026-09-29', 'won'], ['2026-09-30', 'won'], ['2026-10-01', 'won'], ['2026-10-02', 'won'], ['2026-10-03', 'won'], ['2026-10-04', 'won'], ['2026-10-05', 'won'], ['2026-10-06', 'won']].map(([day, mark], i) => ({ day, mark, now: i === 7 })) };
// Names and lines as the deployed game has them (the monorepo's play-records.ts).
const ACH = [{ name: 'Out Alive', line: 'Win for the first time.', earnedAt: '2026-10-05' }, { name: 'Know Thy Enemy', line: 'Win a run after striking the final foe’s weakness.', earnedAt: '2026-10-05' }];
const S4Price = ({ open }) => {
  const gs = useGs(); const plans = gsPlans(gs.review.cur);
  return (
    <section className="gs-wrap s4-sec" aria-labelledby="s4-price-h">
      <h2 id="s4-price-h" className="s4-h">What it costs</h2>
      <div className="s4-price">
        <section className="s4-plan is-free" aria-labelledby="s4-free-h"><div className="s4-plan-h"><h3 id="s4-free-h" className="s4-title">Free</h3><p>With an After Pixels account</p></div>
          <ul><li>Your first Delve, Griffin’s Roost</li><li>Guess and Accuse, every day</li></ul>
          <DS.Button variant="secondary" onClick={() => open('setup-delve')}>Play free</DS.Button></section>
        <section className="s4-plan is-pass" aria-labelledby="s4-pass-h"><div className="s4-plan-h"><h3 id="s4-pass-h" className="s4-title">The Pass</h3><p className="gs-num-text"><b>{plans.yearly.price}</b> or {plans.monthly.price}</p></div>
          <ul><li>A new Delve every week, and every earlier one</li><li>Every daily puzzle, and any day you missed</li><li>New games as they come out</li></ul>
          <DS.Button onClick={() => gs.go('subscribe')}>Choose a plan</DS.Button></section>
      </div>
      <div className="gs-stack-sm"><p>Free or not, your streaks, achievements and saved games are kept.</p>
        <p className="gs-small">{GS.tax}. Cancel any time. Ask within 30 days of a payment and we refund it in full. {GS.purchase}</p></div>
    </section>
  );
};
const More = ({ open }) => {
  const gs = useGs();
  // A link from the front to one part of this page lands on that part.
  React.useEffect(() => { const id = kept.jump; kept.jump = null; if (!id) return undefined; const t = setTimeout(() => { const h = document.getElementById(id); if (h) h.scrollIntoView({ block: 'start' }); }, 60); return () => clearTimeout(t); }, []);
  return (
    <main className="s4-more">
      <header className="gs-wrap s4-more-h"><h1 className="s4-h1">A new adventure every week. New puzzles every day.</h1><p className="s4-body">You play them by talking, in ChatGPT, Claude, Muse or any other AI app. Your streaks, achievements and saved games build up as you go.</p>
        <div className="s4-acts"><DS.Button onClick={() => open('setup-delve')}>Play free</DS.Button><DS.Button variant="secondary" onClick={() => { kept.scene = 'delve'; open('front'); }}>Try a sample first</DS.Button></div></header>
      <section aria-labelledby="s4-week-h">
        <div className="gs-wrap s4-sec-h s4-week-h"><h2 id="s4-week-h" className="s4-h">Delve: a different world every week</h2><p className="s4-body">Your friends get the same world. The hero you pick, what you say and how it ends are yours.</p></div>
        <S4World w={S4_WORLDS[0]}><DS.Button onClick={() => open('setup-delve')}>Make your first move</DS.Button></S4World>
        <S4World w={S4_WORLDS[1]}><DS.TextLink onClick={() => gs.go(GS_GAMES.delve.route)}>More about Delve</DS.TextLink></S4World>
      </section>
      <S4Puzzles open={open} />
      <section className="s4-soon" aria-labelledby="s4-soon-h"><div className="gs-wrap s4-soon-in"><div className="s4-soon-art"><GsArt art="escape" shape="landscape" /></div><div className="s4-soon-t"><p className="gs-label">Coming soon</p><h2 id="s4-soon-h" className="s4-title">Escape</h2><p className="s4-body">{gsKeepLast(GS_GAMES.escape.blurb)}</p></div></div></section>
      <S4Price open={open} />
      <section className="gs-wrap s4-sec" aria-labelledby="s4-start-h">
        <div className="s4-sec-h"><h2 id="s4-start-h" className="s4-h">Connect your app, then ask for a game</h2><p className="s4-body">Make a free After Pixels account, then connect it to your AI app. You connect the two once, whichever game you play.</p></div>
        <S4Film app="claude" game="Delve" />
        <div className="s4-pick"><h3 className="mcp-t-card">Which app do you use?</h3><AppTiles onPick={(id) => { kept.app = id; open('setup-delve'); }} /></div>
      </section>
    </main>
  );
};

// ---- What connecting looks like ----
// THE VIDEO'S PLACE. When a connection video exists (one for Claude, one for the other apps) it takes this 16:10 frame, in place of the
// three drawn pictures. They play through once and stop on the last; each can be opened from its button. The screens are drawn plain and
// carry no app's own look or logo.
const FILM = [['Sign in', 'Use your After Pixels account.'], ['Ask for a game', 'You can ask in any chat.']];
const S4Film = ({ app, game }) => {
  const [ref, seen] = useS4Seen(0.5); const [i, setI] = React.useState(0); const [auto, setAuto] = React.useState(() => !s4Still()); const shots = [['Add it', S4_APPS[app].shot], ...FILM];
  React.useEffect(() => { if (!seen || !auto) return undefined; if (i === shots.length - 1) { setAuto(false); return undefined; } const t = setTimeout(() => setI(i + 1), 2600); return () => clearTimeout(t); }, [seen, auto, i]);
  const { name, how } = S4_APPS[app];
  return (
    <figure ref={ref} className="s4-film" aria-label="What connecting looks like">
      <div className="s4-film-v" key={i} role="img" aria-label={shots[i][1]}>
        {i === 0 && how === 'message' && <div className="s4-scr"><span className="s4-scr-bar"><GsAiLogo ai={app} size={16} />{name}</span><div className="s4-scr-chat"><span className="s4-said">{S4_APPS[app].copy}</span><p>Sign in to After Pixels to finish.</p></div></div>}
        {i === 0 && how === 'paste' && <div className="s4-scr"><span className="s4-scr-bar"><GsAiLogo ai={app} size={16} />{name}</span><div className="s4-scr-sign"><b>Add your own</b><span className="s4-scr-in">{GS.link}</span><em className="s4-scr-btn is-tap">Connect</em></div></div>}
        {i === 0 && how === 'listed' && <div className="s4-scr"><span className="s4-scr-bar"><GsAiLogo ai={app} size={16} />{name}</span><div className="s4-scr-row"><GsMark size={32} /><span><b>After Pixels</b><i /></span><em className="s4-scr-btn is-tap">Add</em></div><div className="s4-scr-row is-ghost"><u /><span><i /><i /></span></div></div>}
        {i === 1 && <div className="s4-scr"><span className="s4-scr-bar">After Pixels</span><div className="s4-scr-sign"><b>Sign in</b><span className="s4-scr-in">you@example.com</span><em className="s4-scr-btn is-tap">Continue</em></div></div>}
        {i === 2 && <div className="s4-scr"><span className="s4-scr-bar"><GsAiLogo ai={app} size={16} />{name}</span><div className="s4-scr-chat"><span className="s4-said">Play {game} on After Pixels</span><p>{game === 'Delve' ? 'Pick your hero: the fighter, the rogue or the wizard.' : 'Today’s ' + game + ' is ready. Make your first move.'}</p></div></div>}
      </div>
      <figcaption className="s4-film-c">{shots.map(([t, l], k) => <button key={t} type="button" aria-pressed={k === i} onClick={() => { setAuto(false); setI(k); }}><span className="gs-num">{k + 1}</span><span><b>{t}</b><span>{l}</span></span></button>)}</figcaption>
    </figure>
  );
};

// ---- Setup, with the game carried through it. A Pass game gets one more step, so nobody connects and then finds it locked. ----
const GOAL = {
  delve: { h: 'Play Griffin’s Roost free', p: 'The crown’s griffin is chained in a ruined sea keep, and a galley is coming for it and sails on the high tide. It’s your first Delve.', after: 'Pick your hero, then say what you do.', pic: { ...S4_WORLDS[0].pic, wide: [190, 185, 1000, 640] } },
  mystery: { h: 'Play today’s Accuse free', p: 'Four suspects, four weapons, four places, and a new case every day. You get one accusation.', after: 'Read the clues, then name your killer.', pic: { src: 'assets/site/accuse-circus.jpg', phone: [560, 60, 1160, 640], alt: 'A clown, an acrobat, a strongman and a fortune teller, all staring' } },
};
const goalOf = (gid) => { const g = GS_GAMES[gid]; return GOAL[gid] || { h: 'Play today’s ' + g.name + (g.free ? ' free' : ''), p: g.blurb, after: 'Then make your first guess.' }; };
const S4Setup = ({ gid, open }) => {
  const gs = useGs(); const game = GS_GAMES[gid]; const g = goalOf(gid); const [app, setApp] = useKept('app'); const a = S4_APPS[app]; const plans = gsPlans(gs.review.cur); const pass = game.access === 'pass';
  // The account comes before the app: someone who signs in from an app with no account is sent back here, and no game starts (MCPG-021 AF-07).
  const steps = [
    !pass && ['Make your free account', <><p>You need one to play. If you already have one, go to the next step.</p><DS.Button onClick={() => gs.go('signup')}>Sign up</DS.Button></>],
    pass && ['Get the Pass', <><p>{game.name} comes with it, for {plans.yearly.price} or {plans.monthly.price}. You make your account on the way. <button type="button" className="gs-inlink" onClick={() => open('setup-mystery')}>Play Accuse free instead</button></p><DS.Button onClick={() => gs.go('subscribe')}>Choose a plan</DS.Button></>],
    ['Add After Pixels to ' + a.name, a.copy ? <><p>{a.find}</p><p className="s4-phrase"><DS.SpeechBubble copy wrap onCopy={(t) => lbCopy([t])}>{a.copy}</DS.SpeechBubble></p><p>Tap it to copy. You do this once, whichever game you play.</p></>
      : <><p>{a.find} You do this once, whichever game you play.</p><DS.Button variant="secondary" onClick={() => gs.go(a.listing)}>Open it in {a.name}</DS.Button></>],
    ['Sign in when it asks', <p>Use {pass ? 'the account that has your Pass' : 'your After Pixels account'}.</p>],
    ['In any chat, say', <><p className="s4-phrase"><DS.SpeechBubble copy wrap onCopy={(t) => lbCopy([t])}>{gsPromptText({ kind: 'game', gid })}</DS.SpeechBubble></p><p>Tap it to copy. {g.after}</p></>],
  ].filter(Boolean);
  return (
    <main className="s4-setup">
      <div className={'s4-setup-game is-' + gid}><div className="s4-setup-stay">
        {g.pic ? <S4Crop {...g.pic} w={1800} h={1004} /> : <GsArt art={game.art} shape="landscape" />}
        <header className="s4-setup-h"><h1 className="s4-h1">{g.h}</h1><p className="s4-body">{g.p}</p>{!g.pic && <p><DS.TextLink onClick={() => gs.go(game.route)}>More about {game.name}</DS.TextLink></p>}</header></div></div>
      <div className="s4-setup-in">
        <section className="s4-setup-w" aria-labelledby="s4-which"><h2 id="s4-which" className="mcp-t-card">Which app do you use?</h2><AppTiles value={app} onPick={setApp} /></section>
        <ol className="s4-steps">{steps.map(([t, body], i) => <li key={i}><span className="gs-num">{i + 1}</span><div><h2 className="mcp-t-card">{t}</h2>{body}</div></li>)}</ol>
        <section className="s4-setup-f" aria-labelledby="s4-film-h"><h2 id="s4-film-h" className="mcp-t-card">What it looks like</h2><S4Film key={app} app={app} game={game.name} /></section>
        {a.how === 'paste' && <p className="gs-small">Can’t see <b>Add custom MCP server</b>? Your plan may not have it. <button type="button" className="gs-inlink" onClick={() => { setApp('claude'); window.scrollTo(0, 0); }}>Use Claude instead</button></p>}
      </div>
    </main>
  );
};

const SETUPS = ['delve', ...DAILIES.map(([k]) => k)];
export const SiteFirstMove = () => {
  const [at, open] = useSitePage('front'); const gid = at.startsWith('setup-') && SETUPS.includes(at.slice(6)) ? at.slice(6) : null; const page = gid ? 'setup' : at === 'more' ? 'more' : 'front';
  // Leaving for one of canon's pages drops this design's own page from the new address, so its logo leads back to the front.
  React.useEffect(() => () => { const u = new URL(window.location.href); if (u.searchParams.has('at')) { u.searchParams.delete('at'); window.history.replaceState(window.history.state, '', u); } }, []);
  return (
    <div className={'s4 is-' + page}>
      <S4Bar at={page} open={open} />
      {page === 'setup' ? <S4Setup key={at} gid={gid} open={open} /> : page === 'more' ? <More open={open} /> : <S4Front open={open} />}
    </div>
  );
};
