CountFigure shows a count as a figure: the number large, then a slash, `of` and an optional `cap` word, small. `<CountFigure n={14} of={20} cap="dives"/>` reads aloud as "14 of 20 dives".

```jsx
<CountFigure n={14} of={20} cap="dives"/>
<CountFigure n={2} of={2}/>
```

**The size.** The number is 36px, and 44px from a 672px session card (the `dv2` container). A game that wants it larger sets its own rule on the figure's `b`, as Accuse's hints card does.
