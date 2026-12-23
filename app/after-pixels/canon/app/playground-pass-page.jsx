// ============================================================================
// PLAYGROUND, not canon (branch candidate/pass-page-redesign): the Plans page led by Delve, told as a story you step through.
// One setting: what sits behind the chat. Open with ?pg=pass-page. The site's own top bar shows under the settings bar (main.jsx).
// Styles: app/playground-pass-page.css. To remove it: delete this file and its CSS, and their lines in main.jsx and canon.css.
// ============================================================================
import React from 'react';
import { DS, GS, GS_GAMES, useGs } from './gs-data.jsx';
import { GsArt } from './gs-parts.jsx';
import { GS_CHATS, GS_CHAT_MARK, GS_CHAT_BY } from './gs-chats.jsx';
import { gsPlans } from './gs-billing.jsx';
import { pgRegister, pgActive, usePgSetting } from './playground.jsx';

const SCENE = { src: 'assets/home-block-delve.jpg', alt: 'A knight in a plumed helm and orange cape on a ridge, looking at a tower burning against a large yellow sun' };

const Price = () => {
  const gs = useGs(); const plans = gsPlans(gs.review.cur);
  return (
    <div className="ppg-price">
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

const Hero = () => (
  <section className="ppg-hero">
    <div className="ppg-copy">
      <div className="ppg-text"><p className="gs-label">THE PASS</p>
        <h1 className="gs-h1">Every story, every puzzle, one price.</h1>
        <p className="ppg-sub">A new Delve to fight through each week, six puzzles a day, and everything we’ve released so far.</p></div>
      <Price />
    </div>
    <img className="ppg-scene" src={SCENE.src} alt={SCENE.alt} />
  </section>
);

// ---- One Delve in four moments, from its product page's sample run. Pick a moment, or read on with Next. ----
const BEATS = [
  { name: 'The call', line: 'Orcs have burned the watchtower. At dawn they march on the village.' },
  { name: 'The bridge', line: 'A plank snaps under your boot, so you try another way across.' },
  { name: 'The troll', line: 'You swing first. Then it swings back.' },
  { name: 'The orc chief', line: 'One last blow, and the war drums stop.' },
];
const Story = ({ ground }) => {
  const gs = useGs(); const [at, setAt] = React.useState(0); const last = at === BEATS.length - 1;
  const turns = GS_CHATS.delve[at].turns;
  return (
    <section className="gs-band" aria-labelledby="ppg-story-h">
      <div className="ppg-text"><h2 className="mcp-t-sec" id="ppg-story-h">Step into a Delve</h2>
        <p className="gs-muted">You say what you do. The dice decide how it goes, and your AI tells the story.</p></div>
      <div className="ppg-story">
        <ol className="ppg-beats">{BEATS.map((b, i) => (
          <li key={b.name}><button type="button" className={'ppg-beat' + (i === at ? ' is-open' : '')} aria-pressed={i === at} onClick={() => setAt(i)}>
            <span className="ppg-beat-n" aria-hidden="true">{i + 1}</span><span className="ppg-beat-t"><b>{b.name}</b><span>{b.line}</span></span></button></li>))}</ol>
        <p className="ppg-beat-line">{BEATS[at].line}</p>
        <div className={'ppg-stage is-' + ground}>
          <DS.ChatPicture key={at} turns={turns} mark={GS_CHAT_MARK} toolBy={GS_CHAT_BY} start="top" fill label={'Delve being played in a chat: ' + BEATS[at].name} />
        </div>
        <div className="ppg-next">{last ? <DS.Button variant="secondary" onClick={gs.startFree}>Play your first Delve free</DS.Button>
          : <DS.Button variant="secondary" onClick={() => setAt(at + 1)}>Next: {BEATS[at + 1].name}</DS.Button>}</div>
      </div>
    </section>
  );
};

// ---- What the Pass adds to Delve: more worlds. Titles are real editions; each line is shortened from that edition's own opening. ----
const WORLDS = [
  { tag: 'Free', name: 'Griffin’s Roost', line: 'The crown’s griffin is taken, and you’re the nearest sword the crown trusts.' },
  { tag: 'With the Pass', name: 'Cold Sleep', line: 'You wake on a drifting colony ship, years too early. The captain has stopped answering.' },
  { tag: 'Coming to the Pass', name: 'Neon Spire', line: 'Break into a megacorp’s tower and steal its secrets before it wipes them at dawn.' },
];
const Worlds = () => (
  <section className="gs-band" aria-labelledby="ppg-worlds-h">
    <div className="ppg-text"><h2 className="mcp-t-sec" id="ppg-worlds-h">Then a different world every week</h2>
      <p className="gs-muted">Your first Delve is free. The Pass opens all the others, old and new.</p></div>
    <ul className="ppg-worlds">{WORLDS.map((w) => (
      <li key={w.name}><span className="gs-small gs-muted">{w.tag}</span><h3 className="mcp-t-card">{w.name}</h3><p>{w.line}</p></li>))}</ul>
  </section>
);

// ---- What the Pass adds to a day. Names and art only: the games' own cards belong to Discover. ----
const Puzzles = () => (
  <section className="gs-band ppg-day" aria-labelledby="ppg-day-h">
    <div className="ppg-text"><h2 className="mcp-t-sec" id="ppg-day-h">Six puzzles a day, not two</h2>
      <p className="gs-muted">Guess and Accuse are free. The Pass adds these four, and lets you go back to any day you missed.</p></div>
    <ul className="ppg-four">{['where', 'chain', 'salvage', 'common'].map((k) => (
      <li key={k}><GsArt art={GS_GAMES[k].art} shape="square" /><b>{GS_GAMES[k].name}</b></li>))}</ul>
  </section>
);

export const PassPagePlayground = () => (
  <main className="gs-wrap gs-main ppg"><Hero /><Story ground={usePgSetting('ground') || 'plain'} /><Worlds /><Puzzles /><FreeBand /><Asks /></main>
);
export const passPagePgOn = () => { const d = pgActive(); return !!d && d.id === 'pass-page'; };
export function initPlaygroundPassPage() {
  pgRegister('pass-page', { id: 'pass-page', title: 'Pass page', settings: [
    { key: 'ground', kind: 'concept', label: 'Behind the chat', options: [
      { value: 'plain', label: '1. Plain behind the chat', state: 'fp-pass-page-signed-out' }, { value: 'wine', label: '2. Wine behind the chat', state: 'fp-pass-page-signed-out' }] }] });
}
