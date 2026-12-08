Chain's session parts are the pieces of its session page, below the shared head: the chain of words as the board and the guesses drawn as a chain of links. ChainSession puts them on the SessionCard and adds Every move.

```jsx
const s = ChainSession.sample, p = ChainSession.read(s);
<ChainSession s={s}/>
<ChainTiles x={p.w[2]}/>   // one word as tiles
<ChainJoint/>              // the link between two words
<ChainGuesses g={p.g}/>    // the guesses as a chain, with its key
<ChainLink g={p.g}/>       // one chain of loops (add across for left to right)
```

**Data, not state.** `ChainSession.read(s)` replays the session's `play` the engine's way: each word starts with one letter shown, a wrong guess shows one more, and a word whose shown letters would reach its length is given away. A near miss is a wrong guess that still makes a real link.

**Layout.** The tiles take `--g` and `--wd-dash` from Guess's board, and the card sets `--chn-n` and `--chn-rows` from the play. A part shown alone sits inside an element with the classes `dv2 gs-sc chn-card`, with `--chn-n` and `--chn-rows` set. The chain down shows from a 672px card, and the chain across under it.

**ChainSession.sample** is one finished play copied from canon's seed data, for pages that show the parts. It is data, not a part.
