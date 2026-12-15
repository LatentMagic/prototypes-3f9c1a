/** Buttons that move around the store rather than play: stacked full-width rows, the same shape as ChoiceButtons, led by an icon so they read as going somewhere. out adds a second line and, when the item has no icon of its own, an outward arrow on the left, "Opens in your browser". stack fills the container's width (inside a card) instead of stopping at 26rem. */
export interface NavButtonsProps{
  items:{label:string;icon?:import('../media/Icon').IconName;/** Leaves the chat. */out?:boolean;/** Second line for out. Default "Opens in your browser". */note?:string;/** Live link. */href?:string}[];
  stack?:boolean;
  /** The button that was tapped, by label or index, set on an earlier turn's row: it shows taken (ink fill, tick) and the rest are spent. */
  picked?:string|number;
  /** A button shown with a finger on it (by label or index), for a recording of a tap. ChatPlayback sets it. */
  pressed?:string|number;
  onGo?:(item:any,index:number)=>void;
  label?:string;
  className?:string;
}
export declare function NavButtons(props:NavButtonsProps):JSX.Element;
