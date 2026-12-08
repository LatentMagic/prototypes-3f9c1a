SessionResult is the plain result of a play that has no board of its own: the result as a heading, and its figures in two columns.

```jsx
<SessionResult s={{ result: 'All 5 wrecks in 16 of 20 dives', figures: ['5 of 5 wrecks', '16 of 20 dives'] }}/>
```

Only Salvage's earlier editions draw it, through SalvageSession; a game with a board uses SessionCard. A missing result or figure shows as a dash, never as nothing.
