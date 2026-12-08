/** The session card a game's session body is built on: the result statement top left, the game's board, and beside it a panel ruled off at its left with a captioned figure per row. On a phone the board comes first, then the figures side by side under a rule. Used by Guess, Accuse, Where, Salvage, Chain and Common. */
export interface SessionCardProps{
  /** The result statement: its tone (ok, bad or live) and its word ("Solved", "Failed", "In progress"). Left out, the card has no result band. */
  r?:{tone:'ok'|'bad'|'live';word:string};
  /** The game's board, drawn left of the panel (above it on a phone). */
  board:React.ReactNode;
  /** The panel's rows, in order: each a caption ("Guesses", "Hint") and its figure. */
  rows:[string,React.ReactNode][];
  /** An optional last row that spans the panel, such as Guess's word on a loss. */
  last?:React.ReactNode;
  /** The game's own class (wd-card, wh-card…), which its stylesheet uses to set the board's layout. */
  className?:string;
  style?:React.CSSProperties;
}
export declare function SessionCard(props:SessionCardProps):JSX.Element;
