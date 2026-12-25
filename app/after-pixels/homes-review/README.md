# Review page for the homepage concepts

`../homes.html` shows every concept in a frame and lets a reader mark a part and leave a note.

- `concepts.js`: the list, in order. A new concept is one line here, plus `homes-4/after.js` as the last script on each of its pages.
- `agent.js`: runs inside the concept. It holds the page still, finds what is under the finger and packs a copy of the page.
- `review.js`, `review.css`: the list, the bar, marking and saving. Each note is one document under `notes/`; its copy of the page is under `snaps/` with the same id. Without the store, notes stay on the device and are copied out as text.
- `see.js`: turns saved notes into pictures with the marked part boxed.
