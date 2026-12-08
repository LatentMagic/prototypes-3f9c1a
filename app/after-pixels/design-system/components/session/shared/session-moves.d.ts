/** "Every move (N)": the play's record as a MoveList in a Disclosure, closed, below the game's own section on the session page. The same for every game. */
export interface SessionMovesProps{
  /** The session. Its lines are the record, in order: each a label then its parts, as MoveRow takes them (["Guess 1", "CRANE", "C, R, A, N and E are not in the word"]). */
  s:{lines:[string,...string[]][]};
}
export declare function SessionMoves(props:SessionMovesProps):JSX.Element;
