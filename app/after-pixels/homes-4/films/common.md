# Common: how it feels to play

A silent 25.5 s loop for the website, 1080x1350, 30 fps, no audio track. Second cut. It sits beside the connection videos in `home-videos/`. `common-still.jpg` is its solved screen, for people who turn motion off.

## Transcript, for a screen reader

> A silent film of someone playing Common, a daily puzzle, in a chat with their AI. The question above the chat is "What do these have in common?" The player has sent "Play Common on After Pixels", and four tiles have come back: a river, and three still hidden. "Here's the first of four things." The player types "Another item", and a bottle appears. "What's the connection?" The player types "Things that hold water". That wasn't it, and a third thing appears: a cave. "Hmm, a cave. I'm stuck," the player types. Their AI answers with questions. "What do you call the end of a river? The top of a bottle? The way into a cave?" The player types "Oh. River mouth, bottle mouth, cave mouth. Things with a mouth". Each "mouth" they wrote turns orange, and the river, the bottle and the cave turn orange with it. The last thing appears, a face. "Correct. A river, a bottle, a cave and a face all have a mouth."

For a short label: "Someone solves a Common puzzle by thinking aloud in a chat with their AI."

## Where each line came from

The thread is **invented, and it is the site's own**: the sample on Common's product page (`in-common.page.ts` in the monorepo), which stops at the cave without an answer. The shape of the play (a likely wrong guess, stuck, questions back, thinking aloud) is that of a real one: Common No. 22, thread 2, in `2026-12-15_in-common-no22.md`. No real edition is shown.

| Seconds | On screen | Source |
|---|---|---|
| 0 | Play Common on After Pixels; A RIVER | Product page |
| 0 | Here's the first of four things. | Ours |
| 1.4 | Another item | Product page |
| 2.8 | A BOTTLE | Product page |
| 2.8 | What's the connection? | Word for word, the user's recording of No. 23 in ChatGPT |
| 4.4 | Things that hold water | Product page |
| 6.4 | A CAVE; "Things that hold water" wasn't it. | Product page, word for word |
| 8.1 | Hmm, a cave. I'm stuck | After No. 22, turn 9: "Hmm an author. I'm stuck, can you give me a nudge?" |
| 10.55 | What do you call the end of a river? The top of a bottle? The way into a cave? | Ours, after the AI's questions in turn 9 |
| 13.7 | Oh. River mouth, bottle mouth, cave mouth. Things with a mouth | Ours, after turn 10: "Oh. Pig pen, sheep pen and an author has a pen. Things with a pen?" |
| 18.4 | The tiles take their colour; A FACE opens at 19.4 | Ours. The product page gives neither the answer nor the fourth item |
| 20.1 | Correct. A river, a bottle, a cave and a face all have a mouth. | Ours, in the place of the game's sentence on how each item fits |

The line above the window, "What do these have in common?" and then "Things with a mouth", is ours.

## The choices

- **It opens on the play line.** The first frame says whose chat this is, what to type and what comes back, with the tool line "After Pixels · Called Common".
- **Why this thread.** A stranger can play it without being told how. A river and a bottle say "water", the cave breaks that, and there are 1.9 seconds after the last question to get there before the player does.
- **What makes it special: their own words solve it.** When the guess is right, each "mouth" the player wrote takes the thread's colour, and its tile takes it with it.
- **One colour, once.** The tiles are grey until 18.4 s. That is Common's own rule: a thread's tiles are grey until its connection is named. This is thread 1, so the colour is orange.
- **The AI asks and never tells.**
- **No guess count, points or score.** Each needs a rule the film has no room to explain.
- **Sizes on a phone.** At 340 px wide the chat and the tiles are about 13.5 px and the tool line 11 px.

## The chat

It is the design system's `ChatPicture`, `inverted`, scaled as one piece at 2.85 like the last screen of the any-app video. `build/mount.cjs` mounts it and writes its markup into `index.html`, with the design system's CSS beside it. The play line is `SpeechBubble`. The tiles are Common's own, `.cm-tiles` and `.cm-t` from the design system's `common.css`, because `ChatPicture` has no block for them.

**Changed on the mounted parts**

- The player's bubble is `--popup`, one step lighter than the component's `--card`, so the two voices can be told apart (1.3:1 against the window, from 1.1:1).
- The chat is set in Inter, bundled, in the place of the system typeface, so it renders the same everywhere.
- The tiles' type is 15px, the chat's own size, where `common.css` has 12px.
- The coloured words are the thread's orange, lifted a quarter toward cream, to read at 5:1 on the bubble.

## What is not as it is in a real chat

- It is an invented play. Do not caption it as a real one or a real player.
- The player's sent words change colour.
- A new item opens in its tile just after the reply lands, and the solved tiles colour one by one. In a real chat the board arrives already drawn.
- The real board also shows the thread, guesses left, what a guess is worth, the score, and buttons.
- The rules the AI gives at the start of a day are left out.
- In No. 22 the AI checked that a guess was meant before it sent it. Here it takes "Things with a mouth" as the guess.
- The waits are shortened.

## Making it again

`src-common/index.html` plays by itself in a browser. `node render.cjs ../common.mp4 ../common-still.jpg`, run in `src-common/`, renders both files. It needs ffmpeg and Playwright (installed globally here: `NODE_PATH=$(npm root -g)`). The timings are the constants at the top of the script. To change a line of the chat, edit `build/mount.cjs` and run it as its first comment says.
