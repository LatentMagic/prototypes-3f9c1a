SessionCard is the card a game's session body is built on, below the session page's shared head. It holds the game's result statement, its board and a panel of captioned figures.

```jsx
<SessionCard className="wd-card" r={{ tone: 'ok', word: 'Solved' }} board={<GuessBoard s={s} guessesOnly/>}
  rows={[['Guesses', <GuessRing s={s} p={p}/>], ['Hint', <GuessPlaces s={s} p={p}/>]]}/>
```

**The result statement** sits top left: the word that states the outcome outright, in the success, warning or text colour by its tone.

**From a 672px card** the board and the panel sit side by side, centred, the panel ruled off at its left and rising past the result band. On a narrower card, the board comes first, then the figures side by side under a rule.

**The game sets its board's layout** through its own class (`wd-card`, `wh-card`) in its own stylesheet. The card gives a board of tiles its tile size (`--t`) and gap (`--g`).

**The `gs` container.** The card's padding and tile sizes read the `gs` inline-size container that the session page's root sets. A host without it, such as a page that shows the card alone, sets `container: gs / inline-size` on a wrapper.

**Shared with Delve and Escape.** Delve's run card and Escape's result use the same card (`.dv2`) and result band (`.dv7r-band`), in this card's stylesheet.
