/** One move of a Salvage play: a dive on a square, a sonar sweep of a row or column, the metal detector round a square, or the dragnet along a line from one end. */
export type SalvageMove=
  |{dive:string}
  |{sonar:{axis:'row'|'col';name:number|string}}
  |{detector:string}
  |{net:{axis:'row'|'col';name:number|string;from:'left'|'right'|'top'|'bottom'}};
/** A tool's reach on the sea: the squares it covered. */
export interface SalvageToolUse{squares:string[];line?:{axis:'row'|'col';name:number|string}}
/** Salvage's play, from SalvageSession.read: its state, the dives spent, the squares hit and missed, the wrecks raised (by index), each tool used, the record's lines, one share mark per move and the line the sonar swept. */
export interface SalvagePlay{
  state:'won'|'lost'|'live';
  dives:number;
  hit:Set<string>;
  raised:Set<number>;
  miss:string[];
  tools:{sonar?:SalvageToolUse;detector?:SalvageToolUse;net?:SalvageToolUse};
  lines:[string,...string[]][];
  marks:string[];
  sweep:{axis:'row'|'col';name:number|string}|null;
}
/** A Salvage session: its record's lines, its result and figures, and the moves that made it. */
export interface SalvageSessionData{
  lines:[string,...string[]][];
  result?:string|null;
  figures?:(string|null)[];
  moves?:SalvageMove[];
  [key:string]:unknown;
}

/** The board: the sea, an 8 by 8 grid under its clue chips, with the dives, the wrecks raised and each tool's corner of the squares it reached. */
export declare function SalvageSea(props:{p:SalvagePlay}):JSX.Element;
/** One clue chip on the sea: a count of wreck squares on a row or column. Nothing when `v` is undefined. */
export declare function SalvageClue(props:{v?:number;swept?:boolean;style?:React.CSSProperties}):JSX.Element|null;
/** The haul: the dives spent of 20 and the wrecks raised of 5, as two figures. */
export declare function SalvageHaul(props:{p:SalvagePlay}):JSX.Element;
/** The kit: the sonar, metal detector and dragnet, each an icon in its colour, faded and struck through once used. */
export declare function SalvageKit(props:{p:SalvagePlay}):JSX.Element;
/** Salvage's whole session body: the session card with the sea, haul and kit, then Every move. With no `play` (an earlier edition) the plain result and Every move. */
export declare function SalvageSession(props:{s:SalvageSessionData;play?:SalvagePlay}):JSX.Element;
export declare namespace SalvageSession{
  /** Runs a list of moves, or a session that carries them as `moves`, by the game's rules into its play. */
  function read(src:SalvageMove[]|{moves:SalvageMove[]}):SalvagePlay;
  /** The sea's rules: the five wrecks as their squares, the dives allowed and the tools' names in order. */
  const rules:{wrecks:string[][];dives:number;tools:('sonar'|'detector'|'net')[]};
  /** The result statement for each state a play can end in. */
  const result:{won:{tone:string;word:string};lost:{tone:string;word:string};live:{tone:string;word:string}};
  /** The share text's lines for a finished play: its headline, a blank line, then ten marks to a line. */
  function shareLines(p:SalvagePlay):string[];
  /** A tool's icon, drawn on a 24 grid; size it in CSS. */
  function toolIcon(tool:'sonar'|'detector'|'net'):JSX.Element;
  /** One finished play (No. 21, all five wrecks raised in 16 of 20 dives), to mount every part from. */
  const sample:SalvageSessionData;
}
