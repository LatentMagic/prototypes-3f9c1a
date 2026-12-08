# Sources and index

## Sources

- Local hand-off folder `design-system/` (README.md, rules.md, design-system.html, circlists-reuse.md, ux-principles.md, shots/). Copies are in `guidelines/source/` and `guidelines/source-shots/`, kept as the hand-off was. Where a copy differs from the guidelines, the guidelines hold, and the look, values and copy rules are the monorepo's `DESIGN.md` (`guidelines/voice.md`). Decisions dated 2026-10-06.
- GitHub: [LatentMagic/monorepo @ main, `wiki/governance/standards/`](https://github.com/LatentMagic/monorepo/tree/main/wiki/governance/standards), chiefly [`ux-principles.md`](https://github.com/LatentMagic/monorepo/blob/main/wiki/governance/standards/ux-principles.md), the cross-app UX standard. Explore the repo further (`error-handling.md`, `validation.md`, Circlists specs) for more context when designing.
- [`wiki/projects/mcp-games/DESIGN.md`](https://github.com/LatentMagic/monorepo/blob/main/wiki/projects/mcp-games/DESIGN.md): the canonical look and voice of After Pixels. Its values, the art rule and each game's art story are never restated here.
- `guidelines/ui-standard.md` names where this system meets the standard.

**Not decided upstream** (do not invent): how shapes are assembled into a cover, the layout of any screen that `guidelines/page-patterns.md` does not cover, product features. The owner supplied the logo mark (`assets/logo.svg`).


## Index

- `styles.css`: entry point, `@import`s only.
- `tokens/`: `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `motion.css`, `effects.css`, `base.css`.
- `components/components.css`: class styles (`mcp-*`) used by the React components.
- `components/actions/`: **Button**, **ButtonPair**, **TextLink**
- `components/forms/`: **TextField**, **SearchField**, **Checkbox**
- `components/feedback/`: **Tag**, **StatusMessage**, **ProgressBar**, **Loader**
- `components/surfaces/`: **Card**, **Heading**, **FormCard**, **Popup** (dialog, panel), **Menu**, **Disclosure**, **PageGrid**, **CardRow** + **GameCard**, **GamePick**, **GameTile**, **ListRow** + **RowList**, **NotchPicker**
- `components/media/`: **Cover**, **Icon**, **GameArt** (moves only with the link or button it sits in, otherwise still; its built-in pieces are examples, not the game library)
- `ui_kits/shop/`: click-through composing the components (All games, game page with delete dialog, sign in; working states on Add to Claude, Delete save and Sign in).
- `guidelines/cards/`: foundation and pattern specimen cards.
- `guidelines/ui-standard.md`: where components meet the cross-app standard.
- `guidelines/page-patterns.md`: the page frame, breakpoints and the named patterns that the monorepo's page standards (`wiki/projects/mcp-games/pages/`) refer to.
- `guidelines/voice.md`: a pointer to the monorepo's copy rules.
- `guidelines/game-art-motion.md`: game art motion, when art moves, hover surface, touch, and the describe-then-draw rule for art in each frame shape. The three pieces in it are examples.
- `assets/logo.svg` (mark) and `assets/logo/` (PNG 16, 32, 180, 512, 1024), supplied by the owner.
- `assets/shapes/`: the shape set (currentColor fills).
- `assets/icons/{line,ui}/`, `assets/covers/{daily-puzzles,dungeon-quest,weekly-interrogation}.svg`, `assets/shape-blocks/`: SVGs extracted from the hand-off.
- `assets/covers/{guess,accuse,where,salvage,chain,common,delve}.svg`: the seven live games' still covers, copied byte for byte from the monorepo's `libs/mcp-games/frontend/shared/ui/src/assets/covers/`. A change to one is made there, then copied here.
- `assets/spatter/share-card-spatter.svg`: the share card's five spatter shapes at their deployed places on the 1200x630 card, drawn from `apps/mcp-games-web/share-card/og.html`.
- `SKILL.md`, `thumbnail.html`.

Component inventory = every piece the hand-off's design-system.html defines. **Intentional additions:** `Icon` (wrapper so the hand-off's glyphs are reusable), `Heading` (the three heading sizes as one component), `ButtonPair` (the hand-off's `.pair` layout), `Menu` (the menu kind of overlay, added 2026-10-08 for the cross-app overlay rule), `PageGrid` and `ListRow`/`RowList` (2026-10-08, lifted from the Casebook library page review, option 16).
