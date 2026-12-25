// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 1 (?pg=friends&concept=1). A stub: it names itself in every slot and screen.
// What it may export, and the props each part is given: social-wire.jsx. The store: useSoc, social-data.jsx. Styles: social-1.css.
// ============================================================================
import React from 'react';

const Soc1Stub = ({ where, page }) => { const t = 'Concept 1: ' + where; return page ? <main className="gs-wrap gs-main"><h1 className="gs-h1">{t}</h1></main> : <div className="soc-stub">{t}</div>; };

export const Soc1 = {
  title: '1. Not built yet',
  Library: ({ gid, pos }) => <Soc1Stub where={'library page, ' + gid + ', ' + pos} />,
  Session: ({ gid, back, pos }) => <Soc1Stub where={'finished play, ' + gid + ', ' + back + ' back, ' + pos} />,
  Discover: () => <Soc1Stub where="Discover" />,
  HomeLibrary: () => <Soc1Stub where="Library" />,
  screens: {
    friends: () => <Soc1Stub page where="friends" />,
    group: ({ id }) => <Soc1Stub page where={'group, ' + id} />,
    board: ({ gid, who, back }) => <Soc1Stub page where={'board, ' + gid + ', ' + who + ', ' + back + ' back'} />,
    join: ({ kind, id }) => <Soc1Stub page where={'invite, ' + kind + ', ' + id} />,
  },
  nav: (soc) => ({
    links: [{ id: 'friends', label: 'Concept 1', routes: ['friends', 'group', 'board'], go: (gs) => gs.go('friends'), count: soc.requestsIn.length }],
    account: [{ id: 'friends', label: 'Concept 1', go: (gs) => gs.go('friends'), count: soc.requestsIn.length }],
    menuCount: soc.requestsIn.length, accountCount: soc.requestsIn.length,
  }),
};
