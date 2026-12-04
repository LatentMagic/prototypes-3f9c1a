# Upstream and downstream repos

This project is the **prototype workspace** for Circlists. It sits in the middle
of a four-repo working context: intent is refined upstream, the prototype is
built here, and it is published downstream for development to build against.

Read all of it live. Only `brand/` is mirrored into this project.

```
business-ops  ──►  this project  ──►  prototypes-3f9c1a
(refine intent)    (build the rig)    (publish for dev)
       ▲                  ▲
       └── wiki ──────────┴── monorepo (spec + governance)
```

## business-ops — where the work comes from

repo: LatentMagic/business-ops
branch: main
path: work/apps/circlists/

The context space. This is where product intent is refined, disambiguated and
turned into tickets, and it is where the prompts that arrive here are drafted.
**It follows the same ticket convention we do** — one folder per ticket,
`<id>-<topic>`, `_archive/` for finished work. Read the ticket folder before
building against a prompt from it; the prompt is the tip of a much larger
reasoning record.

Per ticket folder:
- `CONTEXT.md` — the index. Goal, "Read first", "Now", the checklist, references.
  Start here, always.
- `_context/` — the accreting detail: `decisions.md` (ratified, pillar by
  pillar), `journal.md`, `reference.md` (standing constraints), `invariants.md`,
  `blind-spots.md`, `open-items.md`, `spec-impact.md`.
- `_resources/` — prompts, research, ideation, brain dumps, playground bundles.
- `_outputs/` — the epic and sub-issue plans that leave the folder.

It owns none of the truth: the monorepo spec is canonical for behaviour, the
wiki holds vetted product knowledge.

## monorepo — the spec and the governance

repo: LatentMagic/monorepo
branch: main

**Project specs** — `wiki/projects/circlists/`: the stable set. `prd.md`,
`hld/`, `ui/`, `glossary/`, plus `requirements/CIRC-###-*.md` and
`changes/LM-###-*/`. Canonical for behaviour. Cite by path and id; never copy in
(`ui/` alone is 390KB). The code that makes it manifest is also in this repo,
and does not need reading for design work.

**Governance** — `wiki/governance/`, catalogued in `wiki/conventions/organisation.md`. Two docs
bear directly on what we do here:
- `wiki/governance/standards/ux-principles.md` — **cross-app UI design law**, and
  binding: domain-aligned placement, responsive-by-default/adaptive-by-exception,
  consistent affordances, prefer-a-statement-to-a-disabled-control, non-flicker
  loading, rationed confirmation, deferred validation, focus restoration, touch
  floor. Read it before any design decision that sets a convention.
- `wiki/governance/process/design-prototypes.md` — how our output is treated
  downstream (below).

## wiki — vetted product knowledge

repo: LatentMagic/monorepo
branch: main
path: wiki/projects/circlists/

Longstanding information: copy voice (`voice.md` — read it live
before writing product copy), positioning, homepage, marketing. Its `brand/`
subdirectory is the **one thing mirrored here**, at the project root as
`brand/`, because the app loads `brand/assets/*` at runtime by that path.

## prototypes-3f9c1a — where this project is published

repo: LatentMagic/prototypes-3f9c1a
branch: main
path: app/circlists/

Downstream. This project is published there as `app/circlists/canon/` — a
snapshot of the workspace, including its docs — and served through a console at
`latentmagic.github.io/prototypes-3f9c1a`, which carries both the rendered
surface and the source. `app/circlists/next/` is a second state; the console is
where which states exist is read, not here. Also holds `homepage/`, `motion/`
and `brand/`.

Governance is explicit that what we ship is **a prototype, not a specification**
(`wiki/governance/process/design-prototypes.md`): visual intent — design
language, tokens, layout, typography — is binding, and copy is direction rather
than contract, but implementation choices (animation, component selection,
structural markup) are re-evaluated against the real component library during
planning. Build for intent; do not expect the markup to survive.

## The mirroring rule

Mirror only what the app loads at runtime. That is `brand/` and nothing else.
Anything else needed from upstream gets read at the moment it is needed, so it
is never stale.

## Last sync

date: 2026-10-28T06:50:00Z
prototypes-3f9c1a: read `kit/project/app/config.jsx`, `gsa-config.jsx`, `app/README.md`, `index.html` (main, c18d868). Nothing mirrored.

### Updated in this project
- Kit update to version 9: Config modal rebuilt as a rail of sections (drill-in list on a phone); rows rewritten into the four parts. Handoff in `docs/specs/kit-config-redesign/`.

## Previous sync

date: 2026-10-27T19:33:00Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Kit update to version 8: the comments rule in `CLAUDE.md` and `ARCHITECTURE.md`. Handoff in `docs/specs/kit-v8/`.

## Previous sync

date: 2026-10-22T06:31:00Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). wiki: `wiki/products/circlists/brand/` mirrored whole into `brand/` (tree 49d264bee9dc). No commit sha resolved.

### Updated in this project
- `brand/` replaced with the 2026-10-22 pack in its own subfolders; app paths moved; `_ds/` refreshed; standalone links set in JetBrains Mono. Handoff in `docs/specs/brand-pack-2026-10-22/`.

## Previous sync

date: 2026-10-20T16:01:27Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Kit update to version 6: `create-handoff` lists and reads earlier handoffs (skill 1.3.0).

## Previous sync

date: 2026-10-18T08:30:14Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Kit update to version 5: reply-relay and agent-ratification rules in `CLAUDE.md`. Handoff in `docs/specs/kit-5-update/`.

## Previous sync

date: 2026-10-18T07:36:07Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). Nothing mirrored; no commit sha resolved.

### Updated in this project
- One record: every demo fact held once in the seed; Data rule in `CLAUDE.md`. Handoff in `docs/specs/one-record/`.

## Previous sync

date: 2026-10-16T06:08:48Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Kit update, several candidate builds per ticket: `CLAUDE.md`, `docs/specs/CLAUDE.md`, the archive README, the candidate-build skill, the launcher labels. Handoff in `docs/specs/kit-several-candidates/`.

## Previous sync

date: 2026-10-15T12:44:18Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Frontend Guild added as the first seeded circle and landing circle; store screenshots replaced. Handoff in `docs/specs/frontend-guild/`.

## Previous sync

date: 2026-10-15T09:39:52Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Store listings: App Store and Google Play page mocks as two register states (`app/store-listings.jsx`). Handoff in `docs/specs/store-listings/`.

## Previous sync

date: 2026-10-15T08:52:23Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Kit update, app posture system bars: status bar and home indicator in Platform: Mobile, the inset variables, the postures block in `CLAUDE.md`, edge audit and corrections. Handoff in `docs/specs/app-posture-kit/`.

## Previous sync

date: 2026-10-08T07:21:04Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start; non-flicker loading, visibility of system status); searched `specs/projects/circlists/` for spinner and in-flight lines. Nothing mirrored; commit 49cb2a203de3 (from search).

### Updated in this project
- Kit update, loading on action: the rule in `CLAUDE.md`, `useAct` in `app/primitives.jsx`, staged loading on every submit, save, send, delete and confirm. Audit and handoff in `docs/specs/loading-on-action/`.

## Previous sync

date: 2026-10-08T06:56:16Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start; still carries the old adaptive line pending draft PR #1002). business-ops: searched `work/apps/circlists/` for an overlay ticket; none. Nothing mirrored; no commit sha resolved.

### Updated in this project
- Overlay kinds: `CLAUDE.md` states dialog / menu / panel; Switch plan is a centred dialog at every width; overlay audit and handoff in `docs/specs/overlay-kinds/`.

## Previous sync

date: 2026-10-08T06:01:27Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Per-person pricing as shipped: native plan radios, "Create a circle" with submit-time validation and no setting-up wait, Cancel as a modal ("From today" while failed), per-state Delete bodies, card failure/busy/loading states, take-over announcement and failure. Handoff in `docs/specs/per-person-pricing-as-shipped/`.

## Previous sync

date: 2026-10-06T06:56:36Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). Nothing mirrored; no commit sha resolved.

### Updated in this project
- App Subscription card shows the pending-switch row; Back from the auth email form returns to step one; Block and Unblock failure lines (Unblock's place built, not ratified).

## Previous sync

date: 2026-10-05T18:00:59Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). wiki: read live — `circlists-copy-voice.md`. Nothing mirrored; no commit sha resolved.

### Updated in this project
- Hidden email on Members: "Email hidden" in place of a relay address on your row and the champion's row; two register states. Handoff in `docs/specs/hidden-email/`.

## Previous sync

date: 2026-10-05T12:48:07Z
monorepo: read live — `specs/governance/standards/ui-design.md`; searched `specs/projects/circlists/` (hld.md, glossary.md, CIRC-009) for address-bound invite lines. wiki: read live — `circlists-copy-voice.md`. Nothing mirrored; commit 29b0661a7e5d (from search).

### Updated in this project
- Invites by link (no address, single use, 7 days), the dead-link page's body, Apple's no-account stop on Sign in, the Google/Apple failure line, and the report failure line. Handoff in `docs/specs/invite-links-and-sign-in-stops/`.

## Previous sync

date: 2026-10-05T12:39:13Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Champion-leave corrections: the Leave confirm is a modal at every width, a lapsed champion can leave their sleeping circle, and "Its champion has left." is derived from the circle having no champion. Handoff in `docs/specs/champion-leave/`.

## Previous sync

date: 2026-10-05T11:42:57Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). wiki: read live — `circlists-copy-voice.md`. business-ops: read live — `store-launch/_subtasks/mobile-readiness/_outputs/prompts/2026-10-05_mobile-design-delta/prompt.md`. Nothing mirrored; no commit sha resolved.

### Updated in this project
- Not-subscribed surfaces in the app reworked from board `docs/specs/mobile-readiness/playground/pg-not-subscribed.html` (A.08, B.01, C.01, D.02): Create a circle page, Account card lines, the Reported row.

## Previous sync

date: 2026-10-05T07:48:06Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). wiki: read live — `circlists-copy-voice.md`. business-ops: read live — `store-launch/CONTEXT.md`, `store-launch/_subtasks/mobile-readiness/CONTEXT.md`. Nothing mirrored; no commit sha resolved.

### Updated in this project
- Mobile-readiness delta: not-subscribed line, status-only Subscription card, Continue with Apple, Report and Block, champion row, splash and can't-connect, the mobile list. Handoff in `docs/specs/mobile-readiness/`.

## Previous sync

date: 2026-10-04T14:55:29Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Eight corrections from the 1 and 3 October ships. Handoff in `docs/specs/shipped-2026-10/`.

## Previous sync

date: 2026-10-02T14:55:18Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). wiki: read live — `circlists-copy-voice.md`. business-ops: read live — pricing-model `CONTEXT.md`, `_resources/advice/2026-10-02_lapsing-create-brief.md`, the lapsing-takeover prompt folder. Nothing mirrored; no commit sha resolved.

### Updated in this project
- Lapsing take-over playground: `docs/specs/per-person-pricing/playground/pg-lapsing-takeover.html` (three options, Ending and Payment failed, take-over and create).
- `app/spaces.jsx`: an absent-by-default `CircPricing.createFoot` hook under the create button.

## Previous sync

date: 2026-10-02T10:53:05Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start; reviewing the subscribe-page boards). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Subscription page in the per-person pricing candidate rebuilt as phone board 01.2, at every width.
- CLAUDE.md: the rule for resolving layout-rule collisions (a role never changes; size, spacing, layout, then rewording).

## Previous sync

date: 2026-10-02T10:25:30Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start; reviewing the per-person pricing candidate). wiki: read live — `circlists-copy-voice.md` (Switch overlay copy). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Switch plan overlay option board: `docs/specs/per-person-pricing/playground/pg-switch-sheet.html`.
- Per-person pricing candidate: the Switch overlay rebuilt as the ratified before-and-after panel (board 02.1).

## Previous sync

date: 2026-10-02T08:03:46Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start). wiki: read live — `circlists-copy-voice.md`. business-ops: read live — `store-launch/_subtasks/pricing-model/_context/decisions.md` ("2 months free" wording still open). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Three per-person pricing option boards in `docs/specs/per-person-pricing/playground/`: the Account card's acts, the subscription page on a phone, and on desktop.

## Previous sync

date: 2026-10-02T07:55:28Z
monorepo: read live — `specs/governance/standards/ui-design.md` (session start; Account card buttons). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Per-person pricing candidate: Account card back to canon Funding-card buttons; Resume error lines, states, Config and QA entries removed.

## Previous sync

date: 2026-10-02T07:25:16Z
business-ops: read live — `work/apps/circlists/store-launch/_subtasks/pricing-model/` (CONTEXT.md, _context/decisions.md, _context/log.md, _resources/2026-10-02_joe-v7-read-thoughts.md). monorepo: read live — `specs/governance/standards/ui-design.md`. prototypes-3f9c1a: read `app/circlists/per-person-pricing/app/pp-*.jsx` (earlier studies, lifted from). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Per-person pricing candidate build: `docs/specs/per-person-pricing/` (entry + cand-ppp-*.jsx), with additive hooks in `app/main.jsx`, `spaces.jsx`, `subscriptions.jsx`, `feed.jsx`, `qa.jsx`. Handoff in the same folder.

## Previous sync

date: 2026-09-29T07:06:13Z
wiki: read live — `wiki/products/circlists/circlists-copy-voice.md` (voice check for Edit
title copy). Nothing mirrored; no commit sha resolved.

### Updated in this project
- Edit title in the card menu, the editor, the reset data model and the Edited marker
  (`app/card-title.jsx`). Removal playground and handoff in `docs/specs/card-title-editing/`.

## Previous sync

date: 2026-09-28T05:20:01Z
monorepo: read live — `specs/projects/circlists/ui.md` Decision-74 (a visit spans
both tabs) and Decision-75 (Overview's back returns to the tab it was opened from).
Nothing mirrored; no commit sha resolved.

### Updated in this project
- LM-863: Overview's back restores the originating tab, scroll and focus (the
  Way-through mark, the next card, or the empty Active tab). Handoff in
  `docs/specs/lm-863-keep-your-place/`.

## Previous sync

date: 2026-09-25T13:50:01Z
monorepo: read live — `specs/projects/circlists/ui.md` Decision-29 (the New pill's
accept: spinner in the pill's face, spent fade, silent failure) and Decision-31 (no
minimum beat), grounding LM-786 sort's pill loading. Nothing mirrored; no commit sha
resolved.

### Updated in this project
- LM-786 sort: one order per circle for the visit; the New pill loads in both
  orders and, under oldest first, switches to newest first once the cards land;
  refresh never changes the order; the sort control loads the new order's first
  page. Handoff in `docs/specs/lm-786-sort/`.

## Previous sync

date: 2026-09-24T11:26:21Z
wiki: read live — `wiki/products/circlists/circlists-copy-voice.md` (voice check for
History's empty-state copy). business-ops: fetched one LM-786 prompt image
(`lm-786-feed-controls/_outputs/prompts/2026-09-24_history-end-line.png`) to test
whether the prompt's linked images can be read; the copy was deleted afterwards.
Nothing mirrored; no commit sha resolved.

### Updated in this project
- LM-786: the Read tab is now History (every card), with the "Include cards in
  Active" switch, paging on both tabs, the failed-load foot and History's end line
  (`app/feed-history.jsx`, `main.jsx`). Handoff in `docs/specs/lm-786-history/`.

## Previous sync

date: 2026-09-21T08:23:34Z
monorepo: read live — `specs/governance/standards/ui-design.md` (the binding
cross-app design law) and `specs/projects/circlists/requirements/`
`CIRC-034-see-which-circles-hold-something.md`, both grounding LM-652 work on
home’s Conversations panel and the in-circle returns bar. Searched
`specs/projects/circlists/` for the returns bar and found nothing: the bar is
not specced upstream yet, so the prototype is ahead of the spec here. Nothing
mirrored; no commit sha resolved (tree hash only).

### Updated in this project
- Home’s Conversations panel recomposed (`app/home-returns.jsx`): the
  per-circle headings are gone, the circle now reads on each row’s metadata
  line beside who spoke, and the head carries intent rather than a count —
  CIRC-034 states the home raises no count of any kind.
- The in-circle returns bar gained one act (`app/talk-return.jsx`): a footnote
  "Clear" at the foot of the open panel, which moves `talkSeenAt` forward on
  every watched card and marks nothing read.
- Row separators and hover geometry fixed in both: hairlines sit between rows
  only, sharing the hover fill’s edges, with the fill stopping clear of them.

## Previous sync

date: 2026-09-14T10:44:02Z
prototypes-3f9c1a: pulled from `app/circlists/canon/` (branch main) — this was a
reverse sync, not the usual publish-out. Work happened in a separate clone of
this project while the workspace was offline, and landed in the downstream
canon copy instead of here first. Brought back: `circlists.html`, `tokens.css`,
`swell.css`, `support.js`, `playgrounds.html`, `playgrounds.json`, and all of
`app/*.jsx` (7 new files, 16 changed, 14 unchanged). `brand/` assets differed
only by C2PA provenance metadata baked in by whatever tool touched them —
content unchanged, left alone. Root docs (`CLAUDE.md`, `ARCHITECTURE.md`,
`MOBILE.md`, `GOTCHA.md`, `CHANGELOG.md`, this file) and `docs/specs/` /
`docs/archive/` were NOT overwritten — canon's copies are missing ticket
folders this workspace has (`docs/specs/_handoffs`,
`docs/specs/switch-off-track-contrast`), so a blind overwrite would have lost
work; those need a real two-way reconciliation, not a pull. No commit sha
resolved (tree-only copy).

### Updated in this project
- Feed gained sort, lens (view/filter panel), saved, search and card-share
  surfaces (`app/feed-sort.jsx`, `feed-lens.jsx`, `feed-saved.jsx`,
  `feed-search.jsx`, `card-share.jsx`), plus `app/home-returns.jsx` and
  `app/not-found.jsx`. `main.jsx`, `home.jsx`, `states.jsx`, `spaces.jsx` and
  others grew substantially to wire these in.
- Add-surface direction 2: the writing face's placeholder is now
  "Say why you're sharing it, or leave it blank." — the Swell caption's own
  command + command construction, which is what makes it parse.

## Previous sync

date: 2026-08-17T10:25:35Z
wiki: read live — `wiki/products/circlists/circlists-copy-voice.md` (voice check for the
add surface's Swell caption). Nothing mirrored; no tree/commit resolved this turn.

### Updated in this project
- Add-surface whiteboard: The Swell's framing lever resolved to a single caption
  under the disc, no heading. Copy vetted against the wiki's voice rules.

## Previous sync

date: 2026-08-14T15:34:00Z
monorepo tree: 3a7d49e49ac9
wiki tree: f77c6f4e1789 (wiki/products/circlists/)
business-ops tree: 4c6ce4b9ae73 (work/apps/circlists/)
prototypes tree: 4dea94e0f327 (app/circlists/)

### Updated in this project
- Reorganised onto the `docs/specs/` → `docs/archive/` standard.
- Deleted the local `wiki/` mirror and the local PRD copy; both read live now.
- Mapped the full four-repo working context here, replacing a three-repo note.

## Screen map

| Surface | Built from |
| --- | --- |
| `circlists.html` + `app/*` | monorepo `wiki/projects/circlists/ui/overview.md`, `hld/overview.md`; governance `standards/ux-principles.md` |
| `pg-*.html` rigs | a prompt in business-ops `work/apps/circlists/<ticket>/_resources/prompts/` |
| brand assets (`brand/`) | monorepo `wiki/projects/circlists/brand/` |
| product copy | monorepo `wiki/projects/circlists/voice.md` |
