# Home 2: the cover is the room

## The built page (`index.html`, `home.css`, `home.js`)

**One idea: the Delve cover's door.** Say the line and the doorway widens, and Griffin's Roost is through it. The picture is the approved silkscreen poster, seen through the arch, never more than about 400 by 540. The cover's torches step aside and its steps stay at the threshold. A search moves the view along the same poster to the sail; the sea cave shows the sea-stair poster. The words and moves are the first room's.

**Below it**

- **The week:** three of the same doors. Each widens onto its week's poster as you reach it. The third is shut.
- **The puzzles:** Guess's board and Accuse's four suspects, played on their cover grounds; the other four as covers with a line each.
- **Kept play:** one hero's sheet, filled as an example. Play the turn at the top and the room, hit points and pack become yours.
- **The way in, and the end:** copy the address, add it and make a free account, say the line. One film player, and two lines on what is free and what the Pass adds.

## Changed after two critics, and why

- The drawn shingle and cave (castle, sun, boat, sparkles) read as a cartoon. All of it is gone: the door now opens onto the silkscreen.
- Every "Start free" ended at a block with no way to start. It now has the address, a free-account button and the line.
- The sample puzzles no longer claim to be today's, or light a streak.
- Gone: the door tabs and swapping captions, the Escape icon, the two plan cards and their ornaments, the second film frame, the three idle Guess squares, the copy of the room in kept play.

**Kept against a critic:** the first screen does not open by itself. The door opening is the visitor's own doing, and a page that moves before they act spends it. The cue now sits above the line, so it shows on a phone's first screen.

No new silkscreen image was made. `alt-sea-stair.jpg`, an alternate Griffin's Roost poster beside the approved ones, is used for the sea cave; whether it counts as approved is the user's to say.

## After the last look

- **A turn before anything is pressed:** one move and its roll sit over the shut door, marked in its label as an example. They arrive once and stay. The door still does not open by itself.
- The torches have pointed flames in cups. The door stands on a sill inside the first screen. Open, it stays near its shut size, and the steps come out in front. An arc of light on the rings replaces the square.
- A phone has a menu. Sign in, the account buttons and "See the Pass" go to the prototype's own screens.
- The film is the large thing in its block. Kept play is three panels: the sheet, a door for each day, and three marks.
- The Pass has its own block, with a closing way to start. It states no price.

## Measured

390 wide, 4 Mbps, 100 ms, processor slowed four times, Chromium on this Mac, one run after the last look: first paint 0.78 s, layout shift 0 on load and in scrolling, about 500 KB after the whole page. Frame times were not measured again. Not tried on a real phone, Safari or a screen reader.

## Still rough

- Legal links go nowhere. Guess's word (SHOAL), the Accuse case and the hero's sheet are samples.
- The address is taken from the prototype's connect pages.
- The words have had no separate copy pass.

## Earlier exploration (the drawn room this replaced is described here)

### The idea

A game's cover is already its world, folded up. Say the line, and the cover's own pieces move to make the first room. The Delve door becomes the shingle of Griffin's Roost: the arch is the sea cave, the torch sticks are the mooring posts, the flames are the pale rings above the cliff, the steps are the stair, and the night comes in. Each thing you say moves them again.

It is what we already have, taken further: the same flat shapes, grounds, square edges and 400ms curve as Discover. A cover's hover goes to a payoff and back; here it goes somewhere and stays. Nothing is drawn, lit or modelled, and it is ours because it starts from our cover and answers our sentence.

### On a phone, first second to last

1. **First screen.** "Games you play by talking.", where you play, the Delve cover, and the bubble "Play Delve on After Pixels". "Start free" stays in the header all the way down.
2. **Say it.** The pieces move into the shingle, with the room's words and two real moves. This shows a game being played.
3. **Search the wrack.** A die rolls, a boat-hook comes loose, the tide rises.
4. **Into the sea cave.** The arch fills the frame and the stair climbs. "Start free and climb it." The turn stops at the first room's door, where it sells.
5. **A new world every week.** Each adventure rests as a few flat shapes, then its silkscreen opens from the amber disc outward, once, as you reach it; tap closes it. The disc stays put, so the shape becomes the world. Griffin's Roost is marked free, Escape coming soon. Why care: there is always another place to go.
6. **New puzzles every day.** One large cover and six small ones. Pick one and it takes the large space. Guess splits into five scored tiles; Accuse's ring tightens on a hint. Why care: two are free, and each feels different.
7. **Your play is kept.** A hero's sheet, a puzzle streak and achievements in the same shapes, at cover size. The boat-hook you found is in the pack, and a puzzle try lights the first streak square.
8. **Play it where you already talk.** A large "Play After Pixels" to copy, Start free, both connection videos, then one line on what is free and what the Pass adds.

**Desktop:** words and moves on the left, the cover large on the right; adventures three across; the puzzle large beside its six; sheet and streak side by side; videos two up. Hovering the cover moves it as on Discover.

### Alive, and selling

The world comes alive on the first screen, then in the adventures opening, and carries into the sheet. It sells at the header, the cave stair, each puzzle's own button, and the end.

### How it loads

The first screen is text and about twenty flat boxes: no picture, canvas or library. Posters are resized (60 to 75KB) and lazy; videos load only a still until played. Every block has a set shape. Layout shift measured 0 at phone width, on this Mac, unthrottled; no real phone was tried.

Nothing moves by itself or loops. With reduced motion each move is a still picture that changes at once. Moves are ordinary buttons, the words are announced, and the picture's label says what it shows.

### Weak points, for the challenger

- Someone who never taps sees a still cover and may miss the whole idea.
- The room is spare. It depends on the words beside it, and the rings can read as a target.
- Each new move needs a hand-made arrangement, so it stays one room. It does not scale to weekly editions.
- The die's 17 is a sample, and the Guess and Accuse turns are sample turns.
- The sketch's footer, links and Start free buttons are stand-ins. The words have not had a copy pass.

### Turned down

- **One set of pieces** (sketch B): a pinned stage remaking itself from door to puzzles to sheet to mark. Sharp, but a tour: one shape per screen and little to buy.
- **The sentence** (sketch C): a huge headline with covers as words. All white type, and no world.
- **A board of tiles that open** (Dropbox's structure): the menu as the home. It puts Discover before the sale; not sketched.
- **Today**: a dated front page of the day's puzzles and week's world. Good for returning players, weak for a first visit; not sketched.
- **A walk through nested arches**: scroll takes you door to door. A show, and scroll-driven; not sketched.

No new silkscreen image is asked for: the two approved posters do the job.

### Sketches

In `sketches/`: `full.html` (the one taken further, with `page.js` and `base.css`), `a-cover-is-the-room.html` (its first cut), `b-one-set-of-pieces.html`, `c-the-sentence.html`.

