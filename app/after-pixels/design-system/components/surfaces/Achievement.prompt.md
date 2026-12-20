Achievement is one row of the Achievements card on a game's page in the Library: the badge, the name in semibold, the line in muted text and, while it is not earned, a status line. AchievementBadge is the badge alone. Both follow the deployed `achievement-badge.component` and the card's list in `library-game-layout.component`.

```jsx
<Achievement index={4} name="Common Practice" line="Win seven days in a row." progress={6} target={7}/>
<Achievement index={4} name="Common Practice" line="Win seven days in a row." earnedAt="2026-12-14"/>
```

- `index` is the achievement's place in its game's order, counted from 0 as the game spec lists them; the badge art cycles by it, so the same achievement always draws the same badge. Common Practice is 4 in Common's list.
- A badge still to earn is outlined in a thin frame; an earned one is in full colour on its ground.
- The status line is "`progress` of `target`" for a count or streak target, and "Not earned yet" for a rule with no target. An earned row has no status line: its badge shows it, and the pop-up keeps the date.
- Progress for a streak target is the streak it names, such as a win streak, which a lost day sets back to 0.
- The row pads its sides by `--pad`, 16px when unset, as the deployed card does on a phone; set `--pad: 24px` on the card from 720px, as the deployed page does.
- The deployed row is a full-width button, shaded on hover and press, that opens the pop-up; this row draws it at rest, with no press.
- The card around the rows (its heading, "`n` of `m` earned", the two-column list) and the pop-up are not drawn here; set a row on a `Card` surface.
