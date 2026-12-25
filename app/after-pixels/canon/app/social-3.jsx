// ============================================================================
// After Pixels — friends, groups and leaderboards, concept 3 (?pg=friends&concept=3). A stub: it names itself in every slot and screen.
// What it may export, and the props each part is given: social-wire.jsx. The store: useSoc, social-data.jsx. Styles: social-3.css.
// ============================================================================
import React from 'react';

const Soc3Stub = ({ where, page }) => { const t = 'Concept 3: ' + where; return page ? <main className="gs-wrap gs-main"><h1 className="gs-h1">{t}</h1></main> : <div className="soc-stub">{t}</div>; };

export const Soc3 = {
  title: '3. Not built yet',
  Library: ({ gid, pos }) => <Soc3Stub where={'library page, ' + gid + ', ' + pos} />,
  Session: ({ gid, back, pos }) => <Soc3Stub where={'finished play, ' + gid + ', ' + back + ' back, ' + pos} />,
  Discover: () => <Soc3Stub where="Discover" />,
  HomeLibrary: () => <Soc3Stub where="Library" />,
  screens: {
    friends: () => <Soc3Stub page where="friends" />,
    group: ({ id }) => <Soc3Stub page where={'group, ' + id} />,
    board: ({ gid, who, back }) => <Soc3Stub page where={'board, ' + gid + ', ' + who + ', ' + back + ' back'} />,
    join: ({ kind, id }) => <Soc3Stub page where={'invite, ' + kind + ', ' + id} />,
  },
  nav: (soc) => ({
    links: [{ id: 'friends', label: 'Concept 3', routes: ['friends', 'group', 'board'], go: (gs) => gs.go('friends'), count: soc.requestsIn.length }],
    account: [{ id: 'friends', label: 'Concept 3', go: (gs) => gs.go('friends'), count: soc.requestsIn.length }],
    menuCount: soc.requestsIn.length, accountCount: soc.requestsIn.length,
  }),
};
