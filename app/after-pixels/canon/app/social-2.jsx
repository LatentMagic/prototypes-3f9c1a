// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 2 (?pg=friends&concept=2). A stub: it names itself in every slot and screen.
// What it may export, and the props each part is given: social-wire.jsx. The store: useSoc, social-data.jsx. Styles: social-2.css.
// ============================================================================
import React from 'react';

const Soc2Stub = ({ where, page }) => { const t = 'Concept 2: ' + where; return page ? <main className="gs-wrap gs-main"><h1 className="gs-h1">{t}</h1></main> : <div className="soc-stub">{t}</div>; };

export const Soc2 = {
  title: '2. Not built yet',
  Library: ({ gid, pos }) => <Soc2Stub where={'library page, ' + gid + ', ' + pos} />,
  Session: ({ gid, back, pos }) => <Soc2Stub where={'finished play, ' + gid + ', ' + back + ' back, ' + pos} />,
  Discover: () => <Soc2Stub where="Discover" />,
  HomeLibrary: () => <Soc2Stub where="Library" />,
  screens: {
    friends: () => <Soc2Stub page where="friends" />,
    group: ({ id }) => <Soc2Stub page where={'group, ' + id} />,
    board: ({ gid, who, back }) => <Soc2Stub page where={'board, ' + gid + ', ' + who + ', ' + back + ' back'} />,
    join: ({ kind, id }) => <Soc2Stub page where={'invite, ' + kind + ', ' + id} />,
  },
  nav: (soc) => ({
    links: [{ id: 'friends', label: 'Concept 2', routes: ['friends', 'group', 'board'], go: (gs) => gs.go('friends'), count: soc.requestsIn.length }],
    account: [{ id: 'friends', label: 'Concept 2', go: (gs) => gs.go('friends'), count: soc.requestsIn.length }],
    menuCount: soc.requestsIn.length, accountCount: soc.requestsIn.length,
  }),
};
