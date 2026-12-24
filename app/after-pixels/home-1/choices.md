# Home 1: the words stand up and become the world

## What makes the six good

- **Stripe.** The fan is a few hundred real lines, each with a dot at its tip, held on a spring (strength .05, damping .9). The cursor pushes them away and they sway home. The wave is a mesh twisted in a shader. The globe is dragged with momentum. Take: many small real things with their own weight, one colour story, calm type beside them.
- **Vercel.** One black prism, one light that moves round it, a lot of nothing. Take: hold still.
- **Cursor.** The product itself is the picture, on a painted ground, under a header that stays. Take: show the game being played, not a drawing of one.
- **Spline.** The thing you are sold is live in the page, with its handles on. Take: let them touch it.
- **Anthropic.** A headline that is simply a sentence, pill navigation, huge margins. Take: the words can be the design.
- **Arc.** A floating row of tabs, and a dial that recolours what you see. Take: a control whose effect is immediate and obvious.

## The moment

The page shows the real opening of Griffin's Roost, set as a paragraph. Run a finger along a sentence and its letters leave the line, fly up and stand as the thing it names: shingle and stars, mooring posts, the cliff and its cave, the stair and keep, rings that spin with their own sentence written round them. Every letter in the world comes from the sentence that made it.

Then it is yours. Stir the sea and it ripples, with a moonlit crest. Tap anything and its letters burst and come home, and its sentence lights. Drag sideways and it turns, in real depth. Say a real move, "Search the wrack along the tideline": the words leave the button, strike the wrack, a boat-hook rises, and the game's real answer arrives.

**Why only After Pixels:** the game is words, and a world answers them. A game studio would show its art. A chat company would show a chat. This shows that reading here makes a place, which someone who dislikes AI can love: it looks like a book waking up.

**A phone gets all of it.** A running finger lifts, a tap strikes, a sideways drag turns, a stroke stirs the sea, and up-and-down still scrolls, lifting the next sentence. Left alone, it builds itself, a sentence at a time. With a cursor, hovering lifts and the view leans. About 6,500 letters in one WebGL draw call, 60fps in a throttled desktop browser. Not tried on a real phone.

## The page round it, on a phone

One canvas and the same letters all the way down, so it is one page rather than a stack.

1. **First second:** header pill (mark, "Play free"), "Say it, and the world answers.", the dim paragraph. At one second the first sentence lifts. "Run your finger along the words."
2. **The world**, then the two moves, then "Free to start in your AI chat."
3. **The week turns:** the letters fall, and a few new sentences about a goblin warren stand up as a second world, built in code. "A new world every week. The first is free." Escape, coming soon, is one locked line.
4. **Today:** they drop into a puzzle grid. New puzzles every day, Guess and Accuse free.
5. **Kept:** they settle into the session page's hero sheet, with streaks and achievements, "as it stood when you opened it".
6. **Start:** they form "Play After Pixels", to copy. The two connection videos, ChatGPT, Claude, Muse and others, one line on the Pass, then the footer.

On a desktop the words sit left and the world takes the right and runs off the edge. Later beats keep that split.

## Turned down

- **The tide** (sketch 2): a shader sea that ripples and floods on scroll. Lovely water, but a wallpaper. Anyone could use it.
- **Throw the die** (sketch 3): a d20 you pick up and throw, answered by the real outcome text. Good in the hand, but any tabletop site owns it, and the world stays still.
- Not sketched: layered pictures that tilt (an effect on a picture), and a ring of weekly worlds (a carousel).

## To settle

- The website voice rules bar one edition's names and story, and the brief asks for real words. I used the free first adventure.
- No image is asked for. The one for the week's turn is dropped (below).

## After the challenge (part 1)

Decided before the critics; "As built" below says what stands now.

**The Warren image is dropped.** Sampled into letters it survives only as a coloured mosaic, which is the effect on a picture turned down above. Brightness bands also get a cutaway backwards: a lamp-lit chamber comes forward when it should sit deepest. And its letters would come from no sentence, which breaks the one rule of the moment. Tunnels, ladders and lamps are easy shapes for code, which can also make the lamps flicker and the ladders swing. A shrine at the bottom is left out too: it is where that adventure ends. The Warren is not named, because the voice rules bar one adventure's names and it is not the free one. Its sentences are page copy, not the game's text.

- **The dare:** the moment to send a friend is saying a move and seeing your words strike and something come back. "You say what you do and it happens" is the claim. So the two moves come in as soon as the first sentence has risen, not after all five.
- **Words causing things:** a lifted letter leaves a gap in its sentence, so the line is seen to become the thing. No duplicate paragraph.
- **The tenth time:** each thing gets one behaviour of its own to find (the sea ripples, a post knocks, the rings speed when spun). No invented game content.
- **One thumb:** a finger lifts words only on the text, and stirs, strikes and turns only on the world. The world answers above the finger.
- **First five seconds:** under the headline, "Games you play by talking, in the AI app you already use." with "Play free". The scene never has to finish before a scroll.
- **What holds the page:** each turn answers a promise in that line: a new world, today's puzzle, what you kept. The puzzle is visible within two screens. The week's turn stays short, and the hero sheet is the real session page, not letters imitating it.
- **Calm:** the rings' sentence and the reflections are cut back first. At rest only the sea moves.
- **Whose it is:** the moves and the answer read as an AI chat, so it shows play by talking and not a writing tool.
- **Everyone:** sentences are buttons for keyboard and screen reader, and each says what rose. Reduced motion gets the finished world, still, changing by soft fades. A pause control stops the sea and rings. Without WebGL, a still drawing of the finished world stands behind the same words and moves.

## As built

`index.html`, with `home.css`, `scene.js` (the worlds), `world.js` (drawing and touch), `page.js`, `record.js` and `escape.svg` (copied from the deployed covers).

**The moment.** The first screen is a chat: "Play Delve on After Pixels", then the game's reply, set large where the world will stand. After a second and a half the reply peels off in reading order and stands up as the shore. A finger or cursor on the words does it first. "Read the words" folds the world back into the paragraph, to lift by hand again. A move goes up as your bubble, flies into the world, and the answer comes under it.

**The page round it.** One column of words at the left and one thing at the right, each screen: the hill (a new world every week), a six-guess Guess board in the design system's tiles (new puzzles every day), the shore as you left it beside the hero sheet, streak card and achievements, then "Start free" beside one connection film with a tab for each video.

## After the two critics

Changed, and why:

- **No chat on the first screen:** the hero is now the chat itself, with Delve and Griffin's Roost named.
- **Letters crossing the text being read, and an empty half before them:** the paragraph starts where the world will stand, so letters travel only from their own line to their own place.
- **The page turning back into sections:** one column and one axis throughout. The dust that poured between sections is gone; each world stands up where it is.
- **The cave's camera push:** gone. The echo and the stair answer.
- **Dead ends:** each answer offers "Play it free", a finished board offers "Get tomorrow's free", and "Play again" is gone.
- **The invented hill prose and its instruction:** gone. The drum beats by itself, pausably, and a lamp put out now darkens the earth round it.
- **Two browser video players:** one film, the page's own play button.
- **The mark made of letters:** gone, with the second shore's small size and the third achievement.

Kept against them:

- **The hill scene.** It is page art and no longer reads as game text. The drum answering through the earth is worth keeping, and "a new world" needs a second world to show.
- **The world building by itself.** Waiting for a hand would show a stranger a paragraph. The hand still gets there first, and can do it again.
- **The design system's ChatPicture and ChatPlayback are not used.** A boxed chat would frame the world in; the bubble and the named reply say chat without a box.

Checked in Chromium at 320, 375, 390 and 1440, with touch events on the phone sizes: no console errors, no sideways overflow, 60fps on a phone size with the CPU slowed four times, reduced motion, no-WebGL, pause and keyboard. Not tried on a real phone, in Safari or with a real screen reader.

## After the last look

- **A move changes the picture.** "Into the sea cave" goes in through the mouth, and the same letters stand again as arches, water and the stair. "Search the wrack" brings the eye down to the tideline, where the hook rises. "Step back" returns. This reverses the cut of the cave's camera push: without going in, saying a move barely changed the world.
- **A touch says what the thing did,** on the line under the picture, by pointer or keys. A sideways drag turns from anywhere in the world and it stays turned, and the cursor turns it further and parts the letters.
- **Bodies under the letters** for the tower, posts, stones and weed, fewer and larger letters on a phone, and stars as points.
- **A phone has a menu,** with the pause in it. Games and Plans open their own pages in `canon/`. `legal.html` stands in for privacy, terms and refunds.

## Sketches

All in `app/after-pixels/home-1/sketches/`, served under `http://localhost:4395/app/after-pixels/home-1/sketches/`.

- `moment.html` (the chosen one)
- `1-spoken-world.html` (its first form)
- `2-tide.html`
- `3-throw-the-die.html`
