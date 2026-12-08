/** A Guess session, as the session page reads it: its record's lines, the answer that marks each guess, and whether it is in progress or lost. */
export interface GuessSessionData{
  lines:[string,...string[]][];
  answer?:string;
  live?:boolean;
  loss?:boolean;
  [key:string]:unknown;
}
/** One guess on the board: its number, its word and each letter's mark. */
export interface GuessGuess{kind:'guess';n:number;word:string;marks:('hit'|'near'|'miss')[]}
/** The hint: its letter's place (0 to 4), the letter, the record's line and the guess it came after. */
export interface GuessHintEvent{kind:'hint';pos:number;letter:string;text:string;after:number}
/** Guess's play, from GuessSession.read(s): guesses used, the hint, whether it was won, the record's events in order and the result statement. */
export interface GuessPlay{n:number;hint:GuessHintEvent|null;won:boolean;events:(GuessGuess|GuessHintEvent)[];r:{tone:'ok'|'bad'|'live';word:string}}

/** The board: one numbered row of letter tiles per guess, with the hint as a half-height row where it was taken. */
export declare function GuessBoard(props:{s:GuessSessionData;guessesOnly?:boolean}):JSX.Element;
/** One guess: five tiles, each marked in place, in the word or not in the word. */
export declare function GuessRow(props:{g:GuessGuess}):JSX.Element;
/** The hint tile, a dashed tile set in its letter's column, with "Hint". */
export declare function GuessHint(props:{h:GuessHintEvent}):JSX.Element;
/** Guesses used, as a ring of six segments with the number inside. */
export declare function GuessRing(props:{s:GuessSessionData;p:GuessPlay}):JSX.Element;
/** The hint figure: the five places with the hinted letter's place dashed, or the hint's square alone where five do not fit. */
export declare function GuessPlaces(props:{s:GuessSessionData;p:GuessPlay}):JSX.Element;
/** On a loss, the word in outlined tiles at half the board's size. Nothing otherwise. */
export declare function GuessAnswer(props:{s:GuessSessionData}):JSX.Element|null;
/** Guess's whole session body: the session card with the board, ring, hint and answer, then Every move. */
export declare function GuessSession(props:{s:GuessSessionData}):JSX.Element;
export declare namespace GuessSession{
  /** Reads a session into its play, which GuessRing and GuessPlaces take as `p`. */
  function read(s:GuessSessionData):GuessPlay;
  /** The spoken label of one guess, "Guess 2, STILL: S in place, T in the word, …", which GuessRow carries; a card that shows the guess elsewhere reads it from here. */
  function say(g:GuessGuess):string;
  /** One finished play (No. 34, STILL, solved in 3 with a hint), to mount every part from. */
  const sample:GuessSessionData;
}
