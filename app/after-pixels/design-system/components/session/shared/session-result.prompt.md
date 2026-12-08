SessionResult is the plain result of a play that has no board of its own: the result as a heading, and its figures in two columns.

```jsx
<SessionResult s={{ result: 'All 5 wrecks in 16 of 20 dives', figures: ['5 of 5 wrecks', '16 of 20 dives'] }}/>
```

The session page draws it for a game with no body of its own, and SalvageSession draws it for an earlier edition. A game with a board uses SessionCard. A missing result or figure shows as a dash, never as nothing.
