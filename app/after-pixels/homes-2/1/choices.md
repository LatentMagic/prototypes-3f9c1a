# Home 1 of round two: Open covers, as one board

Page: `http://localhost:4395/app/after-pixels/homes-2/1/index.html`

## The idea

Discover's covers say what a game is. Here each one opens into the game: Guess's green, amber and empty squares become the board you play, the Delve arch widens onto the adventure's silkscreen, Accuse's ring closes on the killer. The whole page is one board of those blocks, on one grid with one 8px seam. Every section heading takes a place on the same grid.

The first screen has a world and a turn you can take.

## The page

1. **The first screen.** The headline, a door onto Griffin's Roost, the free adventure, named as Delve, and a sample round of Guess with all six rows. A win shows what an account would keep, and the way to start.
2. **A new world every week.** One wine board: a line on what Delve is, Griffin's Roost's door onto the sea stair, the first room in its real words, two moves, the roll as the game shows it, and Halvard's sheet with his real pack. Escape is a slim line under it.
3. **New puzzles every day.** Accuse beside Where, Chain, Salvage and Common as covers with their names and a line on what you do in each, then what an account keeps.
4. **Start.** Three steps ending on the line to copy, what is free, what the Pass adds, and one screen for either connection video.

## The doors

The cover's arch widens, flat shapes in the picture's own colours drop into their places, and the picture spreads out from the moon to take them over. It takes about 2.4 seconds, once, and reduced motion gets the open picture. The covers further down drop into place as you reach them.

## The last look

- **The first screen leads with the free adventure**, not the locked one, and tapping it lands on the same adventure.
- **The week's door opens onto a second approved picture**, the hero on the sea stair, so the first screen is not shown twice. No new picture was made.
- **A sample round claims nothing**: no day, achievement or "today's" word.
- **Start free, Sign in and See plans** open those pages in the prototype.

## The third pass, after two critics

- **Guess keeps every row**, so no clue drops away.
- **Accuse can be solved from the page**: four suspects, four places, one each. Its ring fills when solved, where shrinking looked like a fault.
- **Real parts.** The roll, the sheet's hit points and tide, the pack of three.
- **Doors open and stay open.** Tapping no longer shuts a world.

## Where this differs from the critics

- **"Say GUARD" stays**, smaller, as a way through for someone stuck.
- **Accuse and Delve stay wine**, because those are their covers on Discover.
- **The three section headings stay.** Without their paragraphs they are how the page is scanned.
- **"Press to copy" stays**, or the bubble does not read as a button.

## Loading

At 390 with 4 Mbps, 100ms and the processor slowed four times, against the local server, three runs: first screen painted at 0.48 to 0.58s, DOM ready at 0.46 to 0.56s, layout shift under 0.001, 190KB at load and 289KB after scrolling to the end, no long frame while scrolling. Desktop Chromium emulating a phone, not a real phone or Safari. No screen reader was run.

## Files

`index.html`, `board.css`, `board.js`, `parts.css` (rules copied from the design system and the deployed game art), `img/`, `fonts/`. Tokens are linked from the design system.

## Stand-ins and open points

- Sign in, sign up and plans open the prototype's own pages. Footer help and legal links go nowhere. "All the games" and Discover go to the prototype's Discover.
- The Guess answer (CRANE), its guesses and the die's 14 are examples. Guess accepts any five letters.
- Accuse is an invented case. The real game also asks for the weapon and the place.
- Cold Sleep, the second adventure out, is no longer on the page.
- The four Pass puzzles still cannot be tapped.
- The voice page keeps a real edition's places out of sample chats. The brief asks for real words, so the first room's are used.
- The sketches in `sketches/` show the earlier giant door and are out of date.
