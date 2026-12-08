CountFigure shows a count as a figure: the number large, then "/of" and an optional word, small. It reads aloud as "n of of cap".

```jsx
<CountFigure n={14} of={20} cap="dives"/>
<CountFigure n={2} of={2}/>
```

**The size.** The number is 36px, and 44px from a 672px session card (the `dv2` container). A game that wants it larger sets its own rule on the figure's `b`, as Accuse's hints card does.
