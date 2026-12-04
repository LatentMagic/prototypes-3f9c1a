# prototypes

LatentMagic prototypes plus a console (`index.html`) that browses them. Static site — no tests, no linter, and no build except After Pixels' (design system: `npm run build:ds`; canon: `npm run build`) — served by `server.js`, deployed via GitHub Pages on push to `main`. **Never push to `main` without running `npm run build` and committing `app/after-pixels/canon/build/`**: Pages serves the committed files. The commit hook (`.githooks/pre-commit`) runs the builds a commit needs and stages their output, but only where `npm ci` installed it, and nothing checks at push, so build before pushing. Any change requires a build: a design-system change runs `npm run build:ds`, then `npm run build`; a canon change runs `npm run build`.

Circlists is written from two routes, both live: a Claude Design export replaces `app/circlists/canon/` wholesale (verbatim, gains a `changelog` entry), and Claude Code sessions also edit it here directly. After Pixels (`app/after-pixels/canon/`) is edited here directly only, as ES modules built by `npm run build` into `build/` (the page loads the build); its guide is `app/after-pixels/canon/AGENTS.md`.

Working in `app/circlists/` — reading canon's code, opening a state (`?state=<id>`), screenshots (`npm run check`), playgrounds — load the `circlists-prototypes` skill (`.claude/skills/circlists-prototypes/SKILL.md`).

## The working line — `canon`

One state, not a shipped/coming split: **`canon`** is the single agreed-upon prototype. Changes accrete into it alone — don't mint ticket-named slugs, don't split a "shipped" mirror. Alternatives are explored as playgrounds and candidates beside it, not as separate console tabs. `next`/`main`/`baseline`/`lm-*` slugs are retired — removed, not archived; don't revive them.

`app/after-pixels/canon/` (After Pixels, formerly the MCP Game Store) is a second canon line, edited directly: read `app/after-pixels/canon/AGENTS.md` before any change there. It builds the design system from `app/after-pixels/design-system/`; there is no copy. `app/circlists/design-system/` is replaced from the Circlists design system's own Claude Design project, and listed in the console at `#circlists/design-system`. `tools/new-candidate.sh`, the `circlists-prototypes` skill and the "Syncing an export into canon" recipe are Circlists-only. `npm run check` serves both: Circlists by default, After Pixels with `--app after-pixels`.

Commit messages stay feature-flavoured (`feat(circlists): <feature>`) when natural — a hint for a later agent, not a ledger to maintain.

**Commit gate** — updates here can't be verified by the user. Before committing a hand change to a prototype (a Claude Design export sync is exempt — see "Syncing an export into canon"), drive it in a browser at the states the change touches, at desktop and phone width, and read what rendered: for After Pixels with `npm run check -- --app after-pixels --states <ids>` (it builds first; its guide has the rest), for Circlists with the Playwright CLI (`lm-tooling:playwright-cli`, or `npx playwright-cli`); commit once you've verified and are happy. In a remote sandbox the CLI is absent and Chromium cannot reach the CDN — `CLOUD.md` carries the route there. A push to `main` deploys; a branch push deploys nothing. A hand edit under `app/circlists/canon/` lives only until the next export replaces the folder — record it in canon's `changelog` entry in `index.html` so the next sync knows to carry it, or it silently reverts.

**Screenshots carry `nodemo`.** `?nodemo` hides a prototype's demo controls (the Config pill; in After Pixels also the demo bar and its spacer, and the playground bar), so a shot shows the page alone. `npm run check` adds `&nodemo` to every shot (`--no-nodemo` keeps the controls). Any screenshot of a prototype taken by hand adds `&nodemo` to its URL too, except when the controls are what the shot shows. Without the flag the controls stay on.

<important if="you are creating, editing, or otherwise touching any file under app/circlists/canon/">
**`app/circlists/canon/CLAUDE.md`** is the Claude Design project's own file, and every export replaces it wholesale. Editing under `canon/` loads it automatically. Take from it: brand law, the states register, module load order, playground mechanics. Candidates: canon's candidate-build skill is written for the Claude Design agent only. Any other agent editing this repo's files — a session opened in this repo, or one driving it from another repo — builds a candidate as a copy of canon in its own rail node (`tools/new-candidate.sh`), never inside `canon/`: the next Claude Design export replaces `canon/` and would wipe it. Its ratification rule holds here too: a design or copy decision is the user's, never the session's. Its skills live in `canon/skills/`, read by path. Ignore its chat-reply rules, which are written for the Claude Design agent. Never edit it from here: a change goes into the Claude Design project, and arrives with the next export.
</important>

<important if="you are adding or changing a rule, aid or skill that every prototype shares, or anything under kit/">
**The kit** — `kit/project/` holds the rules (`CLAUDE.md`), aids (Config, States, QA) and skills every prototype shares; `kit/README.md` is its runbook. A shared change is made there and pushed, then carried into each Claude Design project by one Kit carry brief composed in the business-ops workspace (`biz-authoring:build-design-prompt`). Never make it by editing a `canon/` copy. The exception is After Pixels: its canon is no longer updated from Claude Design, so a kit change it needs is also made directly in its canon. The kit's app is the Golden Sample App, listed in the console at `#gsa/canon`; an edit there is a hand change under the commit gate, not an export sync.
</important>

## How the console works

- One JS meta-map in `index.html` (keyed by slug) is the single source of truth for tabs, the meta header, and iframe sources.
- **`desc` says what a node *is* — never what it carries; anything appended there is stage space taken from the prototype.** Feature history goes in the `changelog` array only — leave `desc` alone when a fresh export lands.
- Each prototype's `changelog` array renders in a per-slug "recent changes" drawer. `README.md`'s one-liner is documentation, not the changelog — don't confuse the two.
- Deep-linkable at `#<app>/<slug>` (e.g. `#circlists/canon`; a bare `#<slug>` still resolves as a legacy form); an unknown or empty hash lands on the working line (the last node without a `kind`), never on a reference or candidate node.
- Anything after `?` in the hash is handed to the iframe `src` untouched — that is how canon's `?state=<id>` addressing works, and canon's copied state links (`kitStateLink`) depend on it. Keep `parseHash`/`srcFor` forwarding the query.
- A node may set `path` to serve from outside `app/`. The Golden Sample App (`#gsa/canon`) is served this way from `kit/project/`.
- Responsive shell (rail collapses to an off-canvas drawer at ≤640px) lives in `index.html` only, never in a prototype's own layout handling.

## Why a server (not `file://`)

Circlists entry HTML loads `app/*.jsx` via babel-standalone, which XHR-fetches each module — that fails on CORS over `file://`. `server.js` serves everything on one origin so the fetch succeeds.

<important if="you are registering a reference node (a non-version asset like a brand pack), or refreshing app/circlists/brand/">
**Reference nodes** — `kind: 'brand'` sits off the version spine with its own amber accent; the default landing skips it. The Circlists brand pack (`app/circlists/brand/`) is the first — source of truth is the monorepo's wiki, [circlists/brand](https://github.com/LatentMagic/monorepo/tree/main/wiki/projects/circlists/brand) (local sibling: `../monorepo-standalone/wiki/projects/circlists/brand`, or wherever the monorepo is cloned). It is one page with its motion as a tab, so there is no separate motion node. Refresh it by shell-copying `circlists-brand.html` and `assets/lockup/circlists-lockup.svg` and `circlists-lockup-reversed.svg` from the monorepo wiki over it (never hand-edited). The After Pixels brand pack (`app/after-pixels/brand/`, `kind: 'brand'`) is a second: source is the monorepo wiki's [mcp-games/brand](https://github.com/LatentMagic/monorepo/tree/main/wiki/projects/mcp-games/brand) (local sibling: `../monorepo-standalone/wiki/projects/mcp-games/brand`). Like Circlists, it has one page with its motion as a tab. Refresh it by shell-copying `after-pixels-brand.html` and `assets/lockup/after-pixels-lockup.svg` and `after-pixels-lockup-reversed.svg` from the monorepo wiki over it (never hand-edited). The console's favicon set (`favicon.ico`, `circlists-mark.svg`, `apple-touch-icon.png`) and the rail-title lockup (`app/circlists/brand/circlists-lockup-reversed.svg`) are also brand assets, root-placed so a re-export can't touch them — refresh both from the monorepo wiki's brand pack `assets/` the same way.
</important>

<important if="you are registering or retiring a candidate node (an unratified proposal for the working line)">
**Candidate nodes** — `kind: 'candidate'` proposes a position on the working line: periwinkle accent, hollow dot, stays on the spine (unlike a reference node, which lifts off it). Register with `kind: 'candidate'`, a `version` naming the proposal, and the `ticket` it answers; `kind` keeps it off the default landing. Temporary by design: once ratified, the design folds into `canon` and the candidate's slug and entry are deleted outright. A candidate that's outlived its ticket is stale, not history — delete it.
</important>

<important if="you are adding a new prototype export, or updating Circlists canon with a fresh export">
**Add a prototype**
1. Copy the whole export dir into `app/<slug>/` verbatim — entry HTML, `tokens.css`, `favicon.svg`, `app/`, any folder the app loads at runtime (e.g. `brand/`), and every project doc the export ships (`CLAUDE.md`, `ABOUT.md`, `BRANDING.md`, `CHANGELOG.md`, `DEMO.md`, `INTENT.md`, `docs/`). Drop only authoring-session cruft (`.playwright-mcp/`, `.thumbnail`, `screenshots/`, `scraps/`, any unfetched `uploads/*`). Never strip a folder the browser fetches.
2. Add one entry — `{ slug, version, ticket, desc }` — to `APPS.<app>.prototypes` in `index.html`. Order is version order = tab order.

A single-file export (`<Name>.dc.html` + `support.js`, as `app/commentape/prototype/`) ships none of the multi-file set above; copy the two files and register the `.dc.html` as `html`.

**Syncing an export into canon** — a fixed recipe; don't browse, don't QA.
1. Replace `app/circlists/canon/` with the export, verbatim, including `brand/` and `uploads/` whole. Drop only `.thumbnail`, `screenshots/`, `scraps/`, `.playwright-mcp/`.
   Then run `git status` before anything else: a `D` on a file the export never shipped is hand-added work — restore it from the prior commit and record the carry in the changelog. A candidate built from here never goes inside `canon/`: it is a copy of canon in its own rail node (`tools/new-candidate.sh`).
2. Run `npm run check -- --widths 1280` (about 2 minutes, unattended). 0 FAIL is the pass; don't open the screenshots.
3. Append a `changelog` entry to the `canon` node in `index.html`, written from `git diff` of the replace against the prior commit — the actual code change, not a doc the export ships. A doc can be stale or partial (the export's own `CHANGELOG.md` is major-milestones-only by its own rule); the diff can't be. Leave `desc` untouched.
4. Commit and push.

The commit gate doesn't apply: nothing in an export can be fixed here. A failure goes back to the user as a note for Claude Design. The export's handoffs and QA lists are for the Claude Design session, not this one — never read one to write the changelog entry.

**A full walk** — `npm run check` drives every registered state of a `app/circlists/<slug>/circlists.html` entry (or After Pixels canon, with `--app after-pixels`) at 1280 and 390 (1440 and 390 for After Pixels) and screenshots each to `.playwright-mcp/check/`; it fails on a module that didn't load or a state that lands on the index, and reports React dev warnings. Not the console shell, not a `.dc.html` export. Circlists: reach for it when a change touches many states; the Playwright CLI is the normal check. After Pixels: the check is the normal check, scoped with `--states` to what a change touches (canon `AGENTS.md`).
</important>

<important if="a push hasn't deployed, or the site shows a stale version after a push">
**Deploy** — GitHub Pages, https://latentmagic.github.io/prototypes-3f9c1a/. Push to `main` triggers `pages-build-deployment`, live in ~25s.
- Status — `gh api repos/LatentMagic/prototypes-3f9c1a/pages/builds/latest` (or `gh run list`).
- Stuck — usually a GitHub Actions incident ([githubstatus.com](https://www.githubstatus.com)), not the repo. Wait it out; nothing to fix.
- Old version after it deployed — browser cache. Hard-refresh (Cmd-Shift-R).
</important>

<important if="a prototype iframe renders blank, or you are working offline / in a CDN-blocked sandbox">
**Runtime dependency** — React and ReactDOM (and Babel, for Circlists) load from unpkg; fonts from Google Fonts. Offline, in a plain browser, prototypes render blank — they need the CDN. `npm run check` caches the runtime once and drives Chromium against that cache, so it runs offline. The console shell uses no CDN and renders fully offline — a blank iframe there is not a console bug.
</important>
