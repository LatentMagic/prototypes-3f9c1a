SheetFold is a section that folds open and shut, as the system's dropdown does: its height runs from 0 to its content by grid rows, with a fade.

```jsx
<SheetFold open={!!selected}>{selected && <p>{selected.text}</p>}</SheetFold>
```

**Pass the content only while open**, as above. The fold keeps what it last held while it shuts, so the closing motion shows the old content rather than an empty box.

**The swap animation.** Content that swaps while the fold stays open takes the class `esx-in`, which fades it up over the system's swap time. It is in this part's stylesheet.
