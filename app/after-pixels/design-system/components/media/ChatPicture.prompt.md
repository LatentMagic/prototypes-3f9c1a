ChatPicture shows a game being played in a plain chat window; use it on a game's product page for "How it looks in your chat", in place of a screenshot of another company's app.

```jsx
<ChatPicture mark="assets/logo.svg" toolBy="After Pixels" turns={[
  {from:'user',text:'I want to play Daily Word.'},
  {from:'ai',tool:'Guess',text:'Six tries to find the hidden five-letter word. What’s your first guess?'},
  {from:'user',text:'amaze'},
  {from:'ai',tool:'Guess',blocks:[{type:'tiles',rows:[{word:'AMAZE',marks:'xxxxx'}]}],text:'No hits. 5 guesses left.'},
]}/>
```

- `tool` is the game's display name in full, whatever its length (for example `Delve` or `The Barrow of Hollowmere`), shown as "Called Delve". The tool line reads `After Pixels · Called Delve`: the by-line (`toolBy`) leads and stays whole, the mark sits on the first row, and a long name wraps beside and under the by-line, never cut. With no `toolBy` there is no dot.
- A paragraph of `text` (user or AI) takes inline markup: `**bold**`, `*italic*`, `__underline__`. They nest; a marker with no partner stays as typed. ChatPlayback fades the words in with their styling and types the user's line without the markers.
- The chat has no logo or store name in its header. The branding is the tool-call card (`mark`, `toolBy`). Leave `title` off on product pages.
- `blocks` is what a game returns, shown above the turn's text; `after` holds blocks shown under it (the moves and buttons at the foot of a turn). `tiles`, `list` and `mono` are the original three. Every other block is a chat part (below). Reach for a part before a `list` or `mono`, and add a part to `components/chat/` before drawing a one-off.
- Keep it short: the default 290px body, about 360px wide. Pass the whole conversation, latest turn last.
- Two or more pictures sit in `<CardRow kind="chat">`, each wrapped in a `<figure className="mcp-chatfig">` with its caption as a `<figcaption>` under the picture. The row shares the width when they fit (300-380px each) and scrolls sideways with Previous and Next when they don't, at any width. Never switch it at a screen-width breakpoint or build your own row.

```jsx
<CardRow kind="chat" title="How it looks in your chat">
  {chats.map(c=><figure key={c.cap} className="mcp-chatfig"><ChatPicture turns={c.turns} mark={mark} toolBy="After Pixels"/><figcaption>{c.cap}</figcaption></figure>)}
</CardRow>
```
- It scrolls. It opens on the latest turn and the reader can scroll up to every earlier one; a longer conversation scrolls, it never makes the picture taller. Once scrolled up, the top edge fades and a small arrow-only pill appears at the top centre (28px tall, 12px down, tap target 44px); pressing it scrolls back to the first turn. Its spoken name is "Back to the start" (`more`). Don't build your own scroll or pill around it.
- `start="top"` opens it on the first turn instead of the latest, for a picture whose point is its first turn (the line a player types). A short conversation sits at the top. The pill flips: a down arrow just above the reply box (its spoken name is "On to the latest"), which scrolls to the latest turn and hides once it is there; the fade moves to the bottom edge. Everything else is as above; leave it off on product pages.
- `fill` stretches it to the box it sits in (e.g. a hero field) instead of the 290px height; give that box a height.
- The default ground is off-white, var(--off-white) (#EDE8DF), with the warm grey send button (var(--control-edge), white arrow). Product pages use the default.
- `inverted` draws the same chat on the dark page ground, var(--page). Use it for experiments, and where off-white would hide what is laid over it, such as a feed's white caption over a full-screen chat. It changes colours only, through the `--c-*` variables of `.mcp-chat.is-inverted` in `components.css`. A chat part takes every ground, ink and edge colour from those variables, so it draws right on both grounds. Never copy a part to recolour it.
- To show the chat being played rather than finished, use `ChatPlayback` with the same turns (see `playback/ChatPlayback.prompt.md`).
- `action` puts a real action in the reply bar in place of the pretend send button: pass the ready-made Button (`<Button onClick={…}>Start free</Button>`) and only a Button: a TextLink is not styled for the bar. The chat draws the bar's place, the Button's black look and its 44px tap size, and names the bar "Reply" for a screen reader; the page supplies only the action. Without it the bar is a pretend one and stays hidden from screen readers. Use it where the picture is a demo that leads somewhere; ChatPlayback keeps the pretend bar.
- `height="auto"` grows the picture to the whole conversation with no scroll. Only for specimen pages and previews; product pages keep the scrolling picture.

## Chat parts

What a game draws inside an AI turn. Each is a component in `components/chat/` and a block type here (the block is the part's props plus `type`). Inside a picture they are inert; given a handler, the same components are live. They draw in this system's language (square corners, Hanken and Bricolage, ink and tone on the chat's own ground) while the chat around them keeps its round bubbles, so the game's parts stand apart from the host. All are compact, sized to the chat's text, and fit 300px with no sideways scroll.

- `tilegrid` · TileGrid: letters in squares, a row or a grid of any length (guesses, codes, letter slots).
- `wordboard` · WordBoard: word chips to pick from, solved groups banded.
- `choices` · ChoiceButtons: the moves at the foot of a turn (put it in `after`). Each sends the move it names.
- `confirm` · ConfirmCard: a one-way move asked back, Cancel and Confirm.
- `stats` · StatRow: two to four small counters.
- `status` · StatusTag: one game status word.
- `facts` · FactRows: labelled facts (level, pack), in place of a `mono` box.
- `entities` · EntityCards: suspects, items, rooms, characters, each a name and one line.
- `clues` · ClueCards: what the player knows, grouped by kind, this turn's facts marked New. Never a flat list.
- `result` · ResultCard: how a game ended, one fenced unit with Share and Back.
- `track` · Track: progress, threat or health as steps or a bar.
- `roll` · RollLine: one roll, the number needed and the outcome.
- `nav` · NavButtons: buttons that go somewhere (Show games, Back, Play again, Open in browser), drawn apart from moves. One that leaves the chat says so.
- `picture` · Picture: an image in the turn, such as a game's scene; it scrolls with the turns.
- `playcard` · PlayCard: a turn as one fenced unit: a kind line, counters, the items shown so far, and the moves (Common's Next clue and Pass).
- `menu` · MenuRows: one row per game with its art, line, status and action. The only part that may hold a text field.

Going somewhere is full-width rows, stacked, each led by an icon (NavButtons, MenuRows, ResultCard). A move is its words alone, with no icon: ChoiceButtons stack as rows, and PlayCard's and ConfirmCard's moves sit side by side. Keep that split: a player must tell “do this in the game” from “go somewhere”.
