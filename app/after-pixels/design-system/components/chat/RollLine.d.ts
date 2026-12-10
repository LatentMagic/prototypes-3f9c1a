/** One roll on one line: label, the session page's die (a hexagon for the player, a diamond for a foe), the bonus, the total in a rounded box, the number needed, and the outcome as a StatusTag read from the player's side. A use shows the sparkle die and its tag alone. A d20's natural 20 and natural 1 are drawn as the session page draws them, for the chat. Wraps on a phone. */
export interface RollLineProps{
  /** What was tried, e.g. "Dexterity (Stealth)". */
  label?:string;
  /** Default "d20". */
  die?:string;
  /** The number the die shows. Required unless result is 'use'. */
  roll?:number;
  /** The other d20 of an advantage or disadvantage roll, drawn behind the die. */
  other?:number;
  mod?:number;
  /** Default roll + mod. */
  total?:number;
  /** The number needed. */
  target?:number;
  /** 'use': an ability, the ultimate or gear, with no roll. */
  result?:'hit'|'weak'|'miss'|'use';
  /** Whose roll: a foe's is a diamond, its result only 'hit' or 'miss', tagged from the player's side (You’re hit, They miss). Default 'you'. */
  by?:'you'|'foe';
  /** Outcome text. Default Hit, Weak hit, Miss, Used. */
  outcome?:string;
  className?:string;
}
export declare function RollLine(props:RollLineProps):JSX.Element;
