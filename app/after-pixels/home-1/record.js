/* What is kept: the design system's own hero sheet, streak card and achievement rows, with sample data. */
(function () {
  'use strict';
  const DS = window.MCPGameStoreDesignSystem_ef1abd, el = document.getElementById('record');
  if (!DS || !window.React || !window.ReactDOM) { el.hidden = true; return; }
  const h = React.createElement;
  const s = DS.DelveSession.sample;
  const c = DS.DelveSession.sheet(s, DS.DelveSession.read(s));
  /* the free first adventure's rogue, carrying nothing you would not have in its first room */
  Object.assign(c, { name: 'Wren', cls: 'Rogue', lightName: null, fight: null,
    gear: [
      { name: 'Healing draught', kind: 'once', does: 'Heals 10', state: 'held', label: 'Held' },
      { name: 'Lockpicks', kind: 'key', does: '', state: 'held', label: 'Held' },
      { name: 'Boat-hook', kind: 'once', does: 'Strikes for 4', state: 'held', label: 'Held' },
    ],
    abilities: [{ name: 'Alley gambit', of: 1, left: 1, ult: true, does: 'A feint, and the knife arrives from the other side.' }] });
  const week = (day, mark, now) => ({ day, mark, now });
  ReactDOM.createRoot(el).render(h(React.Fragment, null,
    h('div', { className: 'sheet' }, h(DS.DelveSheet, { c })),
    h(DS.StreakCard, { streak: { play: 3, unit: 'week', recent: [
      week('2026-11-16', 'won'), week('2026-11-23', 'played'), week('2026-11-30', 'not-played'),
      week('2026-12-07', 'won'), week('2026-12-14', 'won'), week('2026-12-21', 'won', true)] } }),
    h('div', { className: 'mcp-card awards' },
      h('h3', null, 'Achievements'),
      h(DS.Achievement, { name: 'Out Alive', line: 'Win for the first time.', index: 0, earnedAt: '2026-11-18' }),
      h(DS.Achievement, { name: 'Natural Twenty', line: 'Roll a natural 20.', index: 8, earnedAt: '2026-12-08' }))));
})();
