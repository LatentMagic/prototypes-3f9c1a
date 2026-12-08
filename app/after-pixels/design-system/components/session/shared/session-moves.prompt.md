SessionMoves is "Every move (N)", the record at the foot of every session page: the session's lines as MoveRows in a MoveList, inside a Disclosure that starts closed.

```jsx
<SessionMoves s={{ lines: [['Guess 1', 'CRANE', 'C, R, A, N and E are not in the word'], ['Hint', 'Letter 2 is T.']] }}/>
```

**The title is the same for every game:** "Every move", with the count of lines. Each line is a label then its parts, as MoveRow takes them; see MoveRow for how a line reads.
