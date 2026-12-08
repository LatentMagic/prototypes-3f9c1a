/** One guess of Where's play: its number, its country, the distance in km (null when found, 0 when the borders are shared), the band (far, mid, near or found) and the distance as the board prints it. */
export interface WhereGuess{n:number;c:string;km:number|null;band:'far'|'mid'|'near'|'found';dist:string}
/** Where's play, from WhereSession.read(s): the guesses made, the hint (the compass point from a country, taken after how many guesses), the hidden country when the play was lost or found, and the result statement. */
export interface WherePlay{
  g:WhereGuess[];
  hint:{dir:string;from:string;after:number}|null;
  answer:string|null;
  live:boolean;
  lost:boolean;
  r:{tone:'ok'|'bad'|'live';word:string};
}
/** A Where session, as the session page reads it: its record's lines, and whether it is in progress. The lines are guesses ("Guess 1", the country, how far), the hint ("The hidden country lies south of Poland") and, on a loss, the answer. */
export interface WhereSessionData{
  lines:[string,...string[]][];
  live?:boolean;
  [key:string]:unknown;
}

/** The board: one ruled line per guess made (guess number, country, distance). */
export declare function WhereLog(props:{p:WherePlay}):JSX.Element;
/** Guesses used, as a globe of six gores, each shaded by how close that guess came. */
export declare function WhereGlobe(props:{p:WherePlay}):JSX.Element;
/** The hint figure: a ruled box with N at the top and the bearing dashed out from the guessed country. */
export declare function WhereChart(props:{p:WherePlay}):JSX.Element;
/** Where's whole session body: the session card with the log, the globe, the chart and the country on a loss, then Every move. */
export declare function WhereSession(props:{s:WhereSessionData}):JSX.Element;
export declare namespace WhereSession{
  /** Reads a session's lines into its play, which the parts take as `p`. */
  function read(s:WhereSessionData):WherePlay;
  /** One finished play (No. 21, found in three guesses with the hint), to mount every part from. */
  const sample:WhereSessionData;
}
