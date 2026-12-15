PlayCard draws a game's turn as one fenced unit: a kind line, counters, the items shown so far and the moves. Block type `playcard`. Common draws every turn with it.

```jsx
<PlayCard kind="Thread 1 of 3" stats={[{label:'Guesses left',value:5},{label:'Now worth',value:5},{label:'Score',value:'0/15'}]}
  items={[{label:'1',value:'**A PASSPORT**'}]} actions={[{label:'Next clue',main:true},{label:'Pass'}]}/>
{type:'playcard',kind:'Thread 1 of 3',stats:[…],items:[…],actions:[{label:'Next clue',main:true},{label:'Pass'}]}
```

- The moves are ChoiceButtons' look: Next clue is the main move, filled in ink; Pass is outlined on the panel. They sit side by side; one alone takes the full width (Common's last clue has only Pass).
- A move sends its own words as the player's turn ("Show another item" for Next clue, "Pass on this thread"), so a user turn after the card carries `tap:{in:'blocks',block:<index>,item:'Next clue'}`. ChatPlayback presses the button, then the bubble lands; ChatPicture draws it taken. A tap with no `in` looks in `after`, so a card in `after` needs no `in`.
- The pressed look is the choice button's own, dipped to `--press-scale`: the outlined move takes a darker tone fill, the main move goes a step lighter. Set `pressed` on the block, or tap it in a user turn, to show it.
- A move that goes somewhere (Back to games) is not a move of this card: that is NavButtons, or ResultCard at the end.
- Don't put a game's tiles, tabs or stats row of another app in it; the items and counters are this system's own parts.
