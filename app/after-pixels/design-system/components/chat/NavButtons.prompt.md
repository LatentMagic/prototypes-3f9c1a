NavButtons take the player somewhere: Show games, Back to games, Play again, Open in browser. Block type `nav`, usually in a turn's `after`.

```jsx
<NavButtons items={[{label:'Back to games',icon:'back'},{label:'Open game page',out:true,note:'See your result in the browser'},{label:'Share result',icon:'share'}]}/>
```

- Never a game move. If it plays, it is ChoiceButtons.
- A button that leaves the chat is `out`: it says where it opens on a second line, and leads with the outward arrow (no icon needed) unless the item gives its own icon. Never a symbol on the right.
- Always give an icon, except on `out` (the arrow is its icon): it is what tells going somewhere from a move. The rows stack, one per line.
- Icons: `list` for the games list, `back` for going back, `play` for playing again, `share` for sharing.
