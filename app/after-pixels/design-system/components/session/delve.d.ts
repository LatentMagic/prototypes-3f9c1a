/** A Delve session: the run's record (`lines`, with `detail` by roll number), its hero and setting, the tracks' ends, the sheet's marks and how it ended. */
export interface DelveSessionData{
  lines:[string,...string[]][];
  detail?:Record<number,unknown>;
  hero:string;
  hpMax:number;
  threat:number;
  threatMax:number;
  lightName?:string|null;
  light?:number;
  lightMax?:number;
  sheet?:{used?:Record<string,number>;insp?:boolean};
  end?:'won'|'fallen'|'overrun'|null;
  live?:boolean;
  result?:string|null;
  foeMax?:Record<string,number>;
  foeName?:Record<string,string>;
  lostOff?:{name:string;harm?:number;over?:boolean}|null;
  [key:string]:unknown;
}
/** One turn of a run: a roll (its stat, grade tier, dice, sums, foe's roll back) or a use of gear or an ability. `t` is its turn number. */
export interface DelveTurn{t:number;stop:number;room:string;tier:'strong'|'weak'|'miss'|'use';use?:boolean;[key:string]:unknown}
/** A stop on the route: a room entered or gone back to, with its number and the turns taken there. */
export interface DelveStop{i:number;key:string;name:string;back:boolean;num:number;rolls:DelveTurn[];turns:DelveTurn[]}
/** A run's model, from DelveSession.read(s): the stops, rolls and turns, hit points left, the streak and longest streak, how it ended and the key moments by turn. */
export interface DelveRun{stops:DelveStop[];rolls:DelveTurn[];turns:DelveTurn[];lostMark:DelveTurn|null;hp:number;run:number;longest:number;end:'won'|'fallen'|'overrun'|'live';lost:boolean;mom:Record<number,{r:DelveTurn;kickers:string[];kicker:string}>}
/** A run's character sheet, from DelveSession.sheet(s, m): the hero, the meters, the pack, the abilities, the fight facts, the advantage marks, the trained skills and the stats. */
export interface DelveSheetData{
  name:string;cls:string;fightClass?:string;hp:number;hpMax:number;threat:number;threatMax:number;lightName?:string|null;light?:number;lightMax?:number;carry:number;
  gear:{name:string;kind:'once'|'key'|'armour';does:string;state:'worn'|'held'|'used';label:string;note?:string}[];
  abilities:{name:string;of:number;left:number;ult?:boolean;does:string}[];
  insp:boolean;fight:{defence:number;acGear:number;protection:string;heavy:{name:string;die:string;modifier:number;bonus:number}}|null;
  adv:{streak:number;longest:number};skills:{name:string;say:string}[];stats:{k:string;ab:string;say:string}[];
}
/** A tab of the sheet and what it opens: the sheet's own cells (Stats, Advantage) or rows (Pack, Ability, Fight). */
export interface DelveSheetGroup{key:string;head:string;icon:string;say?:string;cells?:JSX.Element;after?:JSX.Element;cls?:string;rows?:{key:string;fig:JSX.Element;name:string;tag?:string|null;text?:string}[]}
/** A sum on a held-roll chip: the die and its kind, advantage and the dropped die, the bonuses with their sources, the total, the target and the result word with its tone, or the damage type. */
export interface DelveSum{d:[number,string]|null;adv?:boolean;drop?:number|null;m:[string,number,string][];t:number;vs?:string;out?:[string,string];typ?:string}

/** The character sheet: the head, then five tabs (Stats, Advantage, Pack, Ability, Fight) that open their panel. Lays out by its own width; below one row its head folds the tabs. */
export declare function DelveSheet(props:{c:DelveSheetData}):JSX.Element;
/** The sheet's head: the hero's name and class, the meters, and the fold button (hidden on one row). */
export declare function DelveSheetHead(props:{c:DelveSheetData;folded:boolean;fold:()=>void}):JSX.Element;
/** Hit points, threat and, where the edition has it, the light, as bars with their counts. */
export declare function DelveMeters(props:{c:DelveSheetData}):JSX.Element;
/** The sheet's tabs, each a tap card with its icon above its word; `card` is the open tab's key. */
export declare function DelveSheetTabs(props:{groups:DelveSheetGroup[];card:string|null;setCard:(key:string|null)=>void}):JSX.Element;
/** The open tab's panel, folding open under the tabs: rows of gear, abilities or fight facts, or the stats and advantage cells. */
export declare function DelveSheetPanel(props:{groups:DelveSheetGroup[];card:string|null}):JSX.Element;
/** The six stats, each its bonus in a hexagon over its short name. */
export declare function DelveStats(props:{c:DelveSheetData}):JSX.Element[];
/** Inspiration as a hex (rimmed while ready), the streak and the longest streak. */
export declare function DelveAdvantage(props:{c:DelveSheetData}):JSX.Element;
/** The trained skills under a hairline, as equal chips: name left, total right, evened over the fewest rows. */
export declare function DelveSkills(props:{c:DelveSheetData}):JSX.Element;
/** The run card: the result band, the room map, and the open room with its held roll. Opens on `turn`, else `roll`, else the last turn; `phone` puts the map's marks three to a row. */
export declare function DelveRunCard(props:{s:DelveSessionData;m:DelveRun;roll?:number;turn?:number;phone?:boolean}):JSX.Element;
/** The result statement: the ending word (Triumphed, Fallen, Overwhelmed or In progress) and, once ended, the run's line. */
export declare function DelveResult(props:{s:DelveSessionData;m:DelveRun}):JSX.Element;
/** The room map: numbered rooms on a line, a return with its back-arrow, each with its turns as marks under it; a room with turns is a button. */
export declare function DelveMap(props:{m?:DelveRun;stops:(DelveStop|{i:number;num:number;back:boolean;name:string;turns:DelveTurn[]})[];open:number;onOpen?:(st:DelveStop)=>void;far?:(st:DelveStop)=>boolean;phone?:boolean}):JSX.Element;
/** The open room: its number and name and its row of dice (key moments bigger), and the held roll when the held turn is in this room. */
export declare function DelveOpenRoom(props:{m:DelveRun;st:DelveStop;act:number|null;lit:number|null;on:{sel:(t:number)=>void;hov:(t:number|null)=>void}}):JSX.Element;
/** The held roll for turn `act`: its title and dice, the You and Foe chips, and the foe's health under them. Nothing when no turn is held. */
export declare function DelveHeldRoll(props:{m:DelveRun;act:number|null}):JSX.Element|null;
/** One side of the held roll: its label, and a chip with the hit (total, target, result) and its damage, which opens to the named sums. `still` makes it a plain box with `body`. */
export declare function DelveRollBreakdown(props:{id:string;label?:JSX.Element;atk:DelveSum|null;dmg?:DelveSum|null;foe?:boolean;lone?:boolean;still?:boolean;body?:JSX.Element|null}):JSX.Element;
/** What a use did, in a chip's body: the item and its effect (damage, hit points or light), or a move's effect alone. */
export declare function DelveUseEffect(props:{r:DelveTurn}):JSX.Element;
/** The foe's health after a turn as a bar with its count, or a band's name and how many stand. */
export declare function DelveFoeMeter(props:{mt:{name:string;n:number;of:number;members?:number;standing?:number}}):JSX.Element;
/** The map before the first roll: room 1 reached and empty. */
export declare function DelveEmptyMap():JSX.Element;
/** Delve's whole session body: the sheet and the run card, then Every move. */
export declare function DelveSession(props:{s:DelveSessionData;roll?:number;turn?:number;phone?:boolean}):JSX.Element;
export declare namespace DelveSession{
  /** Reads a session's record into the run's model. */
  function read(s:DelveSessionData):DelveRun;
  /** Reads a session and its model into the character sheet. */
  function sheet(s:DelveSessionData,m:DelveRun):DelveSheetData;
  /** The window width under which a host passes `phone`. */
  const phoneWidth:number;
  /** The sample-run recorder: a hero, hit points and steps (the dice of a play) in, the record (lines, detail, hp, threat, rolls, marks) out. Sample data only. */
  function record(hero:string,hpMax:number,steps:unknown[][],opts?:{threatMax?:number;magic?:number;name?:string}):{lines:[string,...string[]][];detail:Record<number,unknown>;hp:number;threat:number;rolls:number;nat20:number;foeHp:Record<string,number>;marks:unknown[]};
  /** The recorder taken a step at a time, for a run written as a loop. */
  function recorder(hero:string,hpMax:number,opts?:{threatMax?:number;magic?:number;name?:string}):{step:(kind:string,...args:unknown[])=>void;foeLeft:()=>number;done:()=>ReturnType<typeof record>};
  /** A finished record's figures row. */
  function figures(rec:ReturnType<typeof record>,hpMax:number,threatMax?:number):string[];
  /** A finished record's share-card roll line. */
  function shareRow(rec:{marks:unknown[]}):string|null;
  /** The ending word for a run's end. */
  function word(m:DelveRun):string;
  /** A turn said aloud, as a die's label reads it. */
  function say(r:DelveTurn,foe?:boolean):string;
  /** Key-moment names joined into a held roll's title. */
  function title(names:string[]):string;
  /** The name each end gives its last turn (won, fallen, overrun, live). */
  const ends:Record<'won'|'fallen'|'overrun'|'live',string>;
  /** n empty rooms, numbered from 1. */
  function emptyStops(n:number):{i:number;num:number;back:boolean;name:string}[];
  /** A stop's number box class. */
  function num(st:{back:boolean;turns?:DelveTurn[]},extra?:string):string;
  /** Reads an element's own size before paint and on every resize; `measure` keeps its identity between renders. */
  function useWidth<T>(ref:{current:Element|null},measure:(el:Element)=>T,initial:T):T;
  /** The map's pitch: a stop's column, the gap, the inset and the most stops drawn centred. */
  const map:{col:number;gap:number;inset:number;few:number};
  /** A turn's die: the design system's DelveDie or DelveUseDie, or the loss cross. */
  function Die(props:{r:DelveTurn;size?:number;sel?:boolean;behind?:boolean;surface?:string;even?:boolean;num?:number}):JSX.Element;
  /** The back-arrow a returned-to room carries. */
  function BackArrow():JSX.Element;
  /** A sheet's tabs and what each opens, as DelveSheetTabs and DelveSheetPanel take them. */
  function groups(c:DelveSheetData):DelveSheetGroup[];
  /** A turn's sums, as DelveRollBreakdown takes them: the hero's attack and damage, the foe's attack and damage. */
  const sums:{atk:(r:DelveTurn)=>DelveSum;dmg:(r:DelveTurn)=>DelveSum;foeAtk:(f:unknown)=>DelveSum;foeDmg:(f:unknown)=>DelveSum};
  /** The foe's health after a turn, as DelveFoeMeter takes it; null when the turn met no foe. */
  function meter(r:DelveTurn):{name:string;n:number;of:number;members?:number;standing?:number}|null;
  /** One finished run (run 1 of the Goblin Warren, won by Bryn the Fighter), to mount every part from. */
  const sample:DelveSessionData;
}
