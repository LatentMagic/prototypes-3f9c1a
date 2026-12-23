// ============================================================================
// PLAYGROUND, not canon (branch candidate/pass-page-redesign): three takes on the Plans page, each grown from round 1's Shelf.
// 1 the shelf as one picture, 2 Delve leading the shelf, 3 a shelf you pick from, with the picked game played beside it.
// Open with ?pg=pass-page. The site's own top bar shows under the settings bar (main.jsx). Styles: app/playground-pass-page.css.
// To remove it: delete this file and its CSS, and their lines in main.jsx and canon.css.
// ============================================================================
import React from 'react';
import { DS, GS, GS_GAMES, useGs } from './gs-data.jsx';
import { GsArt } from './gs-parts.jsx';
import { GsCard } from './gs-pass-home.jsx';
import { GS_CHATS, GS_CHAT_MARK, GS_CHAT_BY, gscU } from './gs-chats.jsx';
import { gsPlans } from './gs-billing.jsx';
import { pgRegister, pgActive, usePgSetting } from './playground.jsx';

const DAILIES = ['where', 'chain', 'salvage', 'common'];
const turnsOf = (id, from, to) => GS_CHATS[id].slice(from, to).flatMap((c) => c.turns);
// A past edition is asked for in words, so its chat is the game's own opening with the asking line changed.
const missedTurns = () => [gscU('Play the Accuse I missed on Friday'), ...GS_CHATS.mystery[0].turns.slice(1)];

const Price = ({ row }) => {
  const gs = useGs(); const plans = gsPlans(gs.review.cur);
  return (
    <div className={'ppg-price' + (row ? ' is-row' : '')}>
      <p className="ppg-fig">{plans.yearly.price}<span> or {plans.monthly.price}</span></p>
      <div className="ppg-acts"><DS.Button onClick={() => gs.go('subscribe')}>Choose a plan</DS.Button></div>
      <p className="gs-small gs-muted">Full refund within 30 days. Cancel any time. {GS.tax}.</p>
    </div>
  );
};

const FreeBand = () => {
  const gs = useGs();
  return (
    <section className="gs-band ppg-free" aria-labelledby="ppg-free-h">
      <div className="ppg-free-art" aria-hidden="true">{['word', 'mystery', 'delve'].map((k) => <GsArt key={k} art={GS_GAMES[k].art} shape="square" />)}</div>
      <div className="ppg-text"><h2 className="mcp-t-sec" id="ppg-free-h">Free with an account</h2>
        <p className="gs-muted">Guess and Accuse every day, and your first Delve. Your streaks, history and achievements are free too, and stay yours.</p></div>
      <DS.TextLink onClick={gs.startFree}>Start free</DS.TextLink>
    </section>
  );
};
const ASKS = [
  ['What do I need to play?', 'An AI app you already use, such as ChatGPT or Claude. One Pass works in all of them.'],
  ['What if I cancel?', 'You keep the Pass to the end of the time you paid for.'],
  ['Do new games cost more?', 'No. A new game comes with the Pass on the day it opens.'],
  ['Where do I pay?', 'Only on this site. Your AI will never ask you to pay.'],
];
const Asks = () => (
  <section className="gs-band" aria-labelledby="ppg-ask-h">
    <h2 className="mcp-t-sec" id="ppg-ask-h">Before you choose</h2>
    <dl className="ppg-asks">{ASKS.map(([q, a]) => <div key={q}><dt>{q}</dt><dd className="gs-muted">{a}</dd></div>)}</dl>
  </section>
);

// ---- 1. The shelf as one picture: Delve large, the four Pass puzzles beside it. Colour sits here and in the free band only. ----
const Tile = ({ id, big }) => {
  const gs = useGs(); const g = GS_GAMES[id];
  return (
    <button type="button" className={'ppg-tile mcp-art-host gs-host' + (big ? ' is-big' : '')} onClick={() => gs.go(g.route)}>
      <GsArt art={g.art} shape="square" /><span className="ppg-tile-n">{g.name}</span>
    </button>
  );
};
const Shelf = () => (
  <>
    <section className="ppg-hero">
      <div className="ppg-copy">
        <h1 className="gs-h1">Every game, and every day you missed.</h1>
        <p className="ppg-sub">A new Delve every week, four more puzzles every day, and everything we’ve released so far.</p>
        <Price />
      </div>
      <div className="ppg-mosaic"><Tile id="delve" big />{DAILIES.map((k) => <Tile key={k} id={k} />)}</div>
    </section>
    <section className="gs-band">
      <DS.CardRow kind="chat" title="In your chat">
        {[['Delve', turnsOf('delve', 1, 2), 'A new world every week. Say what you do, and the dice decide.'],
          ['Where', turnsOf('where', 1, 2), 'Four more puzzles every day. In Where, you find the hidden country.'],
          ['Accuse', missedTurns(), 'Ask for a day you missed, and play it whenever you like.']].map(([n, t, cap]) => (
          <figure key={n} className="mcp-chatfig"><DS.ChatPicture turns={t} mark={GS_CHAT_MARK} toolBy={GS_CHAT_BY} start="top" label={n + ' being played in a chat'} /><figcaption>{cap}</figcaption></figure>))}
      </DS.CardRow>
    </section>
  </>
);

// ---- 2. Delve leads: its scene and its chat side by side, then the daily puzzles as the site's own cards. ----
const Lead = () => {
  const gs = useGs();
  return (
    <>
      <section className="ppg-head">
        <div className="ppg-text"><h1 className="gs-h1">The whole library, for one price.</h1>
          <p className="ppg-sub">Every game we make, every day it comes out, and every day before that.</p></div>
        <Price row />
      </section>
      <section className="ppg-lead" aria-labelledby="ppg-lead-h">
        <div className="ppg-scene"><img src="assets/home-block-delve.jpg" alt="A knight in a plumed helm and orange cape on a ridge, looking at a tower burning against a large yellow sun" />
          <div className="ppg-scene-t"><span className="gs-label">A NEW WORLD EVERY WEEK</span><h2 className="mcp-t-sec" id="ppg-lead-h">Delve</h2>
            <p>Pick a hero and say what you do. Your AI runs the world, and you fight room by room to the villain.</p>
            <DS.TextLink onClick={() => gs.go('delve')}>See Delve</DS.TextLink></div></div>
        <div className="ppg-lead-chat"><DS.ChatPicture turns={turnsOf('delve', 1, 3)} mark={GS_CHAT_MARK} toolBy={GS_CHAT_BY} start="top" fill label="A Delve run being played in a chat" /></div>
      </section>
      <section className="gs-band">
        <DS.CardRow title="Four more puzzles every day" className="gs-row4">{DAILIES.map((k) => <GsCard key={k} id={k} />)}</DS.CardRow>
        <p className="gs-muted ppg-after">Missed a day? Every past puzzle and every past Delve is there to go back to.</p>
      </section>
    </>
  );
};

// ---- 3. Pick from the shelf: the picked game is played on its own ground, so one colour shows at a time. ----
const PICKS = [
  { id: 'delve', line: 'A new world to fight through every week', turns: () => turnsOf('delve', 1, 3) },
  { id: 'where', line: 'Find the hidden country', turns: () => turnsOf('where', 1, 2) },
  { id: 'chain', line: 'Fill in the words that link two ends', turns: () => turnsOf('chain', 0, 2) },
  { id: 'salvage', line: 'Raise five wrecks from the sea bed', turns: () => turnsOf('salvage', 0, 2) },
  { id: 'common', line: 'Work out what the clues share', turns: () => turnsOf('common', 0, 2) },
  { id: 'missed', art: 'murder', name: 'A day you missed', line: 'Go back to any puzzle or Delve', turns: missedTurns },
];
const GROUND = { delve: 'wine', where: 'forest', chain: 'wine', salvage: 'indigo', common: 'indigo', missed: 'wine' };
const Pick = () => {
  const [open, setOpen] = React.useState('delve'); const at = PICKS.find((p) => p.id === open);
  const nameOf = (p) => p.name || GS_GAMES[p.id].name;
  return (
    <>
      <section className="ppg-head">
        <div className="ppg-text"><h1 className="gs-h1">All of this comes with the Pass.</h1>
          <p className="ppg-sub">Pick one to see it played.</p></div>
        <Price row />
      </section>
      <section className="ppg-pick" aria-label="What comes with the Pass">
        <div className="ppg-list">{PICKS.map((p) => (
          <button key={p.id} type="button" className={'ppg-opt mcp-art-host gs-host' + (p.id === open ? ' is-open' : '')} aria-pressed={p.id === open} onClick={() => setOpen(p.id)}>
            <span className="ppg-opt-art" aria-hidden="true"><GsArt art={p.art || GS_GAMES[p.id].art} shape="square" /></span>
            <span className="ppg-opt-t"><b>{nameOf(p)}</b><span>{p.line}</span></span>
          </button>))}</div>
        <div className={'ppg-stage is-' + GROUND[open]}><DS.ChatPicture key={open} turns={at.turns()} mark={GS_CHAT_MARK} toolBy={GS_CHAT_BY} start="top" fill label={nameOf(at) + ' being played in a chat'} /></div>
      </section>
    </>
  );
};

const VIEWS = { 1: Shelf, 2: Lead, 3: Pick };
export const PassPagePlayground = () => {
  const View = VIEWS[usePgSetting('take')] || Shelf;
  return <main className="gs-wrap gs-main ppg"><View /><FreeBand /><Asks /></main>;
};
export const passPagePgOn = () => { const d = pgActive(); return !!d && d.id === 'pass-page'; };
export function initPlaygroundPassPage() {
  pgRegister('pass-page', { id: 'pass-page', title: 'Pass page', settings: [
    { key: 'take', kind: 'concept', label: 'Take', options: [
      { value: '1', label: '1. The shelf in one picture', state: 'fp-pass-page-signed-out' }, { value: '2', label: '2. Delve leads', state: 'fp-pass-page-signed-out' }, { value: '3', label: '3. Pick one, see it played', state: 'fp-pass-page-signed-out' }] }] });
}
