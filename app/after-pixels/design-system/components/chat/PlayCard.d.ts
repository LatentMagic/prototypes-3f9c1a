/** A game's turn as one fenced unit: a kind line, counters, the items shown so far, then the moves side by side. */
export interface PlayCardProps{
  /** The line over the card, e.g. "Thread 1 of 3". */
  kind?:string;
  /** Two to four small counters (StatRow). */
  stats?:{label:string;value:string|number}[];
  /** The items shown so far, one per line (FactRows): a number as the label, the item as the value. `**bold**` in a value is drawn bold. */
  items?:{label:string;value:string}[];
  /** The moves. Each sends the words it names. `main` draws the one main move filled in ink; the rest are outlined. A single move takes the full width. */
  actions?:{label:string;main?:boolean}[];
  /** The move that was taken, by label or index; it shows pressed in and the others go quiet. */
  picked?:string|number;
  /** A move drawn in its press look (a finger down now), by label or index. */
  pressed?:string|number;
  onChoose?:(label:string,index:number)=>void;
  /** Spoken name for the card. Defaults to `kind`. */
  label?:string;
  className?:string;
}
export declare function PlayCard(props:PlayCardProps):JSX.Element;
