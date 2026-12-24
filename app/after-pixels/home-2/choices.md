# Designer 2: one bed of pins

## What makes the six good
- **Stripe.** The wave is a three.js sheet, pushed by noise and twisted on three axes in the vertex shader, then blurred and grained. The fan lower down is a WebGL2 canvas of rays that turns in depth as the cursor crosses it. The magic is one object with depth and its own life, which your hand only nudges. We take that whole.
- **Cursor.** The real product is the hero, under a slim header that stays. We take "show the game being played".
- **Vercel.** One black shape, light moving softly round it, and a great deal of space. We take the restraint.
- **Spline.** A real 3D scene in the page that you can drag round, on black. We take that it is truly there, from any angle.
- **Anthropic.** Very little, very well set. One big film, then plain cards.
- **Arc.** A floating pill of tabs over the page and a dial you turn. We take one floating bar that changes the thing under it.

## The moment
A bed of thousands of square pins rises into Griffin's Roost, and **the chained griffin takes wing after your hand.** It flies where your pointer, finger or keys go, as far as the chain lets it. Its wingbeats ring the sea, birds break out of the scrub, its shadow crosses the ground, and left alone it goes back to its perch and holds still. Tap the water and a fish leaps.

Say a move and the world performs it: the roll counts up in pins and the boat-hook comes out of the weed, or the whole bed turns into the sea cave with its lit stair.

Why only After Pixels: the pins are the squares of its mark given height, in its cover colours, and the griffin is the first adventure's own.

## Built: `index.html`
`worlds.js` makes the worlds, `engine.js` moves and draws the pins, `page.js` does the page round them, `words.js` is the practice board's word list.

One design from top to bottom: five screens on the one bed, then the footer. Each screen has one set of words, and the old words are gone before the new ones show, so text never crosses text or a world.

1. **The Roost.** The room's own line and its two moves, drawn with the design system's choice rows and roll line.
2. **A new world every week.** Week two, Cold Sleep, as a ship in pins, with its own opening.
3. **A new puzzle every day.** A practice word board that refuses letter salad. All six puzzles are named.
4. **It's all still here.** Your worlds and puzzle kept small, the days, the boat-hook, and a short hero's sheet.
5. **Start.** The bed raises the mark again. Play After Pixels, Start free, the two videos in a dialog, the Pass.

**Every screen answers, each thing as itself:**
- Cold Sleep: a pod's lid lifts and someone sits up; the spine lamps come back from the drive as pods open; the drive or bridge makes the ship surge.
- The record: each keepsake stands up off the shelf (the Roost's own small griffin circles it), each day rises. They carry names.
- The close: each square of the mark stands up, and the griffin, off its chain, flies after your hand.

**Everyone:** reduced motion keeps a still world where the griffin moves by cut to where you put it. No WebGL draws the same worlds flat. Keys move a marker and the griffin follows. What the world does is spoken to a screen reader. Motion pauses from the header.

## Weighed, after two critics
- **The hand hardly showed.** Reworked: the griffin flies. The toast captions are gone.
- **Words and worlds collided.** Scroll now picks a screen and the change plays by itself.
- **The lower page was another website.** The videos, record and Pass are folded into the worlds. The React cards and CDN are gone.
- **The cave had no payoff.** It is a world of its own.
- **Invented countries.** Replaced by the real second week.
- **Kept:** the arrival from the mark, the die and boat-hook, the word board, one material all the way down, the square header of the session page.
- **Not done:** Accuse is named but not shown. A second puzzle to play would crowd the screen.

## Not proved
No real phone or screen reader has run it. Frame rate was measured in headless Chrome only. Cold Sleep's line is adapted from `2.v1.json`, past the brief's one edition, so it needs a yes or no. The words have not had a copy pass.

## Turned down
- **The living cover** (sketch 2): an effect laid over a picture.
- **The thrown die** (sketch 3): the town it leaves says nothing about the games.
- A torch or glow that follows the cursor, and a globe of worlds: decoration, not a game.

## Sketches, in `app/after-pixels/home-2/sketches/`
- **Chosen:** `1-pinworld.html` (with `pinworld.js`)
- `2-living-cover.html`
- `3-thrown-die.html`
