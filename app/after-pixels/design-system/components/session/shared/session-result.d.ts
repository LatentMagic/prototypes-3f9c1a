export interface SessionResultProps{
  /** The session. `result` is the headline ("All 5 wrecks in 16 of 20 dives"); `figures` are its facts, shown in two columns. A missing one shows as a dash. */
  s:{result?:string|null;figures?:(string|null)[]};
  /** A figure equal to this is left out, as the session head already carries it. */
  title?:string;
}
/** The result and figures for a play with no board of its own, under the session head. Salvage shows it for an earlier edition, which has no designed play. */
export declare function SessionResult(props:SessionResultProps):JSX.Element;
