# After Pixels parts

What the platform already has, for plain HTML pages. `index.html` shows every part at once; copy longer markup from its source, where each section has the id named below. A class that `index.html` and `today/` do not use may have been left out of the stylesheet, so check a new one before you rely on it.

```html
<link rel="stylesheet" href="../parts/parts.css"><script src="../parts/parts.js" defer></script>
```

`img/` paths below are relative to this folder. All of it works from 320px, by keyboard, and with reduced motion.

## Page

| Part | Markup |
| --- | --- |
| Colours, spaces, type | `--page --card --popup --line --control-edge --text --muted --off-white`, `--cover-*`, `--space-1` to `--space-6`. Fonts: `var(--font-heading)`, `var(--font-text)` |
| Titles, label | `.mcp-t-page` 34px, `.mcp-t-sec` 24px, `.mcp-t-card` 20px, `.ap-label`, `.ap-muted`, `.ap-small` |
| Page frame | `<body class="ap-page">`, `<main id="main" class="ap-wrap ap-main">`: 1200px wide, 36px between sections |
| Header, footer | Copy `<header class="ap-top">` and `<footer class="ap-foot">` from `index.html`. Mark the current link `aria-current="page"`. The phone menu is `.ap-menu` |
| Mark, lockup | `img/mark.svg`, `img/lockup.svg` for dark ground, `img/lockup-on-light.svg`. The moving mark is `.ap-brand` in the header |

## Buttons, links, chips, bubble

```html
<div class="mcp-btn-pair"><a class="mcp-btn mcp-btn-main" href="#">Start free</a><a class="mcp-btn mcp-btn-secondary" href="#">How it works</a></div>
<a class="mcp-lnk" href="#">How to connect</a> <span class="mcp-tag mcp-tag-daily">Daily</span>
<p>Type <button type="button" class="mcp-say is-wrap is-copy" aria-label="Copy: Play After Pixels"><span class="mcp-say-in"><span class="a">Play After Pixels</span></span></button><span class="mcp-say-live" role="status"></span> in your chat.</p>
```

The bubble copies its words. `<span class="mcp-say">` is a still one. Use it only for a line the player types to start a game. Buttons fill the line on a phone; `is-block` fills it everywhere.

## Covers, cards, tiles

```html
<a class="mcp-art-host" href="#"><div class="mcp-art-2" data-art="delve"></div>Delve</a>
<div class="mcp-art-host" style="height:200px"><div class="ap-fill" style="height:100%"><div class="mcp-art-43 is-bottom" data-art="delve"></div></div></div>
```

- `data-art`: `delve guess accuse where salvage chain common escape`. The script draws it; to have it without the script, copy the drawn markup from `index.html`.
- Frames: `mcp-art-1` square, `mcp-art-2` 2:1, `mcp-art-43` 4:3, `mcp-art-3` 3:1. `ap-fill` fills any box; add `is-bottom` for Delve and Escape, which stand on the floor.
- The cover moves when its `.mcp-art-host` is hovered, focused or pressed. Add or remove `is-on` on the host to play it yourself.
- Card `.mcp-gcard` (`#cards`) and tile `.mcp-gtile` (`#tiles`): the name's link covers the whole box. Put cards in `.mcp-crow` for a row that scrolls, with `--n` set to how many fit on a desktop, or tiles in `.mcp-gwall`. `is-soon` is for Escape, which has no link.

## Chat

```html
<div class="mcp-chat" role="group" aria-label="A turn in Delve"><div class="mcp-chat-body is-auto">
  <p class="mcp-chat-me">I grab the iron rings</p>
  <div class="mcp-chat-ai"><span class="mcp-chat-call"><img src="img/mark.svg" alt="" width="16" height="16"><span class="mcp-chat-calltxt"><em>After Pixels ·</em> Called Delve</span></span>
    <p>You get your fists round the iron rings and haul.</p>
    <div class="mcp-cb mcp-cb-track"><div class="mcp-cb-track-row is-health"><span class="mcp-cb-track-l">Halvard’s health</span><span class="mcp-cb-bar" aria-hidden="true"><i style="width:83%"></i></span><span class="mcp-cb-track-n">20 of 24</span></div></div>
  </div></div>
  <div class="mcp-chat-comp" aria-hidden="true"><span>Reply</span><i></i></div></div>
```

- It is pale, as on the live site; `is-inverted` makes it dark. For a fixed height, swap `is-auto` for a `height` on the body and add `tabindex="0" role="region"` and a label: it opens on the latest turn.
- A threat meter is `is-threat`. Rolls are in `#dice`: a hexagon for the player, a diamond for a foe. Change the number in the die, the sum and the `.mcp-cb-sr` sentence together.
- Hero choices, Guess's tiles, Common's rows and the share card are in `#chat`; the reply arrow is there too.

```html
<ol class="ap-clues" aria-label="Two of four items shown"><li>EGG</li><li>TORTOISE</li><li class="is-hidden">?</li><li class="is-hidden">?</li></ol>
```

Named thread: `ap-clues is-found`, plus `is-orange` or `is-teal` (lilac without).

## Streak, achievements, session, art

- `#record`: `.mcp-streak` and `.ap-ach`. `#session`: the session head `.ap-sess`, Delve's sheet and run, and a finished Common. The session samples are stills: keep the `role="img"` and `inert` wrappers, since their buttons do nothing here.
- `#art`: `img/griffins-roost-{1600,800}.jpg` (wide), `-stair-{1600,800}`, `-griffin-{1600,800}`, `-tall-{900,450}`. This is the only Delve adventure to show.

## Today's product pages

`today/{delve,guess,accuse,where,salvage,chain,common}.html`, with the words live today. Link to them as `../parts/today/delve.html?home=../../1/index.html`: the header's page links, "All games" and the Pass then return to your page. `home` is your page as seen from `today/`. Without it, they and sign-up go to the live site.
