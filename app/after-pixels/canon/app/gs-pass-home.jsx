// After Pixels — Home, and the Pass mark on the game cards.
// Declares GsHome, GsCard / GsGameCard and GsPick (the Home and the cards every card row draws).
// GsHome is canon's with the Pass section gone: the Pass is a card first in Available games, and the row's line says what's free;
// the hero, Coming soon and What's new are canon's. GsTile (gs-parts.jsx) is the one tile, for the wall and tile rows.

// The Pass mark is the design system's: GameCard, GamePick and GameTile draw it on the picture when `pass`
// is set. Set for Pass-only games, for a player without the Pass. The mark is its own control: it opens Plans (`pass`).
// The Free and "First … free" tags come off the cards; the Pass is never a tag. A game whose first edition is free carries
// First free in the Pass mark's corner instead (cprFirstFree), and a game out for now carries Coming soon there (GS_GAMES soon).
import React from 'react';
import { GS_GAMES, useGs, DS, GS_ART, GS, GS_NAME, GS_SOON } from './gs-data.jsx';
import { GsArt, useGsArtHost, gsKeepLast, GsTagList, GsSoonCard } from './gs-parts.jsx';
import { GS_HERO_CHAT, GS_CHAT_MARK, GS_CHAT_BY } from './gs-chats.jsx';
import { GS_HOME_GAMES, GsFeature, GsHomeBlock, GsWhatsNew } from './gs-home.jsx';
import { GsAiLogo, GS_LISTED_TILES } from './gs-connect.jsx';
import { gsPlans } from './gs-billing.jsx';
import { cprLocked, cprFirstFree, cprPassLine, CPR_SHOWN, CPR_STAGE } from './gs-pass-store.jsx';

const cprTags = (k) => GS_GAMES[k].tags.filter((t) => t !== 'FREE' && t !== 'FIRST' && t !== 'PASS');
const CprArt = ({ host, id, shape }) => <div ref={host}><GsArt art={GS_GAMES[id].art} shape={shape} /></div>;
// A Coming soon game's card is not a way in: no stretched link, no art host, so nothing moves or reacts. Its name is plain text.
const cprTitle = (gs, g) => (g.soon ? g.name : <button type="button" className="gs-titlebtn mcp-art-link" onClick={() => gs.go(g.route)}>{g.name}</button>);
export const GsCard = ({ id, mark }) => {
  const gs = useGs(); const host = useGsArtHost(); const g = GS_GAMES[id];
  return (
    <DS.GameCard className={g.soon ? 'gs-host' : 'mcp-art-host gs-host'} soon={!!g.soon} first={cprFirstFree(gs, id)}
      art={<CprArt host={g.soon ? undefined : host} id={id} shape="wide" />} pass={cprLocked(gs, id)} onPass={() => gs.go('pass')}
      title={cprTitle(gs, g)}
      mark={mark && <DS.Tag kind="daily" icon="check">{mark}</DS.Tag>}
      blurb={gsKeepLast(g.blurb)}
      tags={<GsTagList tags={cprTags(id)} ed={g.ed} />} />
  );
};
export const GsGameCard = GsCard;
export const GsPick = ({ id, label }) => {
  const gs = useGs(); const host = useGsArtHost(); const g = GS_GAMES[id];
  return (
    <DS.GamePick className={g.soon ? 'gs-host' : 'mcp-art-host gs-host'} soon={!!g.soon} first={cprFirstFree(gs, id)}
      art={<CprArt host={g.soon ? undefined : host} id={id} shape="wide" />} pass={cprLocked(gs, id)} onPass={() => gs.go('pass')}
      label={label}
      title={cprTitle(gs, g)}
      blurb={gsKeepLast(g.blurb)}
      tags={<GsTagList tags={cprTags(id)} ed={g.ed} />} />
  );
};

// The line under Available games: what's free, from the staging (a third free daily reads "Three" with no copy edit), then "the Pass" as its only link.
const CprHomeLine = () => {
  const gs = useGs(); const c = cprPassLine();
  return <>{c.p1.replace(/ with your account\. $/, ' free. ').replace(/(he) start of select games/i, '$1 first edition of select games')}{c.p1 ? 'Everything else' : 'Everything'} comes with <button type="button" className="gs-inlink" onClick={() => gs.go('pass')}>the Pass</button>.</>;
};
// the Pass card is first in the row, so a phone shows it without scrolling. The whole card opens Plans; the price is plain text in the chip line.
// Salvage's board is too fine to read at mosaic size, so Guess takes its place (owner, 2026-10-21).
// no square shares its ground colour with the one beside or above it (four to a row).
const cprMix = (ids) => {
  const ground = (k) => (GS_ART[GS_GAMES[k].art] || {}).ground; const out = []; const used = ids.map(() => false);
  const ok = (k, i) => !((i % 4 && ground(out[i - 1]) === ground(k)) || (i >= 4 && ground(out[i - 4]) === ground(k)));
  const fill = (i) => {
    if (i === ids.length) return true;
    for (let j = 0; j < ids.length; j++) if (!used[j] && ok(ids[j], i)) { used[j] = true; out[i] = ids[j]; if (fill(i + 1)) return true; used[j] = false; }
    return false;
  };
  return fill(0) ? out.slice() : ids;
};
let CPR_MOSAIC;
const CprPassCard = () => {
  const gs = useGs(); const plans = gsPlans(gs.review.cur); const host = useGsArtHost(); const go = () => gs.go('pass');
  return (
    <DS.GameCard className="mcp-art-host gs-host cpr-pcard"
      art={<div ref={host} className="cpr-mosaic" aria-hidden="true" onClick={go}>{CPR_MOSAIC.map((k) => <GsArt key={k} art={GS_GAMES[k].art} shape="square" />)}</div>}
      title={<button type="button" className="gs-titlebtn mcp-art-link" onClick={go}><DS.Icon name="lock" size={18} className="cpr-lock" />The Pass<span className="cpr-chev" aria-hidden="true"><DS.Icon name="down" size={18} style={{ transform: 'rotate(-90deg)' }} /></span></button>}
      blurb="Every game, every edition."
      tags={<span className="cpr-price"><span>{plans.monthly.price}</span> or <span>{plans.yearly.price}</span><span className="cpr-tax">{GS.tax}</span></span>} />
  );
};

export const GsHome = () => {
  const gs = useGs(); const field = React.useRef(null);
  React.useEffect(() => {
    const f = field.current; if (!f) return undefined;
    const on = (e) => { if (e.pointerType !== 'mouse' && e.target.closest('.gs-hero-name, .gs-hero-delve-art')) f.classList.add('is-on'); };
    const off = () => f.classList.remove('is-on'); const ends = ['pointerup', 'pointercancel', 'pointerleave'];
    f.addEventListener('pointerdown', on); ends.forEach((t) => f.addEventListener(t, off));
    return () => { f.removeEventListener('pointerdown', on); ends.forEach((t) => f.removeEventListener(t, off)); };
  }, []);
  return (
    <main className="gs-wrap gs-main gs-home">
      <section className="gs-hero3">
        <div className="gs-hero-copy">
          <p className="gs-label">THE AI GAMING PLATFORM</p>
          <h1 className="gs-h1 gs-h1-home"><span>Your AI does the talking.</span> <span>The game keeps the score.</span></h1>
          <p className="gs-hero-sub">Play daily puzzles and adventures. The game holds the rules, the dice and your record.</p>
          <div className="gs-hero-act">
            <DS.Button onClick={gs.startFree}>Start free</DS.Button>
            <DS.Button variant="secondary" onClick={gs.goHow}>See how it works</DS.Button>
          </div>
          <div className="gs-works">
            <span className="gs-label gs-works-head">LISTED IN</span>
            <div className="gs-works-tiles">
              {GS_LISTED_TILES.map((t) => (
                <button key={t.id} type="button" className="gs-works-tile" onClick={() => gs.go('connect', { app: t.id })}>
                  <GsAiLogo ai={t.id} size={24} /><span>{t.name}</span>
                </button>
              ))}
            </div>
            <p className="gs-small gs-muted">Using another AI app? <button type="button" className="gs-inlink gs-nowrap" onClick={() => gs.go('connect', { app: 'other' })}>See how to add it</button></p>
          </div>
        </div>
        {/* The pattern stands whichever game it shows: one game's art, its schedule caption, a sample chat. */}
        <div className="gs-hero-field mcp-art-host" ref={field}>
          <div className="gs-hero-delve-art" aria-hidden="true" onClick={() => gs.go(GS_GAMES.delve.route)}><GsArt art="delve" shape="banner" /></div>
          <button type="button" className="gs-hero-name" onClick={() => gs.go(GS_GAMES.delve.route)}>
            <span className="gs-label">A NEW RUN EVERY WEEK</span>
            <span className="gs-hero-name-t">{GS_GAMES.delve.name} <DS.Icon name="down" size={20} style={{ transform: 'rotate(-90deg)' }} /></span>
          </button>
          <DS.ChatPlayback turns={GS_HERO_CHAT} loop mark={GS_CHAT_MARK} toolBy={GS_CHAT_BY} height={340} width={480} label="A Delve run being played in a chat" />
        </div>
      </section>

      <section className="gs-band">
        {/* the free line sits under the cards (the user, 2026-11-11: "yes it will be part of our home work"), so the row's arrows
            share the title line right above the cards and the line never shares a line with them. */}
        <DS.CardRow title="Available games" className="gs-row4">
          {[<CprPassCard key="pass" />, ...GS_HOME_GAMES.map((k) => <GsFeature key={k} id={k} />)]}
        </DS.CardRow>
        {/* Maybe reintroduced within further design work around Coming soon (the user, 2026-11-11: "This is not in the platform,
            and it's disrupting our design"). */}
        {/* <div className="gs-grid2">{GS_SOON.map((g) => <GsSoonCard key={g.name} g={g} />)}</div> */}
        <div className="gs-home-after">
          <p className="gs-muted gs-pu-wrap">{<CprHomeLine />}</p>
          <div><DS.TextLink onClick={() => gs.go('games')}>All games</DS.TextLink></div>
          {/* The purchase line lives on the Plans page, under Choose a plan, not here (the user, 2026-11-18). */}
        </div>
      </section>

      <GsHomeBlock />

      <GsWhatsNew />
    </main>
  );
};

// Load-time code, run by main.jsx in index.html's old tag order.
export function initGsPassHome() {
CPR_MOSAIC = cprMix(CPR_SHOWN.filter((k) => CPR_STAGE[k] === 'pass').map((k) => (k === 'salvage' ? 'word' : k)).slice(0, 8));
}
