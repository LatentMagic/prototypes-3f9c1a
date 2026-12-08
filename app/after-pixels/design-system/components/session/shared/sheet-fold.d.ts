export interface SheetFoldProps{
  /** Whether the section is open. */
  open:boolean;
  children?:React.ReactNode;
}
/** A section that folds open and shut by grid rows. It keeps its last content while it shuts, so the motion has something to close on. Used by Accuse's notebook and by Escape's and Delve's sheets. */
export declare function SheetFold(props:SheetFoldProps):JSX.Element;
