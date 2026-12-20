/** An achievement's badge, from the deployed auto set: coloured on its ground once earned, outlined in a thin frame while still to earn. */
export interface AchievementBadgeProps{
  /** The achievement's place in its game's order, from 0; the art cycles by it (4 shapes, 5 inks, 3 grounds). */
  index?:number;
  earned?:boolean;
  /** Px. 40 in the list, 48 in the pop-up. */
  size?:number;
  className?:string;
}
export declare function AchievementBadge(props:AchievementBadgeProps):JSX.Element;
/** One achievement as the game page's Achievements card lists it: the badge, the name, the line, and a status line while it is not earned. */
export interface AchievementProps{
  name:string;
  /** The line the player reads, such as "Win seven days in a row." */
  line:string;
  /** Its place in the game's order, from 0, as in the game spec's Achievements list. Picks the badge art. */
  index?:number;
  /** ISO date it was earned; null while not earned. An earned row shows no status line. */
  earnedAt?:string|null;
  /** The count the target measures: the streak it names, or the completed or finished plays. */
  progress?:number|null;
  /** The number the rule needs; null for a rule over one play, which reads "Not earned yet". */
  target?:number|null;
  className?:string;
}
export declare function Achievement(props:AchievementProps):JSX.Element;
