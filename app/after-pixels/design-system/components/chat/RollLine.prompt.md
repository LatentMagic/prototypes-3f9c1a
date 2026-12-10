RollLine shows a roll and what came of it. Block type `roll`.

```jsx
<RollLine label="Dexterity (Stealth)" roll={11} mod={3} target={15} result="weak"/>
<RollLine label="Wolves strike back" by="foe" roll={15} mod={2} target={14} result="hit" outcome="You’re hit"/>
<RollLine label="Shield Bash" result="use" outcome="Ability used"/>
```

- One line per roll. Several rolls in a turn are several `roll` blocks.
- What the roll changed (threat up, item found) goes in the turn's text or a Track under it.
- The die is the session page's (`DelveDie`, `DelveFoeDie`, `DelveUseDie`), drawn for the light chat: a thin dark edge on every die, the chat's dark ink in place of the session page's grey. A foe's natural 20 is a plain hit here.
- `roll` is required unless `result` is `use`. A foe's `result` is `hit` or `miss` only.
- `other` draws the second die of an advantage roll behind the first.
