StreakCard is the Streak card of a game's page in the Library: a figure, "<n> days in a row", over a strip of the game's recent editions and a legend. It follows the deployed card.

```jsx
<StreakCard streak={{play:6,unit:'day',recent:[
  {day:'2026-12-10',mark:'won'},{day:'2026-12-11',mark:'won'},{day:'2026-12-12',mark:'played'},
  {day:'2026-12-13',mark:'not-played'},{day:'2026-12-14',mark:'won'},{day:'2026-12-15',mark:'won'},
  {day:'2026-12-16',mark:'won'},{day:'2026-12-17',mark:'played'},{day:'2026-12-18',mark:'won'},
  {day:'2026-12-19',mark:'won',now:true}]}}/>
```

- `recent` is oldest first, one entry per edition, in the game's cadence (`unit` day or week). Under 480px the strip keeps its last six.
- A completed edition is a filled cell, a failed one an outlined cell with a cross, a missed one an outlined cell. Completed editions in a row join into one bar.
- The figure is the play streak, which a failed play extends; the strip shows what each edition was.
- The component draws its own card surface and its own `h2`; give it the width of a Library card, and never wrap it in a `Card`.
- The strip's breakpoints follow the viewport, as the page's do: the strip stacks to square cells below 900px.
- A streak that is frozen (a game the player can no longer play) and a free player's Pass-gated version are not drawn here.
