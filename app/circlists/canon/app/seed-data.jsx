// ============================================================================
// Circlists — seed fixtures (data only, no logic).
// Lifted verbatim out of main.jsx so the root component stays a lean state
// machine. Pure data: the two tiny constructors (M, IT), the reaction glyph
// vocabulary, seedSpaces(), and DEFAULT_USER. Exposed on window.CircSeed;
// main.jsx and the scenarios aid read it from there. MUST load before main.jsx.
// ============================================================================
// ---- Seed data — inhabited, role-staged, no Lorem Ipsum --------------------
const M = (name, email) => ({ name, email });
// IT(url, attribution, read, reactions, meta?) — `meta` carries the extracted
// enrichment fields (BIZ-80): { title, source, image, hasImage, faviconExists }.
// Omit meta and the card derives a title from the URL + shows a tint block.
const IT = (url, attribution, read, reactions, meta) => ({ id: 'seed-' + Math.random().toString(36).slice(2, 9), url, attribution, read: !!read, reactions: reactions || [], ...(meta || {}) });
// The Swell vocabulary — the only five glyphs a reaction can carry.
const HEART = '\u2764\uFE0F', FIRE = '\uD83D\uDD25', THUMB = '\uD83D\uDC4D', BULB = '\uD83D\uDCA1', LOL = '\uD83D\uDE02';

// ---- Extracted metadata (BIZ-80), keyed by URL. Merged onto the seed items in
// seedSpaces() so the item fixtures stay readable. Fields: title (headline),
// source (publication; omit -> bare domain), image (preview path; omit -> NO
// image column at all, since 2026-09-09 — the source-keyed tint block that used
// to stand in was removed), hasImage:false (genuinely no preview -> text-only,
// which is now the same rendering as omitting `image`),
// faviconExists:false (host ships no favicon -> no garnish). The throwaway TEST
// spaces are intentionally left unlisted: they derive a title and no image.
const SEED_META = {
  'https://newsletter.pragmaticengineer.com/p/scaling-on-call': { title: 'Scaling On-Call Without Burning Out the Team', source: 'The Pragmatic Engineer', image: 'uploads/card-previews/pragmatic-engineer.jpg' },
  'https://blog.rust-lang.org/2026/01/async-internals': { title: 'Inside Async: How Rust Schedules Your Futures', source: 'Rust Blog', image: 'uploads/card-previews/blog-overreacted.png' },
  'https://martinfowler.com/articles/cd-pipeline.html': { title: 'Continuous Delivery Pipelines, End to End', source: 'Martin Fowler', image: 'uploads/card-previews/martinfowler-cd-pipeline.png' },
  'https://arxiv.org/abs/2503.04918': { title: 'Learned Index Structures for Time-Series Stores', source: 'arXiv', image: 'uploads/card-previews/arxiv-2503-04918.png' },
  'https://www.youtube.com/watch?v=Kx7Bvksk_qg': { title: 'Simple Made Easy \u2014 Rich Hickey', source: 'YouTube', image: 'uploads/card-previews/youtube-maxres.jpg' },
  'https://danluu.com/percentile-latency/': { title: 'How to Measure Latency, and Why the Percentiles Matter', source: null, hasImage: false, faviconExists: false },
  'https://sqlite.org/whentouse.html': { title: 'Appropriate Uses For SQLite', source: 'SQLite' },
  'https://go.dev/blog/pipelines': { title: 'Go Concurrency Patterns: Pipelines', source: 'The Go Blog', image: 'uploads/card-previews/youtube-hqdefault.jpg' },
  'https://jvns.ca/blog/2026/02/dns-resolvers/': { title: 'How DNS Resolvers Actually Work', source: 'Julia Evans' },
  'https://www.kernel.org/doc/html/latest/process/submitting-patches.html': { title: 'Submitting Patches: The Essential Guide', source: 'The Linux Kernel Archives' },
  'https://martinfowler.com/bliki/FormerMember.html': { title: 'On Naming Things You Later Regret', source: 'Martin Fowler', hasImage: false },
  'https://go.dev/blog/errors-are-values': { title: 'Errors Are Values: Handling Failure the Go Way', source: 'The Go Blog', image: 'uploads/card-previews/blog-overreacted.png' },
  'https://www.newyorker.com/books/page-turner/the-quiet-novel-revival': { title: 'The Quiet Novel Revival', source: 'The New Yorker' },
  'https://lithub.com/on-rereading-your-favorite-books/': { title: 'On Rereading Your Favorite Books', source: 'Literary Hub' },
  'https://www.theparisreview.org/interviews/the-art-of-fiction': { title: 'The Art of Fiction No. 240', source: 'The Paris Review' },
  'https://www.gutenberg.org/files/2701/2701-h/2701-h.htm': { title: 'Moby-Dick; or, The Whale', source: 'Project Gutenberg', hasImage: false },
  'https://www.gutenberg.org/files/1342/1342-h/1342-h.htm': { title: 'Pride and Prejudice', source: 'Project Gutenberg', hasImage: false },
  'https://longreads.com/2026/01/the-long-walk-home/': { title: 'The Long Walk Home', source: 'Longreads' },
  'https://engineering.stripe-shopfront-example.com/blog/2026/03/how-we-migrated-forty-two-microservices-off-a-shared-postgres-instance-without-downtime': { title: 'How We Migrated Forty-Two Microservices Off a Shared Postgres Instance Without Any Downtime', source: 'Engineering at Shopfront', image: 'uploads/card-previews/blog-overreacted.png' },
  'https://docs.internal-infra-example.org/wiki/spaces/PLATFORM/pages/884213/postmortem-2026-02-14-cross-region-replication-lag-incident-review-and-followups': { title: 'Postmortem: Cross-Region Replication Lag Incident, Root Cause, and the Nineteen Followup Action Items', source: null, hasImage: false, faviconExists: false },
  'https://blog.distributed-systems-weekly-example.com/archive/2026/consensus-protocols-explained-raft-paxos-and-why-most-teams-should-never-build-their-own': { title: 'Consensus Protocols Explained: Raft, Paxos, and Why Most Teams Should Never Build Their Own', source: 'Distributed Systems Weekly', image: 'uploads/card-previews/youtube-hqdefault.jpg' },
  'https://internal-wiki-example.atlassian.net/wiki/spaces/ENG/pages/9982341/runbook-database-failover-procedure-for-the-primary-analytics-cluster-updated-march-2026': { title: 'Runbook: Database Failover Procedure for the Primary Analytics Cluster (Updated March 2026)', source: null, hasImage: false, faviconExists: false },
  'https://www.usenix.org/conference/srecon26/presentation/blameless-reviews': { title: 'Blameless Postmortems at Scale: What Five Years of Incident Reviews Taught Us', source: 'USENIX', hasImage: false },
  'https://www.infoq.com/presentations/queue-backpressure/': { title: 'Backpressure in Practice: Designing Queues That Know When to Say No', source: 'InfoQ', hasImage: false },
};

// Page descriptions (og/meta), a couple per circle. Search indexes them;
// no card renders them.
const CIRC_SEED_DESC = {
  'https://danluu.com/percentile-latency/': 'Why averages hide tail latency, and what p99 measurements miss under load.',
  'https://go.dev/blog/pipelines': 'Building concurrent data pipelines in Go with channels, fan-out and cancellation.',
  'https://lithub.com/on-rereading-your-favorite-books/': 'An essay on returning to novels years later and finding them changed.',
  'https://www.gutenberg.org/files/2701/2701-h/2701-h.htm': 'The full text of Moby-Dick; or, The Whale, by Herman Melville.',
  'https://www.gutenberg.org/files/1342/1342-h/1342-h.htm': 'The full text of Pride and Prejudice, by Jane Austen.',
  'https://longreads.com/2026/01/the-long-walk-home/': 'A memoir of walking three hundred miles back to a childhood town.',
};

// ---- Frontend Guild ------------------------------------------------------
// The landing circle, matching the store screenshots. Copy is verbatim from the
// brief. Ages, thoughts and conversations are set by circGuildFinish() AFTER the
// liveliness pass below, which would otherwise overwrite each card's `at`.
const GUILD_IMG = 'uploads/card-previews/';
const GUILD_CARDS = [
  { k: 'fg1', url: 'https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html', by: 'Marcus T.', read: false, age: 5, title: 'Understanding Success Criterion 1.4.3: Contrast (Minimum)', source: 'W3C', image: 'guild-apollo.jpg', thought: 'Read this before the next design review. The 4.5:1 rule is shorter than it looks.', watching: true },
  { k: 'fg2', url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties', by: 'Priya N.', read: false, age: 20, title: 'Using CSS custom properties (variables)', source: 'MDN Web Docs', image: 'guild-babbage.jpg', thought: 'For the theming work. The fallback section is the useful bit.' },
  { k: 'fg3', url: 'https://www.youtube.com/watch?v=cCOL7MC4Pl0', by: 'Dev K.', read: false, age: 31, title: 'Jake Archibald on the web browser event loop, setTimeout, micro tasks, requestAnimationFrame, ...', source: 'YouTube', image: 'guild-orrery.jpg', thought: 'Thirty-five minutes, and the animations will finally make sense.', watching: true },
  { k: 'fg4', url: 'https://overreacted.io/before-you-memo/', by: 'Amara O.', read: false, age: 52, title: 'Before You memo()', source: 'overreacted', image: 'guild-eniac.jpg' },
  { k: 'fg5', url: 'https://changelog.com/jsparty/349', by: 'You', read: false, age: 70, title: 'React: then & now with Tom Occhino & Shruti Kapoor (JS Party #349)', source: 'Changelog', image: 'guild-hopper.jpg', thought: 'One for the commute, for Friday\u2019s catch-up?' },
  { k: 'fh1', url: 'https://www.youtube.com/watch?v=AdNJ3fydeao', by: 'Tomasz W.', read: true, age: 140, title: 'Rich Harris - Rethinking reactivity', source: 'YouTube', image: 'guild-crystal.jpg', thought: 'Shorter than I expected, and it changed how I read our state code.', watching: true,
    reactions: [['You', HEART, 0.85], ['Priya N.', BULB, 0.55], ['Marcus T.', HEART, 0.3], ['Amara O.', BULB, 0.85]] },
  { k: 'fh2', url: 'https://web.dev/articles/vitals', by: 'Marcus T.', read: true, age: 260, title: 'Web Vitals', source: 'web.dev', image: 'guild-vitruvian.jpg', watching: true,
    reactions: [['Dev K.', FIRE, 0.85], ['You', THUMB, 0.55]] },
  { k: 'fh3', url: 'https://overreacted.io/writing-resilient-components/', by: 'Priya N.', read: true, age: 380, title: 'Writing Resilient Components', source: 'overreacted', image: 'guild-ironbridge.jpg', thought: 'The four principles, on one page.',
    reactions: [['Dev K.', LOL, 0.55]] },
  { k: 'fh4', url: 'https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/', by: 'You', read: true, age: 520, title: 'Dialog (Modal) Pattern', source: 'W3C', image: 'guild-wellswindow.jpg',
    reactions: [['Priya N.', HEART, 0.55]] },
];
// Conversations: [id, by, hoursAgo, text, replyTo?, [[who, glyph, hoursAgo]...]?]
const GUILD_TALK = {
  fh1: { seen: 60, turns: [
    ['fh1a', 'Priya N.', 120, 'The part about doing the work at build time stayed with me. We ship a lot of runtime we never needed.', null, [['Marcus T.', HEART, 118], ['You', BULB, 100]]],
    ['fh1b', 'You', 110, 'Same. I want to try it on the settings page and see how much code goes away.', 'fh1a', [['Priya N.', HEART, 108]]],
    ['fh1c', 'Marcus T.', 96, 'Skeptical for the first ten minutes, then it clicked. Worth it for the live demo alone.'],
    ['fh1d', 'Amara O.', 80, 'Putting it on the agenda for the next guild session.', null, [['Tomasz W.', THUMB, 70]]],
    ['fh1e', 'Priya N.', 20, 'Tried it on a small page this morning and the bundle got noticeably smaller.'],
  ] },
  fh2: { seen: 50, turns: [
    ['fh2a', 'Dev K.', 230, 'Our LCP is the number to fix first. The hero image is the whole story.', null, [['Priya N.', FIRE, 220]]],
    ['fh2b', 'Tomasz W.', 220, 'Agreed, I can take the image sizing this sprint.', 'fh2a', [['Amara O.', THUMB, 30]]],
    ['fh2c', 'You', 210, 'I can pair on it. A smaller hero on mobile alone would move the number.', 'fh2a', [['Amara O.', HEART, 30], ['Dev K.', BULB, 28], ['Priya N.', FIRE, 25]]],
  ] },
  fh3: { seen: 310, turns: [
    ['fh3a', 'Dev K.', 340, 'The one about not stopping the data flow is the one I keep breaking.'],
    ['fh3b', 'Priya N.', 330, 'Same here. It is the first thing I check in review now.', 'fh3a'],
    ['fh3c', 'Marcus T.', 300, 'Worth reading alongside Before You memo() for the next session.'],
  ] },
  fg3: { seen: 12, turns: [
    ['fg3a', 'Dev K.', 30, 'The microtask bit finally explained the flicker we chased last month.'],
    ['fg3b', 'Amara O.', 6, 'Watching it tonight. Save me the animation frame part.', 'fg3a'],
  ] },
};
const guildItems = () => GUILD_CARDS.map((c) => {
  const it = IT(c.url, c.by === 'You' ? 'Added by you' : 'Added by ' + c.by, c.read,
    (c.reactions || []).map(([name, glyph, intensity]) => ({ name, glyph, intensity })),
    { title: c.title, source: c.source, image: GUILD_IMG + c.image });
  it.guildKey = c.k;
  return it;
});
const circGuildFinish = (sp, NOW, HOUR) => {
  const ago = (h) => NOW - h * HOUR;
  sp.items.forEach((it) => {
    const c = GUILD_CARDS.find((x) => x.k === it.guildKey);
    delete it.guildKey;
    if (!c) return;
    it.at = ago(c.age);
    if (c.thought) it.thought = { by: c.by, text: c.thought, at: ago(c.age) };
    if (c.watching) it.watching = true;
    const t = GUILD_TALK[c.k];
    if (t) {
      it.talkSeenAt = ago(t.seen);
      it.talk = t.turns.map(([id, by, h, text, replyTo, rx]) => ({ id, by, text, at: ago(h),
        ...(replyTo ? { replyTo } : null),
        ...(rx ? { reactions: rx.map(([who, glyph, rh]) => ({ who, glyph, at: ago(rh) })) } : null) }));
    }
  });
};

function seedSpaces(userEmail) {
  const spaces = [
    {
      // The landing circle. You champion it; six of ten, so the invite card shows.
      id: 'sp-guild',
      name: 'Frontend Guild',
      description: 'Articles, talks and specs for frontend engineers across our teams.',
      funded: true, dormancy: null, champion: 'You', championEmail: userEmail,
      members: [M('You', userEmail), M('Priya N.', 'priya.n@example.com'), M('Marcus T.', 'marcus.t@example.com'), M('Tomasz W.', 'tomasz.w@example.com'), M('Dev K.', 'dev.k@example.com'), M('Amara O.', 'amara.o@example.com')],
      items: guildItems(),
    },
    {
      // You champion it → Invite + Manage funding + "Championed by You".
      id: 'sp-backend',
      name: 'Backend Pod',
      description: 'Where the backend team keeps what’s worth reading before it gets lost in chat — scaling, reliability, the occasional queue rant.',
      funded: true, dormancy: null, champion: 'You', championEmail: userEmail,
      // TEN of ten, not eleven. The cap is hard (hld/decisions.md Decision-15 rejects the
      // eleventh membership atomically), so a circle can never actually hold 11 —
      // and this fixture was rendering "11 of 10 members" on the members header,
      // staging a state the spec forbids. `full` is `members.length >= SPACE_CAP`,
      // so ten still opens "This circle is full", which is all the eleventh was for.
      members: [M('You', userEmail), M('Sam R.', 'sam.r@example.com'), M('Priya N.', 'priya.n@example.com'), M('Marcus T.', 'marcus.t@example.com'), M('Ada L.', 'ada.l@example.com'), M('Dev K.', 'dev.k@example.com'), M('Lena P.', 'lena.p@example.com'), M('Nadia F.', 'nadia.f@example.com'), M('Theo B.', 'theo.b@example.com'), M('Owen D.', 'owen.d@example.com')],
      items: [
        IT('https://newsletter.pragmaticengineer.com/p/scaling-on-call', 'Added by you', false, [
          { name: 'Priya N.', glyph: FIRE, intensity: 0.9 },
          { name: 'Marcus T.', glyph: FIRE, intensity: 0.86 },
          { name: 'Sam R.', glyph: FIRE, intensity: 0.84 },
          { name: 'Dev K.', glyph: FIRE, intensity: 0.7 },
          { name: 'Ada L.', glyph: BULB, intensity: 0.55 },
          { name: 'Lena P.', glyph: THUMB, intensity: 0.4 },
          { name: 'Nadia F.', skipped: true },
          { name: 'Theo B.', skipped: true },
        ]),
        // Card-title fixtures (app/card-title.jsx). A failed fetch you added: no
        // SEED_META, and fetchFailed so the path is not derived into a title
        // (GOTCHA 4) — the headline is the address.
        IT('https://claude.ai/artifact/9Kd2mQxV7wTn4BhRpYc3Lf', 'Added by you', false, [], { fetchFailed: true }),
        // A custom title over a fetched one, yours. The fetched title stays in
        // `title`; removing the custom one returns to it.
        IT('https://www.usenix.org/conference/srecon26/presentation/blameless-reviews', 'Added by you', false, [
          { name: 'Ada L.', glyph: BULB, intensity: 0.5 },
        ], { customTitle: 'The blameless reviews talk' }),
        // A custom title over a fetched one, someone else's: marker shown, no
        // Edit title in your menu.
        IT('https://www.infoq.com/presentations/queue-backpressure/', 'Added by Marcus T.', false, [], { customTitle: 'The queue rant, properly argued' }),
        IT('https://blog.rust-lang.org/2026/01/async-internals', 'Added by Priya N.', false, [
          { name: 'Marcus T.', glyph: FIRE, intensity: 0.66 },
          { name: 'Ada L.', glyph: FIRE, intensity: 0.72 },
          { name: 'Sam R.', glyph: BULB, intensity: 0.5 },
        ]),
        IT('https://martinfowler.com/articles/cd-pipeline.html', 'Added by Sam R.', false, [
          { name: 'Priya N.', glyph: BULB, intensity: 0.45 },
          { name: 'Dev K.', glyph: THUMB, intensity: 0.3 },
        ]),
        IT('https://arxiv.org/abs/2503.04918', 'Added by Priya N.', false, [
          { name: 'Ada L.', glyph: LOL, intensity: 0.82 },
          { name: 'Marcus T.', glyph: BULB, intensity: 0.4 },
        ]),
        IT('https://www.youtube.com/watch?v=Kx7Bvksk_qg', 'Added by Marcus T.', false, [
          { name: 'Lena P.', glyph: HEART, intensity: 0.6 },
        ]),
        IT('https://danluu.com/percentile-latency/', 'Added by Sam R.', false, [
          { name: 'Priya N.', glyph: THUMB, intensity: 0.74 },
          { name: 'Marcus T.', glyph: THUMB, intensity: 0.5 },
          { name: 'Dev K.', glyph: THUMB, intensity: 0.62 },
          { name: 'Ada L.', glyph: BULB, intensity: 0.44 },
          { name: 'Lena P.', glyph: FIRE, intensity: 0.9 },
          { name: 'Nadia F.', skipped: true },
          { name: 'Theo B.', skipped: true },
        ]),
        IT('https://sqlite.org/whentouse.html', 'Added by former member'),
        IT('https://go.dev/blog/pipelines', 'Added by Marcus T.', true, [
          { name: 'Priya N.', glyph: FIRE, intensity: 0.72 },
          { name: 'Ada L.', glyph: FIRE, intensity: 0.88 },
          { name: 'Dev K.', glyph: FIRE, intensity: 0.5 },
          { name: 'Sam R.', glyph: BULB, intensity: 0.4 },
          { name: 'Lena P.', glyph: HEART, intensity: 0.34 },
          { name: 'You', glyph: THUMB, intensity: 0.55 },
        ], { saved: true }),
        IT('https://jvns.ca/blog/2026/02/dns-resolvers/', 'Added by Priya N.', true, [
          { name: 'Marcus T.', glyph: LOL, intensity: 0.86 },
          { name: 'Ada L.', glyph: BULB, intensity: 0.62 },
          { name: 'You', glyph: FIRE, intensity: 0.5 },
          { name: 'Dev K.', glyph: THUMB, intensity: 0.28 },
          { name: 'Sam R.', skipped: true },
          { name: 'Lena P.', skipped: true },
        ]),
        IT('https://www.kernel.org/doc/html/latest/process/submitting-patches.html', 'Added by Sam R.', true, [
          { name: 'Priya N.', glyph: THUMB, intensity: 0.3 },
          { name: 'Lena P.', glyph: FIRE, intensity: 0.66 },
          { name: 'Ada L.', skipped: true },
          { name: 'You', skipped: true },
        ]),
        // Everyone who's read it skipped — no glyphs at all. The door still shows:
        // empty disc, roster is just the skip list. Also the former-member demo:
        // one row has no name, only { former: true } — their account was deleted,
        // so the roster labels them "Former member" same as the card attribution.
        IT('https://martinfowler.com/bliki/FormerMember.html', 'Added by former member', true, [
          { name: 'Sam R.', skipped: true },
          { name: 'Priya N.', skipped: true },
          { former: true, skipped: true },
          { name: 'Ada L.', skipped: true },
          { name: 'You', skipped: true },
        ]),
        // Read + all-skips but WITH a preview image — the bare (glyph-less) door
        // sitting on an image-bearing card, to compare against the image cards above.
        IT('https://go.dev/blog/errors-are-values', 'Added by Ada L.', true, [
          { name: 'Priya N.', skipped: true },
          { name: 'Marcus T.', skipped: true },
          { name: 'Sam R.', skipped: true },
          { name: 'You', skipped: true },
        ]),
        // Long-URL / long-title stress cases — one with a preview image, one without.
        IT('https://engineering.stripe-shopfront-example.com/blog/2026/03/how-we-migrated-forty-two-microservices-off-a-shared-postgres-instance-without-downtime', 'Added by Dev K.', false, [
          { name: 'Marcus T.', glyph: FIRE, intensity: 0.6 },
          { name: 'Priya N.', glyph: BULB, intensity: 0.42 },
        ]),
        IT('https://docs.internal-infra-example.org/wiki/spaces/PLATFORM/pages/884213/postmortem-2026-02-14-cross-region-replication-lag-incident-review-and-followups', 'Added by Priya N.', true, [
          { name: 'Sam R.', glyph: THUMB, intensity: 0.5 },
          { name: 'Ada L.', skipped: true },
        ]),
        IT('https://blog.distributed-systems-weekly-example.com/archive/2026/consensus-protocols-explained-raft-paxos-and-why-most-teams-should-never-build-their-own', 'Added by Ada L.', false, [
          { name: 'Dev K.', glyph: FIRE, intensity: 0.68 },
          { name: 'Lena P.', glyph: BULB, intensity: 0.3 },
        ]),
        IT('https://internal-wiki-example.atlassian.net/wiki/spaces/ENG/pages/9982341/runbook-database-failover-procedure-for-the-primary-analytics-cluster-updated-march-2026', 'Added by Marcus T.', true, [
          { name: 'Priya N.', skipped: true },
          { name: 'You', skipped: true },
        ]),
        // No SEED_META entry on purpose — no title at all, just the raw giant URL/slug.
        IT('https://analytics-internal-example.com/?trace=8823ff1c9e0a4b12-2026-03-retro-followups-database-migration-incident-action-items-and-owners-final-draft-v3', 'Added by Sam R.', false, [
          { name: 'Dev K.', skipped: true },
        ]),
      ],
    },
    {
      // Championed by Joe M. — you're a plain member (non-champion view).
      id: 'sp-book',
      name: 'Tuesday Book Club',
      funded: true, dormancy: null, champion: 'Joe M.', championEmail: 'joe.m@example.com',
      members: [M('You', userEmail), M('Joe M.', 'joe.m@example.com'), M('Priya N.', 'priya.n@example.com'), M('Sam R.', 'sam.r@example.com')],
      items: [
        IT('https://www.newyorker.com/books/page-turner/the-quiet-novel-revival', 'Added by Joe M.'),
        IT('https://lithub.com/on-rereading-your-favorite-books/', 'Added by Priya N.'),
        IT('https://www.theparisreview.org/interviews/the-art-of-fiction', 'Added by Sam R.'),
        IT('https://www.gutenberg.org/files/2701/2701-h/2701-h.htm', 'Added by Joe M.', true, [
          { name: 'Priya N.', glyph: HEART, intensity: 0.7 },
          { name: 'You', glyph: LOL, intensity: 0.45 },
        ]),
      ],
    },
    {
      // Small two-person space — championed by Sam R. (non-champion view).
      id: 'sp-sam',
      name: 'Me & Sam',
      description: 'Whatever either of us is reading this week. No theme, no schedule.',
      funded: true, dormancy: null, champion: 'Sam R.', championEmail: 'sam.r@example.com',
      members: [M('You', userEmail), M('Sam R.', 'sam.r@example.com')],
      items: [
        IT('https://www.gutenberg.org/files/1342/1342-h/1342-h.htm', 'Added by Sam R.'),
        IT('https://longreads.com/2026/01/the-long-walk-home/', 'Added by you'),
      ],
    },
    {
      // TEST fixtures — the data-type showcase items lifted out of Backend Pod so
      // the demo reads clean. Each URL self-describes the reaction shape it stages
      // (empty / skips / hearts-clustered / hearts-and-fires). Delete this whole
      // space object before shipping a demo build.
      id: 'sp-test-backend',
      name: 'TEST - Backend Pod',
      funded: true, dormancy: null, champion: 'You', championEmail: userEmail,
      // Nine of ten, deliberately: this circle sits UNDER the cap so the champion's
      // invite card is reachable here (Backend Pod is seeded AT the cap and opens on
      // "This circle is full"). Owen D. and Freya S. still appear in the reaction
      // fixtures below as former members, which the model already allows.
      members: [M('You', userEmail), M('Sam R.', 'sam.r@example.com'), M('Priya N.', 'priya.n@example.com'), M('Marcus T.', 'marcus.t@example.com'), M('Ada L.', 'ada.l@example.com'), M('Dev K.', 'dev.k@example.com'), M('Lena P.', 'lena.p@example.com'), M('Nadia F.', 'nadia.f@example.com'), M('Theo B.', 'theo.b@example.com')],
      items: [
        // No reactions yet — react/skip this one to see the "first one here" moment.
        IT('https://firstonehere.com', 'Added by Sam R.', false, []),
        // A few responded, a couple skipped — roster mixes reactions and read-rings.
        IT('https://afewskipped.com', 'Added by Priya N.', false, [
          { name: 'Marcus T.', glyph: FIRE, intensity: 0.6 },
          { name: 'Ada L.', glyph: THUMB, intensity: 0.45 },
          { name: 'Dev K.', glyph: BULB, intensity: 0.52 },
          { name: 'Sam R.', skipped: true },
          { name: 'Lena P.', skipped: true },
        ]),
        // Every other member has already responded — a cluster of hearts among the rest.
        IT('https://heartsclustered.com', 'Added by Ada L.', false, [
          { name: 'Sam R.', glyph: HEART, intensity: 0.5 },
          { name: 'Priya N.', glyph: HEART, intensity: 0.62 },
          { name: 'Marcus T.', glyph: HEART, intensity: 0.7 },
          { name: 'Ada L.', glyph: HEART, intensity: 0.48 },
          { name: 'Dev K.', glyph: HEART, intensity: 0.44 },
          { name: 'Lena P.', glyph: HEART, intensity: 0.58 },
          { name: 'Nadia F.', glyph: THUMB, intensity: 0.5 },
          { name: 'Theo B.', glyph: BULB, intensity: 0.4 },
        ]),
        // Stress fixture — five hearts + five fires, adjacent sectors, even split.
        // Purpose: see how two big same-glyph huddles behave shoulder-to-shoulder.
        IT('https://heartsandfires.com', 'Added by Sam R.', false, [
          { name: 'Sam R.', glyph: HEART, intensity: 0.44 },
          { name: 'Priya N.', glyph: HEART, intensity: 0.56 },
          { name: 'Marcus T.', glyph: HEART, intensity: 0.66 },
          { name: 'Ada L.', glyph: HEART, intensity: 0.5 },
          { name: 'Dev K.', glyph: HEART, intensity: 0.6 },
          { name: 'Lena P.', glyph: FIRE, intensity: 0.46 },
          { name: 'Nadia F.', glyph: FIRE, intensity: 0.58 },
          { name: 'Theo B.', glyph: FIRE, intensity: 0.68 },
          { name: 'Owen D.', glyph: FIRE, intensity: 0.52 },
          { name: 'Freya S.', glyph: FIRE, intensity: 0.62 },
        ]),
      ],
    },
    {
      // TEST fixture \u2014 the dormant/terminal take-over showcase lifted out of the
      // demo so Weekend Reads can read as a plain circle. Stages the non-champion
      // dormant view (funded:false). Delete this whole space object before shipping.
      id: 'sp-test-weekend',
      name: 'TEST - Weekend Reads',
      funded: false, dormancy: 'terminal', champion: 'Priya N.', championEmail: 'priya.n@example.com',
      members: [M('You', userEmail), M('Priya N.', 'priya.n@example.com'), M('Marcus T.', 'marcus.t@example.com'), M('Sam R.', 'sam.r@example.com')],
      items: [
        IT('https://www.theatlantic.com/magazine/archive/the-art-of-the-slow-weekend', 'Added by Priya N.'),
        IT('https://www.newyorker.com/culture/cultural-comment/the-case-for-doing-nothing', 'Added by Marcus T.'),
        IT('https://longreads.com/2026/02/notes-on-walking/', 'Added by Priya N.'),
        IT('https://aeon.co/essays/why-boredom-is-good-for-you', 'Added by Sam R.', true),
      ],
    },
  ];
  const SEED_DESC = CIRC_SEED_DESC;
  // Fold the extracted metadata onto each seed item (see SEED_META).
  spaces.forEach((sp) => sp.items.forEach((it) => {
    if (SEED_META[it.url]) Object.assign(it, SEED_META[it.url]);
    if (SEED_DESC[it.url]) it.description = SEED_DESC[it.url];
  }));

  // ---- Liveliness fields (see app/liveliness.jsx) --------------------------
  // it.at        — when the link landed. Drives the card's time line and the
  //                position of the feed's frozen last-seen mark.
  // sp.lastSeenAt — that frozen mark. Items above it landed since the last visit.
  // sp.unseen    — the circle holds items this member has not seen (rail dot).
  // sp.pending   — arrivals found while the circle is OPEN, held behind the New
  //                pill so the feed never shifts underfoot.
  // sp.queued    — arrivals nothing has surfaced yet; only a manual refresh
  //                (clicking the circle you are already in) finds them.
  const HOUR = 3600e3, NOW = Date.now();
  // How many of a circle's unread items sit above the mark on first entry. Only
  // Tuesday Book Club stages a return visit, so the landing circle is quiet and
  // the dot + Earlier rule can be seen arriving on a circle you switch INTO.
  const NEW_ON_ENTRY = { 'sp-book': 2 };
  spaces.forEach((sp) => {
    let unread = 0, read = 0;
    sp.items.forEach((it) => {
      it.at = it.read ? NOW - (8 * 24 + read++ * 22) * HOUR : NOW - (unread++ * 5 + 1) * HOUR;
    });
    const active = sp.items.filter((i) => !i.read);
    const n = NEW_ON_ENTRY[sp.id] || 0;
    // Everyone else starts caught up: the mark sits at "now", right above every
    // seeded item, so nothing pre-existing reads as new — only a later Config
    // arrival (landing with at > NOW) will sit above this mark and draw a divider.
    sp.lastSeenAt = (n > 0 && active.length > n)
      ? (active[n].at + active[n - 1].at) / 2
      : NOW;
    sp.unseen = n > 0;
    sp.pending = [];
    sp.queued = [];
  });
  const guild = spaces.find((sp) => sp.id === 'sp-guild');
  if (guild) circGuildFinish(guild, NOW, HOUR);
  return spaces;
}

const DEFAULT_USER = { firstName: 'Sam', lastName: 'Rivera', name: 'You', email: 'sam.rivera@gmail.com' };
// The last four digits of the card on file. Every billing foot reads this one value.
const CARD_LAST4 = '4242';

// ---- Staged circles ---------------------------------------------------------
// Circles only a register state puts on screen (app/states.jsx). Not part of
// seedSpaces(), so no other state or a saved snapshot meets them; a state takes
// a fresh one from stagedCircle(id, email) and adds what its scenario needs
// (timing, the late joiner's and the pile's link lists).
const READING_ROOM = 'Reading Room';
const withSam = (e) => [M('You', e), M('Sam R.', 'sam.r@example.com')];
// One member list, shared by Sunday Reads and Field Notes. Ana R. champions both.
const ANA_CIRCLE = (e) => [M('You', e), M('Ana R.', 'ana.r@example.com'), M('Priya S.', 'priya.s@example.com'),
  M('Dan M.', 'dan.m@example.com'), M('Lena K.', 'lena.k@example.com'), M('Joe M.', 'joe.m@example.com')];
const anaChampions = (e) => { const ms = ANA_CIRCLE(e); return { champion: ms[1].name, championEmail: ms[1].email, members: ms }; };
const STAGED_CIRCLES = {
  // The empty Active feed.
  'sp-empty': (e) => ({ name: READING_ROOM, champion: 'You', championEmail: e, members: withSam(e), items: [] }),
  // A champion who is the circle's only member.
  'sp-solo': (e) => ({ name: READING_ROOM, champion: 'You', championEmail: e, members: [M('You', e)], items: [] }),
  // One unread card, so the sort control is absent.
  'sp-one': (e) => ({ name: READING_ROOM, champion: 'You', championEmail: e, members: withSam(e),
    items: [IT('https://www.nngroup.com/articles/ten-usability-heuristics/', 'Added by Sam R.')] }),
  // At the 10-member cap, champion view.
  'sp-full': (e) => ({ name: 'Design Guild', champion: 'You', championEmail: e,
    members: [
      M('You', e), M('Sam R.', 'sam.r@example.com'), M('Priya N.', 'priya.n@example.com'),
      M('Marcus T.', 'marcus.t@example.com'), M('Joe M.', 'joe.m@example.com'), M('Ada L.', 'ada.l@example.com'),
      M('Ravi P.', 'ravi.p@example.com'), M('Nina K.', 'nina.k@example.com'), M('Tom B.', 'tom.b@example.com'),
      M('Lena F.', 'lena.f@example.com'),
    ],
    items: [
      IT('https://www.nngroup.com/articles/ten-usability-heuristics/', 'Added by Ada L.'),
      IT('https://rauno.me/craft/interaction-design', 'Added by Nina K.'),
      IT('https://www.figma.com/blog/the-quiet-design-system/', 'Added by Sam R.'),
    ] }),
  // The late joiner (LM-786).
  'sp-late': (e) => ({ name: 'Sunday Reads', ...anaChampions(e), items: [] }),
  // The oldest-first pile (LM-786 sort).
  'sp-pile': (e) => ({ name: 'Field Notes', ...anaChampions(e), items: [] }),
};
const stagedCircle = (id, e) => (STAGED_CIRCLES[id] ? { id, funded: true, dormancy: null, ...STAGED_CIRCLES[id](e) } : null);

window.CircSeed = { M, IT, seedSpaces, DEFAULT_USER, SEED_META, SEED_DESC: CIRC_SEED_DESC, CARD_LAST4, stagedCircle };

// ---- Baked-in favicons -----------------------------------------------------
// Real marks fetched from each site and stored locally, so the demo never
// depends on Google's live favicon service. Keyed by registrable domain; a
// host falls back to the live service when it isn't listed here.
const CIRC_FAVICON_FILES = {
  'sqlite.org': 'uploads/card-favicons/sqlite.org.ico',
  'jvns.ca': 'uploads/card-favicons/jvns.ca.ico',
  'kernel.org': 'uploads/card-favicons/kernel.org.png',
  'gutenberg.org': 'uploads/card-favicons/gutenberg.org.ico',
  'newyorker.com': 'uploads/card-favicons/newyorker.com.ico',
};
window.CircFavicons = (host) => {
  const h = String(host || '').toLowerCase().replace(/^www\./, '');
  if (CIRC_FAVICON_FILES[h]) return CIRC_FAVICON_FILES[h];
  const key = Object.keys(CIRC_FAVICON_FILES).find(d => h.endsWith('.' + d));
  return key ? CIRC_FAVICON_FILES[key] : null;
};
