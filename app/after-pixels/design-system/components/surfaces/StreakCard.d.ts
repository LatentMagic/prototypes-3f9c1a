/** One recent edition in the strip. */
export interface StreakDay{
  /** The edition's UTC day, YYYY-MM-DD. */
  day:string;
  /** won = completed, played = failed, not-played = missed. */
  mark:'won'|'played'|'not-played';
  /** The edition that is current now; its day number is set in the text colour, in semibold. */
  now?:boolean;
}
/** The game page's Streak card: the play streak as a figure, then the recent editions as a strip with its legend. Matches the deployed streak card; the card surface is part of it. */
export interface StreakCardProps{
  streak:{
    /** The play streak: every finished first play in its edition's own day or week extends it, won or not. */
    play:number;
    /** The game's cadence: day for a daily game, week for a weekly one. */
    unit?:'day'|'week';
    /** Recent editions, oldest first. */
    recent:StreakDay[];
  };
  /** The id of the heading, for the card's accessible name. Default "streak-heading". */
  headingId?:string;
  className?:string;
}
export declare function StreakCard(props:StreakCardProps):JSX.Element;
