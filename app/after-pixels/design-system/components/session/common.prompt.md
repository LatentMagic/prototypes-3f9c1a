Common's session parts are the pieces of its session page, below the shared head: a row for each thread, the score and the guesses. CommonSession puts them on the SessionCard and adds Every move.

```jsx
const s = CommonSession.sample, p = CommonSession.read(s);
<CommonSession s={s}/>
<CommonRow x={p.t[0]}/>   // one thread: its tiles, points and connection
<CommonScore p={p}/>      // the day's points of 15
<CommonPool p={p}/>       // the five guesses
```

**Earned colour.** A thread's item tiles stay grey until its connection is named, then take the thread's own colour from Common's cover (orange, teal, lilac); a thread not named stays grey. Green is for the result statement alone.

**Data, not state.** `CommonSession.read(s)` replays the session's `play`, the day's three threads and its moves, into the threads, the guesses and the record's lines. A right guess scores 5, 3, 2 or 1 with 1, 2, 3 or 4 items showing; the day has five guesses shared by its threads.

**Layout.** The threads take their colour from an ancestor with the class `cm-card` (the card's own class); a part shown alone sits inside an element with the classes `dv2 gs-sc cm-card`.

**CommonSession.sample** is one finished play copied from canon's seed data, for pages that show the parts. It is data, not a part.
