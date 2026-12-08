Accuse's session parts are the pieces of its session page, below the shared head: the case notebook, the board of the case's cards with pen marks, and the panel's Hints and culprit cards. AccuseSession puts them together on the SessionCard and adds Every move.

```jsx
const s = AccuseSession.sample, p = AccuseSession.read(s);
<AccuseSession s={s}/>
<AccuseNotebook p={p}/>   // the case folder
<AccuseBoard p={p}/>      // suspects, weapons and places, marked
<AccuseHints p={p}/>      // hints taken
<AccuseCulprit p={p}/>    // the case card
```

**Data, not state.** Each part takes the play (`p`), which AccuseSession.read builds from a session's `acc`: the hints taken, the accusation or none while the case is open, and the case. The notebook keeps only which tab and chip are open.

**The result** is Solved, Failed or In progress, from `live` and `right`; `read` adds it as `p.r`, with the culprit card's sentence as `p.where`.

**Layout.** The notebook is a sheet (`.dv4`) that reads the `gs` container for its padding. The board and the panel read the SessionCard's `dv2` container. A host that shows a part alone gives it the same containers.

**AccuseSession.sample** is one finished play copied from canon's seed data, for pages that show the parts. It is data, not a part.
