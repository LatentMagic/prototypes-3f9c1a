Delve's session parts are the pieces of its session page, below the shared head: the character sheet, then the run card. DelveSession stacks the sheet over the run card and adds Every move.

```jsx
const s = DelveSession.sample, m = DelveSession.read(s), c = DelveSession.sheet(s, m);
<DelveSession s={s}/>
<DelveSheet c={c}/>          // the head (name, class, meters) and five tabs: Stats, Advantage, Pack, Ability, Fight
<DelveMeters c={c}/>         // hit points, threat and the light, as bars
<DelveStats c={c}/>          // the six stats in hexagons
<DelveAdvantage c={c}/>      // inspiration, the streak, the longest streak
<DelveSkills c={c}/>         // the trained skills as chips
<DelveRunCard s={s} m={m}/>  // the result band, the room map, the open room and its held roll
<DelveResult s={s} m={m}/>   // "Triumphed", then the run's line
<DelveHeldRoll m={m} act={m.turns.length}/>  // one turn's title, dice, You and Foe chips, and the foe's health
```

**Two objects.** `DelveSession.read(s)` reads the record's lines into the run (`m`: stops, rolls, turns, key moments, how it ended). `DelveSession.sheet(s, m)` reads the session and run into the sheet (`c`). Every part takes one or both.

**Inputs, not state.** The run card opens on `turn`, else `roll` (a die pressed elsewhere), else the last turn. `phone` puts the map's marks three to a row; a host passes it when its window is under `DelveSession.phoneWidth`.

**Dice.** The parts draw the design system's `DelveDie`, `DelveUseDie` and `DelveFoeDie`. `DelveSession.Die` is the turn's die as the parts draw it.

**Layout.** The sheet lays out by its own width in four steps, from one row (796px of content) to a list of tabs (340px). The run card puts the held roll beside the open room from 700px. A sheet part shown alone sits inside an element with the classes `dv4 dv5 is-tight dv7 is-band dv8 is-3b`; a run-card part inside `dv2 dv7r is-3`.

**DelveSession.sample** is one finished run copied from canon's seed data, for pages that show the parts. It is data, not a part. `DelveSession.record` is the sample-run recorder that writes it: the dice of a play in, its record out. It builds sample data only.
