// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 1 (?pg=friends&concept=1). A plain default on the shared parts, so everything can be reached and pressed until the concept
// itself is built. What it may export, and the props each part is given: social-wire.jsx. The store: useSoc, social-data.jsx. Shared parts: social-people.jsx. Styles: social-1.css.
// ============================================================================
import React from 'react';
import { useGs, DS, GS_GAMES } from './gs-data.jsx';
import { LbBack } from './gs-library.jsx';
import { useSoc } from './social-data.jsx';
import { SpCard, SpPlaces, SpBars, SpWeek, SpStepper, SpSeen, SpFriends, SpGroup, SpToday, SpJoin, spNav, spOpen, spSetName } from './social-people.jsx';

const Soc1Board = ({ gid, who, back }) => (who === 'all' ? <><SpBars gid={gid} back={back} /><SpPlaces gid={gid} who="all" back={back} /><SpSeen gid={gid} back={back} /></> : <SpPlaces gid={gid} who={who} back={back} />);
const Soc1Card = ({ gid, back = 0, sid }) => {
  const gs = useGs(); const soc = useSoc(); const who = soc.friends.length ? 'friends' : 'all';
  return <SpCard title={spSetName(soc, who)} action={<DS.TextLink onClick={() => gs.go('board', { gid, who, back })}>Leaderboard</DS.TextLink>}>
    <SpPlaces gid={gid} who={who} back={back} />{who === 'all' && <SpSeen gid={gid} back={back} />}
    {sid && <DS.Button variant="secondary" onClick={() => spOpen.invite({ sid })}>Invite a friend</DS.Button>}</SpCard>;
};
const Soc1BoardPage = ({ gid, who, back }) => {
  const gs = useGs(); const soc = useSoc(); const g = GS_GAMES[gid]; const e = soc.editions(gid)[back]; const to = (x) => gs.go('board', { gid, who, back, ...x, replace: true });
  return (<>
    <div className="gs-wrap gs-backbar" style={{ paddingTop: 24 }}><LbBack label={g.name} onClick={() => gs.go(g.route, { page: 'record' })} /></div>
    <main className="gs-wrap gs-main">
      <div className="sp-head"><span className="gs-sess-label">{g.name}</span><h1 className="gs-h1">{gid === 'delve' ? e.label : 'No. ' + e.no}</h1><SpStepper gid={gid} back={back} onChange={(b) => to({ back: b })} /></div>
      <div className="sp-cols">
        <div><SpCard title={spSetName(soc, who)} action={<DS.TextLink onClick={() => spOpen.who({ gid, back, who, onPick: (w) => to({ who: w }) })}>Change</DS.TextLink>}><Soc1Board gid={gid} who={who} back={back} /></SpCard></div>
        <div>{who !== 'all' && <SpWeek gid={gid} who={who} title="This week" />}</div>
      </div>
    </main>
  </>);
};

export const Soc1 = {
  title: '1. Not built yet',
  Library: ({ gid, pos }) => (pos === 'after-now' ? <Soc1Card gid={gid} /> : null),
  Session: ({ gid, back, sid, pos }) => (pos === 'mid' ? <Soc1Card gid={gid} back={back} sid={sid} /> : null),
  screens: { friends: () => <SpFriends />, group: ({ id }) => <SpGroup id={id} today={<SpToday who={id} />} />, board: Soc1BoardPage, join: SpJoin },
  nav: spNav,
};
