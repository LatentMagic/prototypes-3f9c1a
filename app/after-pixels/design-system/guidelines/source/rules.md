# After Pixels design rules

The monorepo's `wiki/projects/mcp-games/DESIGN.md` holds the values: colour, type, spacing, shape and movement. The logo (mark, lockup, favicon and app icon) is in the After Pixels brand pack in the monorepo's `wiki/projects/mcp-games/brand/`, which `DESIGN.md` links. This file keeps only rules that `DESIGN.md` does not state.

## Buttons
- Main: off-white fill, dark text.
- Secondary: outlined, text-coloured.
- Text link: off-white, underlined.
- Delete: filled red, or red underlined link.
- Disabled and loading states exist. Every button visibly answers a press.
- Sign in sits beside Sign up, in that order: secondary, then main.

## Movement
- Status messages fade and rise 4px into place over 160ms.
- Reduced motion: everything snaps; a busy button drops its spinner and its label pulses gently instead.

## Cross-app standard
`wiki/governance/standards/ux-principles.md` in the monorepo settles three things that matter most here: only a panel changes shape on a phone, so a dialog stays a centred window and a menu opens at its control at every width (updated 2026-10-08; the hand-off's "a pop-up is a window on desktop and a bottom sheet on phones" is superseded); delete actions look different before they are pressed; text inputs are 16px or larger.

## Ruled out
- Blue anywhere, and navy as a background.
- A player-chosen colour.
- Fonts on Impeccable's over-used list.
- Colour on the shop's own parts.

## Not decided
- How shapes are assembled into a cover.
- The layout of any screen.
- Anything about product features.
- Heading font is kept as Bricolage Grotesque for now. Schibsted Grotesk 700 is the alternative to revisit if headings feel too playful.
