Where's session parts are the pieces of its session page, below the shared head: the log of guesses, the globe and the chart. WhereSession puts them on the SessionCard and adds Every move.

```jsx
const s = WhereSession.sample, p = WhereSession.read(s);
<WhereSession s={s}/>
<WhereLog p={p}/>     // one ruled line per guess
<WhereGlobe p={p}/>   // guesses used, out of six
<WhereChart p={p}/>   // the hint's bearing
```

**Data, not state.** Each part takes the play (`p`), which `WhereSession.read(s)` builds from the session's lines: each guess with its distance band (far, mid, near, found), the hint's compass point and the result statement. The country is never printed except on a loss.

**The bands** match the share marks: 1,000 km or more is far, 100 to 999 is mid, and under 100 is near (a shared border included). The guess that names the country is found.

**Layout.** The globe and the chart size to `--fig`, set by the card's class `wh-card` (104px, 128px from a 672px card). A part shown alone sits inside an element with the classes `dv2 gs-sc wh-card`, to take that size.

**WhereSession.sample** is one finished play copied from canon's seed data, for pages that show the parts. It is data, not a part.
