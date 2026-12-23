# After Pixels Design System

Games you play in your AI chat. Crack today's puzzle, solve a mystery, go on an adventure. You make the moves; the game holds the rules. Players connect their AI app to the After Pixels platform (afterpixels.com) using MCP. They can browse games on the platform, where each game's page has a prompt that starts it in their AI chat. Or they can ask their AI to show all the games and pick one there. New games arrive every day: daily puzzles, a weekly interrogation, murder mysteries, escape rooms, dungeon quests, word puzzles.

This design system is a working copy. The monorepo's `wiki/projects/mcp-games/DESIGN.md` holds After Pixels' look and voice: every value, the art rule and each game's art story. The monorepo's UX standard, `wiki/governance/standards/ux-principles.md`, holds every rule about how a screen behaves. This system holds the tokens, components and patterns that build both into the prototype ([how they meet the standard](guidelines/ui-standard.md)). Its values are never restated in its prose; where a token differs from `DESIGN.md`, `DESIGN.md` wins, apart from the prototype deltas marked in `tokens/`.

## Where things are

- [Copy rules](guidelines/voice.md): points to the monorepo `DESIGN.md`, which holds them
- [Visual foundations](guidelines/visual-foundations.md): where the values live, and how the components behave
- [Layout and adaptive patterns](guidelines/layout-and-patterns.md): page layout, overlays, loading, card rows
- [Page patterns](guidelines/page-patterns.md): the page frame, breakpoints and the named patterns of the product page, the game page in the Library and the session page
- [Iconography](guidelines/iconography.md)
- [Game art motion](guidelines/game-art-motion.md) and [UI standard](guidelines/ui-standard.md)
- [Sources and file index](guidelines/sources-and-index.md)
- Click-through in `ui_kits/shop/`, tokens in `tokens/`

## Components

- `components/actions/`: Button, ButtonPair, TextLink
- `components/forms/`: TextField, SearchField, Checkbox
- `components/feedback/`: Tag, StatusMessage, ProgressBar, Loader
- `components/surfaces/`: Card, Heading, FormCard, Popup, Menu, Disclosure, NotchPicker, PageGrid, CardRow, GameCard, GamePick, GameTile, SoonCard, StepCard (a step as a card, never a game), StreakCard (the game page's streak card: the figure, the recent editions and the legend), Achievement and AchievementBadge (an achievement row of the game page, and its badge), NeedsPass, ListRow, RowList, MoveRow, MoveList
- `components/media/`: Cover, Icon, GameArt, ChatPicture (a game played in a generic chat, for product pages; the one light picture on the dark surface, or dark with `inverted`; it can carry a real reply action), ChatSide (the game beside a chat, with its edition label), ChatPlayback (the same chat played out turn by turn; can be shown at any given time), SpeechBubble (words the player types, inline as a sent message)
- `components/chat/`: the parts a game draws inside a ChatPicture AI turn, each also a block type: TileGrid, WordBoard, ChoiceButtons, ConfirmCard, FactRows, StatRow, StatusTag, EntityCards, ClueCards, Picture, ResultCard, PlayCard, Track, RollLine, NavButtons, MenuRows
- `components/delve/`: the dice Delve draws on its route and held roll: DelveDie, DelveUseDie, DelveFoeDie
- `components/session/`: the parts of the session page below its head. Shared: SessionCard (result, board and a panel of figures), SessionMoves ("Every move (N)"), SessionResult (a game with no body of its own), CountFigure, SheetFold. Each game's body, with the parts it is built from: GuessSession (GuessRow, GuessHint, GuessBoard, GuessRing, GuessPlaces, GuessAnswer), AccuseSession (AccuseNotebook, AccuseBoard, AccuseCulprit, AccuseHints), WhereSession (WhereLog, WhereGlobe, WhereChart), ChainSession (ChainTiles, ChainJoint, ChainLink, ChainGuesses), SalvageSession (SalvageClue, SalvageSea, SalvageHaul, SalvageKit), CommonSession (CommonPool, CommonRow, CommonScore), DelveSession (DelveResult, DelveFoeMeter, DelveRollBreakdown, DelveUseEffect, DelveHeldRoll, DelveMap, DelveOpenRoom, DelveEmptyMap, DelveRunCard, DelveStats, DelveAdvantage, DelveSkills, DelveMeters, DelveSheetTabs, DelveSheetPanel, DelveSheetHead, DelveSheet). Each `<Game>Session` carries `read`, which builds the play from a session, and `sample`, one finished play for pages that show the parts
