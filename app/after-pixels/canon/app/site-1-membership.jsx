// PLAYGROUND (public-site), design 1: the membership is the front door. Home and pricing are one page; a list of every game is the second.
// One rule holds the art together: Delve's arched doorway always opens on a real Delve world, and nothing else is shown through an arch.
// Pages (site-page.js): front, games, game-<id> (one game) and start-<id> (what stands between the visitor and that game, account included).
// &escape=live shows Escape as it would join: its Coming soon card becomes a second weekly band, and nothing else moves.
import React from 'react';
import { DS, GS, GS_GAMES, GS_SESSIONS, GS_DV_TURNCOAT, dlRecord, dlFigures, useGs } from './gs-data.jsx';
import { GsArt, useGsArtHost, gsUseMenuDismiss } from './gs-parts.jsx';
import { GsMark } from './gs-site.jsx';
import { GS_CHATS, GS_CHAT_MARK, GS_CHAT_BY, gscU, gscAi } from './gs-chats.jsx';
import { GsAiLogo } from './gs-connect.jsx';
import { GS_PAGES } from './gs-game.jsx';
import { lbCopy } from './gs-library.jsx';
import { DlNow } from './gs-delve.jsx';
import { gsPlans } from './gs-billing.jsx';
import { useSitePage } from './site-page.js';

const ESCAPE_LIVE = /[?&]escape=live(&|$)/.test(window.location.search);
const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// True once the element has been on screen. With reduced motion, or no observer, it is true from the start, so the page is whole without it.
const useS1Seen = (threshold = 0.3) => {
  const ref = React.useRef(null); const [seen, setSeen] = React.useState(() => calm() || !window.IntersectionObserver);
  React.useEffect(() => {
    if (seen || !ref.current) return undefined;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); setSeen(true); } }, { threshold });
    io.observe(ref.current); return () => io.disconnect();
  }, []);
  return [ref, seen];
};
// Counts from 0 to `to`, one step every `ms`, once seen.
const useSteps = (seen, to, ms) => {
  const [n, setN] = React.useState(() => (calm() ? to : 0));
  React.useEffect(() => { if (!seen || n >= to) return undefined; const t = setTimeout(() => setN((x) => x + 1), ms); return () => clearTimeout(t); }, [seen, n]);
  return [n, setN];
};

// ---- The two editions that are out. Every line is cut from that edition's own opening (monorepo content/delve/1.v1.json and 2.v1.json). ----
const S1_WORLDS = {
  griffin: { name: 'Griffin’s Roost', src: 'assets/site/griffins-roost.jpg', size: [1800, 1004], crop: [523, 145, 485, 727],
    alt: 'A griffin chained on a ruined tower above the sea, with a huge yellow sun behind it' },
  cold: { name: 'Cold Sleep', src: 'assets/site/cold-sleep-cryo-bay.jpg', size: [1004, 1800], crop: [0, 190, 1004, 1506],
    alt: 'A dark bay of frosted sleeping pods, one of them open, with pale clawed hands reaching from the ceiling and the wall' },
};
// A piece of a picture, cropped by its own pixels: [x, y, width, height]. The box takes the crop's shape.
const S1Crop = ({ src, size, crop: [x, y, w, h], alt = '', className = '' }) => (
  <span className={'s1-crop ' + className} style={{ aspectRatio: w + ' / ' + h }}>
    <img src={src} alt={alt} style={{ width: (size[0] / w) * 100 + '%', left: (-x / w) * 100 + '%', top: (-y / h) * 100 + '%' }} />
  </span>
);
// The door's two leaves slide apart once, the first time it is on screen.
const Door = ({ world }) => {
  const [ref, open] = useS1Seen(0.25);
  return (
    <div ref={ref} className={'s1-door' + (open ? ' is-open' : '')}>
      <i className="s1-torch is-l" aria-hidden="true" /><i className="s1-torch is-r" aria-hidden="true" />
      <div className="s1-arch"><div className="s1-way"><S1Crop {...S1_WORLDS[world]} /><i className="s1-leaf is-l" aria-hidden="true" /><i className="s1-leaf is-r" aria-hidden="true" /></div></div>
      <div className="s1-steps" aria-hidden="true"><i /><i /></div>
    </div>
  );
};
const MiniDoor = ({ world }) => <span className="s1-mini" aria-hidden="true"><S1Crop {...S1_WORLDS[world]} alt="" /></span>;
const Sq = ({ id }) => <span className="s1-sq" aria-hidden="true"><GsArt art={GS_GAMES[id].art} shape="square" /></span>;

// The daily games, free ones first, read from the catalogue. The page never says how many there are.
const dailies = () => Object.keys(GS_GAMES).filter((k) => GS_GAMES[k].real && GS_GAMES[k].daily).sort((a, b) => Number(!!GS_GAMES[b].free) - Number(!!GS_GAMES[a].free));
const minutes = (size) => { const t = DS.TIME_CHIPS[size].replace('–', ' to ').replace('min', 'minutes'); return t; };
const S1Said = ({ children }) => <p className="s1-say-so">{children}</p>;
const playable = (id) => id === 'delve' || dailies().includes(id);
const needsPass = (id) => id !== 'delve' && !GS_GAMES[id].free;

// ---- The site's own top bar ----
const S1Bar = ({ at, open, toPrice }) => {
  const gs = useGs(); const [menu, setMenu] = React.useState(false); const wrap = React.useRef(null);
  gsUseMenuDismiss(menu, setMenu, wrap);
  const links = [['games', 'Games', () => open('games')], ['price', 'Price', toPrice], ['how', 'How it works', gs.goHow]];
  const pick = (fn) => { setMenu(false); fn(); };
  return (
    <header className="gs-top">
      <div className="gs-wrap gs-top-in">
        <button type="button" className="gs-brand" aria-label="After Pixels, home" onClick={() => open('front')}><GsMark /><span>After Pixels</span></button>
        <nav className="gs-nav" aria-label="Main">{links.map(([id, l, fn]) => <button key={id} type="button" className="gs-navlink" aria-current={at === id ? 'page' : undefined} onClick={fn}>{l}</button>)}</nav>
        <div className="gs-top-end mcp-menu-wrap">
          <div className="gs-wide-only"><DS.Button variant="secondary" onClick={() => gs.go('signin')}>Sign in</DS.Button><DS.Button onClick={() => open('start-delve')}>Start free</DS.Button></div>
          <div className="gs-narrow-only gs-menu-anchor" ref={wrap}>
            <DS.Button variant="secondary" aria-expanded={menu} aria-haspopup="menu" onClick={() => setMenu((m) => !m)}>Menu</DS.Button>
            {menu && <div className="gs-pop" role="menu" aria-label="Menu">
              {links.map(([id, l, fn]) => <button key={id} type="button" role="menuitem" className="gs-menu-item" onClick={() => pick(fn)}>{l}</button>)}
              <div className="gs-menu-div" role="separator" />
              <div className="gs-pop-cta"><DS.Button variant="secondary" block role="menuitem" onClick={() => pick(() => gs.go('signin'))}>Sign in</DS.Button>
                <DS.Button block role="menuitem" onClick={() => pick(() => open('start-delve'))}>Start free</DS.Button></div>
            </div>}
          </div>
        </div>
      </div>
    </header>
  );
};

// ---- 1. The door: Delve, and the whole offer in one breath ----
const S1Hero = ({ open }) => {
  const gs = useGs(); const plans = gsPlans(gs.review.cur);
  return (
    <section className="s1-band is-wine s1-hero">
      <div className="gs-wrap s1-hero-in">
        <div className="s1-hero-copy">
          <h1 className="s1-h1"><span>Say what you do.</span> <span>The game answers.</span></h1>
          <p className="s1-lead">Delve is an adventure you play in your own words, with a different world every week. There are new puzzles every day too. You play in an AI app: ChatGPT, Claude, Muse or any other.</p>
          <div className="s1-act"><DS.Button onClick={() => open('start-delve')}>Play your first Delve free</DS.Button></div>
          <p className="s1-fine">{minutes('small')} a run, free with an account. Every Delve and every puzzle comes with the Pass, {plans.monthly.price}.</p>
        </div>
        <Door world="griffin" />
        <div className="s1-world">
          <p className="gs-label">THE FIRST WORLD, FREE</p>
          <h2 className="s1-h2">{S1_WORLDS.griffin.name}</h2>
          <p>A herald slides a purse across the table. “Half now. Half when it’s free.”</p>
          <p>Bandits have taken the crown’s griffin and chained it in a ruined keep above the sea. A galley is coming for it and sails on the high tide, and the tide is already rising.</p>
          <p className="s1-turn">You stand alone on the shingle below the walls. What do you do?</p>
          <div className="s1-ideas"><S1Said>I look for a way in round the back</S1Said><S1Said>I wait for the tide to hide me</S1Said></div>
          <p className="s1-fine">Or anything else you can think of.</p>
        </div>
      </div>
    </section>
  );
};

// ---- 2. How a run goes: the invented sample run, kept apart from the real worlds and said to be one. No dice sums. ----
const TURNS = [
  { ...gscAi('Delve', ['Orcs have burned the watchtower above Brackenford, and at dawn they march on the village.', 'A rope bridge is the only way into their caves. Half its planks are rotten. What do you do?']), hold: 3200 },
  gscU('I cross slowly and test every plank'),
  gscAi('Delve', 'The fourth plank snaps under your boot. You swing down hard against the rock and haul yourself back. Deep in the hill, the drums beat faster.'),
  gscU('I haul myself along the ropes'),
  gscAi('Delve', 'You grip the ropes and haul yourself across, hand over hand, to the far side.'),
];
// The first message is there almost at once, so the window is never seen as an empty box.
const PACE = { lead: 0, think: 250, call: 150, word: 32 };
// A game being played: it starts when it comes on screen, stops on the finished chat, and has its own Pause.
const Playing = ({ turns, label, tall }) => {
  const [ref, seen] = useS1Seen(0.05);
  return <div ref={ref} className={'s1-play' + (tall ? ' is-tall' : '')}><DS.ChatPlayback key={String(seen)} autoplay={seen} turns={turns} speed={1.15} pace={PACE} mark={GS_CHAT_MARK} toolBy={GS_CHAT_BY} fill label={label} /></div>;
};
const Sample = () => (
  <section className="s1-band s1-say" aria-labelledby="s1-say-h">
    <img className="s1-say-pic" src="assets/home-block-delve.jpg" alt="A knight in an orange cape on a ridge, watching a tower burn above a village" />
    <div className="gs-wrap s1-say-in">
      <div className="s1-say-copy">
        <h2 className="s1-h2" id="s1-say-h">Try anything</h2>
        <p>Say it your way and the story carries on from there. The game keeps the secrets and rolls the dice, so a bad idea can cost you.</p>
      </div>
      <figure className="s1-say-chat">
        <Playing tall turns={TURNS} label="A sample Delve run being played in a chat" />
        <figcaption>An example run.</figcaption>
      </figure>
    </div>
  </section>
);

// ---- 3. Another week: the same door, a different world ----
const S1_CREW = [['Okafor', 'Marine', 'Broad enough to block a corridor, with almost no patience.'], ['Vasquez', 'Engineer', 'A torch on her hip and an opinion about every pipe.'], ['Singh', 'Pilot', 'Knows every duct and shortcut aboard.']];
const Cold = () => (
  <section className="s1-band is-plum s1-cold" aria-labelledby="s1-cold-h">
    <div className="gs-wrap s1-cold-in">
      <Door world="cold" />
      <div className="s1-world">
        <h2 className="s1-h2" id="s1-cold-h">A ruined keep one week, a starship the next</h2>
        <p>Your pod opens in a breath of frost. You’re awake years too early, on a colony ship drifting off course with two thousand sleepers aboard.</p>
        <p>The captain has stopped answering. In the walls, something is tearing at the cables.</p>
        <p className="s1-turn">This one is {S1_WORLDS.cold.name}, and it comes with the Pass.</p>
      </div>
      <figure className="s1-crew">
        <img src="assets/site/cold-sleep-heroes.jpg" alt="Three of the ship’s crew from behind: a marine in heavy armour, an engineer with a welding torch and a pilot with a knife" />
        <figcaption>
          <h3 className="mcp-t-card">Choose who wakes up</h3>
          <ul>{S1_CREW.map(([n, c, l]) => <li key={n}><b>{n}</b><span>{c}</span><p>{l}</p></li>)}</ul>
        </figcaption>
      </figure>
    </div>
  </section>
);

// ---- 4. Escape: a card while it is announced, a band of its own once it is out ----
const EscapeSoon = () => (
  <section className="s1-next" aria-labelledby="s1-esc-h">
    <div className="gs-wrap"><div className="s1-next-in">
      <div className="s1-next-art"><GsArt art="escape" shape="landscape" /></div>
      <div className="s1-next-t"><p className="gs-label">COMING SOON</p><h2 className="s1-h2" id="s1-esc-h">Escape</h2><p>{GS_GAMES.escape.blurb} Look around, work out the locks and get out. New rooms will come weekly.</p></div>
    </div></div>
  </section>
);
const EscapeLive = () => (
  <section className="s1-band is-teal" aria-labelledby="s1-esc-h">
    <div className="gs-wrap s1-esc">
      <div className="s1-world"><p className="gs-label">ALSO NEW EVERY WEEK</p><h2 className="s1-h2" id="s1-esc-h">Escape</h2>
        <p>Ezra Vale, the clockmaker, has not been seen for a week. You let yourself into his study to look for him, and the door locks behind you.</p>
        <p className="s1-turn">Look around, work out the locks and get out.</p></div>
      <div className="s1-esc-art"><GsArt art="escape" shape="landscape" /></div>
    </div>
  </section>
);

// ---- 5. Every day ----
const BOARD = [{ letters: 'SPRAY', marks: 'xxnnx' }, { letters: 'GUARD', marks: 'xxhnx' }];
// The board fills a guess at a time as it comes on screen.
const S1Board = () => {
  const [ref, seen] = useS1Seen(0.6); const [n] = useSteps(seen, BOARD.length, 800);
  return <div ref={ref} className="mcp-chat is-inverted s1-board"><DS.TileGrid length={5} count={4} rows={BOARD.slice(0, n)} /></div>;
};
const Access = ({ id }) => <span className={'s1-acc' + (needsPass(id) ? '' : ' is-free')}>{id === 'delve' ? 'First one free' : GS_GAMES[id].free ? 'Free every day' : 'With the Pass'}</span>;
const PuzzleTile = ({ id, open }) => {
  const host = useGsArtHost(); const g = GS_GAMES[id];
  return (
    <li className="s1-tile mcp-art-host gs-host"><div ref={host}><GsArt art={g.art} shape="square" /></div>
      <div className="s1-tile-t"><Access id={id} /><h3 className="mcp-t-card"><button type="button" className="mcp-art-link" onClick={() => open('game-' + id)}>{g.name}</button></h3><p>{g.blurb}</p></div></li>
  );
};
// A puzzle answering what somebody said, on the board of that game's own example chat (gs-chats.jsx, gs-where-chain-salvage.jsx).
// [what they say, what comes back, what the puzzle showed first]: the third only where the reply means nothing without it.
const TALK = {
  word: ['Guard', <>A is in place now.</>], mystery: ['Could it be Coco?', <>A clue puts Coco in the <b>cook tent</b>. Where was the killer?</>],
  where: ['France', <>France is <b>140 km</b> away.</>], chain: ['Word', <>Right, <b>crossword</b>. The next one starts with <b>P</b>.</>, <><b>CROSS</b>, then a word starting with <b>W</b>.</>],
  salvage: ['Dragnet along row 1, from the left', <>The dragnet snagged at <b>D1</b>, a hit.</>], common: ['Things that hold water', <>That wasn’t it. Here’s another: <b>a cave</b>.</>, <><b>A river</b>. <b>A bottle</b>. What do they share?</>],
};
const TalkTile = ({ id, open }) => {
  const [ref, seen] = useS1Seen(0.7); const [n] = useSteps(seen, 2, 650); const g = GS_GAMES[id]; const [say, back, ask] = TALK[id];
  return (
    <li ref={ref} className="s1-tile s1-talk">
      <div className="s1-talk-h"><Sq id={id} /><div><Access id={id} /><h3 className="mcp-t-card"><button type="button" onClick={() => open('game-' + id)}>{g.name}</button></h3></div></div>
      <p className="s1-talk-l">{g.blurb}</p>
      <div className={'s1-talk-x at-' + n}>{ask && <p className="s1-ask">{ask}</p>}<S1Said>{say}</S1Said><p className="s1-back">{back}</p></div>
    </li>
  );
};
const Daily = ({ open }) => {
  const all = dailies();
  return (
    <section className="s1-band is-forest" aria-labelledby="s1-day-h">
      <div className="gs-wrap s1-stack">
        <div className="s1-head"><h2 className="s1-h2" id="s1-day-h">New puzzles every day</h2>
          <p>Each takes {minutes('tiny')}. Say your answer and the game tells you if you’re right. Everyone gets the same puzzle, so you can compare how you did.</p></div>
        <div className="s1-day">
          <article className="s1-case">
            <img src="assets/site/accuse-circus.jpg" alt="A clown, an acrobat, a strongman and a fortune teller stare down at a body in a circus ring" />
            <div className="s1-case-t"><Access id="mystery" /><h3 className="s1-h3"><button type="button" onClick={() => open('game-mystery')}>Accuse</button></h3><p>The ringmaster is dead. Four suspects, four weapons, four places, and clues enough to name the killer.</p></div>
          </article>
          <article className="s1-guess">
            <div className="s1-guess-t"><Access id="word" /><h3 className="s1-h3"><button type="button" onClick={() => open('game-word')}>Guess</button></h3><p>Find the hidden word in six guesses. Here A is in the right place, and R belongs somewhere else.</p></div>
            <S1Board />
          </article>
          <ul className="s1-four">{all.filter(needsPass).map((k) => <TalkTile key={k} id={k} open={open} />)}</ul>
        </div>
        <div><DS.TextLink onClick={() => open('games')}>Every game</DS.TextLink></div>
      </div>
    </section>
  );
};

// ---- 6. What your play leaves: the library's own parts, filled with a sample record. The streak counts up as it comes on screen. ----
// Five days after a missed one: a phone shows only the last six, so the count and the days agree at every width.
const DAYS = ['won', 'won', 'won', 'won', 'not-played', 'won', 'won', 'won', 'won', 'won'];
const streakOf = (n) => ({ play: Math.max(1, n), unit: 'day', recent: DAYS.map((mark, i) => ({ day: new Date(Date.UTC(2026, 8, 27 + i)).toISOString().slice(0, 10), mark: i < 5 + Math.max(1, n) ? mark : 'not-played', now: i === DAYS.length - 1 })) });
const SHARE = 'Guess No. 198 · 3/6\n\n⬛⬛🟨🟨⬛\n⬛⬛🟩🟨⬛\n🟩🟩🟩🟩🟩';
const Streak = () => { const [ref, seen] = useS1Seen(0.5); const [n] = useSteps(seen, 5, 270); return <div ref={ref} className="s1-grow"><DS.StreakCard streak={streakOf(n)} headingId="s1-streak" /></div>; };
// The run's stops light in order and the achievements land one by one, each when its own card is seen.
const Fig = ({ cap, className = '', children }) => { const [ref, seen] = useS1Seen(0.4); return <figure ref={ref} className={className + (seen ? ' is-seen' : '')}><figcaption>{cap}</figcaption>{children}</figure>; };
// A five-room example run: short enough that a phone and a desktop show the same trail, from room 1.
const S1_RUN = 'site-1-example-run';
const exampleRun = () => {
  if (GS_SESSIONS[S1_RUN]) return S1_RUN;
  const last = (n, d) => Array.from({ length: n }, (_, i) => ['atk', 17, { faces: [d[i]], ...(i < n - 1 ? { foe: { roll: 4, faces: [1] } } : {}) }]);
  const rec = dlRecord('Bryn the Fighter', 24, [
    ['chk', 'Dexterity', 'Slip past the chimes', null, 9, 10],
    ['room', 'the warren'], ['raw', ['Turn', 'The turncoat joins', GS_DV_TURNCOAT]], ['atk', 14, { faces: [3], foe: { roll: 3 } }], ['atk', 14, { faces: [3] }],
    ['room', "Snaggle's den"], ['chk', 'Strength', 'Climb the bone stair', 'Athletics', 1, 10, { harm: 3 }],
    ['atk', 12, { heavy: true, faces: [2], foe: { roll: 15, faces: [2] } }], ['atk', 9, { faces: [3], foe: { roll: 6, faces: [1] } }],
    ['atk', 20, { heavy: true, faces: [4, 3], foe: { roll: 16, faces: [3] } }], ['atk', 4, { foe: { roll: 7, faces: [1] } }], ['atk', 14, { faces: [2] }],
    ['room', 'the flooded cellar'], ['chk', 'Dexterity', 'Cross the flooded cellar', null, 15, 14],
    ['room', 'the shrine cavern'], ...last(8, [3, 3, 2, 4, 3, 3, 2, 4]),
  ], { name: S1_RUN });
  GS_SESSIONS[S1_RUN] = { ...GS_SESSIONS['delve-key-moments'], lines: rec.lines, detail: rec.detail, figures: dlFigures(rec, 24), threat: rec.threat, tracks: { ...GS_SESSIONS.delve.tracks, progress: 5, threat: rec.threat } };
  return S1_RUN;
};
const S1Record = () => {
  const run = React.useMemo(exampleRun, []);
  return (
    <section className="s1-band is-indigo" aria-labelledby="s1-rec-h">
      <div className="gs-wrap s1-stack">
        <div className="s1-head"><h2 className="s1-h2" id="s1-rec-h">Everything you play is kept</h2>
          <p>Every session is saved to your account, down to the roll that won it. So are your streaks and achievements. You can stop a run and pick it up later.</p></div>
        <div className="s1-rec">
          <Fig className="s1-rec-run" cap="An adventure, saved room by room"><DlNow s={{ title: 'The Orc Caves under Raven Hill', end: 'won' }} label="DELVE" sids={[run, run]} next={null} /></Fig>
          <figure><figcaption>A streak at Guess</figcaption><Streak /></figure>
          <Fig className="s1-rec-ach" cap="Achievements in Delve"><DS.Card className="s1-ach">
            <DS.Achievement index={1} name="Out Alive" line="Win for the first time." earnedAt="2026-10-05" />
            <DS.Achievement index={2} name="Know Thy Enemy" line="Win a run after striking the final foe’s weakness." earnedAt="2026-10-05" />
            <DS.Achievement index={3} name="Regular" line="Finish a run four weeks in a row." progress={3} target={4} />
            <DS.Achievement index={4} name="Ten Runs" line="Win 10 times." progress={6} target={10} /></DS.Card></Fig>
          <figure><figcaption>A result to send a friend</figcaption><div className="s1-share"><pre>{SHARE}</pre></div></figure>
        </div>
        <p className="s1-fine">An example record.</p>
      </div>
    </section>
  );
};

// ---- 7. Free, and the Pass: two ways in, pictured by what each holds ----
const S1_FREE = [['delve', S1_WORLDS.griffin.name, 'Your first Delve'], ['word', 'Guess', 'A new word every day'], ['mystery', 'Accuse', 'A new case every day']];
const S1Price = ({ open }) => {
  const gs = useGs(); const plans = gsPlans(gs.review.cur); const all = dailies();
  return (
    <section className="s1-band is-wine" aria-labelledby="s1-price">
      <div className="gs-wrap s1-stack">
        <div className="s1-head"><h2 className="s1-h2" id="s1-price">Start free. Get the Pass when you want the next world.</h2></div>
        <div className="s1-ways">
          <div className="s1-free">
            <h3 className="s1-h3">Free with an account</h3>
            <ul>{S1_FREE.map(([id, n, l]) => (
              <li key={id}><button type="button" onClick={() => open('start-' + id)}>{id === 'delve' ? <MiniDoor world="griffin" /> : <Sq id={id} />}<span><b>{n}</b><span>{l}</span></span><DS.Icon name="next" size={20} /></button></li>))}</ul>
          </div>
          <div className="s1-pass">
            <div className="s1-pass-in">
              <h3 className="s1-h3">The Pass</h3>
              <ul>
                <li><span className="s1-pics is-one"><MiniDoor world="cold" /></span><span><b>A new Delve every week</b><span>And every one already out</span></span></li>
                <li><span className="s1-pics is-four">{all.filter(needsPass).map((k) => <Sq key={k} id={k} />)}</span><span><b>Every puzzle, every day</b><span>And any day you missed</span></span></li>
                <li><span className="s1-pics"><Sq id="escape" /></span><span><b>New games as they come out</b><span>Escape is next</span></span></li>
              </ul>
            </div>
            <div className="s1-stub">
              <p className="s1-fig">{plans.monthly.price}</p><p>or {plans.yearly.price}</p>
              <DS.Button className="s1-ink" onClick={() => gs.go('subscribe')}>Choose a plan</DS.Button>
              <p className="s1-stub-f">Full refund within 30 days of a payment. {GS.tax}.</p>
            </div>
          </div>
        </div>
        <p className="s1-both">Streaks, achievements and saved sessions come with both.</p>
      </div>
    </section>
  );
};

// ---- 8. Setting up, shown. This frame is the connection video's place (16:9): one film for Claude, one for every other app. ----
// Until then it plays our own three pictures once, on being seen; a step's button shows that picture and stops the play.
const S1_APPS = [['chatgpt', 'ChatGPT'], ['claude', 'Claude'], ['muse', 'Muse'], ['other', 'Another app']];
const appName = (app) => (!app || app === 'other' ? 'your AI app' : S1_APPS.find(([k]) => k === app)[1]);
// Muse is set up by a message in its chat (monorepo host-apps.ts, hostAppCopy and chatSteps), with the address the deployed site gives.
const MUSE_ADD = 'Add https://play.afterpixels.com as an MCP server.';
// Only Claude lists After Pixels today. When another app does, give it a line here and its own steps show.
const LISTED = { claude: ['Choose Add in Plugins', 'Sign in', 'Ask for your game'] };
const S1Setup = ({ app = 'claude', game }) => {
  const [ref, seen] = useS1Seen(0.5); const [held, setHeld] = React.useState(null); const [n] = useSteps(seen && held === null, 2, 2200);
  const at = held === null ? n : held; const name = appName(app); const say = game ? 'Play ' + GS_GAMES[game].name + ' on After Pixels' : 'Play After Pixels';
  const steps = LISTED[app] || [app === 'muse' ? 'Send the message' : 'Add After Pixels', 'Sign in', 'Ask for your game'];
  return (
    <figure ref={ref} className="s1-setup">
      <div className={'s1-stage at-' + at} aria-hidden="true">
        <div className="s1-win">
          <div className="s1-win-top"><GsAiLogo ai={app || 'other'} size={24} /><b>{name === 'your AI app' ? 'Your AI app' : name}</b></div>
          <div className="s1-shot is-0">{app === 'muse' ? <span className="s1-said">{MUSE_ADD}</span> : <><span className="s1-row"><GsMark size={40} /><b>After Pixels</b><span className="s1-key">Add</span></span><i /><i /></>}</div>
          <div className="s1-shot is-1"><GsMark size={48} /><b>Sign in to After Pixels</b><span className="s1-key">Sign in</span></div>
          <div className="s1-shot is-2"><span className="s1-said">{say}</span><span className="s1-answer">{(game ? [game] : ['delve', 'word', 'mystery']).map((k) => <Sq key={k} id={k} />)}{game && <b>{GS_GAMES[game].name}</b>}</span></div>
        </div>
      </div>
      <figcaption><ol>{steps.map((s, i) => <li key={s}><button type="button" aria-pressed={at === i} onClick={() => setHeld(i)}><i>{i + 1}</i>{s}</button></li>)}</ol></figcaption>
    </figure>
  );
};
const S1_ASKS = [
  ['What does the AI do?', 'It tells the story and passes on what you say. The game holds the world, its secrets and the rules, and they’re the same for every player.'],
  ['Does playing use up my AI plan?', 'It counts towards that plan’s usage limits, like any other chat.'],
  ['Where do I pay?', 'Only on this site. A game never asks you to pay in the chat.'],
];
const Begin = ({ open }) => {
  const gs = useGs();
  return (
    <section className="s1-band is-page" aria-labelledby="s1-set-h"><div className="gs-wrap s1-begin">
      <div className="s1-begin-t"><h2 className="s1-h2" id="s1-set-h">Set up once, then just ask</h2>
        <p>In Claude, open Plugins, find After Pixels, choose Add and sign in with your free account. After that, type “Play After Pixels” in any chat.</p><p>In other apps, you paste a web address or send one message.</p>
        <div className="s1-act"><DS.Button onClick={() => open('start-delve')}>Start free</DS.Button></div>
        <div><DS.TextLink onClick={gs.goHow}>Steps for each app</DS.TextLink></div></div>
      <S1Setup />
      <dl className="s1-asks">{S1_ASKS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
    </div></section>
  );
};

const S1Front = ({ open }) => (
  <main className="s1">
    <S1Hero open={open} /><Sample /><Cold />{ESCAPE_LIVE ? <EscapeLive /> : <EscapeSoon />}<Daily open={open} /><S1Record /><S1Price open={open} /><Begin open={open} />
  </main>
);

// ---- The second page: every game, by how often it is new ----
const WorldRow = ({ id, tag, line }) => <li><MiniDoor world={id} /><div><span className="s1-acc">{tag}</span><h3 className="mcp-t-card">{S1_WORLDS[id].name}</h3><p>{line}</p></div></li>;
const Games = ({ open }) => (
  <main className="s1">
    <section className="s1-band is-wine"><div className="gs-wrap s1-stack">
      <h1 className="s1-h1 is-page">Every game</h1>
      <div className="s1-wk">
        <div className="s1-wk-t"><p className="gs-label">NEW EVERY WEEK</p><h2 className="s1-h2">Delve</h2>
          <p>An adventure you play alone, in {minutes('small')}. Pick a hero, go room by room and say what you do. Your first is free with an account.</p>
          <div className="s1-act"><DS.Button onClick={() => open('start-delve')}>Play Griffin’s Roost free</DS.Button></div>
          <div><DS.TextLink onClick={() => open('game-delve')}>More about Delve</DS.TextLink></div></div>
        <ul className="s1-worlds">
          <WorldRow id="griffin" tag="Free" line="Free the crown’s griffin before the galley sails on the high tide." />
          <WorldRow id="cold" tag="With the Pass" line="You wake years too early on a colony ship, and it’s drifting off course." />
        </ul>
      </div>
    </div></section>
    {ESCAPE_LIVE ? <EscapeLive /> : <EscapeSoon />}
    <section className="s1-band is-forest" aria-labelledby="s1-all-day"><div className="gs-wrap s1-stack">
      <div className="s1-head"><p className="gs-label">NEW EVERY DAY</p><h2 className="s1-h2" id="s1-all-day">Puzzles</h2></div>
      <ul className="s1-four is-all">{dailies().map((k) => <TalkTile key={k} id={k} open={open} />)}</ul>
    </div></section>
  </main>
);

// ---- One game's page. Beside Play it says what playing takes: an account, and the Pass where the game needs it. ----
const ground = (id) => (id === 'delve' || id === 'mystery' ? 'is-wine' : id === 'word' || id === 'where' ? 'is-forest' : 'is-indigo');
const GamePage = ({ id, open }) => {
  const g = GS_GAMES[id]; const p = GS_PAGES[id]; const pass = needsPass(id); const host = useGsArtHost();
  const turns = id === 'delve' ? TURNS : GS_CHATS[id].flatMap((c) => c.turns);
  const others = ['delve', ...dailies()].filter((k) => k !== id);
  return (
    <main className="s1">
      <section className={'s1-band s1-one ' + ground(id)}><div className="gs-wrap s1-one-in">
        <div className="s1-one-art">{id === 'delve' ? <img className="s1-start-pic is-knight" src="assets/home-block-delve.jpg" alt="A knight in an orange cape watches a tower burn above a village" /> : id === 'mystery' ? <img className="s1-start-pic" src="assets/site/accuse-circus.jpg" alt="Four circus performers stare down at a body in the ring" />
          : <div ref={host} className="mcp-art-host gs-host"><GsArt art={g.art} shape="square" /></div>}</div>
        <div className="s1-one-t">
          <p className="gs-label">{id === 'delve' ? 'NEW EVERY WEEK' : 'NEW EVERY DAY'}</p><h1 className="s1-h1 is-page">{g.name}</h1>
          <p className="s1-lead">{id === 'delve' ? 'A different world each week. Pick a hero, say what you do in your own words, and get out alive if you can.' : g.blurb}</p>
          <div className="s1-act"><DS.Button onClick={() => open('start-' + id)}>{id === 'delve' ? 'Play your first Delve free' : 'Play today’s ' + g.name}</DS.Button></div>
          <p className="s1-fine">{id === 'delve' ? minutes('small') + ' a run. Your first is free with an account, and every other Delve comes with the Pass.' : minutes('tiny') + (pass ? '. Comes with the Pass. Guess and Accuse are free with an account.' : '. Free every day with an account. Any day you missed comes with the Pass.')}</p>
        </div>
      </div></section>
      <section className="s1-band is-page"><div className="gs-wrap s1-one-play">
        <div className="s1-one-t"><h2 className="s1-h2">How it plays</h2>{id === 'delve' ? <><p>Your AI app tells the story and speaks for everyone you meet. The game rolls every die and keeps each room hidden until you walk in.</p><p>Everyone gets the same world that week. You bring your own hero, and how it ends is down to you.</p></> : p.pitch.ps.map((t, i) => <p key={i}>{t}</p>)}</div>
        <figure className="s1-one-chat"><Playing turns={turns} label={'A sample game of ' + g.name} /><figcaption className="s1-fine">An example game.</figcaption></figure>
      </div></section>
      <section className="s1-band is-forest"><div className="gs-wrap s1-stack"><h2 className="s1-h2">More games</h2>
        <ul className="s1-four is-more">{others.map((k) => <PuzzleTile key={k} id={k} open={open} />)}</ul></div></section>
    </main>
  );
};

// ---- Starting one game. The app is asked first, so the visitor sees the whole way there before an account is asked for. ----
const HOW = {
  none: 'Pick your app in step 1 and the way to add it shows here.',
  claude: 'Open Plugins, find After Pixels, choose Add, then sign in.',
  chatgpt: 'After Pixels isn’t in ChatGPT’s own list yet, so you add it by its web address.',
  muse: 'In a chat with Muse, send this message. When Muse shows the sign-in, use your After Pixels account.',
  other: 'You add After Pixels by its web address. This is the way for Grok, Gemini and others.',
};
const S1Start = ({ id, open }) => {
  const gs = useGs(); const [app, setApp] = React.useState(null); const g = GS_GAMES[id]; const pass = needsPass(id); const plans = gsPlans(gs.review.cur);
  const free = ['delve', ...dailies()].filter((k) => k !== id && !needsPass(k)); const host = useGsArtHost();
  return (
    <main className="s1"><section className={'s1-band s1-start ' + ground(id)}><div className="gs-wrap s1-start-in">
      <div className="s1-start-art">{id === 'delve' ? <Door world="griffin" /> : id === 'mystery' ? <img className="s1-start-pic" src="assets/site/accuse-circus.jpg" alt="Four circus performers stare down at a body in the ring" />
        : <div ref={host} className="mcp-art-host gs-host"><GsArt art={g.art} shape="square" /></div>}</div>
      <div className="s1-start-t">
        <div className="s1-head"><h1 className="s1-h1 is-page">Play {id === 'delve' ? S1_WORLDS.griffin.name : 'today’s ' + g.name}</h1>
          <p>{pass ? g.name + ' comes with the Pass, ' + 'and playing takes an account.' : id === 'delve' ? 'Your first Delve, free with an account.' : 'Free every day with an account.'} It takes {minutes(id === 'delve' ? 'small' : 'tiny')}. You set up once, then just ask for a game.</p></div>
        <ol className="s1-do">
          <li><h2 className="mcp-t-card" id="s1-app">Where will you play?</h2>
            <div className="s1-apps" role="group" aria-labelledby="s1-app">{S1_APPS.map(([k, l]) => <button key={k} type="button" aria-pressed={app === k} onClick={() => setApp(k)}><GsAiLogo ai={k} size={24} /><span>{l}</span></button>)}</div></li>
          <li><h2 className="mcp-t-card">Make your free account</h2><p>It keeps your streaks, achievements and sessions.</p>
            <div className="s1-act"><DS.Button onClick={() => gs.go('signup')}>Create a free account</DS.Button></div></li>
          {pass && <li><h2 className="mcp-t-card">Get the Pass</h2><p>{plans.monthly.price} or {plans.yearly.price}, for every game. <button type="button" className="gs-inlink" onClick={() => gs.go('subscribe')}>Choose a plan</button></p></li>}
          <li><h2 className="mcp-t-card">Add After Pixels to {appName(app)}, and ask for your game</h2>
            <p>{HOW[app || 'none']}</p>
            {app === 'muse' && <p><DS.SpeechBubble copy wrap onCopy={(t) => lbCopy([t])}>{MUSE_ADD}</DS.SpeechBubble></p>}
            <S1Setup key={app || 'none'} app={app || 'other'} game={id} />
            {app && app !== 'muse' && <p><button type="button" className="gs-inlink" onClick={() => gs.go('connect', { app: LISTED[app] ? app : 'other' })}>{LISTED[app] ? 'Every step for ' + appName(app) : 'Get the address and the steps'}</button></p>}
            <p className="s1-sayit">Then, in a new chat, say <DS.SpeechBubble copy wrap onCopy={(t) => lbCopy([t])}>{'Play ' + g.name + ' on After Pixels'}</DS.SpeechBubble></p></li>
        </ol>
        <p className="s1-fine">{pass ? 'Try one free first: ' : 'Rather start with '}{free.map((k, i) => <React.Fragment key={k}>{i > 0 && (i === free.length - 1 ? ' or ' : ', ')}<button type="button" className="gs-inlink" onClick={() => open('start-' + k)}>{GS_GAMES[k].name}</button></React.Fragment>)}{pass ? '.' : '?'}</p>
      </div>
    </div></section></main>
  );
};

export const SiteMembership = () => {
  const [at, open] = useSitePage('front');
  const toPrice = () => { if (at !== 'front') open('front'); setTimeout(() => { const el = document.getElementById('s1-price'); if (el) el.closest('section').scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); }, 80); };
  const [kind, id] = [at.split('-')[0], at.split('-').slice(1).join('-')]; const ok = playable(id);
  return <><S1Bar at={at} open={open} toPrice={toPrice} />{at === 'games' ? <Games open={open} /> : kind === 'start' && ok ? <S1Start key={at} id={id} open={open} /> : kind === 'game' && ok ? <GamePage key={at} id={id} open={open} /> : <S1Front open={open} />}</>;
};
