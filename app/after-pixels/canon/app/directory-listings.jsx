// ============================================================================
// Directory listings (PROTOTYPE REVIEW AID, not product UI). Droppable module.
// Full-screen mocks of After Pixels' listing in each AI app marketplace: the Claude
// connector directory, the ChatGPT plugins page, the Grok plugin marketplace, and a Muse
// slot not yet written. Each is in its marketplace's own look (an exception to the
// design law for these routes only) and shows only what that page shows a person.
// Listing text names no price or Pass and no one assistant, and speaks the platform's own
// words: its hero, its grouping (daily puzzles, Delve's weekly run) and the phrases a player
// types. It never counts or lists the games, so a game added needs no listing edit; Accuse
// and Delve are named as examples, so retiring either one does.
// Absent ⇒ the routes render nothing and the register group is not there.
// ============================================================================
import React from 'react';
import { useGs } from './gs-data.jsx';

const DL_PHONE = 768;
// The listing icon is the brand pack's App Store icon (the mark on the opaque dark tile),
// copied in unchanged; each page crops it to its own corner shape.
const DL_ICON = 'assets/app-store-icon-1024.png';
const dlIconImg = (size, radius) => <img src={DL_ICON} alt="" width={size} height={size} style={{ display: 'block', width: size, height: size, borderRadius: radius }} />;

// Fonts and the few rules that cannot be inline (focus, scrollbars), added once.
(function dlHead() {
  if (document.getElementById('dl-head')) return;
  const l = document.createElement('link');
  l.id = 'dl-head'; l.rel = 'stylesheet';
  l.href = 'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Source+Serif+4:opsz,wght@8..60,400&display=swap';
  document.head.appendChild(l);
  const s = document.createElement('style');
  s.textContent = '.dl-page :focus-visible{outline:2px solid #0B0B0B;outline-offset:2px}'
    + '.dl-page button{font:inherit;color:inherit}'
    + '.dl-page a:hover{text-decoration-thickness:2px}'
    + '.dl-scroll{scrollbar-width:none}.dl-scroll::-webkit-scrollbar{display:none}';
  document.head.appendChild(s);
})();

const dlSvg = (d, size = 20, sw = 1.6) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
);
const DL_I = {
  back: <path d="M19 12H5M11 6l-6 6 6 6" />,
  link: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  out: <path d="M7 17 17 7M8 7h9v9" />,
  prev: <path d="M15 6l-6 6 6 6" />,
  next: <path d="M9 6l6 6-6 6" />,
  ext: <><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  panel: <><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M9 4v16" /></>,
  pen: <><path d="M12 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" /><path d="M17.5 3.5a2.1 2.1 0 0 1 3 3L12 15l-4 1 1-4z" /></>,
  images: <><rect x="3" y="7" width="13" height="13" rx="2" /><path d="M8 4h11a2 2 0 0 1 2 2v11" /><path d="m3 17 4-4 5 5" /></>,
  plugin: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="3.5" /><path d="M15.5 12v1.5a2 2 0 0 0 4 0V12" /></>,
  scope: <><path d="m4 15 9-6 2 3-9 6z" /><path d="m13 9 3-2 3 4-3 2" /><path d="M9 18l-2 3M11 17l2 4" /></>,
  plans: <><path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" /><path d="M12 9v6M9 12h6" /></>,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" /></>,
  help: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="m5.6 5.6 3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
};
const dlIcon = (n, size, sw) => dlSvg(DL_I[n], size, sw);
const useDlPhone = () => { const gs = useGs(); return gs.width < DL_PHONE; };
// Lines named here render bold; no character changes.
const dlText = (text, heads) => text.split('\n').map((l, i) => (
  <React.Fragment key={i}>{i > 0 ? '\n' : null}{heads.includes(l) ? <strong style={{ fontWeight: 600 }}>{l}</strong> : l}</React.Fragment>
));
const DL_HEADS = ['What you can play', 'How it works'];
// The one description Claude and ChatGPT both carry (ChatGPT 4,000 characters, Claude 2,000).
// Each listing names its own host: a store page is specific to where it sits.
const dlDesc = (host) => `Your AI does the talking. The game keeps the score.\n\nDaily puzzles and weekly adventures, played in ${host}.\n\nWhat you can play\n• A new puzzle every day, from a hidden word to a murder: Guess, Where, Salvage, Chain, Common and Accuse.\n• A new dungeon crawl every week, with ${host} as Game Master and you as the hero: Delve.\n\nHow it works\n• Add After Pixels once, then sign in or make an account.\n• Type "Play After Pixels" to see today's games, or name one: "Play Delve on After Pixels".\n• Tell ${host} your move in your own words. The game plays it out.\n• Games save as you go, so you can carry on in a new chat.`;
const DL_SITE = 'https://www.afterpixels.com';
const DL_SERVER = 'https://play.afterpixels.com';

// ---- Claude connector directory --------------------------------------------------
const DLC = { page: '#F9F9F7', head: '#FCFCFB', ink: '#0B0B0B', grey: '#52514E', label: '#898781', line: '#E1E1DF', link: '#184F95', chip: '#EDEDEB', clay: '#D97757',
  sans: '"Instrument Sans", ui-sans-serif, system-ui, sans-serif', serif: '"Source Serif 4", Georgia, serif', mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' };
const DLC_ONELINER = 'Daily puzzles and weekly adventures, played in Claude.';
// The page reads the tool names from the server; these are the platform's eleven.
const DLC_TOOLS = ['games_abandon', 'games_editions', 'games_hint', 'games_library', 'games_look', 'games_manual', 'games_move', 'games_read', 'games_share', 'games_start', 'games_stop'];

const dlcS = {
  page: { minHeight: '100%', flex: 1, background: DLC.page, color: DLC.ink, font: '400 16px/1.5 ' + DLC.sans, WebkitFontSmoothing: 'antialiased' },
  head: { background: DLC.head, height: 52, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px' },
  headPhone: { background: DLC.head, padding: '8px 16px 0' },
  brand: { display: 'flex', alignItems: 'center', gap: 6, fontFamily: DLC.serif, fontSize: 22, letterSpacing: '-0.01em', color: DLC.ink },
  headRight: { display: 'flex', alignItems: 'center', gap: 24 },
  copy: { display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 0, padding: 0, fontSize: 15, cursor: 'pointer' },
  signIn: { height: 30, padding: '0 10px', background: '#fff', border: '1px solid ' + DLC.line, borderRadius: 6, fontSize: 14, cursor: 'pointer' },
  col: { maxWidth: 960, margin: '0 auto', padding: '0 24px' },
  colPhone: { padding: '0 16px' },
  back: { display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 15, color: DLC.ink, textDecoration: 'none', marginTop: 28 },
  titleGrid: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 288px', columnGap: 32, alignItems: 'center', marginTop: 16, paddingBottom: 28, borderBottom: '1px solid ' + DLC.line },
  titleLeft: { display: 'flex', gap: 20, alignItems: 'center', minWidth: 0 },
  tile: { width: 80, height: 80, flex: 'none', borderRadius: 8, overflow: 'hidden' },
  nameRow: { display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  name: { margin: 0, fontFamily: DLC.serif, fontWeight: 400, fontSize: 44, lineHeight: 1.1, letterSpacing: '-0.01em' },
  namePhone: { margin: 0, fontFamily: DLC.serif, fontWeight: 400, fontSize: 24, lineHeight: 1.2 },
  tag: { background: DLC.chip, borderRadius: 6, fontSize: 14, lineHeight: '20px', padding: '4px 12px', color: DLC.grey },
  tagPhone: { background: DLC.chip, borderRadius: 6, fontSize: 12, lineHeight: '16px', padding: '2px 8px', color: DLC.grey },
  oneLiner: { margin: '4px 0 0', color: DLC.grey, fontSize: 16, lineHeight: '24px', textWrap: 'pretty' },
  add: { height: 40, padding: '0 16px', background: DLC.ink, color: '#fff', border: 0, borderRadius: 8, fontSize: 16, fontWeight: 500, cursor: 'pointer', justifySelf: 'start' },
  notice: { display: 'flex', gap: 12, alignItems: 'flex-start', marginTop: 28, background: DLC.head, border: '1px solid ' + DLC.line, borderRadius: 12, padding: '16px 20px', fontSize: 15, lineHeight: '20px' },
  noticeIcon: { flex: 'none', marginTop: 0, color: DLC.grey, display: 'flex' },
  a: { color: DLC.link, textDecoration: 'underline', textUnderlineOffset: 3 },
  body: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 288px', columnGap: 32, marginTop: 36 },
  desc: { margin: 0, whiteSpace: 'pre-wrap', fontSize: 16, lineHeight: '26px', textWrap: 'pretty' },
  toolsH: { margin: '64px 0 20px', fontSize: 22, fontWeight: 400, lineHeight: '28px' },
  tools: { display: 'grid', gridTemplateColumns: '1fr 1fr', gridTemplateRows: 'repeat(6, auto)', gridAutoFlow: 'column', gap: '8px 16px', justifyItems: 'start' },
  toolsPhone: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gridTemplateRows: 'repeat(6, auto)', gridAutoFlow: 'column', gap: '8px 16px', justifyItems: 'start' },
  tool: { background: DLC.chip, borderRadius: 6, padding: '4px 12px', fontSize: 14, lineHeight: '20px', color: DLC.grey, maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  facts: { display: 'flex', flexDirection: 'column', gap: 24 },
  label: { fontSize: 13, lineHeight: '16px', letterSpacing: '0.04em', textTransform: 'uppercase', color: DLC.label, marginBottom: 6 },
  value: { fontSize: 15, lineHeight: '22px' },
  chips: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  chip: { background: '#fff', border: '1px solid ' + DLC.line, borderRadius: 6, padding: '2px 8px', fontSize: 14, lineHeight: '20px' },
  url: { fontFamily: DLC.mono, fontSize: 14, lineHeight: '20px', overflowWrap: 'anywhere' },
  more: { display: 'flex', flexDirection: 'column', gap: 4 },
  outLink: { color: DLC.link, textDecoration: 'underline', textUnderlineOffset: 3, display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 15, width: 'fit-content' },
  rule: { border: 0, borderTop: '1px solid ' + DLC.line, margin: '56px 0 40px' },
  factsPhone: { display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 16 },
  foot: { textAlign: 'center', color: DLC.grey, fontSize: 14, lineHeight: '18px', padding: '80px 16px 48px', textWrap: 'pretty' },
  footA: { color: DLC.grey, textDecoration: 'underline', textUnderlineOffset: 3 },
};
const dlNoGo = (e) => e.preventDefault();

const DlClaudeMark = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" stroke={DLC.clay} strokeWidth="2.4" strokeLinecap="round">
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a, i) => (
      <line key={a} x1="12" y1="12" x2="12" y2={i % 2 ? 3.5 : 1.5} transform={'rotate(' + (a + (i % 3) * 4) + ' 12 12)'} />
    ))}
  </svg>
);

const DlcFact = ({ label, children }) => (
  <div><div style={dlcS.label}>{label}</div>{children}</div>
);
const DlcOut = ({ title, children }) => (
  <a href="#" title={title} onClick={dlNoGo} style={dlcS.outLink}>{children}{dlIcon('out', 16, 1.8)}</a>
);
const DlcFacts = ({ phone }) => {
  const made = <DlcFact label="Made by"><DlcOut>Harness Intent Ltd</DlcOut></DlcFact>;
  const cats = <DlcFact label="Categories"><div style={dlcS.chips}><span style={dlcS.chip}>Games</span><span style={dlcS.chip}>Problems &amp; puzzles</span></div></DlcFact>;
  const sign = <DlcFact label="Sign-in"><div style={dlcS.value}>Required</div></DlcFact>;
  // The directory stamps the date when the listing is published.
  const added = <DlcFact label="Date added"><div style={{ ...dlcS.value, color: DLC.grey }}>Set when published</div></DlcFact>;
  const url = <DlcFact label="Connector URL"><div style={dlcS.url}>{DL_SERVER}</div></DlcFact>;
  const more = (
    <DlcFact label="More info">
      <div style={dlcS.more}>
        <DlcOut title={DL_SITE + '/how-it-works'}>Documentation</DlcOut>
        <DlcOut title="support@afterpixels.com">Support</DlcOut>
        <DlcOut title={DL_SITE + '/privacy'}>Privacy Policy</DlcOut>
      </div>
    </DlcFact>
  );
  if (phone) return (
    <div style={dlcS.factsPhone}>
      <div style={dlcS.facts}>{made}{cats}{sign}</div>
      <div style={dlcS.facts}>{added}{url}{more}</div>
    </div>
  );
  return <div style={dlcS.facts}>{made}{cats}{sign}{added}{url}{more}</div>;
};

const DlcTools = ({ phone }) => (
  <section>
    <h2 style={phone ? { ...dlcS.toolsH, marginTop: 48 } : dlcS.toolsH}>Tools</h2>
    <div style={phone ? dlcS.toolsPhone : dlcS.tools}>
      {DLC_TOOLS.map((t) => <span key={t} style={dlcS.tool}>{t}</span>)}
    </div>
  </section>
);

export const DlClaudeListing = () => {
  const phone = useDlPhone();
  const notice = (
    <div style={phone ? { ...dlcS.notice, marginTop: 28, padding: '16px 16px' } : dlcS.notice}>
      <span style={dlcS.noticeIcon}>{dlIcon('info', 16)}</span>
      <p style={{ margin: 0 }}>Community connectors have undergone automated reviews but aren&rsquo;t verified by Anthropic. We don&rsquo;t control the tools they make available and can&rsquo;t guarantee they&rsquo;ll work as intended or won&rsquo;t change, so only connect developers you trust. <a href="#" onClick={dlNoGo} style={dlcS.a}>Learn more</a>.</p>
    </div>
  );
  const desc = <p style={dlcS.desc}>{dlText(dlDesc('Claude'), DL_HEADS)}</p>;
  return (
    <main className="dl-page" style={dlcS.page} aria-label="Directory listing mock: Claude connector">
      {phone ? (
        <header style={dlcS.headPhone}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <span style={dlcS.brand}><DlClaudeMark />Claude</span>
            <button type="button" style={dlcS.signIn}>Sign in</button>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '8px 22px 8px 0' }}>
            <button type="button" aria-label="Copy link" style={dlcS.copy}>{dlIcon('link', 20)}</button>
          </div>
        </header>
      ) : (
        <header style={dlcS.head}>
          <span style={dlcS.brand}><DlClaudeMark />Claude</span>
          <div style={dlcS.headRight}>
            <button type="button" style={dlcS.copy}>{dlIcon('link', 18)}Copy link</button>
            <button type="button" style={dlcS.signIn}>Sign in</button>
          </div>
        </header>
      )}
      <div style={phone ? dlcS.colPhone : dlcS.col}>
        <a href="#" onClick={dlNoGo} style={phone ? { ...dlcS.back, marginTop: 20 } : dlcS.back}>{dlIcon('back', 16, 1.8)}Directory</a>
        {phone ? (
          <div style={{ marginTop: 16, paddingBottom: 28, borderBottom: '1px solid ' + DLC.line }}>
            <div style={dlcS.tile}>{dlIconImg(80, 8)}</div>
            <div style={{ ...dlcS.nameRow, marginTop: 16 }}>
              <h1 style={dlcS.namePhone}>After Pixels</h1>
              <span style={dlcS.tagPhone}>Community</span>
            </div>
            <p style={dlcS.oneLiner}>{DLC_ONELINER}</p>
            <button type="button" style={{ ...dlcS.add, marginTop: 16 }}>Sign in to add</button>
          </div>
        ) : (
          <div style={dlcS.titleGrid}>
            <div style={dlcS.titleLeft}>
              <div style={dlcS.tile}>{dlIconImg(80, 8)}</div>
              <div style={{ minWidth: 0 }}>
                <div style={dlcS.nameRow}>
                  <h1 style={dlcS.name}>After Pixels</h1>
                  <span style={dlcS.tag}>Community</span>
                </div>
                <p style={dlcS.oneLiner}>{DLC_ONELINER}</p>
              </div>
            </div>
            <button type="button" style={dlcS.add}>Sign in to add</button>
          </div>
        )}
        {notice}
        {phone ? (
          <div style={{ marginTop: 36 }}>
            {desc}
            <DlcTools phone />
            <hr style={dlcS.rule} />
            <DlcFacts phone />
          </div>
        ) : (
          <div style={dlcS.body}>
            <div style={{ minWidth: 0 }}>{desc}<DlcTools /></div>
            <aside><DlcFacts /></aside>
          </div>
        )}
      </div>
      <p style={dlcS.foot}>Submission to the Directory is governed by the <a href="#" onClick={dlNoGo} style={dlcS.footA}>Software Directory Terms</a>; use of Connectors is governed by your <a href="#" onClick={dlNoGo} style={dlcS.footA}>relevant terms</a>.</p>
    </main>
  );
};

// ---- ChatGPT plugins page ----------------------------------------------------------
const DLG = { ink: '#0D0D0D', grey: '#5D5D5D', line: '#E5E5E5', sel: '#ECECEC', blue: '#1F43B1',
  sans: '-apple-system, BlinkMacSystemFont, Inter, "Segoe UI", Helvetica, Arial, sans-serif' };
// Example prompts start from the phrases a player types on the platform, "Play After Pixels"
// and "Play {game name} on After Pixels"; the first adds what it does, since typing it shows
// today's games. A copyable prompt carries no full stop.
const DLG_PROMPTS = ['Play After Pixels and show me today\'s games', 'Play Accuse on After Pixels', 'Play Delve on After Pixels'];
const DLG_INFO = [['Developer', 'Harness Intent Ltd'], ['Category', 'Entertainment'], ['Website', null, DL_SITE], ['Version', '0.1.0'], ['Privacy Policy', null, DL_SITE + '/privacy'], ['Terms of Service', null, DL_SITE + '/terms']];

const dlgS = {
  page: { flex: 1, minHeight: '100%', display: 'flex', background: '#fff', color: DLG.ink, font: '400 15px/1.4 ' + DLG.sans, WebkitFontSmoothing: 'antialiased' },
  side: { width: 260, flex: 'none', borderRight: '1px solid ' + DLG.line, position: 'sticky', top: 0, height: '100vh', display: 'flex', flexDirection: 'column', padding: '20px 12px 20px' },
  sideTop: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 4px 0 8px', marginBottom: 16 },
  sideIcons: { display: 'flex', gap: 16 },
  iconBtn: { width: 24, height: 24, display: 'grid', placeItems: 'center', background: 'none', border: 0, padding: 0, cursor: 'pointer' },
  nav: { display: 'flex', flexDirection: 'column', gap: 4 },
  item: { display: 'flex', alignItems: 'center', gap: 10, height: 44, padding: '0 10px', borderRadius: 8, fontSize: 15, background: 'none', border: 0, textAlign: 'left', cursor: 'pointer', width: '100%' },
  itemSel: { background: DLG.sel },
  sideFoot: { marginTop: 'auto', display: 'flex', flexDirection: 'column' },
  tailor: { borderTop: '1px solid ' + DLG.line, marginTop: 12, padding: '16px 8px 0' },
  tailorH: { fontSize: 14, fontWeight: 600, margin: 0 },
  tailorP: { fontSize: 13, lineHeight: '20px', color: DLG.grey, margin: '8px 0 12px' },
  outPill: { width: '100%', height: 40, borderRadius: 999, border: '1px solid ' + DLG.line, background: '#fff', fontSize: 15, cursor: 'pointer' },
  main: { flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' },
  top: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64, padding: '0 20px' },
  topPhone: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 56, padding: '0 20px 0 16px' },
  crumb: { display: 'flex', alignItems: 'center', gap: 6, fontSize: 15, background: 'none', border: 0, padding: 0, cursor: 'pointer' },
  blackPill: { height: 40, padding: '0 18px', borderRadius: 999, background: DLG.ink, color: '#fff', border: 0, fontSize: 15, fontWeight: 500, cursor: 'pointer', flex: 'none' },
  col: { width: '100%', maxWidth: 776, margin: '0 auto', padding: '36px 18px 96px' },
  colPhone: { padding: '4px 16px 64px' },
  tile: { width: 56, height: 56, borderRadius: 12, overflow: 'hidden' },
  nameRow: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginTop: 40 },
  name: { margin: 0, fontSize: 28, fontWeight: 600, lineHeight: '34px', letterSpacing: '-0.01em' },
  sub: { margin: '4px 0 0', fontSize: 15, color: DLG.grey },
  chips: { display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 24 },
  chip: { display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 36, padding: '6px 14px 6px 10px', borderRadius: 999, border: '1px solid ' + DLG.line, background: '#fff', fontSize: 14, lineHeight: '20px', cursor: 'pointer', textAlign: 'left', maxWidth: '100%' },
  chipMark: { flex: 'none', display: 'block' },
  chipName: { color: DLG.blue, fontWeight: 500 },
  desc: { margin: '28px 0 0', whiteSpace: 'pre-wrap', fontSize: 14, lineHeight: '18px', color: DLG.grey, textWrap: 'pretty' },
  h2: { margin: '48px 0 16px', fontSize: 15, fontWeight: 600 },
  app: { display: 'flex', alignItems: 'center', gap: 12, fontSize: 14 },
  appIcon: { width: 40, height: 40, flex: 'none', borderRadius: 999, overflow: 'hidden' },
  table: { borderTop: '1px solid ' + DLG.line, margin: 0 },
  row: { display: 'grid', gridTemplateColumns: '160px minmax(0,1fr)', alignItems: 'center', minHeight: 45, borderBottom: '1px solid ' + DLG.line, fontSize: 14 },
  dt: { color: DLG.grey },
  dd: { margin: 0, display: 'flex' },
  ext: { color: DLG.ink, display: 'inline-flex' },
  notice: { margin: '48px 0 0', fontSize: 14, lineHeight: '20px', color: DLG.grey, textWrap: 'pretty' },
  u: { color: DLG.grey, textDecoration: 'underline', textUnderlineOffset: 2 },
};

// A plain ring-and-blossom mark (six petals in a ring), drawn here; no logo file.
const DlGptMark = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    {[0, 60, 120, 180, 240, 300].map((a) => <ellipse key={a} cx="12" cy="7.2" rx="3.4" ry="5" transform={'rotate(' + a + ' 12 12)'} />)}
  </svg>
);
const DlgItem = ({ icon, sel, children }) => (
  <button type="button" style={sel ? { ...dlgS.item, ...dlgS.itemSel } : dlgS.item} aria-current={sel ? 'page' : undefined}>{dlIcon(icon, 20, 1.6)}{children}</button>
);
const DlgSidebar = () => (
  <nav style={dlgS.side} aria-label="ChatGPT sidebar (mock)">
    <div style={dlgS.sideTop}>
      <DlGptMark />
      <div style={dlgS.sideIcons}>
        <button type="button" aria-label="Search" style={dlgS.iconBtn}>{dlIcon('search', 20)}</button>
        <button type="button" aria-label="Close sidebar" style={dlgS.iconBtn}>{dlIcon('panel', 20)}</button>
      </div>
    </div>
    <div style={dlgS.nav}>
      <DlgItem icon="pen">New chat</DlgItem>
      <DlgItem icon="images">Images</DlgItem>
      <DlgItem icon="plugin" sel>Plugins</DlgItem>
      <DlgItem icon="scope">Deep research</DlgItem>
    </div>
    <div style={dlgS.sideFoot}>
      <DlgItem icon="plans">See plans and pricing</DlgItem>
      <DlgItem icon="gear">Settings</DlgItem>
      <DlgItem icon="help">Help</DlgItem>
      <div style={dlgS.tailor}>
        <p style={dlgS.tailorH}>Get responses tailored to you</p>
        <p style={dlgS.tailorP}>Log in to get answers based on saved chats, plus create images and upload files.</p>
        <button type="button" style={dlgS.outPill}>Log in</button>
      </div>
    </div>
  </nav>
);
// An example prompt as the page shows it: a chip under the header, led by the app's name as
// a tag. The tag picks the app; the prompt text after it is what is sent.
const DlgChip = ({ text }) => (
  <button type="button" aria-label={'Try: After Pixels ' + text} style={dlgS.chip}>
    <span style={dlgS.chipMark}>{dlIconImg(18, 4)}</span><span><span style={dlgS.chipName}>After Pixels</span> {text}</span>
  </button>
);

export const DlChatGptListing = () => {
  const phone = useDlPhone();
  return (
    <div className="dl-page" style={dlgS.page}>
      {!phone && <DlgSidebar />}
      <main style={dlgS.main} aria-label="Plugin listing mock: ChatGPT">
        <div style={phone ? dlgS.topPhone : dlgS.top}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {phone && <button type="button" aria-label="Open sidebar" style={dlgS.iconBtn}>{dlIcon('panel', 20)}</button>}
            <button type="button" style={dlgS.crumb}>{dlIcon('prev', 14, 2)}Plugins</button>
          </div>
          <button type="button" style={phone ? { ...dlgS.blackPill, height: 32, padding: '0 12px', fontSize: 14 } : dlgS.blackPill}>Log in</button>
        </div>
        <div style={phone ? dlgS.colPhone : dlgS.col}>
          <div style={dlgS.tile}>{dlIconImg(56, 12)}</div>
          <div style={phone ? { ...dlgS.nameRow, marginTop: 36 } : dlgS.nameRow}>
            <h1 style={dlgS.name}>After Pixels</h1>
            <button type="button" style={dlgS.blackPill}>Install plugin</button>
          </div>
          <p style={dlgS.sub}>By Harness Intent Ltd &bull; Games you play in your AI chat</p>
          <div style={dlgS.chips}>
            {DLG_PROMPTS.map((p) => <DlgChip key={p} text={p} />)}
          </div>
          <p style={dlgS.desc}>{dlText(dlDesc('ChatGPT'), DL_HEADS)}</p>
          <h2 style={dlgS.h2}>App</h2>
          <div style={dlgS.app}><span style={dlgS.appIcon}>{dlIconImg(40, 999)}</span>After Pixels</div>
          <h2 style={dlgS.h2}>Information</h2>
          <dl style={dlgS.table}>
            {DLG_INFO.map(([k, v, t]) => (
              <div key={k} style={phone ? { ...dlgS.row, gridTemplateColumns: '162px minmax(0,1fr)' } : dlgS.row}>
                <dt style={dlgS.dt}>{k}</dt>
                <dd style={dlgS.dd}>{v || <a href="#" onClick={dlNoGo} title={t} aria-label={k + ' (' + t + ')'} style={dlgS.ext}>{dlIcon('ext', 18, 1.7)}</a>}</dd>
              </div>
            ))}
          </dl>
          <p style={dlgS.notice}>When connected to After Pixels, ChatGPT may share relevant chats and memories with this app to help provide context for your requests. After Pixels's use of this data is subject to their <a href="#" onClick={dlNoGo} style={dlgS.u}>terms</a> and <a href="#" onClick={dlNoGo} style={dlgS.u}>privacy policy</a>. If you have <a href="#" onClick={dlNoGo} style={dlgS.u}>Memory</a> enabled, data from the app may be used to proactively provide helpful information or suggestions. ChatGPT always respects your training data preferences, including for data from connected apps. Use of apps may come with <a href="#" onClick={dlNoGo} style={dlgS.u}>elevated risk</a>. You can manage your preferences or disconnect from apps anytime in your settings. <a href="#" onClick={dlNoGo} style={dlgS.u}>Learn more</a></p>
        </div>
      </main>
    </div>
  );
};

// ---- Grok Bot marketplace ----------------------------------------------------------
// The form takes one plain-text "What it does" of 600 characters at most. The text names
// Grok, as the listing is submitted for Grok and Grok Bot only.
// The layout follows a live Grok plugin page: breadcrumb, name, a
// one-line tagline, the Add button with its helper text, the facts rows, then the MCP
// servers. Where Grok shows the full text is unconfirmed, so the mock also prints it.
const DLX = { page: '#0A0A0A', panel: '#141414', ink: '#F5F5F5', grey: '#A3A3A3', line: '#262626',
  sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif', mono: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' };
const DLX_WHAT = 'Your AI does the talking. The game keeps the score.\n\nDaily puzzles and weekly adventures, played in Grok.\n\n• A new puzzle every day, from a hidden word to a murder: Guess, Where, Salvage, Chain, Common and Accuse.\n• A new dungeon crawl every week, with Grok as Game Master and you as the hero: Delve.\n\n• Add After Pixels once, then sign in or make an account.\n• Type "Play After Pixels" to see today\'s games, or name one: "Play Delve on After Pixels".\n• Tell Grok your move in your own words. The game plays it out.\n• Games save as you go, so you can carry on in a new chat.';
const DLX_TAGLINE = 'Daily puzzles and weekly adventures, played in Grok.';

const dlxS = {
  page: { flex: 1, minHeight: '100%', background: DLX.page, color: DLX.ink, font: '400 15px/1.5 ' + DLX.sans, WebkitFontSmoothing: 'antialiased' },
  top: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60, padding: '0 24px', borderBottom: '1px solid ' + DLX.line },
  brand: { fontSize: 20, fontWeight: 600, letterSpacing: '-0.01em' },
  topBtn: { height: 36, padding: '0 16px', borderRadius: 999, background: DLX.ink, color: DLX.page, border: 0, fontSize: 14, fontWeight: 500, cursor: 'pointer' },
  col: { maxWidth: 880, margin: '0 auto', padding: '32px 24px 96px' },
  colPhone: { padding: '24px 16px 64px' },
  crumb: { display: 'inline-flex', alignItems: 'center', gap: 6, color: DLX.grey, fontSize: 14, textDecoration: 'none' },
  head: { display: 'flex', gap: 20, alignItems: 'flex-start', marginTop: 28 },
  tile: { width: 72, height: 72, flex: 'none', borderRadius: 16, overflow: 'hidden' },
  name: { margin: 0, fontSize: 32, fontWeight: 600, lineHeight: '40px', letterSpacing: '-0.01em' },
  namePhone: { margin: '16px 0 0', fontSize: 26, fontWeight: 600, lineHeight: '32px' },
  what: { margin: '8px 0 0', color: DLX.grey, fontSize: 15, lineHeight: '24px', maxWidth: '68ch', textWrap: 'pretty' },
  act: { display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', marginTop: 24 },
  add: { height: 40, padding: '0 18px', borderRadius: 999, background: DLX.ink, color: DLX.page, border: 0, fontSize: 15, fontWeight: 500, cursor: 'pointer' },
  copy: { display: 'inline-flex', alignItems: 'center', gap: 6, background: 'none', border: 0, padding: 0, color: DLX.grey, fontSize: 14, cursor: 'pointer' },
  help: { margin: '12px 0 0', color: DLX.grey, fontSize: 13, lineHeight: '20px' },
  link: { color: DLX.ink, textDecoration: 'underline' },
  h2: { margin: '40px 0 0', fontSize: 16, fontWeight: 600, lineHeight: '24px' },
  server: { marginTop: 12, padding: '14px 16px', border: '1px solid ' + DLX.line, borderRadius: 12, background: DLX.panel, fontSize: 14 },
  submitted: { margin: '12px 0 0', color: DLX.grey, fontSize: 14, lineHeight: '22px', maxWidth: '68ch', whiteSpace: 'pre-wrap' },
  facts: { margin: '40px 0 0', borderTop: '1px solid ' + DLX.line },
  row: { display: 'grid', gridTemplateColumns: '180px minmax(0,1fr)', gap: 16, alignItems: 'baseline', padding: '14px 0', borderBottom: '1px solid ' + DLX.line, fontSize: 14 },
  rowPhone: { display: 'grid', gridTemplateColumns: 'minmax(0,1fr)', gap: 4, padding: '14px 0', borderBottom: '1px solid ' + DLX.line, fontSize: 14 },
  dt: { color: DLX.grey },
  dd: { margin: 0, minWidth: 0 },
  url: { fontFamily: DLX.mono, fontSize: 13, overflowWrap: 'anywhere' },
};

export const DlGrokListing = () => {
  const phone = useDlPhone();
  const rows = [
    ['Developer', 'Harness Intent Ltd'],
    ['Category', 'Set by Grok'],
    ['Includes', '1 MCP server'],
  ];
  return (
    <main className="dl-page" style={dlxS.page} aria-label="Marketplace listing mock: Grok Bot">
      <div style={dlxS.top}>
        <span style={dlxS.brand}>Grok</span>
        <button type="button" style={dlxS.topBtn}>Try Grok</button>
      </div>
      <div style={phone ? dlxS.colPhone : dlxS.col}>
        <a href="#" onClick={dlNoGo} style={dlxS.crumb}>{dlIcon('back', 14, 1.8)}Plugin Marketplace</a>
        {phone ? (
          <div style={{ marginTop: 24 }}>
            <div style={dlxS.tile}>{dlIconImg(72, 16)}</div>
            <h1 style={dlxS.namePhone}>After Pixels</h1>
            <p style={dlxS.what}>{DLX_TAGLINE}</p>
          </div>
        ) : (
          <div style={dlxS.head}>
            <div style={dlxS.tile}>{dlIconImg(72, 16)}</div>
            <div style={{ minWidth: 0 }}>
              <h1 style={dlxS.name}>After Pixels</h1>
              <p style={dlxS.what}>{DLX_TAGLINE}</p>
            </div>
          </div>
        )}
        <div style={dlxS.act}>
          <button type="button" style={dlxS.add}>Add to Grok Bot</button>
          <button type="button" style={dlxS.copy}>{dlIcon('link', 16)}Copy link</button>
        </div>
        <p style={dlxS.help}>Opens in Grok Bot on your desktop. Don&rsquo;t have it? <a href="#" onClick={dlNoGo} style={dlxS.link}>Download</a></p>
        <dl style={dlxS.facts}>
          {rows.map(([k, v]) => (
            <div key={k} style={phone ? dlxS.rowPhone : dlxS.row}><dt style={dlxS.dt}>{k}</dt><dd style={dlxS.dd}>{v}</dd></div>
          ))}
        </dl>
        <h2 style={dlxS.h2}>MCP servers</h2>
        <div style={dlxS.server}>After Pixels</div>
        <h2 style={dlxS.h2}>What it does</h2>
        <p style={dlxS.submitted}>{DLX_WHAT}</p>
      </div>
    </main>
  );
};

// ---- Muse ---------------------------------------------------------------------------
// Muse's connector directory sits in Settings > Connectors; a listing opens as a modal card
// with no URL of its own. It holds a logo, the name, a one-line tagline, three short blocks
// (what Muse can do with the connector, how sign-in or approval works, a caution), two
// lines of small print and a Connect button, read from live listings on 2026-12-02. The
// submission form sits behind a developer login not yet made, so its fields and limits are
// unknown. Muse asks a connector to disclose account and plan limits before use, so the
// second block says an account is needed and some games need the Pass. The caution block
// and the small print follow the wording every live listing shares.
const DLM = { scrim: 'rgba(0,0,0,0.4)', card: '#FFFFFF', ink: '#1C1E21', grey: '#65676B', line: '#E4E6EB', blue: '#0866FF',
  sans: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Helvetica, Arial, sans-serif' };
const DLM_TAGLINE = 'Daily puzzles and weekly adventures, played in Muse.';
const DLM_BLOCKS = [
  ['plugin', 'Play with After Pixels', 'A new puzzle every day and a new dungeon crawl every week. Tell Muse your move in your own words, and the game plays it out.'],
  ['link', 'Sign in to play', 'Connect, then sign in to After Pixels or make an account. Some games need the Pass.'],
  ['info', 'Keep an eye on things', 'Muse may take unexpected actions. Monitor it carefully.'],
];
const dlmS = {
  page: { flex: 1, minHeight: '100%', display: 'grid', placeItems: 'center', background: DLM.scrim, padding: 24, font: '400 15px/1.45 ' + DLM.sans, color: DLM.ink, WebkitFontSmoothing: 'antialiased' },
  pagePhone: { padding: 12 },
  card: { position: 'relative', width: '100%', maxWidth: 440, background: DLM.card, borderRadius: 16, padding: '32px 24px 24px', boxShadow: '0 12px 28px rgba(0,0,0,0.2)' },
  close: { position: 'absolute', top: 12, right: 12, width: 32, height: 32, display: 'grid', placeItems: 'center', borderRadius: 999, border: 0, background: '#F0F2F5', color: DLM.ink, fontSize: 18, lineHeight: 1, cursor: 'pointer' },
  head: { display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' },
  name: { margin: '12px 0 0', fontSize: 20, fontWeight: 700, lineHeight: '24px' },
  tag: { margin: '4px 0 0', color: DLM.grey, fontSize: 15, lineHeight: '20px', textWrap: 'pretty' },
  blocks: { display: 'flex', flexDirection: 'column', gap: 16, marginTop: 24 },
  block: { display: 'grid', gridTemplateColumns: '24px minmax(0,1fr)', gap: 12, alignItems: 'start' },
  bIcon: { color: DLM.ink, display: 'flex', marginTop: 1 },
  bH: { margin: 0, fontSize: 15, fontWeight: 700, lineHeight: '20px' },
  bP: { margin: '2px 0 0', color: DLM.grey, fontSize: 14, lineHeight: '19px', textWrap: 'pretty' },
  small: { margin: '20px 0 0', color: DLM.grey, fontSize: 12, lineHeight: '16px', textWrap: 'pretty' },
  a: { color: DLM.blue, textDecoration: 'none' },
  connect: { width: '100%', height: 44, marginTop: 16, border: 0, borderRadius: 8, background: DLM.blue, color: '#fff', fontSize: 15, fontWeight: 600, cursor: 'pointer' },
};

export const DlMuseListing = () => {
  const phone = useDlPhone();
  return (
    <main className="dl-page" style={phone ? { ...dlmS.page, ...dlmS.pagePhone } : dlmS.page} aria-label="Marketplace listing mock: Muse">
      <div role="dialog" aria-label="After Pixels" style={dlmS.card}>
        <button type="button" aria-label="Close" style={dlmS.close}>&times;</button>
        <div style={dlmS.head}>
          {dlIconImg(64, 14)}
          <h1 style={dlmS.name}>After Pixels</h1>
          <p style={dlmS.tag}>{DLM_TAGLINE}</p>
        </div>
        <div style={dlmS.blocks}>
          {DLM_BLOCKS.map(([icon, h, p]) => (
            <div key={h} style={dlmS.block}>
              <span style={dlmS.bIcon}>{dlIcon(icon, 22, 1.8)}</span>
              <div><h2 style={dlmS.bH}>{h}</h2><p style={dlmS.bP}>{p}</p></div>
            </div>
          ))}
        </div>
        <p style={dlmS.small}>The info used for your tasks is part of your interactions with Muse, which we may use to improve AI at Meta. You can manage this in Settings. <a href="#" onClick={dlNoGo} style={dlmS.a}>Learn more</a></p>
        <p style={{ ...dlmS.small, marginTop: 8 }}>Muse will exchange info with After Pixels. To learn more, view their <a href="#" onClick={dlNoGo} style={dlmS.a}>terms</a> and <a href="#" onClick={dlNoGo} style={dlmS.a}>privacy policy</a>.</p>
        <button type="button" style={dlmS.connect}>Connect</button>
      </div>
    </main>
  );
};

// Register entries, spread into KIT_STATE_REGISTER by app/states.jsx (absent ⇒ none).
// Listed under the group Store listing in States.
export const DL_STATES = [
  { group: 'Store listing', id: 'directory-listing-claude', label: 'Directory listing: Claude connector', stage: (c) => c.go('directory-claude') },
  { group: 'Store listing', id: 'directory-listing-chatgpt', label: 'Directory listing: ChatGPT plugin', stage: (c) => c.go('directory-chatgpt') },
  { group: 'Store listing', id: 'directory-listing-grok', label: 'Directory listing: Grok Bot', stage: (c) => c.go('directory-grok') },
  { group: 'Store listing', id: 'directory-listing-muse', label: 'Directory listing: Muse connector', stage: (c) => c.go('directory-muse') },
];

