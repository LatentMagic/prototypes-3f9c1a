/** One thread of Common's day: its place, its four items, the connection that links them, how many items show, its state (waiting, open, found, passed or lost) and its points. */
export interface CommonThread{k:number;items:string[];link:string;shown:number;state:'waiting'|'open'|'found'|'passed'|'lost';pts:number;at:number}
/** Common's play, from CommonSession.read(s): the three threads, the guesses spent in order (the thread each was for and whether it was right), the record's lines, the day's closing figures and whether it is in progress. */
export interface CommonPlay{t:CommonThread[];pool:{k:number;right:boolean}[];lines:[string,...string[]][];day:[number,number,string?][];live:boolean}
/** A Common session: the play it replays (the day's threads, and its moves: `[thread, 'more']`, `[thread, 'pass']` or `[thread, guess, right]`), its record's lines, and whether it is in progress. */
export interface CommonSessionData{
  play?:{c:{items:string[];link:string;fits:string}[];m:([number,'more']|[number,'pass']|[number,string,boolean])[]};
  lines:[string,...string[]][];
  live?:boolean;
  [key:string]:unknown;
}

/** One thread of the board: its four item tiles, its points, and once named its connection. Items grey until named, then in the thread's colour. */
export declare function CommonRow(props:{x:CommonThread}):JSX.Element;
/** The score: the day's points as a figure, out of 15. */
export declare function CommonScore(props:{p:CommonPlay}):JSX.Element;
/** The guesses: five squares in the order spent. Each right guess takes its thread's colour with a tick, each wrong one is grey with a cross, each spare one an outline. */
export declare function CommonPool(props:{p:CommonPlay}):JSX.Element;
/** Common's whole session body: the session card with the three threads, the score and the guesses, then Every move. */
export declare function CommonSession(props:{s:CommonSessionData}):JSX.Element|null;
export declare namespace CommonSession{
  /** Replays a session's play into its threads, guesses and record lines. */
  function read(s:{play:NonNullable<CommonSessionData['play']>;live?:boolean}):CommonPlay;
  /** Whether a thread has closed (found, passed or lost). */
  function closed(x:CommonThread):boolean;
  /** An item's kind: seen (shown in play), unseen (never shown, revealed once its thread closed) or hidden. */
  function item(x:CommonThread,i:number):'seen'|'unseen'|'hidden';
  /** The day's points. */
  function total(p:CommonPlay):number;
  /** One finished play (No. 7, three threads named for 8 of 15), to mount every part from. */
  const sample:CommonSessionData;
}
