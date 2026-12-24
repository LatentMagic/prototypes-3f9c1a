// ============================================================================
// PLAYGROUND (public-site), design 3: the week is the site. One page in the order a week is lived: the week's Delve (Griffin's Roost), a word on
// Tuesday, a case on Thursday, more puzzles on Saturday, then the week after in another world (Cold Sleep). The first screen is a game answering
// what someone said, and every game after it answers too. A day's label says its puzzle is that day's ("Thursday's case, with another tomorrow"),
// because every puzzle is new daily and a bare weekday reads as a timetable. A new Delve is called weekly, never "every Monday": the schedule can skip a week. What the visitor does on the way is
// kept in a strip at the foot of the window, and the strip becomes the record at the end of the week.
// Real editions are told by their opening and first room only. The invented sample run (Raven Hill) is on Delve's own page, never beside them here.
// Where the account is learned: every Play button goes to sign up (whose next step is connecting), and carries one line saying so (Way), which
// leads to the setup part (Setup) at the foot of the same page. Every page of this design has both.
// Own pages (useSitePage): 'front', 'delve', and one per puzzle. Styles: site-3-the-week.css.
// ============================================================================
import React from 'react';
import { DS, GS, GS_GAMES, gsGuessParts, useGs } from './gs-data.jsx';
import { GsArt, gsUseMenuDismiss } from './gs-parts.jsx';
import { GsMark, gsAnnounce } from './gs-site.jsx';
import { GS_CHATS, GS_CHAT_MARK, GS_CHAT_BY, GsChatRow } from './gs-chats.jsx';
import { GS_PAGES } from './gs-game.jsx';
import { GsAiLogo } from './gs-connect.jsx';
import { AchievementBadge } from '../../design-system/components/surfaces/Achievement.jsx';
import { gsPlans } from './gs-billing.jsx';
import { lbCopy } from './gs-library.jsx';
import { useSitePage } from './site-page.js';
import { chatTurn, chatShell } from '../../design-system/components/media/ChatPicture.jsx';

const ART = 'assets/site/';
const S3_PUZZLES = { guess: 'word', accuse: 'mystery', where: 'where', chain: 'chain', salvage: 'salvage', common: 'common' };
const PASS_PUZZLES = ['where', 'chain', 'salvage', 'common'];
const s3Still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const toPart = (id) => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: s3Still() ? 'auto' : 'smooth', block: 'start' }); };

// True from the moment a part has come into the window. Everything that moves on scroll waits on this, and is drawn finished without it.
const useS3Seen = (share = 0.35) => {
  const ref = React.useRef(null); const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current; if (!el || seen) return undefined;
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setSeen(true); }, { threshold: share });
    io.observe(el); return () => io.disconnect();
  }, [seen, share]);
  return [ref, seen];
};
// A few turns of a game, spoken on the page's own ground: the game's words plain, the player's in a bubble. They arrive in turn, in place.
const S3Said = ({ lines, label, className = '' }) => (
  <div className={('s3-said ' + className).trim()} role="group" aria-label={label}>{lines.map(([who, t], i) => <p key={i} className={who === 'you' ? 'is-you' : undefined} style={{ '--i': i }}>{who === 'you' && <span className="gs-vh">You say: </span>}{t}</p>)}</div>
);
// The same in a chat window, at the height of its words and with no reply box, because it is a picture and not something to type in.
const Chat = ({ turns, label }) => {
  const body = React.useRef(null);
  return chatShell({ bodyRef: body, up: false, toStart: () => {}, height: 'auto', width: 2000, label, more: '', className: 's3-chat', comp: null, body: turns.map((t, i) => chatTurn(t, i, { mark: GS_CHAT_MARK, toolBy: GS_CHAT_BY })) });
};

// What the visitor has done on the page. Held outside React so a visit to a game's page and back keeps it, as the real record would.
let held = { roost: null, word: null, tried: [], accused: null, wrong: [], sleep: null };
const Week = React.createContext(null);
const useWeek = () => React.useContext(Week);

// ---- Top bar ----
const S3Bar = ({ at, open }) => {
  const gs = useGs(); const [menu, setMenu] = React.useState(false); const wrap = React.useRef(null);
  gsUseMenuDismiss(menu, setMenu, wrap);
  const part = (id) => { if (at !== 'front') open('front'); setTimeout(() => toPart(id), at === 'front' ? 0 : 120); };
  const links = [['Delve', () => open('delve')], ['Puzzles', () => part('s3-tuesday')], ['Free and the Pass', () => part('s3-pass')], ['How it works', gs.goHow]];
  const pick = (fn) => { setMenu(false); fn(); };
  return (
    <header className="s3-bar"><div className="gs-wrap s3-bar-in">
      <button type="button" className="gs-brand" aria-label="After Pixels, home" onClick={() => { if (at === 'front') window.scrollTo({ top: 0, behavior: s3Still() ? 'auto' : 'smooth' }); else open('front'); }}><GsMark /><span>After Pixels</span></button>
      <nav className="s3-nav" aria-label="Main">{links.map(([l, fn]) => <button key={l} type="button" className="gs-navlink" aria-current={l === 'Delve' && at === 'delve' ? 'page' : undefined} onClick={fn}>{l}</button>)}</nav>
      <div className="mcp-menu-wrap s3-bar-end">
        <div className="s3-bar-wide"><DS.Button variant="secondary" onClick={() => gs.go('signin')}>Sign in</DS.Button><DS.Button onClick={gs.startFree}>Start free</DS.Button></div>
        <div className="s3-bar-narrow gs-menu-anchor" ref={wrap}>
          <DS.Button variant="secondary" aria-expanded={menu} aria-haspopup="menu" onClick={() => setMenu((m) => !m)}>Menu</DS.Button>
          {menu && <div className="gs-pop" role="menu" aria-label="Menu">
            {links.map(([l, fn]) => <button key={l} type="button" role="menuitem" className="gs-menu-item" onClick={() => pick(fn)}>{l}</button>)}
            <div className="gs-menu-div" role="separator" />
            <div className="gs-pop-cta"><DS.Button variant="secondary" block role="menuitem" onClick={() => pick(() => gs.go('signin'))}>Sign in</DS.Button><DS.Button block role="menuitem" onClick={() => pick(gs.startFree)}>Start free</DS.Button></div>
          </div>}
        </div>
      </div>
    </div></header>
  );
};
// The line beside every Play button: what stands between the press and the game.
const Way = ({ pass }) => <p className="s3-way">{pass ? 'You’ll need an account and the Pass, then add After Pixels to your AI app once. ' : 'You’ll make a free account, then add After Pixels to your AI app once. '}<button type="button" className="gs-inlink" onClick={() => toPart('s3-setup')}>See how it connects</button></p>;

// ---- Monday: Griffin's Roost. The hero stays put while the next part, whose top edge is the sea, rises over it. ----
// The hero sticks once its foot reaches the foot of the window, whatever its height.
const useStickAtFoot = () => {
  const ref = React.useRef(null);
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const read = () => el.style.setProperty('--s3-stick', Math.min(0, window.innerHeight - el.offsetHeight) + 'px');
    read(); const ro = new ResizeObserver(read); ro.observe(el); window.addEventListener('resize', read);
    return () => { ro.disconnect(); window.removeEventListener('resize', read); };
  }, []);
  return ref;
};
// The griffin alone, cut from the edition's own picture: the rest of it shows the last fight, which this page never tells.
const S3Griffin = ({ lazy }) => <span className="s3-griffin"><img loading={lazy ? 'lazy' : undefined} src={ART + 'griffins-roost-mage.jpg'} alt="A griffin straining against its chains, wings raised in front of a low yellow sun" /></span>;
const S3Hero = () => {
  const gs = useGs(); const ref = useStickAtFoot();
  return (
    <section ref={ref} className="s3-hero" aria-labelledby="s3-h1">
      <div className="gs-wrap s3-hero-copy">
        <h1 id="s3-h1" className="s3-h1"><span>Something new to play</span> <span>every day of the week.</span></h1>
        <S3Said className="s3-hero-said" label="A moment from Griffin’s Roost" lines={[['game', 'Something long and iron glints in the weed.'], ['you', 'I check nobody’s watching, then see what it is.'], ['game', 'It’s a boat-hook, half buried. You work it loose.']]} />
        <p className="s3-lead">Step into another world each week, and solve new puzzles each day. You play in your own words, in ChatGPT, Claude, Muse or any other AI app.</p>
        <div className="s3-acts"><DS.Button onClick={gs.startFree}>Play the first adventure free</DS.Button></div>
      </div>
      <img className="s3-hero-pic" src={ART + 'griffins-roost-sea-stair.jpg'} alt="A knight in an orange cape climbs a sea stair towards a ruined keep, with waves breaking below and a griffin on the highest tower" />
    </section>
  );
};

// Three ways into the same first room, each answered as the edition answers it: a slip, a clean find, and a find with a knock.
const HEROES = [
  { id: 'Halvard', role: 'Fighter', line: 'Bright plate, a shield, and a reputation for finishing the job.', say: 'I wade straight in and grab it.', back: 'The weed rolls under your boot and drops you hard on the stones. It was a broken bottle.' },
  { id: 'Wren', role: 'Rogue', line: 'A cutpurse who went straight, mostly.', say: 'I check nobody’s watching, then see what it is.', back: 'It’s a boat-hook from the galley’s last visit, half buried. You work it loose.' },
  { id: 'Isolde', role: 'Fire mage', line: 'She knows Cyrus by name, and doesn’t think much of him.', say: 'I light a flame in my palm and go and look.', back: 'It’s a boat-hook. The shingle slides as you pull it free, and you bark a shin on a rock.' },
];
// One choice among people. Each is a toggle button; `under` sets the names beneath a picture of the same people, in its order.
const People = ({ label, list, value, wrong = [], onPick, under }) => (
  <div className={'s3-people' + (under ? ' is-under' : '')} role="group" aria-label={label} style={{ '--n': list.length }}>
    {list.map((p) => <button key={p.id} type="button" className={wrong.includes(p.id) ? 'is-out' : undefined} aria-pressed={value === p.id} onClick={() => onPick(p.id)}><b>{p.id}</b><span>{p.role}</span></button>)}
  </div>
);

const Roost = ({ open }) => {
  const gs = useGs(); const [w, keep] = useWeek(); const h = HEROES.find((x) => x.id === w.roost);
  return (
    <section className="s3-roost" id="s3-monday" aria-labelledby="s3-roost-h">
      <div className="s3-tide" aria-hidden="true"><i style={{ backgroundImage: 'linear-gradient(transparent 55%, #221e39 98%), url(' + ART + 'griffins-roost.jpg)' }} /></div>
      <div className="gs-wrap s3-roost-in">
        <div className="s3-text">
          <p className="s3-day">Your first adventure</p>
          <h2 id="s3-roost-h" className="s3-h2">The crown’s griffin is in chains, and the tide is rising.</h2>
          <p>The herald asked for you by name. He slides a purse across the table.</p>
          <p className="s3-quote">“Half now. Half when it’s free.”</p>
          <p>Bandits hold the griffin in a ruined sea keep. A galley is coming to take it away, and it sails on the high tide.</p>
        </div>
        <figure className="s3-fig"><S3Griffin lazy />
          <figcaption>The bandits have a hired wizard, Cyrus. He always sides with whoever is winning.</figcaption></figure>
      </div>
      <div className="gs-wrap s3-first">
        <div className="s3-text">
          <h3 className="s3-h3">Something glints in the weed. Who goes to look?</h3>
          <People label="Your hero" list={HEROES} value={w.roost} onPick={(id) => keep({ roost: id })} />
          <div aria-live="polite" className="s3-went">{h ? <><p className="s3-line">{h.line}</p><S3Said key={h.id} label={h.id + ' on the beach'} lines={[['you', h.say], ['game', h.back]]} /></> : <p className="s3-line">Choose one, and see how the beach treats them.</p>}</div>
        </div>
        <div className="s3-text">
          <p>This is Delve, our adventure game. Try anything you like, and the dice decide how it goes. You win or lose in about half an hour.</p>
          <p>Your run has its own page, with your hero’s sheet and a map to check as you play. If you stop, it keeps your place. Friends get the same world, so ask who they went as.</p>
          <div className="s3-acts"><DS.Button onClick={gs.startFree}>Play Griffin’s Roost free</DS.Button><DS.TextLink onClick={() => open('delve')}>More about Delve</DS.TextLink></div>
          <Way />
        </div>
      </div>
    </section>
  );
};

// ---- Tuesday: Guess. A sample word the visitor finishes, typed as in the chat. COILS and CLOUD leave one word: COULD. ----
const WORD = 'COULD'; const GIVEN = ['COILS', 'CLOUD']; const TRIES = 6;
const marksOf = (g) => {
  const w = g.split(''); const left = {}; const out = w.map((c, i) => (WORD[i] === c ? 'hit' : 'miss'));
  WORD.split('').forEach((c, i) => { if (w[i] !== c) left[c] = (left[c] || 0) + 1; });
  w.forEach((c, i) => { if (out[i] === 'miss' && left[c]) { out[i] = 'near'; left[c] -= 1; } });
  return out;
};
const S3_SAY = { hit: 'in place', near: 'in the word', miss: 'not in the word' };
const S3Board = ({ rows, blank = 0, hide, label }) => (
  <div className={'s3-board' + (hide ? ' is-small' : '')} role="img" aria-label={label || rows.map((g) => g + ': ' + marksOf(g).map((m, i) => g[i] + ' ' + S3_SAY[m]).join(', ')).join('. ')}>
    {rows.map((g, r) => <div key={r}>{marksOf(g).map((m, i) => <span key={i} className={'wd-t is-' + m} style={{ '--i': i + (r < 2 ? r * 5 : 0) }}>{hide ? '' : g[i]}</span>)}</div>)}
    {Array.from({ length: blank }, (_, r) => <div key={'b' + r}>{[0, 1, 2, 3, 4].map((i) => <span key={i} className="wd-t is-empty" />)}</div>)}
  </div>
);
const Tuesday = ({ open }) => {
  const [w, keep] = useWeek(); const [text, setText] = React.useState(''); const [slip, setSlip] = React.useState(false);
  const [ref, seen] = useS3Seen(0.25);
  const rows = GIVEN.concat(w.tried); const over = !!w.word;
  const reply = (g, i) => gsGuessParts(g, WORD).join('. ') + '.' + (i === 1 ? ' You already know where the L goes.' : g === WORD ? ' You found it in ' + (i + 1) + '.' : i === TRIES - 1 ? ' That was the last guess. The word was ' + WORD + '.' : '');
  // The board holds every guess; the chat shows the latest, so it never has to scroll.
  const turns = rows.flatMap((g, i) => [{ from: 'user', text: g.charAt(0) + g.slice(1).toLowerCase() }, { from: 'ai', tool: i === 1 ? 'Guess' : undefined, text: reply(g, i) }]);
  const send = (e) => {
    e.preventDefault(); const g = text.trim().toUpperCase();
    if (!/^[A-Z]{5}$/.test(g)) { setSlip(true); return; }
    const tried = w.tried.concat(g); const n = GIVEN.length + tried.length; setSlip(false); setText('');
    keep({ tried, word: g === WORD ? 'Solved in ' + n + ' of 6' : n === TRIES ? 'Not found' : null }, reply(g, n - 1));
  };
  const comp = over ? null : (
    <form className="mcp-chat-comp has-action s3-comp" onSubmit={send}>
      <input value={text} onChange={(e) => { setText(e.target.value); setSlip(false); }} maxLength={12} placeholder="Your guess" aria-label="Your guess, five letters" aria-invalid={slip || undefined} aria-describedby={slip ? 's3-slip' : undefined} autoComplete="off" autoCapitalize="off" spellCheck="false" />
      <DS.Button type="submit">Send</DS.Button>
    </form>);
  return (
    <section ref={ref} className={'s3-tue' + (seen ? ' is-seen' : '')} id="s3-tuesday" aria-labelledby="s3-tue-h">
      <div className="gs-wrap s3-tue-in">
        <div className="s3-text s3-tue-head">
          <p className="s3-day">Tuesday’s word, with another tomorrow</p>
          <h2 id="s3-tue-h" className="s3-h2">Two guesses in, and it’s your turn.</h2>
          <p>Green is in the right place. Amber is in the word, somewhere else. Say your guess.</p>
        </div>
        <S3Board rows={rows} blank={over ? 0 : 1} />
        <div className="s3-tue-chat">
          {chatShell({ up: false, toStart: () => {}, height: 'auto', width: 2000, label: 'A sample game of Guess in a chat', more: '', className: '', comp,
            body: turns.slice(rows.length > 2 ? -4 : 2).map((t, i) => chatTurn(t, i, { mark: GS_CHAT_MARK, toolBy: GS_CHAT_BY })) })}
          <p id="s3-slip" className="s3-slip" role="status">{slip ? 'A guess is five letters.' : ''}</p>
        </div>
        <div className="s3-text s3-tue-foot">
          {over && <div className="s3-share"><S3Board rows={rows} hide label="Your result with the letters hidden" /><p>Send this to a friend. It shows how you did, and hides every letter.</p></div>}
          <p>Guess has a new word every day, the same one for everyone. Think out loud as you play, and ask for a hint only if you want one. It’s free with an account.</p>
          <div><DS.TextLink onClick={() => open('guess')}>More about Guess</DS.TextLink></div>
        </div>
      </div>
    </section>
  );
};

// ---- Thursday: Accuse. The product page's invented circus case, whole: these clues settle it. Suspects stand in the picture's order. ----
const SUSPECTS = [{ id: 'Coco', role: 'Clown' }, { id: 'Bella', role: 'Acrobat' }, { id: 'Ivan', role: 'Strongman' }, { id: 'Zara', role: 'Mystic' }];
const CLUES = ['The killer was in the big top.', 'Zara handled the brass bugle.', 'Whoever handled the brass bugle was not in the costume tent.', 'Coco was in the cook tent.', 'Ivan was in the generator truck.'];
const NOT = { Coco: 'Not Coco. Clue 4 has him in the cook tent.', Ivan: 'Not Ivan. Clue 5 has him in the generator truck.', Bella: 'Not Bella. Read clue 3 again. If the bugle wasn’t in the costume tent, who was?' };
const Thursday = ({ open }) => {
  const [w, keep] = useWeek(); const last = w.wrong[w.wrong.length - 1]; const done = w.accused === 'Zara';
  const accuse = (id) => { if (done) return; if (id === 'Zara') keep({ accused: 'Zara' }); else keep({ wrong: w.wrong.filter((x) => x !== id).concat(id) }); };
  return (
    <section className="s3-thu" id="s3-thursday" aria-labelledby="s3-thu-h">
      <div className="s3-thu-stage">
        <img loading="lazy" src={ART + 'accuse-circus.jpg'} alt="In a circus tent a man lies dead in the ring. A clown, an acrobat, a strongman and a mystic stare down at him" />
        <People under label="Who did it?" list={SUSPECTS} value={w.accused} wrong={w.wrong} onPick={accuse} />
        <div className={'s3-verdict' + (done ? ' is-ok' : '')} role="status"><S3Said key={done ? 'Zara' : last || 'start'} label="Talking the case through" lines={done ? [['you', 'I accuse Zara.'], ['game', 'Solved. Zara did it, with the brass bugle, in the big top.']] : last ? [['you', 'I accuse ' + last + '.'], ['game', NOT[last]]] : [['you', 'Could it be Coco?'], ['game', 'Where does clue 4 put him, and where was the killer?']]} /></div>
      </div>
      <div className="s3-thu-case">
        <div className="s3-text">
          <p className="s3-day">Thursday’s case, with another tomorrow</p>
          <h2 id="s3-thu-h" className="s3-h2">The ringmaster is dead. One of these four did it.</h2>
          <ol className="s3-clues">{CLUES.map((c) => <li key={c}>{c}</li>)}</ol>
          <p>Choose a name to accuse them. Accuse has a new case every day, free with an account. In the real game you get one accusation, so talk it through first.</p>
          <div><DS.TextLink onClick={() => open('accuse')}>More about Accuse</DS.TextLink></div>
        </div>
      </div>
    </section>
  );
};

const Saturday = ({ open }) => {
  const [ref, seen] = useS3Seen(0.5);
  return (
    <section className="s3-sat" id="s3-saturday" aria-labelledby="s3-sat-h">
      <div className="gs-wrap s3-sat-head s3-light"><p className="s3-day">Saturday</p>
        <h2 id="s3-sat-h" className="s3-h2">More puzzles, new every day.</h2>
        <p className="s3-lead">These come with the Pass, our subscription, and so does any day you missed.</p></div>
      <ul className="s3-four" ref={ref}>{PASS_PUZZLES.map((k) => (
        <li key={k}><button type="button" className={'mcp-art-host gs-host' + (seen ? ' is-on' : '')} onClick={() => open(k)}><GsArt art={GS_GAMES[k].art} shape="landscape" /><b>{GS_GAMES[k].name}</b><span>{GS_GAMES[k].blurb}</span></button></li>))}</ul>
    </section>
  );
};

// ---- Monday again: Cold Sleep. Another world, with its own thing running out. The crew stand in the picture's order. ----
const S3_CREW = [
  { id: 'Okafor', role: 'Marine', line: 'Broad enough to block a corridor, with a stun rifle the power failure has drained flat.' },
  { id: 'Vasquez', role: 'Engineer', line: 'Oil under every nail, a welding torch on her hip, and an opinion about every pipe.' },
  { id: 'Singh', role: 'Pilot', line: 'Small and quick, and knows every duct and shortcut aboard.' },
];
const NextMonday = ({ toPass }) => {
  const [w, keep] = useWeek(); const c = S3_CREW.find((x) => x.id === w.sleep); const [ref, seen] = useS3Seen(0.3);
  return (
    <section className="s3-sleep" id="s3-next" aria-labelledby="s3-sleep-h">
      <div ref={ref} className={'s3-pod' + (seen ? ' is-seen' : '')}><img loading="lazy" src={ART + 'cold-sleep-cryo-bay.jpg'} alt="Rows of frosted pods in a ship’s cryo bay, one of them open and empty" /></div>
      <div className="s3-sleep-in">
        <div className="s3-text">
          <p className="s3-day">The week after</p>
          <h2 id="s3-sleep-h" className="s3-h2">You wake up on a ship, years too early.</h2>
          <p>Your pod opens in a breath of frost. The captain has stopped answering. The power is failing, two thousand people are still asleep, and something in the walls is tearing at the cables.</p>
          <p className="s3-quote">Every room you cross uses up your oxygen.</p>
        </div>
        <div className="s3-crew">
          <h3 className="s3-h3">Whose pod is it?</h3>
          <img loading="lazy" src={ART + 'cold-sleep-heroes.jpg'} alt="Three of the crew from behind: a marine in grey armour, an engineer with a torch, and a pilot in a teal flight suit" />
          <People under label="Your hero aboard" list={S3_CREW} value={w.sleep} onPick={(id) => keep({ sleep: id }, id + ' is awake')} />
          <p className="s3-line" aria-live="polite">{c ? c.line : 'Three people could wake. Choose one.'}</p>
        </div>
        <div className="s3-text">
          <p>This is Cold Sleep, another Delve adventure. The place, the heroes and the danger are new each week. After the free first one, they come with the Pass.</p>
          <div><DS.TextLink onClick={toPass}>What’s in the Pass</DS.TextLink></div>
        </div>
      </div>
    </section>
  );
};

// ---- Escape's place in the week. Until it is out this is an announcement and opens nothing; once it is, it takes a day of its own, built as Thursday is. ----
const Soon = () => (
  <section className="s3-soon s3-light" aria-labelledby="s3-soon-h"><div className="gs-wrap s3-soon-in">
    <GsArt art="escape" shape="square" />
    <div className="s3-text"><p className="s3-day">Coming soon</p><h2 id="s3-soon-h" className="s3-h2">Escape locks the door behind you.</h2>
      <p>A new room every week. Say what you examine, work out each lock and find the way out.</p></div>
  </div></section>
);

// ---- The strip: what the visitor has done so far, one place per thing, at the foot of the window until the week ends. ----
const S3_MARKS = [
  { k: 'roost', name: 'Griffin’s Roost', to: 's3-monday', art: 'is-roost', pic: 'griffins-roost-sea-stair.jpg' }, { k: 'word', name: 'Guess', to: 's3-tuesday', art: 'is-word' },
  { k: 'accused', name: 'Accuse', to: 's3-thursday', art: 'is-case', pic: 'accuse-circus.jpg' }, { k: 'sleep', name: 'Cold Sleep', to: 's3-next', art: 'is-sleep', pic: 'cold-sleep-heroes.jpg' }];
const FACE = { Okafor: '24%', Vasquez: '52%', Singh: '75%' };
const Mark = ({ m, on, who, later }) => <span className={'s3-mark ' + m.art + (on ? ' is-on' : '') + (later ? ' is-later' : '')} style={on && m.pic ? { backgroundImage: 'url(' + ART + m.pic + ')', backgroundPositionX: FACE[who] } : undefined} aria-hidden="true">{on && m.k === 'word' && <><i /><i /><i /></>}</span>;
const Strip = ({ shown }) => {
  const gs = useGs(); const [w] = useWeek(); const got = S3_MARKS.filter((m) => w[m.k]);
  return (
    <div className={'s3-strip' + (shown ? ' is-in' : '')} inert={shown ? undefined : ''}><div className="gs-wrap s3-strip-in mcp-menu-wrap">
      {got.length ? <button type="button" className="s3-kept" onClick={() => toPart('s3-kept')} aria-label={'Your week so far: ' + got.map((m) => m.name).join(', ') + '. See what an account keeps'}>
        <span className="s3-marks">{got.map((m) => <Mark key={m.k} m={m} on who={w[m.k]} />)}</span><span className="s3-kept-t">Your week</span></button>
        : <span className="s3-kept">Your first adventure is free</span>}
      <DS.Button onClick={gs.startFree}>Start free</DS.Button>
    </div></div>
  );
};

// ---- What it leaves: the visitor's own week as their account would keep it, each game with the achievement it leads to; the word they played,
// as its saved session; and one sample streak. Nothing here is a chart for its own sake: it is what they just did. ----
const iso = (i) => new Date(Date.UTC(2026, 0, 5 + i)).toISOString().slice(0, 10);
const S3_RUN = 'w_wwwwwwww'.split('').map((c, i) => ({ day: iso(i), mark: c === 'w' ? 'won' : 'not-played', now: i === 9 }));
const FEATS = { roost: ['Out Alive', 'Win a Delve'], word: ['First Word', 'Win Guess'], accused: ['Case Closed', 'Win Accuse'], sleep: ['Regular', 'Finish Delve four weeks running'] };
const Kept = () => {
  const [w] = useWeek(); const played = w.tried.length > 0; const lines = GIVEN.concat(w.tried).map((g, i) => ['Guess ' + (i + 1), g]);
  const rows = [w.roost && w.roost + ' is on the beach', w.word || (played ? 'In progress' : null), w.accused && (w.wrong.length ? 'Solved, after ' + w.wrong.length + ' wrong' : 'Solved first time'), w.sleep && w.sleep + ' is awake'];
  const won = { word: !!w.word && w.word !== 'Not found', accused: !!w.accused };
  return (
    <section className="s3-keptpart" id="s3-kept" aria-labelledby="s3-kept-h">
      <div className="gs-wrap s3-kept-in">
        <div className="s3-text"><h2 id="s3-kept-h" className="s3-h2">{rows.some(Boolean) ? 'This is what your account would keep.' : 'Everything you play is kept.'}</h2>
          <p>With a free account, each game has a page you can open as you play or long after, and what you win earns achievements.{rows.some(Boolean) && ' These were samples, so they go when you close this page.'}</p>
          <ul className="s3-yours">{S3_MARKS.map((m, i) => <li key={m.k}><Mark m={m} on later={!rows[i]} who={w[m.k]} />
            <span><b>{m.name}</b>{rows[i] ? <span>{rows[i]}</span> : <DS.TextLink onClick={() => toPart(m.to)} aria-label={'Go back and play ' + m.name}>Play it above</DS.TextLink>}</span>
            <span className={'s3-feat' + (won[m.k] ? ' is-got' : '')}><AchievementBadge index={i} earned={!!won[m.k]} size={36} /><span><b>{FEATS[m.k][0]}</b><small>{won[m.k] ? 'You’d earn this' : FEATS[m.k][1]}</small></span></span></li>)}</ul></div>
        <div className="s3-later">
          {played && <div><h3 className="s3-h3">Your Guess, as a saved session looks</h3><DS.GuessSession s={{ lines, answer: WORD, live: !w.word, loss: w.word === 'Not found' }} /></div>}
          <div><h3 className="s3-h3">Play today and your streak begins</h3><DS.StreakCard headingId="s3-st" streak={{ play: 8, unit: 'day', recent: S3_RUN }} /><p className="s3-fine">A sample streak in Guess. Delve counts in weeks.</p></div>
        </div>
      </div>
    </section>
  );
};

// ---- Free, and the Pass. Both are told by when things arrive. ----
const S3_FREE = [['To begin', 'Griffin’s Roost, your first Delve adventure'], ['Every day', 'Guess and Accuse'], ['For good', 'Your streaks, achievements and saved sessions']];
const PASS = [['Every week', 'A new Delve adventure'], ['Every day', 'Where, Chain, Salvage and Common'], ['Any time', 'Every earlier adventure, and any day’s puzzles you missed'], ['As they arrive', 'New games, at no extra cost']];
const When = ({ rows }) => <dl className="s3-when">{rows.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>;
const Offer = () => {
  const gs = useGs(); const plans = gsPlans(gs.review.cur);
  return (
    <section className="s3-offer" id="s3-pass" aria-labelledby="s3-offer-h">
      <div className="s3-free s3-light"><div><h2 id="s3-offer-h" className="s3-h2">Your first adventure is free.</h2><p>So are a new word and a new case every day, with an account.</p><When rows={S3_FREE} />
        <div className="s3-acts"><DS.Button onClick={gs.startFree}>Start free</DS.Button></div></div></div>
      <div className="s3-paid s3-light"><div><h2 className="s3-h2">The Pass adds the rest.</h2><p>It’s a subscription, and it brings all of this on top of what’s free.</p><When rows={PASS} />
        <p className="s3-price">{plans.yearly.price}<span> or {plans.monthly.price}</span></p>
        <div className="s3-acts"><DS.Button onClick={() => gs.go('subscribe')}>Choose a plan</DS.Button></div>
        <p className="s3-fine">Full refund within 30 days. Cancel any time. {GS.tax}.</p></div></div>
    </section>
  );
};

// ---- Setting up: three steps and a picture of each, which plays through once when it is seen. What each app can do today is said here and
// nowhere else, so a listing going live is one line in APPS. ----
// `.s3-film` is the place for the connection video: one frame, square on a phone and 16:10 from a tablet up. A film for Claude and one for every
// other app take its place by the app chosen above it; the steps stay beside it as its chapters.
// how, as the deployed How it works page sets each app up (monorepo host-apps.ts): 'listed' (in the app's own Plugins), 'paste' (its address, in the
// app's settings) or 'message' (one message sent in a chat).
const S3_APPS = [['claude', 'Claude', 'listed'], ['chatgpt', 'ChatGPT', 'paste'], ['muse', 'Muse', 'message'], ['other', 'Another app', 'paste']];
const S3_ADDRESS = GS.link;
const ADD = { paste: S3_ADDRESS, message: 'Add ' + S3_ADDRESS + ' as an MCP server.' };
const S3Film = ({ step, app, name, how, ask, reply }) => {
  const AP = <span className="s3-ap"><GsMark size={24} /></span>;
  if (step === 0) return <div className="s3-win" aria-hidden="true"><b>{AP}Make your account</b><i>Continue with Google</i><i>Continue with Apple</i><i className="is-pick">Continue with email</i></div>;
  if (step === 1 && how === 'message') return <Chat turns={[{ from: 'user', text: ADD.message }, { from: 'ai', text: 'Sign in to After Pixels to finish.' }]} label={'Adding After Pixels in a chat with ' + name} />;
  if (step === 1) return <div className="s3-win" aria-hidden="true"><b><GsAiLogo ai={app} size={24} />{how === 'listed' ? name + ' plugins' : app === 'other' ? 'Your AI app' : name}</b><span className="s3-find">{how === 'listed' ? 'After Pixels' : 'play.afterpixels.com'}</span>
    <span className="s3-row">{AP}<span><b>After Pixels</b></span><em><u>Add</u><u>Added</u></em></span></div>;
  return <Chat turns={[{ from: 'user', text: ask }, { from: 'ai', text: reply }]} label="Starting a game in a chat" />;
};
const S3Setup = ({ id }) => {
  const gs = useGs(); const game = id && GS_GAMES[id].name; const [app, setApp] = React.useState('claude'); const [step, setStep] = React.useState(0); const [ref, seen] = useS3Seen(0.5); const touched = React.useRef(false);
  const [, name, how] = S3_APPS.find((a) => a[0] === app); const your = app === 'other' ? 'your AI app' : name;
  React.useEffect(() => {
    if (!seen || s3Still()) return undefined;
    const ts = [2600, 6200].map((ms, i) => setTimeout(() => { if (!touched.current) setStep(i + 1); }, ms));
    return () => ts.forEach(clearTimeout);
  }, [seen]);
  const ask = 'Play ' + (game ? game + ' on ' : '') + 'After Pixels';
  const reply = !game ? 'Griffin’s Roost is free for you, and so are today’s word and today’s case. Which would you like?' : id === 'delve' ? 'The herald has asked for you by name. Will you go as Halvard, Wren or Isolde?' : GS_GAMES[id].blurb;
  const steps = [['Make a free account', 'With Google, Apple or your email.'],
    how === 'listed' ? ['Add it in ' + name, 'Open Plugins, find After Pixels and choose Add. Sign in when it asks.']
      : how === 'message' ? ['Send ' + name + ' one message', 'In a chat, send the message below. Sign in when it asks.']
      : ['Paste the address into ' + your, (app === 'chatgpt' ? 'Add a plugin, choose Add custom MCP server' : 'Find where you add a connector, plugin or MCP server') + ', paste the address below and name it After Pixels. Then sign in.'],
    ['Ask to play', 'Type “' + ask + '” in any chat.']];
  return (
    <section className="s3-setup" id="s3-setup" aria-labelledby="s3-setup-h"><div className="gs-wrap s3-setup-in">
      <div className="s3-text s3-setup-head"><h2 id="s3-setup-h" className="s3-h2">Set up on day one. After that, just ask.</h2>
        <div className="s3-ages" role="group" aria-label="Which app do you use?">{S3_APPS.map(([k, l]) => <button key={k} type="button" aria-pressed={k === app} onClick={() => setApp(k)}><GsAiLogo ai={k} size={18} />{l}</button>)}</div>
        <p aria-live="polite">{{ claude: 'You’ll find After Pixels in Claude’s Plugins.', chatgpt: 'You add After Pixels to ChatGPT by pasting its address. If you can’t find Add custom MCP server, your plan or country may not offer it yet.', muse: 'You add After Pixels to Muse by sending it one message.', other: 'Many AI apps can add After Pixels by its address. If yours has nowhere to paste one, it can’t yet.' }[app]}</p></div>
        <div className="s3-film" ref={ref}><div className="s3-film-in" key={step + app}><S3Film step={step} app={app} name={name} how={how} ask={ask} reply={reply} /></div></div>
        <ol className="s3-steps">{steps.map(([t, l], i) => <li key={i}><button type="button" aria-pressed={i === step} onClick={() => { touched.current = true; setStep(i); }}><b>{t}</b><span>{l}</span></button></li>)}</ol>
        <div className="s3-setup-foot">{ADD[how] && <div className="s3-add"><p>{how === 'paste' ? 'The address to paste. Press it to copy.' : 'The message to send. Press it to copy.'}</p><DS.SpeechBubble key={how} wrap copy onCopy={(t) => lbCopy([t])}>{ADD[how]}</DS.SpeechBubble></div>}
          <div className="s3-acts"><DS.Button onClick={gs.startFree}>Make a free account</DS.Button></div></div>
    </div></section>
  );
};
const Shore = () => {
  const gs = useGs();
  return (
    <section className="s3-end" aria-labelledby="s3-end-h">
      <div className="gs-wrap"><h2 id="s3-end-h" className="s3-h1">The tide is still rising.</h2><div className="s3-acts"><DS.Button onClick={gs.startFree}>Play Griffin’s Roost free</DS.Button></div></div>
      <div className="s3-end-pic"><img loading="lazy" src={ART + 'griffins-roost.jpg'} alt="A griffin chained to the tower of a ruined keep at sunset, with a galley under sail nearby" /></div>
    </section>
  );
};

const S3Front = ({ open, bar }) => {
  const [strip, setStrip] = React.useState(false); const week = React.useRef(null); const first = React.useRef(null);
  // The strip is up from Tuesday to the end of the week, where the record takes over, so it never shares a screen with another Start or Play button.
  React.useEffect(() => {
    const read = () => { const a = first.current.getBoundingClientRect(); const b = week.current.getBoundingClientRect(); setStrip(a.top < 0 && b.bottom > window.innerHeight - 1); };
    const at = () => window.requestAnimationFrame(() => first.current && read());
    read(); window.addEventListener('scroll', at, { passive: true }); window.addEventListener('resize', at);
    return () => { window.removeEventListener('scroll', at); window.removeEventListener('resize', at); };
  }, []);
  return (
    <main className="s3">
      <div ref={week}>
        <div className="s3-sea">{bar}<S3Hero /><Roost open={open} /></div>
        <div ref={first}><Tuesday open={open} /></div><Thursday open={open} /><Saturday open={open} />
        <NextMonday toPass={() => toPart('s3-pass')} /><Soon />
        <Strip shown={strip} />
      </div>
      <Kept /><Offer /><S3Setup /><Shore />
    </main>
  );
};

// ---- Delve's page: the two worlds that are out, then a whole run in four moments, played by an invented sample. ----
const S3_BEATS = [['The call', 'Orcs have burned the watchtower. At dawn they march on the village.'], ['The bridge', 'A plank snaps under your boot, so you try another way across.'], ['The troll', 'You swing first. Then it swings back.'], ['The orc chief', 'One last blow, and the war drums stop.']];
// The sample's dice sums and hero numbers are left out: a newcomer reads the story, and the dice are explained beside it.
const plain = (blocks) => blocks && blocks.filter((b) => b.type !== 'roll' && b.type !== 'mono').map((b) => (b.type === 'entities' ? { ...b, items: b.items.map((x) => ({ ...x, line: x.line.split(' · ')[0] })) } : b.type === 'track' ? { ...b } : b));
const beatTurns = (i) => GS_CHATS.delve[i].turns.filter((t, k) => i < 3 || k < 2).map((t) => ({ ...t, blocks: plain(t.blocks), after: plain(t.after) }));
const Delve = ({ open, bar }) => {
  const gs = useGs(); const [at, setAt] = React.useState(0);
  return (
    <main className="s3">
      <section className="s3-dv" aria-labelledby="s3-dv-h">{bar}
        <div className="gs-wrap s3-dv-copy"><h1 id="s3-dv-h" className="s3-h1">Delve</h1><p className="s3-lead">Our adventure game, with a new world every week. Pick a hero, say what you try, and see if you get out.</p>
          <div className="s3-acts"><DS.Button onClick={gs.startFree}>Play your first Delve free</DS.Button></div><Way /></div>
        <img src={ART + 'cold-sleep.jpg'} alt="A torn starship drifts in front of a yellow sun, an astronaut tethered to its hull" />
      </section>
      <section className="s3-worlds" aria-label="Two of its worlds">
        <article className="is-roost"><S3Griffin />
          <div className="s3-text"><p className="s3-day">Free with an account</p><h2 className="s3-h2">Griffin’s Roost</h2>
            <p>Bandits have taken the crown’s griffin and chained it in a ruined sea keep. A galley sails with it on the high tide. You stand alone on the shingle below the walls, with half your pay in your pocket.</p>
            <p>Go as Halvard the fighter, Wren the rogue or Isolde the fire mage.</p></div></article>
        <article className="is-sleep"><img src={ART + 'cold-sleep-cryo-bay.jpg'} alt="Frosted pods in a ship’s cryo bay, one of them open" />
          <div className="s3-text"><p className="s3-day">Comes with the Pass</p><h2 className="s3-h2">Cold Sleep</h2>
            <p>The colony ship Long Hope is drifting off course, and her computer had the power to thaw one more pod. It chose yours. Unless someone turns her, she sails past her new world with two thousand people asleep.</p>
            <p>Go as Okafor the marine, Vasquez the engineer or Singh the pilot.</p></div></article>
      </section>
      <section className="s3-run" aria-labelledby="s3-run-h"><img className="s3-run-pic" src="assets/home-block-delve.jpg" alt="A knight on a ridge looks across at a burning watchtower above a village" />
        <div className="gs-wrap s3-run-in">
          <div className="s3-text"><h2 id="s3-run-h" className="s3-h2">How a run goes</h2>
            <p>This is a sample run, made up to show you one from start to finish. Whatever you try, the game rolls the dice, and a miss costs you.</p>
            <ol className="s3-steps s3-beats">{S3_BEATS.map(([n, l], i) => <li key={n}><button type="button" aria-pressed={i === at} onClick={() => setAt(i)}><b>{n}</b><span>{l}</span></button></li>)}</ol></div>
          <Chat key={at} turns={beatTurns(at)} label={'A sample Delve in a chat: ' + S3_BEATS[at][0]} />
        </div></section>
      <section className="s3-facts"><div className="gs-wrap"><When rows={[['How long', 'About half an hour, and you can stop and come back'], ['How often', 'A new world every week, the same for everyone'], ['What it costs', 'The first is free with an account. The rest come with the Pass'], ['What’s kept', 'Your streak, achievements and a page for every run, with your hero’s sheet']]} />
        <DS.TextLink onClick={() => { open('front'); setTimeout(() => toPart('s3-pass'), 120); }}>What’s in the Pass</DS.TextLink></div></section>
      <S3Setup id="delve" />
    </main>
  );
};

const S3Puzzle = ({ at, open, bar }) => {
  const gs = useGs(); const id = S3_PUZZLES[at]; const g = GS_GAMES[id]; const p = GS_PAGES[id]; const free = !PASS_PUZZLES.includes(at);
  const others = Object.keys(S3_PUZZLES).filter((k) => k !== at);
  return (
    <main className={'s3 s3-pz is-' + at}>
      <section className="s3-pz-top" aria-labelledby="s3-pz-h">{bar}
        <div className="s3-pz-duo"><div className="s3-text"><h1 id="s3-pz-h" className="s3-h1">{g.name}</h1><p className="s3-lead">{p.pitch.h}</p>
          <p>{free ? 'New every day, and free with an account.' : 'New every day. It comes with the Pass.'}</p>
          <div className="s3-acts">{free ? <DS.Button onClick={gs.startFree}>{'Play ' + g.name + ' free'}</DS.Button> : <DS.Button onClick={() => { open('front'); setTimeout(() => toPart('s3-pass'), 120); }}>See what’s in the Pass</DS.Button>}</div><Way pass={!free} /></div>
          {at === 'accuse' ? <img src={ART + 'accuse-circus.jpg'} alt="Four suspects stare at a body in a circus ring" /> : <GsArt art={g.art} shape="landscape" />}</div>
      </section>
      <section className="gs-wrap s3-pz-body"><div className="s3-pz-ps">{p.pitch.ps.map((t) => <p key={t}>{t}</p>)}</div><GsChatRow id={id} /></section>
      <S3Setup id={id} />
      <section className="s3-pz-more" aria-labelledby="s3-more-h"><div className="gs-wrap"><h2 id="s3-more-h" className="s3-h3">Also new every day</h2>
        <div className="s3-more-links">{others.map((k) => <DS.TextLink key={k} onClick={() => open(k)}>{GS_GAMES[S3_PUZZLES[k]].name}</DS.TextLink>)}</div></div></section>
    </main>
  );
};

export const SiteTheWeek = () => {
  const [at, open] = useSitePage('front'); const [week, setWeek] = React.useState(held);
  const keep = (patch, said) => { held = { ...held, ...patch }; setWeek(held); if (said) gsAnnounce(said); };
  const page = at === 'delve' || S3_PUZZLES[at] ? at : 'front'; const bar = <S3Bar at={page} open={open} />;
  return <Week.Provider value={[week, keep]}>{page === 'delve' ? <Delve open={open} bar={bar} /> : page === 'front' ? <S3Front open={open} bar={bar} /> : <S3Puzzle key={page} at={page} open={open} bar={bar} />}</Week.Provider>;
};
