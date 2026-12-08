Salvage's session parts are the pieces of its session page, below the shared head: the sea, the haul and the kit. SalvageSession puts them on the SessionCard and adds Every move.

```jsx
const s = SalvageSession.sample, play = SalvageSession.read(s);
<SalvageSession s={s} play={play}/>
<SalvageSea p={play}/>    // the 8 by 8 sea, with its clues, dives and wrecks
<SalvageHaul p={play}/>   // dives and wrecks, as figures
<SalvageKit p={play}/>    // the three tools, used or not
```

**Data, not state.** The game is worked out from its moves. `SalvageSession.read` takes a list of moves (or a session that carries them as `moves`) and runs them by the game's rules: a dive on a square already dived is skipped free, sonar counts the wreck squares on one line, the metal detector the 3x3 round a square, the dragnet snags on the first wreck square from its end. Won when all five wrecks are raised; lost when the 20th dive is spent first. Every part takes the resulting play as `p`.

**An earlier edition** has no designed play: pass no `play` and SalvageSession shows the plain SessionResult and Every move.

**The size.** The sea's square is 36px at most on a phone and 44px from a 672px card. The haul's numbers are CountFigure's. A part shown alone sits inside an element with the classes `dv2 gs-sc slv-card`.

**SalvageSession.sample** is one finished play copied from canon's seed data, for pages that show the parts. It is data, not a part. `rules`, `result`, `shareLines` and `toolIcon` hold what canon's now card and sessions read back.
