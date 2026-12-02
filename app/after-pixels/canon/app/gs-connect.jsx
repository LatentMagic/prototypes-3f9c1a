// ============================================================================
// After Pixels — How it works (route 'connect'), and the play dialog every play control opens.
// The store can't know whether your AI is connected, so nothing here shows it.
// ============================================================================
import React from 'react';
import { GS_GAMES, GS_SESSIONS, GS_GAME_ORDER, GS_ART, DS, useGs, GS, gsStartsOver, GS_ONCE_LINE } from './gs-data.jsx';
import { GS_SUPPORT } from './gs-site.jsx';
import { GsSteps } from './gs-parts.jsx';
import { lbCopy } from './gs-library.jsx';
import { DV_ALL, dvSid } from './gs-delve-library.jsx';
import { PZ } from './gs-puzzles-library.jsx';
import { bwEds } from './gs-barrow-library.jsx';
import { edList } from './gs-history.jsx';

// The app picker on How it works, in the owner's order: ChatGPT first, Other last. An app without a listing sets up in
// its settings. `noun` is the app's own word for where a custom server goes;
// `look` is the button to look for. Command-line apps (OpenClaw, Hermes Agent) have no tile of their own: Other covers them.
// Grok is one tile whose card switches between Grok Bot (listed, first and picked) and the Grok app (manual steps; its marketplace
// listing is "coming soon"). An AI's agent version sits under its AI this way. The Grok app's steps are untried.
// A listed app (`listed`) has After Pixels in its own directory: its card opens "Available in <app>" with one Add button and the
// steps in that listing's own words (GS_LISTING_CARD). The apps without a listing keep the manual steps.
const GS_APPS = [
  { id: 'chatgpt', name: 'ChatGPT', listed: true },
  { id: 'claude', name: 'Claude', listed: true },
  { id: 'muse', name: 'Muse', listed: true },
  { id: 'grok', name: 'Grok', noun: 'custom connector', look: 'Custom', via: 'New Connector', subs: ['grokbot', 'grok'] },
  { id: 'grokbot', name: 'Grok Bot', listed: true, sub: true },
  // Gemini's form has no name field, so it skips "name it After Pixels" (checked by the user, 2026-11-11).
  { id: 'gemini', name: 'Gemini', noun: 'custom app', look: 'Custom', via: 'Connected apps', noName: true },
  { id: 'other', name: 'Other' },
];
// Each listing's button target and its steps, in the listing's own words. Every href is '#' until the listings exist; Muse's
// opens Muse, and its first step says where to look. A card's "Don't see it?" offers the hand-added steps (the Other card), since adding
// it by hand can work where the listing isn't offered; Muse's doesn't, as Muse has no way to add one by hand (the user, 2026-12-02).
const GS_LISTING_CARD = {
  chatgpt: { href: '#', steps: [<>Choose <b>Install plugin</b> on After Pixels in ChatGPT’s Plugins.</>, 'Sign in with your After Pixels account.'] },
  claude: { href: '#', steps: [<>Choose <b>Add</b> on After Pixels in Claude’s Directory.</>, 'Sign in with your After Pixels account.'] },
  grokbot: { href: '#', steps: [<>Choose <b>Add to Grok Bot</b> on After Pixels in Grok’s Plugin Marketplace.</>, 'Sign in with your After Pixels account.'] },
  muse: { href: '#', noHand: true, steps: [<>In Muse, go to <b>Settings › Connectors</b> and choose <b>After Pixels</b>.</>, <>Choose <b>Connect</b>, then sign in with your After Pixels account.</>] },
};
const gsApp = (id) => GS_APPS.find((a) => a.id === id);
export const GS_LISTED_TILES = GS_APPS.filter((x) => !x.sub && (x.listed || x.subs)).map((x) => ({ id: x.id, name: x.name }));
const GS_SUB_LABEL = { grok: 'Grok app', grokbot: 'Grok Bot' };
// each app shows a mark of our own, never its real logo: the owners' terms need permission we are not asking for
// (the user, 2026-11-11). A mark is one cover shape, every app's different and none copying its logo, drawn in the tile's
// text colour with no box, so the picker carries no colour of its own (the user, 2026-11-11: "one colour is aboslute bloody
// perfection"). Other is the only outline.
const GS_AI_MARK = {
  chatgpt: <circle cx="20" cy="20" r="10" />,
  claude: <path d="M20 8 L32 20 L20 32 L8 20 Z" />,
  gemini: <path d="M8 28 A12 12 0 0 1 32 28 Z" />,
  grok: <rect x="11" y="11" width="18" height="18" />,
  muse: <path d="M10 10 L30 10 A20 20 0 0 1 10 30 Z" />,
};
export const GsAiLogo = ({ ai, size = 20 }) => (
  <svg className="hw-mark" viewBox="6 6 28 28" width={size} height={size} aria-hidden="true" focusable="false">
    {GS_AI_MARK[ai] ? <g fill="currentColor">{GS_AI_MARK[ai]}</g>
      : <circle cx="20" cy="20" r="10" fill="none" stroke="currentColor" strokeWidth="2.5" />}
  </svg>
);

// ---- Prompts (drafts, not ratified). A request is { kind: 'games' } | { kind: 'game', gid } | { kind: 'edition', e }. ----
const gsEdPromptName = (e) => (e.title ? GS_GAMES[e.gid].name + ', “' + e.title + '”' : GS_GAMES[e.gid].name + ' #' + e.n + (e.title ? ', “' + e.title + '”' : ''));
export const gsPromptText = (r) => r.kind === 'games' ? 'Play After Pixels'
  : 'Play ' + (r.kind === 'edition' ? gsEdPromptName(r.e) : GS_GAMES[r.gid].name) + ' on After Pixels';
const gsPromptTitle = (r) => r.kind === 'edition' ? gsEdPromptName(r.e) : GS_GAMES[r.gid].name;
// What a play control starts: on a session's page, the edition that session belongs to; elsewhere, or for a session that names
// no edition (noEd), the game.
export const gsSessEd = (gs, sid) => {
  const s = GS_SESSIONS[sid]; const gid = s && s.gid;
  if (gid === 'barrow' && bwEds) { const l = bwEds(gs); return l.find((e) => e.key === (s.edKey || 'bw1')) || l[l.length - 1]; }
  if (!gid || s.noEd) return null;
  const list = edList(gs, gid);
  if (s.edKey) return list.find((e) => e.key === s.edKey) || list[0];
  if (PZ && PZ[gid]) { const x = PZ[gid].all.find((y) => y.sid === sid); if (x) return list.find((e) => e.key === x.id) || list[0]; }
  if (gid === 'delve' && DV_ALL) { const x = DV_ALL.find((y) => dvSid(y) === sid); if (x) return list.find((e) => e.key === x.id) || list[0]; }
  if (s.number != null) { const m = list.find((e) => e.n === s.number); if (m) return m; }
  return list[0];
};
export const gsPlayReq = (gs, name) => {
  const gid = GS_GAME_ORDER.find((k) => GS_GAMES[k].name === name) || 'delve';
  const e = gs.route.name === 'session' ? gsSessEd(gs, gs.route.id) : null;
  return e ? { kind: 'edition', e } : { kind: 'game', gid };
};

// ---- Small parts ----
export const GsPrompt = ({ text }) => <div className="lb-share-text hw-prompt">{text}</div>;
export const GsCopyPrompt = ({ text, label, block }) => {
  const [done, setDone] = React.useState(false);
  React.useEffect(() => { if (!done) return undefined; const t = setTimeout(() => setDone(false), 2400); return () => clearTimeout(t); }, [done]);
  return <DS.Button block={block} done={done} doneLabel="Copied" onClick={() => { Promise.resolve(lbCopy([text])).then((ok) => ok && setDone(true)); }}>{label || 'Copy prompt'}</DS.Button>;
};
export const GsHowLink = ({ label }) => { const gs = useGs(); return <button type="button" className="gs-inlink" onClick={() => (gs.playing ? gs.howFromPlay() : gs.go('connect'))}>{label || 'How it works'}</button>; };
// the text (the address, or a message to send) scrolls sideways under a finger so the whole of it can be read;
// focus or a tap selects it for copying by hand. A box, not an input: an input's select-on-focus stops the swipe.
const gsSelectAll = (el) => { const r = document.createRange(); r.selectNodeContents(el); const s = window.getSelection(); s.removeAllRanges(); s.addRange(r); };
// a copy box is one line at every width, with Copy beside it at its normal size: long text scrolls sideways inside the box
// (no wrapping, no ellipsis), with a soft fade at the right edge while there is more to see. Copy copies the whole text.
// the address is short and must be read whole to be checked, so under 420px its box takes the full row with Copy under it.
// The refused-copy line, as deployed (connect-layout): the control never says "Copied", the text is selected so it can be copied by hand.
const gsRefusedLine = (what) => 'Copy didn’t work. Select the ' + what + ' and copy it yourself.';
const GsCopyBox = ({ text, label, address, what }) => {
  const [done, setDone] = React.useState(false);
  const [refused, setRefused] = React.useState(false);
  React.useEffect(() => setRefused(false), [text]);
  const [more, setMore] = React.useState(false);
  const box = React.useRef(null);
  React.useLayoutEffect(() => {
    const el = box.current; if (!el) return undefined;
    const read = () => setMore(el.scrollWidth - el.clientWidth - el.scrollLeft > 2);
    read(); el.addEventListener('scroll', read, { passive: true });
    const ro = window.ResizeObserver ? new ResizeObserver(read) : null; if (ro) ro.observe(el);
    return () => { el.removeEventListener('scroll', read); if (ro) ro.disconnect(); };
  }, [text]);
  return (
    <div className={'gs-copy' + (address ? ' is-address' : '')}>
      <div className={'gs-copy-field' + (more ? ' has-more' : '')}>
        <div ref={box} className="mcp-in gs-num-text gs-copy-addr" role="textbox" aria-readonly="true" tabIndex={0} aria-label={label} onFocus={(e) => gsSelectAll(e.currentTarget)} onClick={(e) => gsSelectAll(e.currentTarget)}>{text}</div>
      </div>
      <DS.Button variant="secondary" done={done} doneLabel="Copied" onClick={() => {
        Promise.resolve(lbCopy([text])).then((ok) => {
          setRefused(!ok); setDone(!!ok);
          if (ok) setTimeout(() => setDone(false), 2400); else if (box.current) gsSelectAll(box.current);
        });
      }}>Copy</DS.Button>
      <p className="gs-small gs-copy-refused" role="status">{refused ? gsRefusedLine(what) : ''}</p>
    </div>
  );
};

// ---- The play dialog: one line about connecting, the prompt, Copy ----
// A finished edition of a game played once starts nothing: the dialog says so, with no prompt and no Copy. The product page's
// Play is the one exception: its request carries page: true and always opens the prompt.
const gsReqEd = (gs, r) => r.page ? null : r.e || (r.kind === 'game' && gs.view !== 'out' ? edList(gs, r.gid)[0] : null);
const gsReqDone = (gs, r) => { const e = gsReqEd(gs, r); return !!e && !gsStartsOver(e.gid) && !!e.status && e.status.kind !== 'none' && e.status.kind !== 'live'; };
export const GsPlayDialog = () => {
  const gs = useGs(); const last = React.useRef(null); if (gs.playing) last.current = gs.playing; const r = last.current;
  if (!r) return null;
  if (r.kind !== 'games' && gsReqDone(gs, r)) return (
    <DS.Popup open={!!gs.playing} onClose={gs.closePlay} title={gsPromptTitle(r)}>
      <p>{GS_ONCE_LINE}</p>
    </DS.Popup>
  );
  return (
    <DS.Popup open={!!gs.playing} onClose={gs.closePlay} title={'Start ' + gsPromptTitle(r)} actions={<GsCopyPrompt text={gsPromptText(r)} />}>
      <div className="gs-stack-md">
        <p className="hw-need gs-small"><b>Add After Pixels to your AI app first.</b> <GsHowLink label="How to set up" /></p>
        <GsPrompt text={gsPromptText(r)} />
        {gs.view === 'out' && <p className="gs-small">You also need a free After Pixels account. <button type="button" className="gs-inlink" onClick={() => { gs.closePlay(); gs.go('signup'); }}>Start free</button></p>}
      </div>
    </DS.Popup>
  );
};

// ---- How it works ----
// The cover band, then Setup, Start and Playing, then who does what, with Disconnecting and Help at the foot. No numbers on the
// section headings, and no jumps at the top: Setup follows straight after. Each section is a 24px heading and one surface under it.
// The section ids stay, so other pages can link to one (scroll-margin-top 80px, plus the app posture's top inset).
// The words a player types, drawn as a sent message. A non-breaking space joins it to the word before, so "type" and the
// bubble never split.
// Every bubble on this page copies (`copy`).
// a copying bubble shows no refused line: on a refused copy it simply doesn't say "Copied" (the user, 2026-11-11). Its words stay unselectable, since a tap copies.
const GsCopyBubble = ({ children, wrap, edge }) => <DS.SpeechBubble wrap={wrap} copy edge={edge} onCopy={(t) => lbCopy([t])}>{children}</DS.SpeechBubble>;
// Every route's last step, the listed cards' too (the user, 2026-12-02): the app may ask before each move, and the player may be able to stop that.
const gsPermStep = (a) => 'If ' + (a.id === 'other' ? 'your AI' : a.name) + ' asks before each move, you may be able to change that in its permissions.';
// The manual card (every app without a listing) copies the address before leaving for the other app. It sits beside the steps,
// so a step that uses it names it by its label's noun.
const gsAppSteps = (a) => [
    a.id === 'other' ? 'In your AI app, find where you add a connector, plugin or MCP server.' : <>{'Add a ' + a.noun + ' in ' + a.name + '. Look for '}{a.via && <><b>{a.via}</b>, then </>}<b>{a.look}</b>.</>,
    a.noName ? 'Paste the address.' : <>Paste the address and name it <b>After Pixels</b>.</>,
    // The step before names it After Pixels, so the name isn't repeated; Gemini's step before has no name, so its step says it (the user, 2026-11-11).
    a.noName ? 'Connect, then sign in to your After Pixels account.' : 'Connect, then sign in to your account.',
  gsPermStep(a),
];

// Setup: the design system's NotchPicker in its CardRow form, its heading the section's and its sentence asking for the app; the picked app's card under it.
// the tiles fill the row when all fit (about 700px and up); narrower, about 4½ show and the row swipes, with Previous
// and Next, so the half tile says there is more. Every tile keeps its name at every width: our own marks don't name the app
// (the user, 2026-11-11: "we can't lose the words anymore"). A tile picked while partly off the row's edge scrolls fully into view. The card's notch points at the picked tile and
// follows it as the row scrolls, and hides once that tile is out of view. Pressing the picked tile again closes the card and
// leaves no tile picked; the page opens with the first app picked.
const GsSetup = () => {
  const gs = useGs();
  // The page opens on the app a link asks for (gs.go('connect', { app })): the homepage's tiles use it. Without one, the first app.
  const asked = gs.route.app && gsApp(gs.route.app) && !gsApp(gs.route.app).sub ? gs.route.app : 'chatgpt';
  const [tile, setTile] = React.useState(asked);
  // A double-click on a home tile lands its second click on this picker; picks in the first half-second after arriving are dropped.
  const born = React.useRef(Date.now());
  const pick = (v) => { if (Date.now() - born.current > 500) setTile(v); };
  const [sub, setSub] = React.useState('grokbot');
  const t = gsApp(tile || 'chatgpt'); const a = gsApp(t.subs ? sub : t.id);
  const listing = a.listed ? GS_LISTING_CARD[a.id] : null;
  const copyLabel = 'The address to paste';
  // no account sentence. The sign-in an AI app opens also offers sign-up, so a player with no account makes one while connecting (the user, 2026-11-11).
  const ask = 'Which app do you use?';
  const apps = GS_APPS.filter((x) => !x.sub).map((x) => ({ id: x.id, label: x.name, icon: <GsAiLogo ai={x.id} size={32} /> }));
  return (
    <DS.NotchPicker className="gs-stack-md" label={ask} options={apps} row={{ title: 'Setup', sub: ask }} value={tile} onChange={pick} closable panelProps={{ className: 'hw-pick', 'aria-live': 'polite' }}>
      <DS.Card className="hw-pick-card">
        <div className="hw-pick-head">
          {listing ? <h3 className="mcp-t-card">Available in {a.name}</h3>
            : <h3 className="mcp-t-card"><span className="hw-soft">Add</span> After Pixels <span className="hw-soft">to</span> {a.id === 'other' ? 'your AI app' : a.name}</h3>}
          {t.subs && (
            <div className="hw-seg" role="group" aria-label="Which Grok">
              {t.subs.map((id) => <DS.Button key={id} aria-pressed={sub === id} variant={sub === id ? 'main' : 'secondary'} onClick={() => setSub(id)}>{GS_SUB_LABEL[id]}</DS.Button>)}
            </div>
          )}
        </div>
        {listing ? (
          <div className="hw-pick-body">
            <div><a className="mcp-btn mcp-btn-main hw-add" href={listing.href} onClick={(e) => e.preventDefault()}>Add to {a.name}</a></div>
            <GsSteps items={[...listing.steps, <>In any chat, type <b>{gsPromptText({ kind: 'games' })}</b>.</>, gsPermStep(a)]} />
            {listing.noHand ? <p className="gs-small gs-muted">Don’t see it? Not every plan or country offers it yet.</p>
              : <p className="gs-small gs-muted">Don’t see it? <button className="gs-inlink" onClick={() => setTile('other')}>Try adding it by hand</button>, if your plan allows.</p>}
          </div>
        ) : (
        <div className="hw-pick-body">
          <div className="gs-stack-sm hw-pick-copy"><p className="gs-label hw-eyebrow">{copyLabel}</p><GsCopyBox text={GS.link} label={copyLabel} address what="address" /></div>
          <GsSteps items={gsAppSteps(a)} />
          <p className="gs-small gs-muted">Don’t see {a.look ? <b>{a.look}</b> : 'this option'}? Not every plan or country offers it yet.</p>
        </div>
        )}
      </DS.Card>
    </DS.NotchPicker>
  );
};

// Start: three chat windows in one CardRow. The first types "Play After Pixels" and the AI lists the games; the second types
// "Play Delve on After Pixels" and Delve opens; the third types two lines, asking how accusing works in Accuse and then "I’m stuck", and takes the hint. The replies are examples of what the AI sends: the game rows and their tags
// are the deployed catalogue's; Delve's run is the deployed product page's edition, Orc Caves #40.
// from about 1000px wide the three pictures sit side by side in one row (three of the system's 300px chats fit), so Start reads as one set on desktop; where three do not fit (tablet and phone) the CardRow scrolls sideways with the next chat peeking. The row's own Previous and Next move it.
// each picture opens on its first turn, the typed line (ChatPicture start="top"), at the system's height, and scrolls to the reply.
// each chat's typed lines are copying SpeechBubbles (the third chat has two: the question and "I’m stuck"); the chat itself is inert, a picture.
// these four are a picture of the games list, not the live one: the real reply lists every game with the player's progress (games_library), so the build takes the list from there.
const GS_START_GAMES = ['word', 'mystery', 'delve', 'salvage'];
// Start's Delve chat plays the deployed Delve product page's edition, Delve #40, The Orc Caves under Raven Hill (delve.page.ts, its first two chats, in this chat's shape), never a live run: the shop voice gives away no edition's story (the user, 2026-11-11: take the product page's; "happy with orc caves added to the chat"). The player picking Garrick and the AI's reply to it are Start's own lines; the deployed page has neither.
const GS_START_DELVE = {
  title: 'Delve #40: The Orc Caves under Raven Hill',
  first: 'Orcs from the caves under Raven Hill have burned the watchtower above Brackenford. At dawn they march on the village.',
  rest: '',
  heroes: [{ name: 'Garrick', line: 'Knight' }, { name: 'Tamsin', line: 'Ranger' }, { name: 'Selwyn', line: 'Wizard' }],
  more: [
    { from: 'user', text: 'Garrick' },
    { from: 'ai', text: 'You are Garrick, a knight, strong and tough and slow to fall.' },
    { from: 'user', text: 'I cross slowly and test every plank' },
    { from: 'ai', text: 'The fourth plank snaps under your boot. You swing down hard against the rock and haul yourself back. Deep in the hill, the drums beat faster.', after: [{ type: 'roll', label: 'Dexterity', roll: 6, mod: 1, target: 12, result: 'miss', outcome: 'Failure · 4 damage' }, { type: 'track', items: [{ label: 'Garrick’s health', value: 19, max: 23, tone: 'health' }] }] },
    { from: 'user', text: 'I haul myself along the ropes' },
    { from: 'ai', text: 'You grip the ropes and haul yourself across, hand over hand, to the far side.', after: [{ type: 'roll', label: 'Strength', roll: 15, mod: 3, target: 12, result: 'hit', outcome: 'Success' }] },
  ],
};
const gsStartTag = (g) => {
  const t = g.tags[0];
  // The user, 2026-11-10/11: Pass and the first-run chip alike, filled, no lock and no arrow; Free outlined.
  return t === 'FREE' ? <DS.Tag kind="free">Free</DS.Tag> : <DS.Tag kind="open" go={false}>{t === 'FIRST' ? 'First ' + g.ed[0] + ' free' : 'Pass'}</DS.Tag>;
};
// Each chat is the design system's ChatPicture, light as everywhere else, in a CardRow kind="chat" with its caption under it.
// The two overlays on it: the typed line is a copying SpeechBubble (edge, for the light ground) in place of ChatPicture's own
// user message, and each game's art is canon's, cropped square by the menu row.
const gsTyped = (say) => <GsCopyBubble wrap edge>{say}</GsCopyBubble>;
// `plain`: the chat's first line is an ordinary player message, with no copying.
const GsStartChat = ({ title, say, turns, caption, plain }) => (
  <figure className="mcp-chatfig hw-chatfig">
    <h3 className="mcp-t-card">{title}</h3>
    <DS.ChatPicture start="top" turns={[{ from: 'user', text: plain ? say : gsTyped(say) }, ...turns]} label={title + ' ' + say} />
    <figcaption>{caption}</figcaption>
  </figure>
);
const GsStart = () => {
  const gs = useGs();
  const d = GS_START_DELVE;
  return (
    <>
      <DS.CardRow kind="chat" title="Start" className="hw-start">
        <GsStartChat title="In any chat, type" say={gsPromptText({ kind: 'games' })}
          caption={<>Your AI shows you the games, and you pick one to play. <button type="button" className="gs-inlink" onClick={() => gs.go('games')}>See the games</button></>}
          turns={[{ from: 'ai', text: 'Here are today’s games. Pick one, or type a game’s name.', after: [{ type: 'menu', label: 'Today’s games', items: GS_START_GAMES.map((gid) => {
            const g = GS_GAMES[gid];
            return { name: g.name, line: g.blurb, art: GS_ART[g.art].svg, meta: gsStartTag(g) };
          }) }] }]} />
        <GsStartChat title="To go straight to one, type" say={gsPromptText({ kind: 'game', gid: 'delve' })}
          caption={<>Name a game, or a past edition, and your AI starts it. <button type="button" className="gs-inlink" onClick={() => gs.go(GS_GAMES.delve.route)}>Go to Delve</button></>}
          turns={[{ from: 'ai', text: ['**' + d.title + '**', d.first + d.rest], after: [{ type: 'entities', items: d.heroes, className: 'hw-heroes' }] }, ...d.more]} />
        <GsStartChat plain title="For a reminder or a hint, type" say="Remind me how accusing works in Accuse"
          caption={<>Ask your AI how a game works, or for a hint when you’re stuck. <button type="button" className="gs-inlink" onClick={() => gs.go(GS_GAMES.mystery.route)}>Go to Accuse</button></>}
          turns={[
            { from: 'ai', text: 'Every clue is already given, so you work it out from those. You get one accusation: who, with what and where. I’ll ask you to confirm it before it counts.' },
            { from: 'user', text: 'I’m stuck' },
            { from: 'ai', text: 'I can ask the game for a hint, which shows on your shared result. Or we can talk it through, and you do the working out. Which would you like?' },
            { from: 'user', text: 'A hint, please' },
            { from: 'ai', blocks: [{ type: 'clues', groups: [{ kind: 'Hint', facts: [{ text: 'Madame Zara was not in the costume tent.', new: true }] }] }], text: 'You have 1 hint left.' },
          ]} />
      </DS.CardRow>
      <p className="hw-chg"><GsAgainGlyph /><span>Change games whenever you like. In a new chat, type <b>Play After Pixels</b> again to pick up an unfinished game where you left off.</span></p>
    </>
  );
};
// The change-games line's mark, drawn like the system's line icons (1.75 stroke, square caps, mitred joins).
const GsAgainGlyph = () => (
  <svg className="mcp-ico hw-chg-ic" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" strokeLinejoin="miter">
    <path d="M19 12a7 7 0 1 1-2.1-5" /><path d="M17.5 3v4.2h-4.2" />
  </svg>
);

// Playing: a game from start to end, one StepCard a step, each with its still picture.
const GS_HW_PLAY = [
  ['Pick a game', 'Choose from your AI’s list, or ask by name.'],
  ['Play in the chat', 'Tell your AI your move. The game plays it out.'],
  ['Stop any time', 'Your game saves as you go. Come back later and carry on.'],
  ['Finish & share', 'The game keeps your record. Share it, or pick another game.'],
];

// ---- The page's top: the first thing a visitor lands on, so it shows the games rather than describing them. ----
// A band of game covers with the phrase to copy on it. No links: Setup follows straight after.
// no two neighbouring covers share a ground (forest, indigo, wine), across the repeat too; the first three are what a phone shows, so they lead with the strongest (Guess, Delve either side of the bubble).
const GS_TOP_ART = ['word', 'escape', 'delve', 'casebook', 'where', 'barrow', 'derelict', 'hunter', 'murder'];
// the band is one row of square covers, as many as fit; the row is cut at its edge, never squeezed or wrapped.
const GsBandCovers = () => <span className="hw-band-covers" aria-hidden="true">{[...GS_TOP_ART, ...GS_TOP_ART].map((a, i) => GS_ART[a] ? <span key={i} className="hw-band-cover" dangerouslySetInnerHTML={{ __html: GS_ART[a].svg }} /> : null)}</span>;
const GsTop = () => (
  <header className="hw-top2">
    <h1 className="gs-h1">How it works</h1>
    <p className="gs-lead">Add <b>After Pixels</b> once to ChatGPT, Claude or another AI app. Then, in any chat, type</p>
    <div className="hw-band">
      <span className="hw-band-games"><GsBandCovers /><span className="hw-band-on"><GsCopyBubble>{gsPromptText({ kind: 'games' })}</GsCopyBubble></span></span>
    </div>
    <p className="hw-t-after">Pick a game, and your AI plays it with you.</p>
  </header>
);
export const GsConnect = () => {
  const gs = useGs();
  return (
    <main className="gs-wrap gs-main">
      <GsTop />

      <section id="hw-setup" className="hw-sec">
        <GsSetup />
      </section>
      <section id="hw-start" className="hw-sec gs-stack-md">
        <GsStart />
      </section>
      <section id="hw-playing" className="hw-sec gs-stack-md">
        <h2 className="mcp-t-sec" tabIndex={-1}>Playing</h2>
        <DS.StepCards>
          {GS_HW_PLAY.map(([title, line], i) => <DS.StepCard key={title} art={<img src={'assets/how-it-works/step-' + (i + 1) + '.svg'} alt="" />} title={title} line={line} />)}
        </DS.StepCards>
        {/* The editions sentence and the Pass sentence stay in one paragraph: the first alone reads as all free. */}
        <p className="hw-more">Fresh games daily and weekly, and every past edition is there to play. Some games are free, and others give you their first edition free. Everything else comes with <button type="button" className="gs-inlink" onClick={() => gs.go('pass')}>the Pass</button>.</p>
      </section>
      <section className="hw-sec gs-stack-md" aria-labelledby="hw-who">
        <h2 id="hw-who" className="mcp-t-sec">Who does what</h2>
        <DS.Card className="hw-who">
          <div className="hw-who-row"><h3 className="mcp-t-card">Your AI</h3><p className="gs-muted">Your AI does the talking, and the game relies on it to pass each move on accurately. If your AI app lets you choose a model, a mid-range one does that reliably. The lightest may lose track of the game, and the top ones aren’t needed.</p></div>
          <div className="hw-who-row"><h3 className="mcp-t-card">The game engine</h3><p className="gs-muted">The game sets the rules, throws the dice and keeps your record. If your AI ever says otherwise, the game’s record is the one that counts.</p></div>
        </DS.Card>
        <p className="gs-small">Your AI never asks you to pay. Playing uses your own AI plan and counts towards its usage limits. We never charge for that usage.</p>
      </section>
      <div className="gs-band">
        <div className="gs-grid2">
          <section className="gs-stack-sm"><h2 className="mcp-t-card">Disconnecting</h2><p className="gs-muted">To disconnect, remove <b>After Pixels</b> where you added it. Your results and history stay in your account.</p></section>
          <section className="gs-stack-sm"><h2 className="mcp-t-card">Help</h2><p className="gs-muted">Stuck? Write to <a href={'mailto:' + GS_SUPPORT}>{GS_SUPPORT}</a> and tell us which app you use.</p></section>
        </div>
      </div>
    </main>
  );
};
