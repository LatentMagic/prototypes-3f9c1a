# Home 3: say it, and the shapes answer

Built in `index.html`, at `http://localhost:4395/app/after-pixels/homes-2/3/index.html`.

The idea: the page is played by talking. A line is said, in the speech bubble, and our flat shapes answer it.

1. **Headline and a chat.** Guess is played inside a chat window drawn as Discover draws one: "Play After Pixels", the board, your word as your message, the game's answer. Below it, the other games as their own covers, each with one move on hover, focus and press (Delve's and Accuse's are Discover's).
2. **The week, on wine.** Delve's cover drawn at full size, arch, torches and steps; its doorway is a window on Griffin's Roost that opens as you arrive. "Into the sea cave" opens a cave with a stair in it, drawn in the cover's flat shapes. "Search the wrack" shows the roll beside the text and puts a boat-hook in the hero's pack. Cold Sleep and Escape sit under it.
3. **One puzzle, very large.** The covers sit in a list; the one picked opens from its own pieces into its game, says what the game is, then shows what was said and the answer.
4. **It keeps your place:** three covers side by side (the hero and pack, the run of days, the achievements), which your own play on the page changes.
5. **Start in three moves:** account, add it to your AI app (both films), say the line. Then Free and the Pass, each with its own covers.

## Changed after a stranger and a design director used it

- **Nobody was shown playing by talking.** The board moved into the chat.
- **No world.** The doorway now opens, and a said line changes the picture. This takes up the opening cover, which an earlier pass had turned down.
- **Kept play looked invented and empty.** It now holds filled parts: the sheet's meters and pack, the design system's streak card, and Guess's real achievements, labelled as a player a few days in. The week of empty squares is gone.
- **The puzzle button closed the board.** The move is now a said bubble, not a toggle. Accuse names its places, and the one mark on it means what the hint says.
- **"Start free" led to "Say this".** The account is step one.
- **The films were squashed.** They are 4:5 and were forced to 16:9.
- Taken away: "Next week", the instruction lines, the unexplained filled squares, the film captions' "Watch how", the plan buttons.

## Kept against the critics

- **The puzzle list beside the stage**, though it repeats the covers: it is the control for the stage, and on the first screen the covers are the way in.
- **The poster stays still.** Only the opening moves; nothing loops, so nothing needs a pause.
- **The Free and Pass marks**, because they say what a visitor can play today.

## Changed at the last look

- A phone menu, so a returning player can sign in.
- On a phone the tries still to come are thin rows and the headline is smaller, so the word box is on the first screen at 390x664.
- The sea-stair poster is gone: it showed no cave.
- The dashboard parts (meters, calendar, legend, grey rows) are gone.

## Silkscreen

Griffin's Roost's poster and Cold Sleep's, both approved; no new pictures asked for. The poster's window is at most 545px wide, inside a larger flat arch.

## Measured

390px, 4 Mbps, 100ms delay, processor slowed four times, cold cache, local server, three runs: first paint 0.73 to 0.85s, script ready 0.76 to 0.85s, layout shift 0, one long task of 122ms in one run of three, 271KB before scrolling and 359KB after, touch scrolling at 17ms a frame (worst 34ms). No overflow from 320 to 1920px and no console messages.

## Rough

- Guess has no word list: it turns away only what is plainly no word. The demo word is CHAIR, an invented edition.
- The chat window and the three kept-play covers are drawn here, not with the design system's components.
- The sample numbers (hit points 38 of 45, the run of days) and the roll of 14 are examples. The price is the prototype's.
- Each puzzle board is one move drawn for this page.
- The cave is a plain flat-shape drawing; a silkscreen cave would be richer and would need a new picture.
- Without JavaScript the doorway stays shut, the menu still opens and the five boards stack.
- The voice page says website copy names no edition's places; the brief asks for the first room's words. The brief was followed.
- Seen in desktop Chrome with phone emulation only, not on a real phone or Safari.
