// ============================================================================
// PLAYGROUND (public-site), design 2: each big game is its own front door, and the site's address opens into Delve.
// Outside, a world is seen through Delve's own doorway (its cover's arch and torches); inside, on an edition's page, the scene fills the page.
// Pages (site-page.js): front (Delve), griffins-roost, cold-sleep, puzzles, game-<id> for each puzzle, pass, start-<delve|word|mystery>.
// Every Play opens that game's start page, the one place that asks for an account and a connected app. Sign up, Choose a plan,
// How it works and legal are canon's.
// The two editions are real and out; their words are shortened from content/delve/1.v1.json and 2.v1.json (premise, heroes, first room).
// Nothing past the first room is shown: not griffins-roost-mage.jpg's wizard on the tower, and not cold-sleep.jpg's creature.
// Escape: give its DOORS entry a page and drop `soon`, and it stands beside Delve; LEAD says which game the address opens.
// ============================================================================
import React from 'react';
import { DS, GS, GS_GAMES, GS_SESSIONS, useGs } from './gs-data.jsx';
import { GsArt, gsUseMenuDismiss } from './gs-parts.jsx';
import { GsMark } from './gs-site.jsx';
import { GS_CHATS, GS_CHAT_MARK, GS_CHAT_BY, GsChatRow, gscU, gscAi } from './gs-chats.jsx';
import { GS_PAGES } from './gs-game.jsx';
import { GsAiLogo } from './gs-connect.jsx';
import { gsPlans } from './gs-billing.jsx';
import { useSitePage } from './site-page.js';

const Nav = React.createContext(() => {});
const useOpen = () => React.useContext(Nav);
const IMG = 'assets/site/';
const S2_APPS = 'ChatGPT, Claude, Muse or any other AI app';

const LEAD = 'delve';
const S2_DOORS = [
  { id: 'delve', page: 'front', name: 'Delve', when: 'New every week' },
  { id: 'word', page: 'puzzles', name: 'Puzzles', when: 'New every day' },
  { id: 'escape', name: 'Escape', when: 'Coming soon', soon: true },
];
const S2_PUZZLES = ['word', 'mystery', 'where', 'chain', 'salvage', 'common'];
const S2_SAY = { word: 'Find the hidden word in six guesses.', mystery: 'Four suspects and one body. Name the killer.', where: 'Find the hidden country. Each guess shows how far off you are.', chain: 'Fill in the words that join each to the next.', salvage: 'Find five wrecks on the sea bed.', common: 'Say what an egg, a tortoise and a peanut share.' };
const isFree = (k) => GS_GAMES[k].access === 'daily';

// ---- Coming to life. A part rests in its finished state; it is wound back just before it scrolls into view and plays once there.
// With reduced motion, or with no observer, it never leaves the finished state. ----
const useLife = (at = 0.35) => {
  const ref = React.useRef(null); const [phase, setPhase] = React.useState('rest');
  React.useEffect(() => {
    if (!ref.current || !window.IntersectionObserver || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPhase((p) => (p === 'rest' ? 'armed' : p)); near.disconnect(); } }, { rootMargin: '0px 0px 240px 0px' });
    const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPhase('play'); seen.disconnect(); } }, { threshold: at });
    near.observe(ref.current); seen.observe(ref.current);
    return () => { near.disconnect(); seen.disconnect(); };
  }, []);
  return [ref, phase];
};
// Counts `from` to n while playing; n at rest, `from` when armed.
const useCount = (phase, n, ms, from = 0) => {
  const [i, setI] = React.useState(n);
  React.useEffect(() => {
    if (phase === 'rest') return undefined;
    setI(from); if (phase === 'armed') return undefined;
    let k = from; const t = setInterval(() => { k += 1; setI(k); if (k >= n) clearInterval(t); }, ms);
    return () => clearInterval(t);
  }, [phase]);
  return i;
};

// ---- A crop of a picture: x, y and w are parts of the picture (0 to 1), ar the frame's width over its height. ----
const R = 1004 / 1800; // every wide scene's height over its width
const S2Crop = ({ src, alt, x = 0, y = 0, w = 1, ar, r = R, className = '' }) => (
  <span className={'s2-crop ' + className} style={{ aspectRatio: String(ar) }}>
    <img src={IMG + src} alt={alt || ''} style={{ width: 100 / w + '%', left: (-x / w) * 100 + '%', top: ((-y * r) / w) * ar * 100 + '%' }} />
  </span>
);
// Delve's cover drawn large: the lilac arch, a torch either side, and a world where the cover has its dark tunnel.
const Doorway = ({ children, big }) => {
  const [ref, phase] = useLife(0.45);
  return (
    <span ref={ref} className={'s2-door is-' + phase + (big ? ' is-big' : '')}><span className="s2-door-in">
      <span className="s2-torch" aria-hidden="true"><i /><b /></span>
      <span className="s2-arch"><span className="s2-arch-in">{children}</span></span>
      <span className="s2-torch" aria-hidden="true"><i /><b /></span>
    </span></span>
  );
};
const Dark = ({ children }) => <span className="s2-dark">{children}<i /><i /><i /></span>;

const BAY = { src: 'cold-sleep-cryo-bay.jpg', x: 0.05, y: 0.2, w: 0.9, r: 1800 / 1004 };
const BAY_ALT = 'A cryo bay with one pod standing open, and pale hands reaching from the vents';
const ED = {
  'griffins-roost': {
    name: 'Griffin’s Roost', free: true, other: 'cold-sleep',
    call: 'The crown’s griffin is taken, and you’re the nearest sword the crown trusts.',
    door: { src: 'griffins-roost.jpg', x: 0.258, y: 0.19, w: 0.32, alt: 'A griffin chained to the tower of a ruined sea keep, against a low yellow sun' },
    hero: { src: 'griffins-roost.jpg', alt: 'A griffin chained on the tower of a ruined sea keep, a galley waiting on the water' },
    passages: [
      { text: ['The herald didn’t stumble in. He asked the innkeeper for you by name: the crown’s griffin is taken, and you’re the nearest sword the crown trusts.', 'He slides a purse across. “Half now. Half when it’s free.”'] },
      { text: ['Bandits took this one, and they hold it in the ruined sea keep on the cliffs. Their captain planned the ambush and set the chains.', 'Then he brought in Cyrus the hired wizard. Cyrus has served bandits, smugglers and once, briefly, a baron, always siding with whoever is winning.'],
        pic: { src: 'griffins-roost-mage.jpg', x: 0.06, y: 0.12, w: 0.53, ar: 1.3, alt: 'The griffin straining against the chains on its legs' } },
      { text: ['A galley is coming for the griffin, and it sails on the high tide. The tide is already rising.', 'You stand alone on the shingle below the keep’s broken walls.'],
        pic: { src: 'griffins-roost.jpg', x: 0.655, y: 0.44, w: 0.3, ar: 1.9, alt: 'A galley with striped sails on dark water' } },
    ],
    heroes: [
      ['Halvard', 'Fighter', 'Bright plate, a shield, and a reputation for finishing the job.'],
      ['Wren', 'Rogue', 'A cutpurse who went straight, mostly. Royal coin is clean coin.'],
      ['Isolde', 'Fire mage', 'She knows Cyrus by name and reputation, and doesn’t think much of either.'],
    ],
    heroPic: { src: 'griffins-roost-sea-stair.jpg', x: 0.24, y: 0.36, w: 0.36, ar: 1, alt: 'A knight in an orange cape climbing a stair cut into the cliff, waves breaking behind' },
    room: ['The shingle', 'You’re on the shingle below the cliff, wet and black under the stars. The galley’s empty mooring posts stand in the shallows, waiting. A wide cave opens in the cliff’s foot, and somewhere inside it a stair climbs to the keep.', 'In the weed along the tideline, something long and iron glints.'],
  },
  'cold-sleep': {
    name: 'Cold Sleep', tall: true, other: 'griffins-roost',
    call: 'You wake on a ship of two thousand sleepers, years too early. Something is loose in the walls.',
    door: { ...BAY, alt: BAY_ALT },
    hero: { src: BAY.src, alt: BAY_ALT },
    passages: [
      { text: ['Your pod opens in a breath of frost. You wake in the cryo bay of the colony ship Long Hope, years too early.', 'Days ago the ship’s computer woke the captain to set things right, and she has stopped answering. Now the power is failing, and the computer could thaw one more pod. It chose yours.'] },
      { text: ['The Long Hope is drifting off course. Unless someone turns her, she will sail past her new world into the dark, and two thousand sleepers with her.'],
        pic: { src: 'cold-sleep.jpg', x: 0, y: 0.32, w: 0.44, ar: 1.3, alt: 'The bow of the colony ship crossing a yellow star' } },
      { text: ['Cables hang chewed through, and everything wired to them has gone haywire: the robots, the reactor, the steering.', 'In the walls, something is tearing at the cables.'],
        pic: { src: BAY.src, x: 0.3, y: 0.08, w: 0.7, r: BAY.r, ar: 1.3, alt: 'Torn cables and pale hands hanging from the ceiling' } },
    ],
    heroes: [
      ['Okafor', 'Marine', 'Broad enough to block a corridor, with almost no patience and a stun rifle drained flat.'],
      ['Vasquez', 'Engineer', 'Oil under every nail, a welding torch on her hip and an opinion about every pipe.'],
      ['Singh', 'Pilot', 'Small and quick, and knows every duct and shortcut aboard.'],
    ],
    lineup: true,
    room: ['The cryo bay', 'Pods stand in long rows, two thousand sleepers dreaming behind fogged glass. Yours is open and still steaming. The pod beside it, stencilled CAPTAIN, is empty, its padding long cold.', 'A cable along the wall has been gnawed through, its bare wires sparking, and more cable tears in the ducts above. A round hatch leads on.'],
  },
};
const E_G = ED['griffins-roost'];
const DoorPic = ({ id, plain }) => <S2Crop {...ED[id].door} {...(plain ? { alt: '' } : {})} ar={0.78} />;

// ---- Top bar and the front doors ----
const Top = ({ at }) => {
  const gs = useGs(); const open = useOpen(); const [menu, setMenu] = React.useState(false); const wrap = React.useRef(null);
  gsUseMenuDismiss(menu, setMenu, wrap);
  const links = [['front', 'Delve'], ['puzzles', 'Puzzles'], ['pass', 'The Pass']];
  const cur = ED[at] ? 'front' : at.startsWith('game-') ? 'puzzles' : at;
  const pick = (fn) => { setMenu(false); fn(); };
  const doors = S2_DOORS.some((d) => d.page === at); // the doors under the bar already link these two
  return (
    <header className="gs-top">
      <div className="gs-wrap gs-top-in">
        <button type="button" className="gs-brand" aria-label="After Pixels, home" onClick={() => open('front')}><GsMark /><span>After Pixels</span></button>
        <nav className="gs-nav" aria-label="Main">
          {links.filter(([p]) => !(doors && S2_DOORS.some((d) => d.page === p))).map(([p, l]) => <button key={p} type="button" className="gs-navlink" aria-current={cur === p ? 'page' : undefined} onClick={() => open(p)}>{l}</button>)}
          <button type="button" className="gs-navlink" onClick={gs.goHow}>How it works</button>
        </nav>
        <div className="gs-top-end mcp-menu-wrap">
          <div className="gs-wide-only"><DS.Button variant="secondary" onClick={() => gs.go('signin')}>Sign in</DS.Button><DS.Button onClick={() => open('start-delve')}>Start free</DS.Button></div>
          <div className="gs-narrow-only gs-menu-anchor" ref={wrap}>
            <DS.Button variant="secondary" aria-expanded={menu} aria-haspopup="menu" onClick={() => setMenu((m) => !m)}>Menu</DS.Button>
            {menu && <div className="gs-pop" role="menu" aria-label="Menu">
              {links.map(([p, l]) => <button key={p} type="button" role="menuitem" className="gs-menu-item" aria-current={cur === p ? 'page' : undefined} onClick={() => pick(() => open(p))}>{l}</button>)}
              <button type="button" role="menuitem" className="gs-menu-item" onClick={() => pick(gs.goHow)}>How it works</button>
              <div className="gs-menu-div" role="separator" />
              <div className="gs-pop-cta">
                <DS.Button variant="secondary" block role="menuitem" onClick={() => pick(() => gs.go('signin'))}>Sign in</DS.Button>
                <DS.Button block role="menuitem" onClick={() => pick(() => open('start-delve'))}>Start free</DS.Button>
              </div>
            </div>}
          </div>
        </div>
      </div>
    </header>
  );
};
// On the two front doors only: they take the place of Home and Discover, the pages an announced game may show on.
const Doors = ({ at }) => {
  const open = useOpen();
  return (
    <nav className="s2-doors" aria-label="Games">
      <div className="gs-wrap s2-doors-in">
        {S2_DOORS.map((d) => {
          const body = <><span className="s2-doors-art"><GsArt art={GS_GAMES[d.id].art} shape="square" /></span><span className="s2-doors-t"><b>{d.name}</b><span>{d.when}</span></span></>;
          return d.soon ? <div key={d.id} className="s2-doors-one is-soon">{body}</div>
            : <button key={d.id} type="button" className="s2-doors-one mcp-art-host" aria-current={at === d.page ? 'page' : undefined} onClick={() => open(d.page)}>{body}</button>;
        })}
      </div>
    </nav>
  );
};

// ---- Delve, the front page ----
const S2Hero = () => {
  const open = useOpen();
  return (
    <section className="s2-hero">
      <div className="gs-wrap s2-hero-in">
        <div className="s2-hero-door"><Doorway big><S2Crop src="griffins-roost-sea-stair.jpg" x={0.27} y={0} w={0.58} ar={1.04} alt="A knight climbs a stair cut into a sea cliff, towards a ruined keep and a huge yellow sun" /></Doorway></div>
        <div className="s2-hero-copy">
          <h1 className="s2-h1">A new world every week, and you’re the hero</h1>
          <p className="s2-lead">Delve is an adventure you play by talking to ChatGPT, Claude, Muse or any other AI app. Say what you do, in your own words. The dice decide if it works.</p>
          <div className="s2-acts"><DS.Button onClick={() => open('start-delve')}>Play your first run free</DS.Button></div>
          <p className="s2-note">Free with an account. A run is one whole adventure, <span className="s2-nb">{DS.TIME_CHIPS.small}</span>.</p>
        </div>
      </div>
    </section>
  );
};
const S2World = ({ id }) => {
  const open = useOpen(); const e = ED[id];
  return (
    <article className={'s2-world is-' + id}>
      <button type="button" className="s2-world-go" onClick={() => open(id)} aria-label={'Step into ' + e.name}><Doorway><DoorPic id={id} plain /></Doorway></button>
      <div className="s2-world-t">
        <h3 className="s2-h3">{e.name}</h3>
        <p>{e.call}</p>
        <p className="s2-access">{e.free ? 'Free with an account' : 'Comes with the Pass, our subscription'}</p>
        <DS.Button variant="secondary" onClick={() => open(id)}>Step inside</DS.Button>
      </div>
    </article>
  );
};
// Kinds of world, after the deployed Delve page's own list, kept broad so that none names or gives away an edition.
const KINDS = ['a keep by the sea', 'a ship in deep space', 'a city of neon', 'a Greek myth'];
const Kinds = () => {
  const [ref, phase] = useLife(0.6); const i = useCount(phase, KINDS.length, 900);
  return <ul ref={ref} className="s2-kinds">{KINDS.map((k, n) => <li key={k} className={n < i ? '' : 'is-off'}>{k}</li>)}</ul>;
};
const S2Worlds = () => {
  const open = useOpen();
  return (
    <section className="s2-worlds" aria-labelledby="s2-worlds-h">
      <div className="gs-wrap s2-head"><h2 className="s2-h2" id="s2-worlds-h">Step through a door</h2>
        <p className="s2-lead">Each run is a story of its own, with three heroes to choose from.</p></div>
      <div className="s2-worlds-row">
        <S2World id="griffins-roost" />
        <S2World id="cold-sleep" />
        <article className="s2-world is-next">
          <div className="s2-world-go"><Doorway><Dark><Kinds /></Dark></Doorway></div>
          <div className="s2-world-t"><h3 className="s2-h3">The next one</h3>
            <p>You find out where you are when you arrive, and who needs you.</p>
            <p className="s2-access">Comes with the Pass</p>
            <DS.Button variant="secondary" onClick={() => open('pass')}>See the Pass</DS.Button></div>
        </article>
      </div>
    </section>
  );
};

// Picks up as a hero is chosen, so the first thing a visitor sees is a player saying something and the game answering it.
const S2_RUN = [
  gscU('Wren, the rogue'),
  gscAi('Delve', ['You’re Wren, a cutpurse who went straight, mostly.', 'The shingle lies wet and black under the stars. In the weed along the tideline, something long and iron glints. What do you do?']),
  gscU('I wade in and pull it out, one eye on the cliff'),
  gscAi('Delve', ['Wedged in the wrack, half buried, is a boat-hook from the galley’s last visit. You work it loose.', 'The cave is ahead of you, and the tide is still rising. What now?']),
];
// The demo's clock is ours: it opens with the first exchange already said, so the picture is never empty, and its one control sits under
// the picture, off the words. The page keeps the wheel and the finger, because the picture itself does not scroll.
const LiveChat = ({ turns, label }) => {
  const [ref, phase] = useLife(0.45); const from = React.useMemo(() => DS.ChatPlayback.duration(turns.slice(0, 2)), []); const total = React.useMemo(() => DS.ChatPlayback.duration(turns), []);
  const [t, setT] = React.useState(from); const [on, setOn] = React.useState(false); const [still] = React.useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  React.useEffect(() => { if (phase === 'play') setOn(true); }, [phase]);
  React.useEffect(() => {
    if (!on) return undefined;
    let raf; let last = null;
    const step = (now) => { const dt = last === null ? 0 : Math.min(250, now - last); last = now; setT((x) => Math.min(x + dt, total)); raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }, [on]);
  const done = t >= total; React.useEffect(() => { if (done) setOn(false); }, [done]);
  const p = { turns, mark: GS_CHAT_MARK, toolBy: GS_CHAT_BY, label };
  if (still) return <div className="s2-live is-still"><DS.ChatPicture start="top" height="auto" {...p} /></div>;
  return <div ref={ref} className="s2-live"><div className="s2-live-pic"><DS.ChatPlayback time={t} fill {...p} /></div>
    <button type="button" className="gs-inlink s2-live-ctl" onClick={() => { if (done) setT(from); setOn(!on); }}><DS.Icon name={on ? 'pause' : 'play'} size={16} />{on ? 'Pause' : done ? 'Play again' : 'Play'}</button></div>;
};
// Wren's sheet as the run's own page shows it after the chat's last move: a rogue's 22 hit points and three pack places (words.md), and
// Griffin's Roost's own gear. The page is read when it is opened, so nothing here moves by itself. An Escape page would bring its own card.
const S2_WREN = { name: 'Wren', cls: 'Rogue', hp: 22, hpMax: 22, threat: 0, threatMax: 18, carry: 3, stats: [], skills: [], abilities: [], adv: {}, gear: [
  { name: 'Healing draught', kind: 'once', state: 'held', label: 'Held', does: 'Heals 10' }, { name: 'Roll of lockpicks', kind: 'key', state: 'held', label: 'Held', does: '' }, { name: 'Boat-hook', kind: 'once', state: 'held', label: 'Held', does: 'Deals 4 damage' }] };
const S2Sheet = () => {
  const pack = DS.DelveSession.groups(S2_WREN).find((g) => g.key === 'pack').rows;
  return (
    <div className="s2-sheet"><p className="s2-sheet-n"><b>{S2_WREN.name}</b> {S2_WREN.cls}</p>
      <div className="s2-sheet-m">{[['Hit points', S2_WREN.hp, S2_WREN.hpMax], ['Threat', S2_WREN.threat, S2_WREN.threatMax]].map(([l, n, of]) => <div key={l}><span>{l}</span><small>{n}/{of}</small><DS.ProgressBar label={l} value={n} max={of} showValue={false} /></div>)}</div>
      <ul aria-label="Pack">{pack.map((g) => <li key={g.key}>{g.fig}<b>{g.name}</b><span>{g.text || g.tag}</span></li>)}</ul></div>
  );
};
const Run = () => (
  <section className="s2-run" aria-labelledby="s2-run-h">
    <div className="gs-wrap s2-run-in">
      <div className="s2-head"><h2 className="s2-h2" id="s2-run-h">Nothing happens until you say so</h2><p className="s2-lead">Say it any way you like. There’s no list of commands to learn.</p></div>
      <div className="s2-run-chat"><LiveChat turns={S2_RUN} label="The first minutes of Griffin’s Roost, played in a chat" /></div>
      <div className="s2-look"><S2Sheet /><p>Every run has a page of its own on this site. It keeps your place and your hero’s sheet, so you can look up what you’re carrying.</p></div>
      <div className="s2-run-notes">
        <p>The game rolls the dice, and your AI doesn’t know what’s coming either. You win, you fall, or the danger gets there first. Until then, you can still win.</p>
        <p className="s2-aside">Everyone gets the same world. Ask a friend who they went in as, and whether they made it out.</p>
      </div>
    </div>
  </section>
);

// Each cover plays its own small story once, one after the other, as a row of games waking up.
const Mosaic = ({ ids = S2_PUZZLES, all }) => {
  const open = useOpen(); const [ref, phase] = useLife(0.4); const i = useCount(phase, ids.length + 1, 420);
  return (
    <ul className="s2-mosaic" ref={ref}>
      {ids.map((k, n) => (
        <li key={k} className={phase === 'play' && (n === i - 1 || n === i - 2) ? 'is-awake' : ''}><button type="button" className="s2-tile mcp-art-host" onClick={() => open('game-' + k)}>
          <GsArt art={GS_GAMES[k].art} shape="square" /><span className="s2-tile-t"><b>{GS_GAMES[k].name}</b><span>{isFree(k) ? 'Free' : 'Pass'}</span><span className="s2-tile-say">{S2_SAY[k]}</span></span></button></li>))}
      {all && <li><button type="button" className="s2-tile is-all" onClick={() => open('puzzles')}><b>All the daily puzzles</b></button></li>}
    </ul>
  );
};
const PuzzleBand = () => {
  const open = useOpen();
  return (
    <section className="s2-pz" aria-labelledby="s2-pz-h">
      <div className="gs-wrap s2-pz-in">
        <div className="s2-pz-copy"><h2 className="s2-h2" id="s2-pz-h">Puzzles for the days between runs</h2>
          <p className="s2-lead">After Pixels has new ones every day. Say a guess or name a killer, and the game tells you if you’re right.</p>
          <div className="s2-acts"><DS.Button variant="secondary" onClick={() => open('puzzles')}>See the daily puzzles</DS.Button></div>
          <div className="s2-pz-chat"><DS.ChatPicture start="top" height="auto" composer={false} mark={GS_CHAT_MARK} toolBy={GS_CHAT_BY} turns={GS_CHATS.word[1].turns.slice(0, 2)} label="A guess in Guess, and the game’s answer" /></div></div>
        <Mosaic />
      </div>
    </section>
  );
};

// ---- A sample record, said to be one, filling up day by day. Names and lines are the deployed games' own achievements; results stop
// at the word, so no ending is told. A missed day breaks the streak. A lost game does not (prd.md, streaks), but the sample leaves losses out, because a cross inside a
// running streak reads as a mistake. ----
const S2_MARKS = ['won', 'won', 'not-played', 'won', 'won', 'won', 'won', 'won', 'won', 'won', 'won', 'won'];
const DAY = (i) => '2026-12-' + String(13 + i);
const streakAt = (n) => { let c = 0; for (let i = n - 1; i >= 0 && S2_MARKS[i] !== 'not-played'; i -= 1) c += 1; return c; };
const KEPT = [
  { gid: 'delve', title: 'Griffin’s Roost', result: 'Triumphed', tone: 'ok', day: 6 },
  { gid: 'word', title: 'No. 34', result: 'Solved in 3 of 6', tone: 'ok', day: 7 },
  { gid: 'mystery', title: 'No. 64', result: 'Solved', tone: 'ok', day: 9 },
  { gid: 'delve', title: 'Cold Sleep', result: 'In progress', day: 11 },
];
const S2Record = () => {
  const [ref, phase] = useLife(0.2); const n = useCount(phase, S2_MARKS.length, 450, 5);
  const got = (d) => (n >= d ? { earnedAt: DAY(d) } : {});
  return (
    <section className="s2-rec" aria-labelledby="s2-rec-h">
      <div className="gs-wrap s2-stack">
        <div className="s2-head"><h2 className="s2-h2" id="s2-rec-h">Leave halfway, and it waits for you</h2>
          <p className="s2-lead">After Pixels keeps your sessions, streaks and achievements, and it costs nothing.</p></div>
        <p className="gs-label s2-sample">A SAMPLE PLAYER’S RECORD</p>
        <div className={'s2-rec-grid is-' + phase} ref={ref}>
          <div><div className="s2-rec-streak"><h3 className="mcp-t-card">Streak in Guess</h3><DS.StreakCard headingId="s2-streak" streak={{ play: streakAt(n), unit: 'day', recent: S2_MARKS.map((m, i) => ({ day: DAY(i), mark: i < n ? m : 'not-played', now: i === S2_MARKS.length - 1 })) }} /></div>
          <DS.Card className="s2-rec-card s2-rec-list"><h3 className="mcp-t-card">Sessions</h3>
            <ul className="s2-kept">{KEPT.map((k) => (
              <li key={k.gid + k.title} className={n >= k.day ? '' : 'is-off'}><span className="s2-kept-art"><GsArt art={GS_GAMES[k.gid].art} shape="square" /></span>
                <span className="s2-kept-t"><b>{GS_GAMES[k.gid].name} <span className="gs-muted">{k.title}</span></b><span className={k.tone ? 'is-ok' : ''}>{k.tone && <DS.Icon name="check" size={16} />}{k.result}</span></span></li>))}</ul></DS.Card></div>
          <div><DS.Card className="s2-rec-card s2-rec-ach"><h3 className="mcp-t-card">Achievements</h3>
            <div className="s2-ach">
              <DS.Achievement index={0} name="Out Alive" line="Win a Delve run for the first time." {...got(6)} />
              <DS.Achievement index={8} name="Natural Twenty" line="Roll a natural 20." {...got(6)} />
              <DS.Achievement index={7} name="Three and Done" line="Win Guess in three guesses or fewer." {...got(7)} />
              <DS.Achievement index={2} name="Regular" line="Finish a run four weeks in a row." progress={n >= 6 ? 1 : 0} target={4} />
            </div></DS.Card>
          <DS.Card className="s2-rec-card s2-rec-guess"><h3 className="mcp-t-card">Guess No. 34, move by move</h3>
            <div className="dv2 gs-sc wd-card s2-board"><DS.GuessBoard s={GS_SESSIONS['word-today']} guessesOnly /></div></DS.Card></div>
        </div>
      </div>
    </section>
  );
};

// ---- Connecting, shown for the app picked. VIDEO SLOT: the .s2-film-frame is where a connection film goes (one for Claude, one for any
// app), the steps beside it staying as its chapters. Until then the frame draws each step itself, never copying an app's own screen.
// The routes are the deployed site's (frontend/connect host-apps.ts): Claude lists After Pixels; ChatGPT and Grok take its address; Muse
// takes a message. Canon's connect card draws ChatGPT and Muse as listed, so only Claude's steps link to it. ----
const S2_ADDRESS = GS.link; const ADD_MSG = 'Add ' + GS.link + ' as an MCP server.';
const FORM = (name, look) => ({ t: 'Add it', l: <>In {name}’s settings, look for <b>{look}</b>. Paste this address and name it After Pixels. If you don’t see it, your plan or country may not have it yet.</>, copy: S2_ADDRESS, pic: 'form' });
const SIGN = { t: 'Sign in', l: 'Use your free After Pixels account.', pic: 'sign' };
const ROUTES = {
  chatgpt: ['ChatGPT', 'You paste one address.', [FORM('ChatGPT', 'Add custom MCP server'), SIGN]],
  claude: ['Claude', 'After Pixels is in Claude’s Plugins, so there’s nothing to paste.', [{ t: 'Add it', l: <>Open <b>Plugins</b>, find After Pixels and choose <b>Add</b>.</>, pic: 'list' }, SIGN]],
  muse: ['Muse', 'You send one message.', [{ t: 'Add it', l: 'Send this in a chat with Muse.', copy: ADD_MSG, pic: 'msg' }, { ...SIGN, l: 'When Muse shows the sign-in, use your free After Pixels account.' }]],
  grok: ['Grok', 'You paste one address.', [FORM('Grok', 'New Connector, then Custom'), SIGN]],
  other: ['Another', 'If it takes connectors, plugins or MCP servers, you can play in it.', [{ ...FORM('your app', ''), l: 'Find where your app adds a connector, plugin or MCP server. Paste this address.' }, SIGN]],
};
const copyText = (t) => { try { return navigator.clipboard.writeText(t).then(() => true, () => false); } catch (e) { return false; } };
const Field = ({ l, v }) => <span className="s2-field"><small>{l}</small><span>{v}</span></span>;
const FilmPic = ({ pic, app, say }) => {
  if (pic === 'msg' || pic === 'play') return <div className="s2-film-chat"><DS.ChatPicture start="top" fill mark={GS_CHAT_MARK} toolBy={GS_CHAT_BY} label={pic === 'msg' ? 'The message that adds After Pixels, sent in a chat' : 'A game starting in a chat'}
    turns={pic === 'msg' ? [gscU(ADD_MSG)] : [gscU(say), gscAi(say.split(' ')[1], 'You’re in. Let’s begin.')]} /></div>;
  if (pic === 'list') return <div className="s2-win" role="img" aria-label="A Plugins page with After Pixels and an Add button"><span className="s2-win-h">Plugins</span><span className="s2-win-row"><img src={GS_CHAT_MARK} alt="" width="36" height="36" /><b>After Pixels</b><span className="s2-win-btn">Add</span></span></div>;
  if (pic === 'form') return <div className="s2-win" role="img" aria-label="A form with the name After Pixels and its address filled in"><span className="s2-win-h">New connection</span><Field l="Name" v="After Pixels" /><Field l="Address" v={S2_ADDRESS} /><span className="s2-win-btn">Connect</span></div>;
  return <div className="s2-win" role="img" aria-label="An After Pixels sign-in form"><span className="s2-win-h"><img src={GS_CHAT_MARK} alt="" width="28" height="28" />Sign in to After Pixels</span><Field l="Email" v={GS.email} /><span className="s2-win-btn">Sign in</span><small>Then you’re back in {app}.</small></div>;
};
const S2Film = ({ say = 'Play Delve on After Pixels', last = true }) => {
  const gs = useGs(); const [app, setApp] = React.useState('claude'); const [ref, phase] = useLife(0.4); const [i, setI] = React.useState(0); const [held, setHeld] = React.useState(false);
  const [name, gist, route] = ROUTES[app]; const steps = last ? [...route, { t: 'Ask for a game', l: <>Type <b>{say}</b> in any chat.</>, pic: 'play' }] : route;
  // Runs through the steps once, then rests on the last; pressing anything holds it where it is.
  React.useEffect(() => { if (phase !== 'play' || held || i >= steps.length - 1) return undefined; const t = setTimeout(() => setI(i + 1), 3400); return () => clearTimeout(t); }, [phase, held, i]);
  return (
    <div className="s2-film" ref={ref}>
      <div className="s2-film-pick"><div className="s2-apps" role="group" aria-label="Your AI app">{Object.keys(ROUTES).map((id) => <button key={id} type="button" aria-pressed={app === id} onClick={() => { setApp(id); setHeld(true); setI(0); }}><GsAiLogo ai={id} size={24} />{ROUTES[id][0]}</button>)}</div><p>{gist}</p></div>
      <div className="s2-film-frame" data-video-slot="connect" key={app + i}><FilmPic pic={steps[i].pic} app={app === 'other' ? 'your AI app' : name} say={say} /></div>
      <div className="s2-film-side"><ol className="s2-film-steps">{steps.map((x, k) => <li key={x.t} className={i === k ? 'is-now' : ''}><button type="button" aria-pressed={i === k} onClick={() => { setHeld(true); setI(k); }}><b>{x.t}</b><span>{x.l}</span></button>{x.copy && <DS.SpeechBubble copy wrap onCopy={copyText}>{x.copy}</DS.SpeechBubble>}</li>)}</ol>
        {app === 'claude' && <DS.TextLink onClick={() => gs.go('connect', { app })}>Open Claude’s setup</DS.TextLink>}</div>
    </div>
  );
};
const S2Setup = () => (
  <section className="s2-setup" aria-labelledby="s2-setup-h"><div className="gs-wrap s2-stack">
    <div className="s2-head"><h2 className="s2-h2" id="s2-setup-h">Set up once, then just ask</h2><p className="s2-lead">You play inside the AI app you already use.</p></div>
    <S2Film />
  </div></section>
);

const S2FreeBand = () => {
  const gs = useGs(); const open = useOpen(); const plans = gsPlans(gs.review.cur);
  return (
    <section className="s2-free" aria-labelledby="s2-free-h">
      <div className="gs-wrap s2-free-in">
        <div className="s2-free-one"><h2 className="s2-h2" id="s2-free-h">Start free</h2>
          <p className="s2-lead">A free account gets you the first Delve run, Griffin’s Roost, and Guess and Accuse every day.</p>
          <div className="s2-acts"><DS.Button onClick={() => open('start-delve')}>Play your first run free</DS.Button></div></div>
        <div className="s2-free-one"><h2 className="s2-h2">Then open the rest</h2>
          <p className="s2-lead">The Pass brings every other world and puzzle, for {plans.yearly.price} or {plans.monthly.price}.</p>
          <div className="s2-acts"><DS.Button variant="secondary" onClick={() => open('pass')}>See the Pass</DS.Button></div></div>
      </div>
    </section>
  );
};

// Every game, one line each; the only place that lists them all.
const GameList = () => {
  const open = useOpen();
  const row = (k) => { const g = GS_GAMES[k]; const say = g.soon ? 'Coming soon' : g.first ? 'First run free' : g.free ? 'Free' : 'Pass';
    const body = <><span className="s2-list-art"><GsArt art={g.art} shape="square" /></span><b>{g.name}</b><span className="s2-list-say">{say}</span></>;
    return <li key={k}>{g.soon ? <div className="s2-list-row is-soon">{body}</div> : <button type="button" className="s2-list-row mcp-art-host" onClick={() => open(k === LEAD ? 'front' : 'game-' + k)}>{body}</button>}</li>; };
  return (
    <section className="s2-list" aria-labelledby="s2-list-h"><div className="gs-wrap s2-stack">
      <h2 className="s2-h2" id="s2-list-h">Every game</h2>
      <ul>{['delve', ...S2_PUZZLES, 'escape'].map(row)}</ul></div></section>
  );
};

const S2Front = () => <><Doors at="front" /><S2Hero /><Run /><S2Worlds /><PuzzleBand /><S2Record /><S2Setup /><S2FreeBand /><GameList /></>;

// A band that is itself the way to another door.
const S2Next = ({ to, tone, label, name, line }) => {
  const open = useOpen();
  return (
    <button type="button" className={'s2-next is-' + tone} onClick={() => open(to)}>
      <span className="gs-wrap s2-next-in"><span className="s2-next-pic"><Doorway><DoorPic id={tone} plain /></Doorway></span>
        <span className="s2-next-t"><span className="gs-label">{label}</span><span className="s2-h2">{name}</span><span>{line}</span></span></span>
    </button>
  );
};
const ToDelve = () => <S2Next to="front" tone="griffins-roost" label="FOR A LONGER GAME" name="Delve" line="A whole adventure, and a new world every week." />;

// ---- An edition: inside the doorway ----
const Edition = ({ id }) => {
  const open = useOpen(); const e = ED[id]; const o = ED[e.other];
  const act = e.free ? <DS.Button onClick={() => open('start-delve')}>Play this run free</DS.Button> : <DS.Button onClick={() => open('pass')}>See the Pass</DS.Button>;
  const [first, ...rest] = e.passages;
  return (
    <div className={'s2-ed is-' + id}>
      <section className={'s2-poster' + (e.tall ? ' is-tall' : '')}>
        <div className="s2-poster-pic"><img src={IMG + e.hero.src} alt={e.hero.alt} /></div>
        <div className="gs-wrap s2-poster-t">
          <h1 className="s2-title">{e.name}</h1>
          <div className="s2-poster-acts">{act}<span>{e.free ? 'Free with an account' : 'Comes with the Pass, our subscription'}</span><button type="button" className="gs-inlink" onClick={() => open('front')}>Back to Delve</button></div>
          <div className="s2-tell">{first.text.map((t) => <p key={t}>{t}</p>)}</div>
        </div>
      </section>
      <div className="gs-wrap s2-book">
        {rest.map((p, i) => <section key={i} className={'s2-leaf' + (i % 2 ? ' is-flip' : '')}><S2Crop {...p.pic} /><div className="s2-tell">{p.text.map((t) => <p key={t}>{t}</p>)}</div></section>)}
      </div>
      <section className={'s2-cast' + (e.lineup ? ' is-lineup' : '')} aria-labelledby="s2-cast-h">
        <div className="gs-wrap s2-stack">
          <h2 className="s2-h2" id="s2-cast-h">Who will you be?</h2>
          <div className="s2-cast-in">
            {e.lineup ? <S2Crop src="cold-sleep-heroes.jpg" x={0.05} y={0.02} w={0.82} ar={1.5} alt="A marine, an engineer and a pilot, seen from behind" /> : <S2Crop {...e.heroPic} />}
            <ul>{e.heroes.map(([n, c, t]) => <li key={n}><h3 className="s2-h3">{n}</h3><p className="gs-label">{c.toUpperCase()}</p><p>{t}</p></li>)}</ul>
          </div>
        </div>
      </section>
      <section className="s2-turn" aria-labelledby="s2-turn-h">
        <div className="gs-wrap s2-turn-in">
          <div className="s2-turn-copy"><h2 className="s2-h2" id="s2-turn-h">It’s your move</h2>
            <p className="s2-lead">This is the first room. Whatever you’d do here, that’s what you say.</p>
            <p className="s2-note">{e.free ? 'Griffin’s Roost is free with an account. You connect your AI app once, and then you’re in.' : 'Cold Sleep comes with the Pass. Griffin’s Roost is free, if you’d like to try a run first.'}</p>
            {!e.free && <DS.TextLink onClick={() => open('start-delve')}>Play Griffin’s Roost free</DS.TextLink>}</div>
          <div className="s2-turn-chat"><DS.ChatPicture start="top" height="auto" mark={GS_CHAT_MARK} toolBy={GS_CHAT_BY} action={act} label={'The first room of ' + e.name + ', in a chat'}
            turns={[gscAi('Delve', ['**' + e.room[0] + '**', ...e.room.slice(1), 'What do you do?'])]} /></div>
        </div>
      </section>
      <S2Next to={e.other} tone={e.other} label="ANOTHER WORLD" name={o.name} line={o.call} />
    </div>
  );
};

// ---- The puzzles' front door ----
const S2Puzzles = () => {
  const open = useOpen(); const [ref, phase] = useLife(0.4); const i = useCount(phase, S2_PUZZLES.length + 1, 420);
  const more = (k) => <DS.TextLink onClick={() => open('game-' + k)}>More about {GS_GAMES[k].name}</DS.TextLink>;
  return <>
    <Doors at="puzzles" />
    <section className="s2-day">
      <div className="gs-wrap s2-day-in"><div><h1 className="s2-h1">New puzzles every day</h1>
        <p className="s2-lead">Say a guess or name a killer in {S2_APPS}, and the game tells you if you’re right. Everyone gets the same ones, so you can compare how you did.</p></div>
        <div className="s2-day-art" aria-hidden="true" ref={ref}>{S2_PUZZLES.map((k, n) => <span key={k} className={phase === 'play' && (n === i - 1 || n === i - 2) ? 'is-awake' : ''}><GsArt art={GS_GAMES[k].art} shape="square" /></span>)}</div></div>
    </section>
    <section className="s2-guess"><div className="gs-wrap s2-duo">
      <div className="s2-duo-t"><h2 className="s2-h2">Guess</h2><p className="s2-lead">One hidden word, six guesses. Send a friend your squares and they’ll see how close you ran it, but not one letter.</p>
        <p className="s2-access">Free every day, with an account</p>
        <div className="s2-acts"><DS.Button onClick={() => open('start-word')}>Play Guess free</DS.Button>{more('word')}</div></div>
      <div className="s2-duo-chat"><LiveChat turns={[...GS_CHATS.word[1].turns, ...GS_CHATS.word[2].turns]} label="Guess being played in a chat" /></div>
    </div></section>
    <section className="s2-accuse"><div className="gs-wrap s2-duo">
      <div className="s2-duo-t"><h2 className="s2-h2">Accuse</h2><p className="s2-lead">Somebody’s dead. Every clue is in front of you from the start, and you get one accusation.</p>
        <p className="s2-access">Free every day, with an account</p>
        <div className="s2-acts"><DS.Button onClick={() => open('start-mystery')}>Play Accuse free</DS.Button>{more('mystery')}</div></div>
      <figure className="s2-duo-pic"><S2Crop src="accuse-circus.jpg" x={0.02} w={0.98} ar={1.75} alt="A ringmaster lies dead under the big top while a clown, an acrobat, a strongman and a fortune teller look on" /><figcaption className="s2-note">A sample case: the ringmaster is dead, and four of the circus were there.</figcaption></figure>
    </div></section>
    <section className="s2-more" aria-labelledby="s2-more-h"><div className="gs-wrap s2-stack">
      <div className="s2-head"><h2 className="s2-h2" id="s2-more-h">The Pass adds these, every day</h2><p className="s2-lead">The Pass is our subscription. It also lets you go back and play any day you missed.</p></div>
      <ul className="s2-four">{S2_PUZZLES.filter((k) => !isFree(k)).map((k) => <li key={k}><button type="button" className="mcp-art-host" onClick={() => open('game-' + k)}><GsArt art={GS_GAMES[k].art} shape="square" /><b>{GS_GAMES[k].name}</b><span>{S2_SAY[k]}</span></button></li>)}</ul>
      <div className="s2-acts"><DS.Button variant="secondary" onClick={() => open('pass')}>See the Pass</DS.Button></div>
    </div></section>
    <ToDelve />
  </>;
};
// One puzzle: its own words and chats are the deployed product page's (GS_PAGES, GS_CHATS).
const Game = ({ id }) => {
  const open = useOpen(); const g = GS_GAMES[id]; const p = GS_PAGES[id].pitch; const free = isFree(id);
  return <>
    <section className={'s2-gm is-' + id}><div className="gs-wrap s2-gm-in">
      <div className="s2-gm-art"><GsArt art={g.art} shape="square" /></div>
      <div className="s2-gm-t"><button type="button" className="gs-inlink s2-back" onClick={() => open('puzzles')}>All daily puzzles</button>
        <h1 className="s2-title">{g.name}</h1><p className="s2-lead">{p.h}</p>
        <p className="s2-access">{free ? 'Free every day, with an account' : 'New every day with the Pass'}</p>
        <div className="s2-acts">{free ? <DS.Button onClick={() => open('start-' + id)}>Play {g.name} free</DS.Button> : <><DS.Button onClick={() => open('pass')}>See the Pass</DS.Button><DS.TextLink onClick={() => open('start-word')}>Play Guess free first</DS.TextLink></>}</div></div>
    </div></section>
    <section className="s2-gm-body"><div className="gs-wrap s2-stack"><div className="s2-gm-ps">{p.ps.map((t) => <p key={t}>{t}</p>)}</div><GsChatRow id={id} /></div></section>
    <section className="s2-pz"><div className="gs-wrap s2-stack"><h2 className="s2-h2">Today’s other puzzles</h2><div className="s2-others"><Mosaic all ids={S2_PUZZLES.filter((k) => k !== id)} /></div></div></section>
    <ToDelve />
  </>;
};

// ---- The Pass ----
const S2_ASKS = [
  ['Can I stop?', 'Yes, any time. You keep the Pass to the end of the time you paid for.'],
  ['What if it isn’t for me?', 'Ask within 30 days of paying and you get a full refund.'],
  ['Can I use it in more than one app?', 'Yes. It’s on your account, so it goes with you to any app you connect.'],
  ['Where do I pay?', 'Only on this site. Your AI will never ask you to pay.'],
];
const Two = ({ free, pass }) => <dl className="s2-two"><div><dt>Free</dt><dd>{free}</dd></div><div><dt>With the Pass</dt><dd>{pass}</dd></div></dl>;
const PassPage = () => {
  const gs = useGs(); const open = useOpen(); const plans = gsPlans(gs.review.cur);
  return <>
    <section className="s2-passtop"><div className="gs-wrap s2-passtop-in">
      <div className="s2-passtop-t"><p className="gs-label">THE PASS</p><h1 className="s2-h1">Every world, every puzzle</h1>
        <p className="s2-lead">A new Delve world each week, all the puzzles each day, and everything we’ve released so far.</p>
        <p className="s2-price">{plans.yearly.price}<span> or {plans.monthly.price}</span></p>
        <div className="s2-acts"><DS.Button onClick={() => gs.go('subscribe')}>Choose a plan</DS.Button></div>
        <p className="s2-note">{GS.tax}. Full refund within 30 days. You’ll make an account on the way, if you don’t have one.</p></div>
      <div className="s2-passtop-doors" aria-hidden="true"><Doorway><DoorPic id="cold-sleep" plain /></Doorway><Doorway><Dark><Kinds /></Dark></Doorway></div>
    </div></section>
    <section className="s2-opens"><div className="gs-wrap s2-stack">
      <h2 className="s2-h2">What’s free, and what the Pass opens</h2>
      <div className="s2-open is-griffins-roost"><h3 className="s2-h3">Delve, every week</h3><Two free="The first run, Griffin’s Roost." pass="Every other run: Cold Sleep now, and each new world the week it opens." /></div>
      <div className="s2-open is-pz"><h3 className="s2-h3">Puzzles, every day</h3><Two free="Today’s Guess and Accuse." pass="Where, Chain, Salvage and Common too, and any past day of any of them." /></div>
      <div className="s2-open is-new"><h3 className="s2-h3">New games</h3><Two free="Some have a free part." pass="All of every new game, at no extra cost." /></div>
      <div className="s2-open is-rec"><h3 className="s2-h3">Your record</h3><p>Your sessions, achievements and streaks cost nothing. If you ever stop the Pass, you keep your sessions and the achievements you’ve earned. Streaks in Pass games pause until you come back.</p></div>
    </div></section>
    <section className="s2-asks" aria-labelledby="s2-asks-h"><div className="gs-wrap s2-stack"><h2 className="s2-h2" id="s2-asks-h">Before you choose</h2>
      <dl>{S2_ASKS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
      <div className="s2-acts"><DS.Button onClick={() => gs.go('subscribe')}>Choose a plan</DS.Button><DS.TextLink onClick={() => open('start-delve')}>Play a run free first</DS.TextLink></div></div></section>
  </>;
};

// ---- Start: the game stays in view while the account is made and the app connected ----
const START = {
  delve: { title: 'Griffin’s Roost', say: 'You’re about to play', back: 'griffins-roost' },
  word: { title: 'Guess', say: 'You’re about to play today’s', back: 'game-word' },
  mystery: { title: 'Accuse', say: 'You’re about to play today’s', back: 'game-mystery' },
};
const S2Start = ({ id }) => {
  const gs = useGs(); const open = useOpen(); const s = START[id];
  const phrase = 'Play ' + GS_GAMES[id].name + ' on After Pixels';
  return (
    <section className={'s2-start is-' + id}><div className="gs-wrap s2-start-in">
      <div className="s2-start-pic">{id === 'delve' ? <Doorway><DoorPic id="griffins-roost" plain /></Doorway> : <GsArt art={GS_GAMES[id].art} shape="square" />}</div>
      <div className="s2-start-t">
        <button type="button" className="gs-inlink s2-back" onClick={() => open(s.back)}>Back to {s.title}</button>
        <h1 className="s2-start-h"><span>{s.say}</span> {s.title}</h1>
        <p className="s2-lead">It’s free. You need an account and an AI app, and you set them up once for every game.</p>
        <ol className="s2-steps">
          <li><h2 className="mcp-t-card">Make your free account</h2><p>It keeps your runs, streaks and achievements.</p>
            <div className="s2-acts"><DS.Button onClick={() => gs.go('signup')}>Create a free account</DS.Button><DS.TextLink onClick={() => gs.go('signin')}>Sign in</DS.TextLink></div></li>
          <li><h2 className="mcp-t-card">Connect the app you’ll play in</h2>
            <S2Film last={false} /></li>
          <li><h2 className="mcp-t-card">Start the game</h2><p>In any chat, type <DS.SpeechBubble copy wrap onCopy={copyText}>{phrase}</DS.SpeechBubble></p></li>
        </ol>
      </div>
    </div></section>
  );
};

const VIEWS = {
  front: () => <S2Front />, puzzles: () => <S2Puzzles />, pass: () => <PassPage />,
  ...Object.fromEntries(Object.keys(ED).map((id) => [id, () => <Edition id={id} />])),
  ...Object.fromEntries(S2_PUZZLES.map((id) => ['game-' + id, () => <Game id={id} />])),
  ...Object.fromEntries(Object.keys(START).map((id) => ['start-' + id, () => <S2Start id={id} />])),
};
export const SiteDelveFirst = () => {
  const [asked, open] = useSitePage('front'); const at = VIEWS[asked] ? asked : 'front'; const main = React.useRef(null); const born = React.useRef(true);
  // A page that is opened takes the focus, so the keyboard and a screen reader start at its top.
  React.useEffect(() => { if (born.current) { born.current = false; return; } if (main.current) main.current.focus({ preventScroll: true }); }, [at]);
  // Leaving for a canon page clears &at= from that page's address, so the brand there opens the front page and Back still returns here.
  React.useEffect(() => () => { const u = new URL(window.location.href); if (u.searchParams.has('at')) { u.searchParams.delete('at'); window.history.replaceState(window.history.state, '', u); } }, []);
  return <Nav.Provider value={open}><div className="s2"><Top at={at} /><main ref={main} tabIndex={-1} className="s2-main" key={at}>{VIEWS[at]()}</main></div></Nav.Provider>;
};
