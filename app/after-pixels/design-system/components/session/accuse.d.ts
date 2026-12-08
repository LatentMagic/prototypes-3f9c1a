/** One case: its setting, four suspects, weapons and places (each a name and a line), the clues, the hints and the truth (suspect, weapon, place). */
export interface AccuseCase{
  scene:{id:string;name:string;text:string}[];
  suspects:[string,string][];
  weapons:[string,string][];
  places:[string,string][];
  clues:string[];
  hints:string[];
  truth:[string,string,string];
  [key:string]:unknown;
}
/** Accuse's play, a session's `acc`: the hints taken (0 to 2), the accusation (suspect, weapon, place) or none while the case is open, and the case. From AccuseSession.read it also holds the result statement and the culprit card's sentence. */
export interface AccusePlay{
  hints:number;
  pick:[string,string,string]|null;
  live:boolean;
  right:boolean;
  cs:AccuseCase;
  /** The result statement. Set by AccuseSession.read. */
  r?:{tone:'ok'|'bad'|'live';word:string};
  /** "with the snow shovel, in the cable car hut.", the culprit card's last line. Set by AccuseSession.read. */
  where?:string|null;
}
/** An Accuse session, as the session page reads it: its record's lines and the play. */
export interface AccuseSessionData{
  lines:[string,...string[]][];
  acc:AccusePlay;
  [key:string]:unknown;
}

/** The case notebook: tabs for the setting, suspects, weapons, places, clues and hints; the open tab joins a folder of chips and one reader. */
export declare function AccuseNotebook(props:{p:AccusePlay}):JSX.Element;
/** The board: the case's suspects, weapons and places in three ruled columns, marked in pen once played. */
export declare function AccuseBoard(props:{p:AccusePlay}):JSX.Element;
/** Hints taken, as a count in a card of its own. */
export declare function AccuseHints(props:{p:AccusePlay}):JSX.Element;
/** The culprit as a case card: "Case open" over blank lines while in progress; once played, "Case closed" or "Case cold" with the culprit's name, weapon and place. */
export declare function AccuseCulprit(props:{p:AccusePlay}):JSX.Element;
/** Accuse's whole session body: the notebook, the session card with the board and the panel, then Every move. */
export declare function AccuseSession(props:{s:AccuseSessionData}):JSX.Element;
export declare namespace AccuseSession{
  /** Reads a session into its play, with the result statement and the culprit card's sentence added. The parts take it as `p`. */
  function read(s:AccuseSessionData):AccusePlay;
  /** One finished play (case 64, two hints, the suspect wrong), to mount every part from. */
  const sample:AccuseSessionData;
}
