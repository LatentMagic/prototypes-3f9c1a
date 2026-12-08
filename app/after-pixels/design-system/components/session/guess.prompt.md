Guess's session parts are the pieces of its session page, below the shared head: the board, the guesses ring, the hint in its place and, on a loss, the word. GuessSession puts them on the SessionCard and adds Every move.

```jsx
const s = GuessSession.sample, p = GuessSession.read(s);
<GuessSession s={s}/>
<GuessBoard s={s}/>            // the board with its hint row
<GuessRing s={s} p={p}/>       // guesses used, out of six
<GuessPlaces s={s} p={p}/>     // the hint among the five places
```

**Data, not state.** Each part takes the session (`s`) or the play (`p`, from `GuessSession.read(s)`). A session is its record's lines, the answer that marks each guess, and `live` or `loss`. The answer is never printed except on a loss.

**The marks** are the engine's: greens first, then each remaining letter of the answer lights at most one amber, left to right.

**On the session page** the board shows the guesses only (`guessesOnly`), because the panel draws the hint. The result statement is Solved, Failed or In progress.

**Layout** reads the SessionCard's tile size and the `gs` container (see SessionCard). A part shown alone sits inside an element with the classes `dv2 gs-sc wd-card`, the card's own, to take its sizes.

**GuessSession.say(g)** is the spoken label of one guess, the one `GuessRow` carries. A card that draws a guess in its own tiles takes its label from it, so both describe the guess alike.

**GuessSession.sample** is one finished play copied from canon's seed data, for pages that show the parts. It is data, not a part.
