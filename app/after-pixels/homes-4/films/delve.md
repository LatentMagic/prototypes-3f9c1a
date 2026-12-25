# Delve: how it feels to play

A silent 33 s loop for the website, 1080x1350, 30 fps, no audio track. Second cut. `delve-still.jpg` is the first exchange, finished, for people who turn motion off.

## Transcript, for a screen reader

> A silent film of someone playing Delve in a chat with their AI. The heading asks, "What do you do?" The game says: "The bandits have dropped rope ends, a broken lantern, and a small clay pot wedged in a crack. Reaching blindly could earn you a bite." The player types, "I pull off one gauntlet with my teeth and reach into the crack for the pot." A die lands on 3. It needed 10: failure. Health is 20 out of 24. The game answers, "You tug your gauntlet off with your teeth and slide your bare fingers into the crack after the pot." The words "with my teeth" light up in the player's message as "with your teeth" arrives in the answer. "You find a crab instead. It does not let go quickly, and by the time it does, your hand has paid for the introduction." Health drops to 18. The player types, "I pull my gauntlet back on and go in after the pot again." The game answers, "The crab has squared itself in front of the pot with its claws raised, and it has the look of a tenant who knows his rights. You've had your one go at that crack, and the pot stays with him." The reply box waits for the next move.

For a short label: "Someone types what they would do in Delve, and the game answers exactly that."

The still does not show how the pot came up. Its alt text should: "A chat with Delve. After a small clay pot in a crack, the player types, 'I pull off one gauntlet with my teeth and reach into the crack for the pot.' The die lands on 3 and needed 10: failure. The game answers that they tug the gauntlet off with their teeth and find a crab instead."

## What came from which turn

All from `2026-12-24_delve-griffins-roost-crab.md`, The Griffin's Roost, played as Halvard.

| Seconds | On screen | Turn | In the play |
|---|---|---|---|
| all | What do you do? | 7, 8, 9 | The last line of each of those answers. Here it is the heading |
| 0 | The bandits have dropped rope ends, a broken lantern, and a small clay pot wedged in a crack. | 8 | "…have dropped odds and ends on the wet stones: rope ends, …" |
| 0 | Reaching blindly could earn you a bite. | 8 | Word for word |
| 2.6 | I pull off one gauntlet with my teeth and reach into the crack for the pot | 9 | "…for the salve pot" |
| 7.7 | 3, needed 10, Failure | 9 | "d20 3 +0 Wisdom = 3 against DC 10 (partial DC 5) · failure" |
| 8.2 | Health 20/24, then 18/24 at 14.7 | 8, 9 | 20/24 before, "2 damage to you", 18/24 after |
| 8.7 | You tug your gauntlet off with your teeth… after the pot. | 9 | Word for word |
| 12.1 | You find a crab instead. It does not let go quickly… the introduction. | 9 | Word for word |
| 19.3 | I pull my gauntlet back on and go in after the pot again | 10 | Word for word |
| 23.3 | The crab has squared itself… knows his rights. | 10 | Word for word |
| 27.7 | You've had your one go at that crack, and the pot stays with him. | 10 | Word for word |

**Cut:** the view of the keep and what the pot smells of (turn 8); "The pot stays where it is" and the ways on (turn 9); the sore fingers and the ways on (turn 10). There is no roll on the second try because the play had none.

**Ours, not the play's:** the word "needed", the tint, and the name "Delve" above the window.

## The choices

- **What makes it special: the odd detail comes back.** The player stops after "gauntlet", then adds "with my teeth", the part no menu would offer. When the game's answer reaches "with your teeth", both phrases light together, stay lit until just before the crab bites, and go plain. Nothing moves across the text, and nothing else is lit.
- **The tint is lilac.** It is the first colour in Delve's own cover palette and means nothing else on the platform. Amber was wrong: `DESIGN.md` gives it to a result that is neither found nor failed. It is lifted a quarter toward cream, as the Common film lifts its orange, and reads at about 6:1 on the bubble.
- **The opening waits.** The two lines that set up the joke are alone for 2.6 s before a key is pressed, and stay whole until the message is sent, at 6.9 s.
- **The game tells it with timing.** "You find a crab instead." waits. Then the sentence stops at "It does not let go" while the health drops, before "quickly," arrives. No crab is drawn, because the words are the joke.
- **The ending is closed.** "The pot stays with him" says that there is no third try. The cursor waits for something else.
- **The name is always there.** "Delve" sits beside the heading for the whole film and in the still. The tool line, "After Pixels · Called Delve", opens it.

## Beside the Common film

The heading, window, reply box, type and scale (2.85) are the same, and so is the way the loop fades. The chat is Inter and the game's parts are Hanken Grotesk. The player's bubble is `--popup`, one step lighter than `ChatPicture`'s `--card`, for the reason `common.md` gives. The Common film has no name beside its heading, because its question fills the line.

At 340 px wide the chat and the name are about 13.5 px, "needed 10" 13.5 px, Health 12.5 px, the Failure tag 11.5 px, and the tool line 11 px.

## Changed from the platform's parts

- **`RollLine`** shows the die, "= 3" and "vs 10". The film leaves out the total, which was the same 3, and says "needed 10", because a stranger does not know what "vs" is against. The tag is the platform's own lost tag.
- **`Track`** writes "18 of 24". The film writes "18/24", as the play did.
- The roll, tag and Health type is a little larger than the platform's, so it reads on a phone.
- The parts are drawn by hand from the design system's values, not mounted from its components.

## What is not as it is in a real chat

- Words do not light up in a real chat.
- Health sits under the roll and above the answer, as in the play, but there it was already at 18. Here it drops during the answer.
- The platform's die does not turn. This one turns a sixth of a turn as it arrives, straight onto the 3.
- "Called Delve" is shown on the first answer only. In the play the game was also called for turn 9.
- The waits are shortened.

## Making it again

`src-delve/index.html` plays by itself in a browser. In `src-delve/`, `node render.cjs ../delve.mp4 ../delve-still.jpg` renders both files, and `node render.cjs --at 6,10,15 <folder>` gives single frames. It needs ffmpeg and Playwright (here: `NODE_PATH=$(npm root -g)`). The words and the timings are at the top of `film.js`.
