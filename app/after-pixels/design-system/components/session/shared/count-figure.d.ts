export interface CountFigureProps{
  /** The count, shown large. */
  n:number;
  /** What it is out of, shown small after a slash. */
  of:number;
  /** An optional word after the total, such as "dives" or "wrecks". */
  cap?:string;
}
/** A count as a figure: the number large, then "/of" and a word, small. Used by Accuse's hints card and Salvage's haul. */
export declare function CountFigure(props:CountFigureProps):JSX.Element;
